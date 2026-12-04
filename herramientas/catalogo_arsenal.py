"""CATÁLOGO DEL ARSENAL — genera la documentación navegable y VALIDA que no falte nada.

Lee:  ARSENAL/catalogo.json (descripciones), ARSENAL/taxonomia.json (vocabulario),
      motion/remotion/src/Arsenal/demos*.tsx (orden real de los catálogos en video),
      motion/remotion/public/sfx/manifest.json (sonidos),
      registros de aprendizaje de cada proyecto (ARSENAL/aprendizaje/proyectos.json).
Escribe: ARSENAL/CATALOGO.md (todo desglosado), ARSENAL/INDICE_RAPIDO.md (buscar por momento/motion/necesidad)
      y, con --indices, imágenes de índice visual en ARSENAL/indices\\.

Uso:  .venv/bin/python herramientas/catalogo_arsenal.py [--indices]
Si avisa "FALTA DESCRIBIR", agrega ese efecto a catalogo.json (así el catálogo nunca se queda viejo).
"""
import argparse, json, re, subprocess, sys
from collections import defaultdict
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ARS = RAIZ / "ARSENAL"
SRC = RAIZ / "motion" / "remotion" / "src" / "Arsenal"
INSP = RAIZ / "inspiracion"
CATALOGOS = {  # arsenal: (archivo de demos, composición, segundos por demo, video v2)
    "persona": ("demos.tsx", "ARS-Catalogo", 3.2, "ARSENAL_catalogo_9x16_v2.mp4"),
    "pantalla": ("demosPantalla.tsx", "PAN-Catalogo", 4.0, "PANTALLA_catalogo_9x16_v2.mp4"),
    "prueba": ("demosPrueba.tsx", "PRU-Catalogo", 3.6, "PRUEBA_catalogo_9x16_v2.mp4"),
    "firma": ("demosFirma.tsx", "FIR-Catalogo", 3.6, "FIRMA_catalogo_9x16_v1.mp4"),
}
NOMBRE_ARSENAL = {"persona": "Persona e interfaz", "pantalla": "Pantalla y demo", "prueba": "Prueba y dinero", "firma": "Firma (silueta y seguimiento)"}


def demos_de(archivo):
    txt = (SRC / archivo).read_text(encoding="utf-8")
    return re.findall(r'\{\s*cat:\s*"([^"]+)",\s*nombre:\s*"([^"]+)"', txt)


def mmss(s):
    return f"{int(s // 60)}:{int(s % 60):02d}"


def cargar_uso():
    """Junta los registros de todos los proyectos → uso[(id, variante)] = lista de registros."""
    uso = defaultdict(list)
    pj = ARS / "aprendizaje" / "proyectos.json"
    if not pj.exists():
        return uso
    for p in json.loads(pj.read_text(encoding="utf-8")):
        reg = Path(p["carpeta"]) / "aprendizaje" / "registro.jsonl"
        if not reg.exists():
            continue
        for linea in reg.read_text(encoding="utf-8").splitlines():
            if not linea.strip():
                continue
            r = json.loads(linea)
            for e in r.get("efectos", []):
                uso[(e["id"], e.get("v", "-"))].append({**r, "proyecto": p["nombre"]})
    return uso


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--indices", action="store_true"); a = ap.parse_args()
    cat = json.loads((ARS / "catalogo.json").read_text(encoding="utf-8"))
    tax = json.loads((ARS / "taxonomia.json").read_text(encoding="utf-8"))
    sfx = json.loads((RAIZ / "motion" / "remotion" / "public" / "sfx" / "manifest.json").read_text(encoding="utf-8"))
    uso = cargar_uso()
    motion_def = {k: v for fam in tax["familias_motion"].values() for k, v in fam.items()}
    beat_de = {m: b for b, ms in tax["beats"].items() for m in ms}

    # ---- posición de cada demo en su video catálogo
    pos = {}
    for ars, (arch, comp, seg, video) in CATALOGOS.items():
        for i, (c, n) in enumerate(demos_de(arch)):
            pos[n] = {"arsenal": ars, "n": i + 1, "t": mmss(i * seg + 0.5), "video": video, "comp": comp, "cat": c}

    # ---- validación
    problemas = []
    descritos = {}
    for c in cat["componentes"]:
        for v in c["variantes"]:
            descritos[v["demo"]] = (c, v)
            if v["demo"] not in pos:
                problemas.append(f"catalogo.json describe '{v['demo']}' pero no existe en los demos .tsx")
        for m in c["motion"]:
            if m not in motion_def: problemas.append(f"{c['id']}: motion '{m}' no está definido en taxonomia.json")
        for m in c["momento"]:
            if m not in beat_de: problemas.append(f"{c['id']}: momento '{m}' no está en ningún beat de taxonomia.json")
        for n in c["necesita"]:
            if n not in tax["necesita"]: problemas.append(f"{c['id']}: necesita '{n}' no definido en taxonomia.json")
    for n in pos:
        if n not in descritos:
            problemas.append(f"FALTA DESCRIBIR en catalogo.json: '{n}' ({pos[n]['arsenal']})")

    # ---- CATALOGO.md
    L = ["# CATÁLOGO DEL ARSENAL (generado — no editar a mano)", "",
         f"Generado por `herramientas/catalogo_arsenal.py` desde `ARSENAL/catalogo.json`. "
         f"{len(cat['componentes'])} componentes · {len(pos)} efectos/variantes · {len(sfx)} sonidos.", "",
         "Cada efecto indica dónde verlo: número y minuto en su video catálogo de `CLAUDE_EDIT_MAC/inspiracion\\`. "
         "Para buscar por momento del video, tipo de movimiento o requisito usa `INDICE_RAPIDO.md`.", "",
         "## Resumen", "", "| Arsenal | Componentes | Efectos | Catálogo en video | Composición Remotion |", "|---|---|---|---|---|"]
    for ars, (arch, comp, seg, video) in CATALOGOS.items():
        nc = sum(1 for c in cat["componentes"] if c["arsenal"] == ars)
        ne = sum(1 for p in pos.values() if p["arsenal"] == ars)
        L.append(f"| {NOMBRE_ARSENAL[ars]} | {nc} | {ne} | `inspiracion\\{video}` | `{comp}` (revisar: `{comp.replace('Catalogo', 'Hoja')}`) |")
    L.append(f"| Sonido | — | {len(sfx)} sonidos | `inspiracion/SONIDOS_catalogo_9x16_v2.mp4` | `SND-Catalogo` |")
    L.append("")
    for ars in CATALOGOS:
        L += [f"---", "", f"# {NOMBRE_ARSENAL[ars].upper()}", ""]
        grupo = None
        for c in [c for c in cat["componentes"] if c["arsenal"] == ars]:
            if c["grupo"] != grupo:
                grupo = c["grupo"]; L += [f"## {grupo}", ""]
            beats = sorted({beat_de.get(m, "?") for m in c["momento"]})
            L += [f"### `{c['id']}` — {c['que_es']}", "",
                  f"- **Archivo:** `src/Arsenal\\{c['archivo']}` · **props:** {c['props']} · **duración típica:** {c['duracion']}",
                  f"- **Motion:** {', '.join(c['motion'])}",
                  f"- **Momento del video:** {' · '.join(beats)}  ·  **Emoción:** {', '.join(c['emocion'])}",
                  f"- **Necesita:** {', '.join(c['necesita']) or 'nada extra'}",
                  f"- **Sonido sugerido:** {c['sonido']}",
                  f"- **Usos:** " + " · ".join(c["usos"]),
                  f"- **Usos ampliados:** " + " · ".join(c["usos_ampliados"]),
                  f"- **Evitar:** {c['evitar']}", "",
                  "| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |", "|---|---|---|---|---|"]
            for v in c["variantes"]:
                p = pos.get(v["demo"], {})
                u = uso.get((c["id"], v["v"]), [])
                ureal = f"{len(u)} video(s)" + (f" · {sum(1 for r in u if r.get('opinion') == '+')}👍" if u else "") if u else "—"
                L.append(f"| **{v['v']}** | {v['escena']} | {v['mejor_para']} | #{p.get('n', '?')} · {p.get('t', '?')} | {ureal} |")
            L.append("")
    L += ["---", "", "# SONIDO", "", "Archivos en `motion/remotion/public/sfx\\` (Remotion: `<Sonidos lista={[[seg, \"nombre\", vol]]} />`). "
          "Escúchalos en `inspiracion/SONIDOS_catalogo_9x16_v2.mp4` (mismo orden).", "",
          "| # | Categoría | Sonido | Para qué | Duración |", "|---|---|---|---|---|"]
    for i, s in enumerate(sfx):
        L.append(f"| {i + 1} | {s['cat']} | `{s['n']}` | {s['uso']} | {s['dur']} s |")
    L += ["", "# PIEZAS SUELTAS (para armar escenas nuevas)", ""]
    for p in cat["piezas_sueltas"]:
        L.append(f"- `{p['n']}` ({p['archivo']}): {p['uso']}")
    (ARS / "CATALOGO.md").write_text("\n".join(L) + "\n", encoding="utf-8")

    # ---- INDICE_RAPIDO.md
    I = ["# ÍNDICE RÁPIDO DEL ARSENAL (generado)", "", "Busca por **momento del video**, por **tipo de movimiento** o por **lo que necesitas tener**. Detalle de cada uno en `CATALOGO.md`.", "",
         "## Por momento del video", ""]
    por_beat = defaultdict(set)
    for c in cat["componentes"]:
        for m in c["momento"]:
            por_beat[beat_de.get(m, "?")].add(c["id"])
    for b in tax["beats"]:
        I.append(f"- **{b}:** " + ", ".join(f"`{x}`" for x in sorted(por_beat.get(b, []))))
    I += ["", "## Por tipo de movimiento", ""]
    por_m = defaultdict(set)
    for c in cat["componentes"]:
        for m in c["motion"]:
            por_m[m].add(c["id"])
    for fam, ms in tax["familias_motion"].items():
        I += [f"### {fam}", ""]
        for m, d in ms.items():
            if por_m.get(m):
                I.append(f"- **{m}** — {d} → " + ", ".join(f"`{x}`" for x in sorted(por_m[m])))
        I.append("")
    I += ["## Por lo que necesitas tener", ""]
    por_n = defaultdict(set)
    for c in cat["componentes"]:
        for n in (c["necesita"] or ["nada extra"]):
            por_n[n].add(c["id"])
    for n, xs in sorted(por_n.items()):
        I.append(f"- **{n}** ({tax['necesita'].get(n, 'solo el video o datos de texto')}): " + ", ".join(f"`{x}`" for x in sorted(xs)))
    I += ["", "## Por emoción", ""]
    por_e = defaultdict(set)
    for c in cat["componentes"]:
        for e in c["emocion"]:
            por_e[e].add(c["id"])
    for e, xs in sorted(por_e.items()):
        I.append(f"- **{e}:** " + ", ".join(f"`{x}`" for x in sorted(xs)))
    (ARS / "INDICE_RAPIDO.md").write_text("\n".join(I) + "\n", encoding="utf-8")

    # ---- índices visuales (una imagen por arsenal con todas las demos numeradas)
    if a.indices:
        (ARS / "indices").mkdir(exist_ok=True)
        for ars, (arch, comp, seg, video) in CATALOGOS.items():
            n = len(demos_de(arch)); cols = 8 if n > 40 else 6; filas = -(-n // cols)
            sel = f"select='eq(mod(n\\,{int(round(seg * 30))})\\,{int(round(seg * 30 * 0.8))})'"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(INSP / video), "-vf", f"{sel},scale=240:426,tile={cols}x{filas}:padding=4:color=black",
                            "-frames:v", "1", "-fps_mode", "vfr", str(ARS / "indices" / f"{ars}.jpg")], check=False)
        print("índices visuales en", ARS / "indices")

    print(f"CATALOGO.md e INDICE_RAPIDO.md generados · {len(cat['componentes'])} componentes · {len(pos)} demos · {len(sfx)} sonidos")
    if problemas:
        print("\nAVISOS:"); [print(" -", p) for p in problemas]; sys.exit(1)
    print("Validación OK: todo efecto de los catálogos está descrito.")


if __name__ == "__main__":
    main()
