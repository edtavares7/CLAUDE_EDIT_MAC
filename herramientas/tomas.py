"""Elige la mejor toma de cada frase y arma la lista de cortes (sin tocar el video).

Lee el <nombre>.words.json de transcribir.py y decide qué se queda:
  - Frases repetidas (teleprompter: "si me trabo, repito la frase completa") → se queda la ÚLTIMA versión.
  - Arranques en falso ("Este, esta ola... / Esta ola apenas comienza") → se quita el arranque.
  - Palabras repetidas pegadas ("si tu si tu negocio") → se quita la primera.
  - Órdenes habladas al editor ("aquí elimina", "corta aquí", "otra vez", "de nuevo", "repito") → se quita esa frase.
  - Muletillas sueltas (eh, em, mmm...) y alucinaciones de Whisper ("¡Gracias!" fantasma al final).
  - Silencios: cada pausa queda en máximo --pausa segundos.

Uso:
  python herramientas/tomas.py WORDS.json [--out CARPETA] [--pausa 0.30] [--similitud 0.72]
Salidas en --out (por defecto la carpeta del words.json):
  plan.json         segmentos a conservar [[ini, fin], ...] + descartes con motivo
  plan.txt          lo mismo en texto legible para revisar con el usuario
  corte.words.json  palabras con los tiempos YA REMAPEADOS al video cortado (para subtitular)
"""
import argparse, json, re, unicodedata
from difflib import SequenceMatcher
from pathlib import Path

MULETILLAS = {"eh", "ehh", "eeh", "ehm", "em", "emm", "mm", "mmm", "hmm", "mhm", "ah", "aah"}
ORDENES = [r"\baqui (elimina|corta|borra|quita)", r"\b(elimina|corta|borra|quita) (esto|eso|aqui)\b",
           r"\b(corta|corten)\b$", r"\botra vez\b", r"\bde nuevo\b", r"\bva de nuevo\b", r"\brepito\b",
           r"\bdesde el principio\b", r"\bme equivoque\b"]
FANTASMAS = {"gracias", "subtitulos realizados por la comunidad de amaraorg", "suscribete"}


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ ]+", "", t).strip()


def fmt(t):
    m, s = divmod(t, 60); return f"{int(m):02d}:{s:05.2f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("words"); ap.add_argument("--out")
    ap.add_argument("--pausa", type=float, default=0.30, help="pausa máxima que se deja entre frases (s)")
    ap.add_argument("--similitud", type=float, default=0.72)
    ap.add_argument("--antes", type=float, default=0.08); ap.add_argument("--despues", type=float, default=0.14)
    ap.add_argument("--duracion", type=float, help="duración real del video (para el reporte)")
    ap.add_argument("--quitar", action="append", help="tramo a quitar a mano: 01:23.5-01:25 (repetible)")
    ap.add_argument("--dejar", action="append", help="tramo que SÍ se queda aunque parezca repetido (repetible)")
    ap.add_argument("--correcciones", help="JSON {palabra_mal: palabra_bien} (marca/correcciones.json del proyecto)")
    a = ap.parse_args()

    f_words = Path(a.words).resolve()
    out = Path(a.out).resolve() if a.out else f_words.parent
    out.mkdir(parents=True, exist_ok=True)
    W = json.loads(f_words.read_text("utf-8"))
    for i, w in enumerate(W):
        w["i"] = i; w["n"] = norm(w["word"]); w["fuera"] = None
    descartes = []

    def quitar(ws, motivo):
        ws = [w for w in ws if not w["fuera"]]
        if not ws: return
        for w in ws: w["fuera"] = motivo
        descartes.append({"ini": ws[0]["start"], "fin": ws[-1]["end"],
                          "texto": " ".join(w["word"].strip() for w in ws), "motivo": motivo})

    # 1) alucinaciones: misma palabra 3+ veces seguida y cortísima, o "gracias" fantasma al final
    i = 0
    while i < len(W):
        j = i
        while j + 1 < len(W) and W[j + 1]["n"] == W[i]["n"]: j += 1
        corta = all(W[k]["end"] - W[k]["start"] < 0.25 for k in range(i, j + 1))
        if (j - i >= 2 and corta) or (W[i]["n"] in FANTASMAS and corta and j == len(W) - 1):
            quitar(W[i:j + 1], "alucinación de la transcripción")
        i = j + 1

    # 2) muletillas
    for w in W:
        if w["n"] in MULETILLAS: quitar([w], "muletilla")

    # 3) palabras repetidas pegadas: "si tu si tu negocio" → quita la primera copia
    vivos = [w for w in W if not w["fuera"]]
    i = 0
    while i < len(vivos):
        hecho = False
        for k in range(6, 0, -1):
            a1 = [w["n"] for w in vivos[i:i + k]]; a2 = [w["n"] for w in vivos[i + k:i + 2 * k]]
            # no aplica si la primera copia cierra una oración ("¿Qué vas a aprender? Vas a aprender...")
            cierra = any(w["word"].strip()[-1:] in ".?!" for w in vivos[i:i + k])
            # palabra sola repetida: sí ("un un lead"), salvo las de énfasis ("no, no", "muy muy")
            if len(a2) == k and a1 == a2 and not cierra and (k > 1 or a1[0] not in {"no", "si", "muy", "ya", "mas"}) and \
                    vivos[i + k]["start"] - vivos[i + k - 1]["end"] < 1.5:
                quitar(vivos[i:i + k], "palabras repetidas")
                i += k; hecho = True; break
        if not hecho: i += 1

    # 4) frases (por pausa o puntuación final)
    vivos = [w for w in W if not w["fuera"]]
    frases, fr = [], []
    for w in vivos:
        if fr and (w["start"] - fr[-1]["end"] > 0.45 or fr[-1]["word"].strip()[-1:] in ".?!"):
            frases.append(fr); fr = []
        fr.append(w)
    if fr: frases.append(fr)
    txt = lambda f: " ".join(w["n"] for w in f)

    # 5) órdenes habladas al editor
    for f in frases:
        if any(re.search(p, txt(f)) for p in ORDENES):
            quitar(f, "orden al editor")

    # 6) tomas repetidas y arranques en falso → gana la versión posterior
    for idx, f in enumerate(frases):
        if f[0]["fuera"]: continue
        A = txt(f)
        sig = [g for g in frases[idx + 1:] if not g[0]["fuera"]][:3]
        for g in sig:
            if g[0]["start"] - f[-1]["end"] > 25: break
            B = txt(g)
            parecido = SequenceMatcher(None, A, B[:len(A) + 8]).ratio()
            pa, pb = A.split(), B.split()
            # arranque en falso: la frase A termina donde empieza B ("este esta ola" / "esta ola apenas...")
            falso = (len(pa) <= 5 and f[-1]["word"].strip()[-1:] not in ".?!" and
                     any(pa[-k:] == pb[:k] for k in (2, 1) if len(pa) >= k and len(pa[-k]) > 2))
            if parecido >= a.similitud and len(pa) >= 3:
                quitar(f, f"toma repetida (se usa la de {fmt(g[0]['start'])})"); break
            if falso:
                quitar(f, "arranque en falso"); break

    # 6b) decisiones manuales de el usuario/Claude: --dejar rescata, --quitar elimina
    def rango(r):
        seg = lambda x: sum(float(p) * 60 ** k for k, p in enumerate(reversed(x.strip().split(":"))))
        i0, i1 = r.split("-"); return seg(i0), seg(i1)
    for r in a.dejar or []:
        r0, r1 = rango(r)
        for w in W:
            if w["start"] >= r0 - 0.05 and w["end"] <= r1 + 0.05: w["fuera"] = None
        descartes[:] = [d for d in descartes if not (d["ini"] >= r0 - 0.05 and d["fin"] <= r1 + 0.05)]
    for r in a.quitar or []:
        r0, r1 = rango(r)
        quitar([w for w in W if w["start"] >= r0 - 0.05 and w["end"] <= r1 + 0.05], "corte manual")

    # 7) segmentos a conservar: pausas largas se acortan a --pausa
    vivos = [w for w in W if not w["fuera"]]
    segs = []
    for w in vivos:
        ini, fin = max(0.0, w["start"] - a.antes), w["end"] + a.despues
        if segs:
            prev = segs[-1]
            contiguo = w["i"] == prev["ult"] + 1 or all(W[k]["fuera"] is None for k in range(prev["ult"] + 1, w["i"]))
            hueco = w["start"] - W[prev["ult"]]["end"]
            if contiguo and hueco <= a.pausa:
                prev["fin"] = fin; prev["ult"] = w["i"]; prev["ws"].append(w); continue
            if ini < prev["fin"]:  # que no se encimen
                mid = (W[prev["ult"]]["end"] + w["start"]) / 2
                prev["fin"] = mid; ini = mid
        segs.append({"ini": ini, "fin": fin, "ult": w["i"], "ws": [w]})

    # 8) remapear palabras al video cortado
    t, corte = 0.0, []
    for s in segs:
        for w in s["ws"]:
            corte.append({"word": w["word"], "start": round(t + w["start"] - s["ini"], 3),
                          "end": round(t + w["end"] - s["ini"], 3), "prob": w.get("prob", 1)})
        t += s["fin"] - s["ini"]

    # corregir nombres que Whisper escribe mal (Cloud → Claude...)
    if a.correcciones and Path(a.correcciones).exists():
        mapa = {norm(k): v for k, v in json.loads(Path(a.correcciones).read_text("utf-8-sig")).items()
                if not k.startswith("_")}
        for w in corte:
            m = re.match(r"^(\W*)(.*?)(\W*)$", w["word"].strip())
            if m and norm(m.group(2)) in mapa:
                w["word"] = m.group(1) + mapa[norm(m.group(2))] + m.group(3)

    dur_orig = a.duracion or (W[-1]["end"] if W else 0)
    plan = {"origen": str(f_words), "duracion_original": round(dur_orig, 2), "duracion_final": round(t, 2),
            "segmentos": [[round(s["ini"], 3), round(s["fin"], 3)] for s in segs],
            "descartes": sorted(descartes, key=lambda d: d["ini"])}
    (out / "plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1), "utf-8")
    (out / "corte.words.json").write_text(json.dumps(corte, ensure_ascii=False, indent=1), "utf-8")

    L = [f"PLAN DE CORTE · {f_words.name}",
         f"Duración: {fmt(dur_orig)} → {fmt(t)}  ({100 * (1 - t / dur_orig):.0f} % recortado) · {len(segs)} tramos", "",
         "SE QUITA:"]
    L += [f"  [{fmt(d['ini'])}] {d['motivo']}: «{d['texto']}»" for d in plan["descartes"]] or ["  (nada, solo silencios)"]
    L += ["", "SE QUEDA (texto final):"]
    linea, t0 = [], None
    for w in corte:
        if t0 is None: t0 = w["start"]
        linea.append(w["word"].strip())
        if w["word"].strip()[-1:] in ".?!":
            L.append(f"  [{fmt(t0)}] " + " ".join(linea)); linea, t0 = [], None
    if linea: L.append(f"  [{fmt(t0)}] " + " ".join(linea))
    (out / "plan.txt").write_text("\n".join(L) + "\n", "utf-8")
    print("\n".join(L))


if __name__ == "__main__":
    main()
