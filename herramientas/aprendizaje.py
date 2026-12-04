"""APRENDIZAJE DEL ARSENAL — cada proyecto anota qué usó en cada video, qué opinó el usuario y cómo le fue;
con eso se arma un ranking de efectos (por proyecto y global) que guía las siguientes ediciones.

Datos:  <PROYECTO>/aprendizaje/registro.jsonl  (una línea por pieza; se actualiza, no se duplica)
Salida: <PROYECTO>/aprendizaje/RANKING.md  y  CLAUDE_EDIT_MAC/ARSENAL/RANKING_GLOBAL.md
Lista de proyectos: CLAUDE_EDIT_MAC/ARSENAL/aprendizaje/proyectos.json

Comandos (correr con el proyecto como carpeta actual, o con --proyecto RUTA):
  registrar  --pieza AN03 --formato 9x16 --tipo reel --dur 45 --gancho "pregunta"
             --efectos "TextoDetras:bloque@gancho, Flujo:linea@explicar, Comprobante:ticket@prueba"
             --sonidos "whoosh_corto,sello" [--notas "..."]
  opinion    --pieza AN03 --valor + | - | = [--sobre "TextoDetras:bloque"] [--notas "le gustó el sello"]
  resultado  --pieza AN03 --plataforma instagram --vistas 12000 --ret3 0.62 --retmedia 0.38 --completado 0.21
             --guardados 85 --compartidos 40 --clics 120 --leads 9 [--gasto 500]
  ranking    (recalcula RANKING.md del proyecto y el global)
"""
import argparse, json, statistics as st
from collections import defaultdict
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
GLOBAL = RAIZ / "ARSENAL" / "aprendizaje"


def proyectos():
    f = GLOBAL / "proyectos.json"
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else []


def carpeta_proyecto(arg):
    p = Path(arg).resolve() if arg else Path.cwd()
    if not (p / "marca" / "estilo.json").exists():
        raise SystemExit(f"No encuentro marca/estilo.json en {p}: corre el comando desde la carpeta del proyecto o pasa --proyecto.")
    return p


def leer(reg):
    if not reg.exists():
        return {}
    out = {}
    for l in reg.read_text(encoding="utf-8").splitlines():
        if l.strip():
            r = json.loads(l); out[r["pieza"]] = r
    return out


def escribir(reg, datos):
    reg.parent.mkdir(parents=True, exist_ok=True)
    reg.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in datos.values()), encoding="utf-8")


def parse_efectos(txt):
    """'TextoDetras:bloque@gancho, Flujo@explicar' → [{id, v, momento}]"""
    out = []
    for e in [x.strip() for x in (txt or "").split(",") if x.strip()]:
        momento = None
        if "@" in e:
            e, momento = e.split("@", 1)
        i, v = (e.split(":", 1) + ["-"])[:2]
        out.append({"id": i.strip(), "v": v.strip() or "-", "momento": (momento or "").strip() or None})
    return out


def puntaje(r):
    """Un número 0–100 por pieza para comparar efectos: retención y acción pesan más; opinión del usuario suma/resta."""
    res = r.get("resultados", {}); partes = []
    if "ret3" in res: partes.append(min(1, res["ret3"] / 0.7) * 35)
    if "retmedia" in res: partes.append(min(1, res["retmedia"] / 0.5) * 35)
    acc = sum(res.get(k, 0) for k in ("guardados", "compartidos", "clics", "leads"))
    if res.get("vistas"): partes.append(min(1, acc / res["vistas"] / 0.03) * 30)
    base = sum(partes) / (sum([35 if "ret3" in res else 0, 35 if "retmedia" in res else 0, 30 if res.get("vistas") else 0]) or 1) * 100 if partes else None
    op = {"+": 10, "=": 0, "-": -15}.get(r.get("opinion"), 0)
    if base is None:
        return None if r.get("opinion") is None else 50 + op
    return max(0, min(100, base + op))


def ranking_md(titulo, regs):
    por = defaultdict(list); por_m = defaultdict(lambda: defaultdict(list)); sonidos = defaultdict(list)
    for r in regs:
        p = puntaje(r)
        for e in r.get("efectos", []):
            k = f"{e['id']}:{e['v']}"
            por[k].append((r, p, e))
            if e.get("momento"): por_m[e["momento"]][k].append(p)
        for s in r.get("sonidos", []):
            sonidos[s].append(p)
    L = [f"# {titulo}", "", f"Actualizado {date.today().isoformat()} · {len(regs)} pieza(s) registradas. Generado por `herramientas/aprendizaje.py ranking`.", "",
         "Puntaje 0–100 = retención a 3 s, retención media y acciones (guardados, compartidos, clics, leads) por vista, ± opinión del usuario. "
         "Con pocas piezas es orientativo: confiar más cuando un efecto tenga 3+ usos.", "",
         "## Efectos", "", "| Efecto:variante | Usos | Puntaje medio | 👍 / 👎 | Piezas |", "|---|---|---|---|---|"]
    filas = []
    for k, xs in por.items():
        ps = [p for _, p, _ in xs if p is not None]
        filas.append((st.mean(ps) if ps else -1, k, xs, ps))
    for m, k, xs, ps in sorted(filas, key=lambda f: (-f[0], -len(f[2]))):
        ok = sum(1 for r, _, e in xs if r.get("opinion") == "+" or e.get("opinion") == "+")
        no = sum(1 for r, _, e in xs if r.get("opinion") == "-" or e.get("opinion") == "-")
        piezas = ", ".join(sorted({r.get('proyecto_corto', '') + r['pieza'] for r, _, _ in xs}))
        L.append(f"| `{k}` | {len(xs)} | {f'{m:.0f}' if ps else 'sin datos'} | {ok} / {no} | {piezas} |")
    L += ["", "## Mejor efecto por momento del video", ""]
    for mom, d in sorted(por_m.items()):
        mejores = sorted(((st.mean([p for p in ps if p is not None]) if any(p is not None for p in ps) else -1, k, len(ps)) for k, ps in d.items()), reverse=True)[:3]
        L.append(f"- **{mom}:** " + " · ".join(f"`{k}` ({'%.0f' % s if s >= 0 else 's/d'}, {n} uso{'s' if n > 1 else ''})" for s, k, n in mejores))
    if sonidos:
        L += ["", "## Sonidos más usados", ""]
        for s, ps in sorted(sonidos.items(), key=lambda x: -len(x[1]))[:20]:
            L.append(f"- `{s}` × {len(ps)}")
    L += ["", "## Piezas", "", "| Pieza | Fecha | Tipo | Formato | Gancho | Opinión | Puntaje | Resultados |", "|---|---|---|---|---|---|---|---|"]
    for r in sorted(regs, key=lambda r: r.get("fecha", "")):
        res = r.get("resultados", {})
        rs = ", ".join(f"{k} {v}" for k, v in res.items() if k != "plataforma") or "—"
        p = puntaje(r)
        L.append(f"| {r.get('proyecto_corto', '')}{r['pieza']} | {r.get('fecha', '')} | {r.get('tipo', '')} | {r.get('formato', '')} | {r.get('gancho', '')} | {r.get('opinion', '—')} | {'' if p is None else f'{p:.0f}'} | {rs} |")
    return "\n".join(L) + "\n"


def recalcular(proy):
    datos = leer(proy / "aprendizaje" / "registro.jsonl")
    (proy / "aprendizaje").mkdir(parents=True, exist_ok=True)
    (proy / "aprendizaje" / "RANKING.md").write_text(ranking_md(f"Ranking de efectos · {proy.name}", list(datos.values())), encoding="utf-8")
    todos = []
    for p in proyectos():
        for r in leer(Path(p["carpeta"]) / "aprendizaje" / "registro.jsonl").values():
            todos.append({**r, "proyecto_corto": p["corto"] + "/"})
    (RAIZ / "ARSENAL" / "RANKING_GLOBAL.md").write_text(ranking_md("Ranking GLOBAL de efectos (todos los proyectos)", todos), encoding="utf-8")
    print(f"RANKING.md de {proy.name} y RANKING_GLOBAL.md actualizados ({len(datos)} piezas aquí, {len(todos)} en total).")


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("accion", choices=["registrar", "opinion", "resultado", "ranking"])
    ap.add_argument("--proyecto"); ap.add_argument("--pieza")
    for k in ("formato", "tipo", "gancho", "efectos", "sonidos", "notas", "valor", "sobre", "plataforma"): ap.add_argument(f"--{k}")
    ap.add_argument("--dur", type=float)
    for k in ("vistas", "guardados", "compartidos", "clics", "leads"): ap.add_argument(f"--{k}", type=int)
    for k in ("ret3", "retmedia", "completado", "gasto"): ap.add_argument(f"--{k}", type=float)
    a = ap.parse_args()
    proy = carpeta_proyecto(a.proyecto); reg = proy / "aprendizaje" / "registro.jsonl"; datos = leer(reg)
    if a.accion != "ranking" and not a.pieza:
        raise SystemExit("Falta --pieza")
    if a.accion == "registrar":
        r = datos.get(a.pieza, {"pieza": a.pieza})
        r.update({k: v for k, v in {"fecha": date.today().isoformat(), "formato": a.formato, "tipo": a.tipo, "dur": a.dur, "gancho": a.gancho, "notas": a.notas}.items() if v is not None})
        if a.efectos: r["efectos"] = parse_efectos(a.efectos)
        if a.sonidos: r["sonidos"] = [s.strip() for s in a.sonidos.split(",") if s.strip()]
        datos[a.pieza] = r
    elif a.accion == "opinion":
        r = datos.setdefault(a.pieza, {"pieza": a.pieza})
        if a.sobre:
            for e in r.get("efectos", []):
                if f"{e['id']}:{e['v']}".startswith(a.sobre): e["opinion"] = a.valor
        else:
            r["opinion"] = a.valor
        if a.notas: r.setdefault("comentarios", []).append(f"{date.today().isoformat()}: {a.notas}")
    elif a.accion == "resultado":
        r = datos.setdefault(a.pieza, {"pieza": a.pieza}); res = r.setdefault("resultados", {})
        for k in ("plataforma", "vistas", "ret3", "retmedia", "completado", "guardados", "compartidos", "clics", "leads", "gasto"):
            v = getattr(a, k)
            if v is not None: res[k] = v
    if a.accion != "ranking":
        escribir(reg, datos); print(f"{a.accion}: {a.pieza} guardado en {reg}")
    recalcular(proy)


if __name__ == "__main__":
    main()
