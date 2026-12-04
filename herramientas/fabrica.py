"""FÁBRICA DE CLIPS — de un video largo (o varios) a muchos cortos y medianos terminados, con la marca del proyecto.
Sirve a cualquier proyecto: corre desde la carpeta del PROYECTO (la que tiene marca/estilo.json).

  analizar VIDEO --lote L [--cara] [--cortos N --medios M]   encuentra los mejores momentos (momentos.py) → 10_TRABAJO/L/momentos.txt
  elegir   --lote L [--auto] [--cortos N --medios M] [--layout vertical|mitad|pantalla_y_cara|horizontal]
                                                             escribe 10_TRABAJO/L/clips.json (Claude lo revisa y ajusta: títulos, layout, efectos)
  producir --lote L [--solo C01,C02] [--borrador] [--firma]   por clip: corta → mejores tomas → formato → efectos → render
  hoja     --lote L                                          hoja de revisión de todos los clips del lote
  entregar --lote L --clips C01,C03                          copia a 20_ENTREGA (sin sobrescribir) y registra en aprendizaje

clips.json (lista):  {"id": "C01", "inicio": 12.3, "fin": 48.0, "titulo": "…", "tipo": "corto", "layout": "vertical",
                      "receta": "reel_educativo", "efectos": null | [ … como en pieza.json … ], "nota": "…"}
Si "efectos" es null, la fábrica pone EFECTOS BASE (rótulos de gancho, números, preguntas y cierre con la marca del proyecto);
Claude los mejora pieza por pieza cuando hace falta (ARSENAL/RECETAS.md, ARSENAL_<PROYECTO>.md, aprendizaje/RANKING.md).
"""
import argparse, json, re, shutil, subprocess, sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
H = RAIZ / "herramientas"
from plataforma import PY, video
PRED = RAIZ / "FABRICA" / "predeterminados.json"


def correr(c, **kw):
    print("  →", " ".join(str(x) for x in c[1:4]), "…", flush=True)
    subprocess.run([str(x) for x in c], check=True, **kw)


def proyecto():
    p = Path.cwd()
    if not (p / "marca" / "estilo.json").exists():
        sys.exit("Corre fabrica.py desde la carpeta del PROYECTO (la que tiene marca/estilo.json).")
    return p


def config(proy):
    """Ajustes de la fábrica: predeterminados del estudio + lo que el proyecto defina en estilo.json → "fabrica"."""
    base = json.loads(PRED.read_text("utf-8")) if PRED.exists() else {}
    propio = json.loads((proy / "marca" / "estilo.json").read_text("utf-8-sig")).get("fabrica", {})
    for k, v in propio.items():
        base[k] = {**base.get(k, {}), **v} if isinstance(v, dict) and isinstance(base.get(k), dict) else v
    return base


def probe(v):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", str(v)],
                       capture_output=True, text=True, check=True)
    j = json.loads(o.stdout); return j["streams"][0]["width"], j["streams"][0]["height"], float(j["format"]["duration"])


def lote_dir(proy, lote):
    d = proy / "10_TRABAJO" / lote; d.mkdir(parents=True, exist_ok=True); return d


# ------------------------------------------------------------------ analizar / elegir
def analizar(a):
    proy = proyecto(); d = lote_dir(proy, a.lote); video = Path(a.video).resolve(); cfg = config(proy)
    (d / "fuente.json").write_text(json.dumps({"video": str(video)}, ensure_ascii=False), "utf-8")
    cmd = [PY, H / "momentos.py", video, "--out", d, "--marca", proy / "marca" / "estilo.json"]
    if a.cara or cfg.get("analizar_cara", True): cmd.append("--cara")
    if a.cortos is not None: cmd += ["--cortos", a.cortos]
    if a.medios is not None: cmd += ["--medios", a.medios]
    if a.corto: cmd += ["--corto", a.corto]
    if a.medio: cmd += ["--medio", a.medio]
    subprocess.run([str(x) for x in cmd], check=True, stderr=subprocess.DEVNULL)
    print(f"\nRevisa {d / 'momentos.txt'} y luego:  fabrica.py elegir --lote {a.lote} [--auto]")


def titulo_de(gancho):
    t = re.sub(r"[¿?¡!.,]", "", gancho).strip()
    pal = t.split()
    return " ".join(pal[:7]).upper() + ("…" if len(pal) > 7 else "")


def elegir(a):
    proy = proyecto(); d = lote_dir(proy, a.lote); cfg = config(proy)
    m = json.loads((d / "momentos.json").read_text("utf-8"))
    W, Hh, _ = probe(Path(m["video"]))
    lay_def = a.layout or (cfg.get("layout_vertical", "vertical") if Hh >= W else cfg.get("layout_horizontal", "pantalla_y_cara"))
    nc = a.cortos if a.cortos is not None else cfg.get("cortos", {}).get("cantidad", 6)
    nm = a.medios if a.medios is not None else cfg.get("medios", {}).get("cantidad", 2)
    clips, n = [], 0
    for tipo, cuantos in (("corto", nc), ("medio", nm)):
        for x in [x for x in m["momentos"] if x["tipo"] == tipo][:cuantos]:
            n += 1
            lay = lay_def if tipo == "corto" or Hh >= W else cfg.get("layout_medio_horizontal", "horizontal")
            clips.append({"id": f"C{n:02d}", "inicio": x["inicio"], "fin": x["fin"], "tipo": tipo, "puntaje": x["puntaje"],
                          "titulo": titulo_de(x["gancho"]), "layout": lay, "receta": cfg.get("receta_corto" if tipo == "corto" else "receta_medio", "reel_educativo"),
                          "efectos": None, "nota": f"gancho: {x['gancho'][:90]}"})
    f = d / "clips.json"
    if f.exists() and not a.auto:
        sys.exit(f"Ya existe {f}. Usa --auto para reemplazarlo, o edítalo.")
    f.write_text(json.dumps(clips, ensure_ascii=False, indent=1), "utf-8")
    print(f"{len(clips)} clips en {f}:")
    for c in clips:
        print(f"  {c['id']} {c['tipo']:5s} {c['inicio']:7.1f}–{c['fin']:7.1f} ({c['fin'] - c['inicio']:.0f} s) · {c['layout']:15s} · {c['puntaje']} · {c['titulo']}")


# ------------------------------------------------------------------ efectos base
def frases(pal):
    out, cur = [], []
    for i, w in enumerate(pal):
        cur.append(w); sig = pal[i + 1] if i + 1 < len(pal) else None
        if w["word"].strip()[-1:] in ".?!" or not sig or sig["start"] - w["end"] > 0.6:
            out.append({"ini": cur[0]["start"], "fin": cur[-1]["end"], "pal": cur}); cur = []
    return out


NUM = re.compile(r"^\$?\d[\d,.]*%?$|^(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|cien|mil)$", re.I)


def efectos_base(clip, pal, dur, cfg, layout, firma=False):
    """Rótulos automáticos con la marca: gancho (título), números, preguntas y cierre. Respeta un espacio mínimo entre efectos."""
    ef, ocupado = [], []
    def libre(a, b, gap=1.2): return all(b + gap <= x or a >= y + gap for x, y in ocupado)
    def poner(e):
        if e["hasta"] - e["desde"] < 0.8 or e["hasta"] > dur: return
        if libre(e["desde"], e["hasta"]): ef.append(e); ocupado.append((e["desde"], e["hasta"]))
    fr = frases(pal)
    # 1) gancho: el título del clip arriba durante la primera frase (o una palabra detrás de ti si --firma)
    fin_g = min(dur, max(2.2, min(3.4, fr[0]["fin"] if fr else 3)))
    if firma and layout in ("vertical", "mitad"):
        clave = max((w for w in (fr[0]["pal"] if fr else []) if len(w["word"]) > 4), key=lambda w: len(w["word"]), default=None)
        if clave:
            poner({"desde": 0.1, "hasta": fin_g, "efecto": "TextoDetras", "variante": "bloque", "props": {"texto": re.sub(r"[^\wáéíóúñÁÉÍÓÚÑ]", "", clave["word"]).upper()[:10]}, "nota": "gancho: palabra clave detrás"})
    if not ef:
        poner({"desde": 0.0, "hasta": fin_g, "efecto": "Rotulo", "variante": "pastilla", "props": {"texto": clip["titulo"][:42]}, "nota": "gancho: título"})
    # 2) números → cifra gigante
    for f in fr:
        for i, w in enumerate(f["pal"]):
            t = w["word"].strip().strip(",.;:¿?¡!")
            if NUM.match(t) and t.lower() not in ("uno", "dos") :
                sig = " ".join(x["word"].strip(",.;:") for x in f["pal"][i + 1: i + 3])
                poner({"desde": max(0, w["start"] - 0.1), "hasta": min(dur, w["start"] + 2.4), "efecto": "Rotulo", "variante": "numero",
                       "props": {"texto": t.upper(), "sub": sig.lower()}, "nota": "número dicho"})
                break
    # 3) preguntas → pastilla con la pregunta
    for f in fr[1:]:
        txt = " ".join(x["word"].strip() for x in f["pal"])
        if txt.endswith("?") and len(f["pal"]) <= 9:
            poner({"desde": f["ini"], "hasta": min(dur, max(f["fin"] + 0.4, f["ini"] + 1.6)), "efecto": "Rotulo", "variante": "pastilla",
                   "props": {"texto": txt.upper()}, "nota": "pregunta"})
    # 4) cierre: llamada a la acción del proyecto
    cta = cfg.get("cta_texto")
    if cta and dur > 8:
        poner({"desde": dur - 2.6, "hasta": dur, "efecto": "Rotulo", "variante": "pastilla", "props": {"texto": cta}, "nota": "cierre / CTA"})
    return sorted(ef, key=lambda e: e["desde"])


# ------------------------------------------------------------------ producir
def producir(a):
    proy = proyecto(); d = lote_dir(proy, a.lote); cfg = config(proy)
    clips = json.loads((d / "clips.json").read_text("utf-8"))
    fuente = Path(json.loads((d / "fuente.json").read_text("utf-8"))["video"])
    W, Hh, _ = probe(fuente); solo = set(a.solo.split(",")) if a.solo else None
    for c in clips:
        if solo and c["id"] not in solo: continue
        pieza = f"{a.lote}-{c['id']}"; t = proy / "10_TRABAJO" / pieza; t.mkdir(parents=True, exist_ok=True)
        print(f"\n=== {pieza} · {c['titulo']} · {c['layout']} ===")
        crudo = t / "crudo.mp4"
        if not crudo.exists():
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(max(0, c["inicio"])), "-i", str(fuente), "-t", str(c["fin"] - c["inicio"]),
                            *video(18), "-c:a", "aac", "-b:a", "192k", str(crudo)], check=True)
        # mejores tomas + formato (si el layout pide vertical y la fuente es horizontal, se reencuadra siguiendo la cara)
        a_vertical = c["layout"] in ("vertical", "mitad") and W > Hh
        cmd = [PY, H / "editar.py", crudo, "--pieza", pieza, "--sin-subs"] + (["--formato", "9x16"] if a_vertical else [])
        if not (t / "corte.mp4").exists() or a.rehacer: correr(cmd, cwd=proy)
        prep = [PY, H / "nivel2.py", "preparar", "--pieza", pieza, "--layout", c["layout"]]
        if c.get("pantalla"): prep += ["--pantalla", json.dumps(c["pantalla"])]
        correr(prep, cwd=proy)
        pj = t / "pieza.json"; p = json.loads(pj.read_text("utf-8"))
        if c.get("efectos") is not None:
            p["efectos"] = c["efectos"]
        elif not p.get("efectos") or a.rehacer_efectos:
            p["efectos"] = efectos_base(c, p["palabras"], p["dur"], cfg, c["layout"], firma=a.firma or cfg.get("firma_en_gancho", False))
        if cfg.get("musica") and not p.get("musica"): p["musica"] = cfg["musica"]
        pj.write_text(json.dumps(p, ensure_ascii=False, indent=1), "utf-8")
        extra = c.get("formatos_extra", cfg.get("formatos_extra", []))
        correr([PY, H / "nivel2.py", "render", "--pieza", pieza] + (["--borrador"] if a.borrador else []) + (["--tambien", ",".join(extra)] if extra else []), cwd=proy)
    print(f"\nListo. Revisa:  fabrica.py hoja --lote {a.lote}")


def hoja(a):
    proy = proyecto(); d = lote_dir(proy, a.lote)
    clips = json.loads((d / "clips.json").read_text("utf-8")); tmp = d / "_hoja"; tmp.mkdir(exist_ok=True); n = 0; lista = []
    for c in clips:
        t = proy / "10_TRABAJO" / f"{a.lote}-{c['id']}"
        v = t / "nivel2.mp4" if (t / "nivel2.mp4").exists() else t / "nivel2_borrador.mp4"
        if not v.exists(): continue
        _, _, dur = probe(v)
        for k, fr in enumerate((0.08, 0.35, 0.65, 0.92)):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{dur * fr:.2f}", "-i", str(v), "-frames:v", "1", "-vf", "scale=216:384:force_original_aspect_ratio=decrease,pad=216:384:(ow-iw)/2:(oh-ih)/2",
                            str(tmp / f"{n:03d}.png")], check=False); n += 1
        lista.append(f"{c['id']}  {c['layout']:15s} {dur:5.1f} s  {c['titulo']}  →  {v}")
    if n:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", str(tmp / "%03d.png"), "-vf", f"tile=4x{n // 4}:padding=4:color=black", "-frames:v", "1", str(d / "hoja_lote.png")], check=False)
    shutil.rmtree(tmp, ignore_errors=True)
    (d / "hoja_lote.txt").write_text("\n".join(lista), "utf-8")
    print(f"Hoja: {d / 'hoja_lote.png'} (una fila por clip: inicio, 1/3, 2/3, final)\n" + "\n".join(lista))


def entregar(a):
    proy = proyecto(); d = lote_dir(proy, a.lote); hoy = date.today().isoformat()
    clips = {c["id"]: c for c in json.loads((d / "clips.json").read_text("utf-8"))}
    (proy / "20_ENTREGA").mkdir(exist_ok=True)
    for cid in a.clips.split(","):
        c = clips[cid]; t = proy / "10_TRABAJO" / f"{a.lote}-{cid}"; v = t / "nivel2.mp4"
        if not v.exists(): print(f"  {cid}: falta el render final (producir sin --borrador)"); continue
        fmt = "16x9" if c["layout"] == "horizontal" else "9x16"
        dest = proy / "20_ENTREGA" / f"{hoy}_{a.lote}-{cid}_{fmt}.mp4"; k = 2
        while dest.exists(): dest = dest.with_name(f"{hoy}_{a.lote}-{cid}_{fmt}_v{k}.mp4"); k += 1
        shutil.copy2(v, dest)
        for fx in ("4x5", "1x1", "horizontal"):   # los otros formatos del mismo clip
            vx = t / f"nivel2_{fx}.mp4"
            if vx.exists():
                dx = proy / "20_ENTREGA" / f"{hoy}_{a.lote}-{cid}_{'16x9' if fx == 'horizontal' else fx}.mp4"
                if not dx.exists(): shutil.copy2(vx, dx); print(f"  {cid} → {dx}")
        p = json.loads((t / "pieza.json").read_text("utf-8"))
        ef = ", ".join(f"{e['efecto']}:{e.get('variante') or '-'}@{(e.get('nota') or 'auto').split(':')[0].replace(' ', '_')}" for e in p["efectos"])
        subprocess.run([str(PY), str(H / "aprendizaje.py"), "registrar", "--pieza", f"{a.lote}-{cid}", "--tipo", c["tipo"], "--formato", fmt,
                        "--dur", str(p["dur"]), "--gancho", c["titulo"], "--efectos", ef or "Rotulo:-@gancho", "--notas", f"fábrica · layout {c['layout']} · receta {c.get('receta')}"],
                       check=False, stdout=subprocess.DEVNULL)
        print(f"  {cid} → {dest}")


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("accion", choices=["analizar", "elegir", "producir", "hoja", "entregar"])
    ap.add_argument("video", nargs="?"); ap.add_argument("--lote", required=True)
    ap.add_argument("--cara", action="store_true"); ap.add_argument("--cortos", type=int); ap.add_argument("--medios", type=int)
    ap.add_argument("--corto"); ap.add_argument("--medio"); ap.add_argument("--auto", action="store_true")
    ap.add_argument("--layout", choices=["vertical", "mitad", "pantalla_y_cara", "horizontal"])
    ap.add_argument("--solo"); ap.add_argument("--borrador", action="store_true"); ap.add_argument("--firma", action="store_true")
    ap.add_argument("--rehacer", action="store_true"); ap.add_argument("--rehacer-efectos", action="store_true", dest="rehacer_efectos")
    ap.add_argument("--clips")
    a = ap.parse_args()
    {"analizar": analizar, "elegir": elegir, "producir": producir, "hoja": hoja, "entregar": entregar}[a.accion](a)


if __name__ == "__main__":
    main()
