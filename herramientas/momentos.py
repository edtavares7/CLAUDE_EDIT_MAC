"""MOMENTOS — encuentra los mejores tramos de un video largo para cortos (reels) y medianos, con un PUNTAJE explicable.

Señales por frase:
  · lo que se dice: ganchos (preguntas, números, "nadie te dice", "error", "si eres…", palabras del proyecto), remates
    ("por eso", "la clave", "así que"), frases que empiezan a media idea (penaliza).
  · cómo se dice: energía de la voz (volumen relativo), velocidad, silencio antes (pausa dramática).
  · la cara (opcional, --cara): expresividad con MediaPipe (boca abierta, cejas arriba, sonrisa, ojos muy abiertos).
Arma ventanas de frases completas dentro de la duración pedida, las califica y elige las mejores sin que se encimen.

Uso:  .venv/bin/python herramientas/momentos.py VIDEO --out CARPETA [--cara] [--marca marca/estilo.json]
       [--cortos 6 --corto 20-60] [--medios 2 --medio 90-240]
Sale: CARPETA/momentos.json y momentos.txt (para leer y decidir), con el porqué de cada puntaje.
"""
import argparse, json, re, subprocess, sys
from pathlib import Path
import numpy as np

H = Path(__file__).resolve().parent
from plataforma import PY

GANCHOS = [  # (regex, peso, etiqueta)
    (r"¿", 1.0, "pregunta"), (r"\b\d[\d,.]*\b|\b(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|cien|mil|millones?)\b", 0.8, "número"),
    (r"\bnadie\b|\bnunca\b|\bjamás\b", 1.0, "absoluto"), (r"\bsecreto\b|\btruco\b|\bclave\b|\bla verdad\b", 1.0, "revelación"),
    (r"\berror(es)?\b|\bproblema\b|\bpierdes?\b|\bperder\b|\bmiedo\b", 0.9, "dolor"),
    (r"\bdeja de\b|\bno hagas\b|\bdebes\b|\bnecesitas\b|\btienes que\b", 0.8, "orden"),
    (r"\bsi eres\b|\bsi tienes\b|\bsi quieres\b|\bimagina\b", 1.0, "te habla a ti"),
    (r"\bdinero\b|\bventas?\b|\bclientes?\b|\bganar\b|\bfactura\b|\bprecio\b|\bgratis\b", 0.6, "dinero"),
    (r"\bdescubr[ií]\b|\baprend[ií]\b|\bme di cuenta\b|\bcuando yo\b", 0.8, "historia"),
    (r"\bgaranti[zc]o\b|\bte prometo\b|\bincre[ií]ble\b|\bno vas a creer\b", 0.7, "promesa"),
]
REMATES = [r"\bpor eso\b", r"\bas[ií] que\b", r"\bla clave\b", r"\by eso es\b", r"\bal final\b", r"\bentonces\b.*\.$", r"\bes todo\b", r"\bpunto\b", r"\bgaranti"]
ORDENES = re.compile(r"aqu[ií] (elimina|corta|quita)|corta aqu[ií]|otra vez|de nuevo|repito|esto no va|b[oó]rralo", re.I)
CONECTORES = re.compile(r"^(y|pero|entonces|porque|o sea|osea|además|también|que|ya que|así que)\b", re.I)


def correr(c):
    subprocess.run([str(x) for x in c], check=True)


def palabras_de(video, out):
    trans = out / "transcripcion"; f = trans / f"{video.stem}.words.json"
    if not f.exists():
        print("Transcribiendo…"); correr([PY, H / "transcribir.py", video, "--idioma", "es", "--out", trans])
    return json.loads(f.read_text("utf-8"))


def energia(video, dur):
    """dB RMS cada 0.05 s (voz)."""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vn", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    n = 800; k = len(x) // n
    rms = np.sqrt((x[: k * n].reshape(k, n) ** 2).mean(axis=1) + 1e-9)
    return 20 * np.log10(rms + 1e-9)


def expresividad(video, cada_s=0.33):
    """Expresividad facial (0–1) cada `cada_s` segundos con MediaPipe (blendshapes)."""
    import cv2, mediapipe as mp
    from mediapipe.tasks import python as mpt
    from mediapipe.tasks.python import vision
    det = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(
        base_options=mpt.BaseOptions(model_asset_path=str(H / "modelos" / "mediapipe" / "face_landmarker.task")),
        running_mode=vision.RunningMode.VIDEO, num_faces=1, output_face_blendshapes=True))
    cap = cv2.VideoCapture(str(video)); fps = cap.get(cv2.CAP_PROP_FPS) or 30; paso = max(1, round(fps * cada_s))
    W = cap.get(cv2.CAP_PROP_FRAME_WIDTH); esc = min(1, 640 / max(W, 1)); out = []; i = 0
    while True:
        ok = cap.grab()
        if not ok: break
        if i % paso == 0:
            _, fr = cap.retrieve(); fr = cv2.resize(fr, None, fx=esc, fy=esc)
            r = det.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)), int(i * 1000 / fps))
            v = 0.0
            if r.face_blendshapes:
                b = {c.category_name: c.score for c in r.face_blendshapes[0]}
                v = 0.35 * b.get("jawOpen", 0) + 0.25 * b.get("browInnerUp", 0) + 0.2 * (b.get("mouthSmileLeft", 0) + b.get("mouthSmileRight", 0)) / 2 + 0.2 * (b.get("eyeWideLeft", 0) + b.get("eyeWideRight", 0)) / 2
            out.append((i / fps, v))
        i += 1
    return out


def frases_de(pal):
    out, cur = [], []
    for i, w in enumerate(pal):
        cur.append(w); sig = pal[i + 1] if i + 1 < len(pal) else None
        if w["word"].strip()[-1:] in ".?!" or not sig or sig["start"] - w["end"] > 0.7:
            out.append({"ini": cur[0]["start"], "fin": cur[-1]["end"], "txt": " ".join(x["word"].strip() for x in cur), "n": len(cur)}); cur = []
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("--out", required=True); ap.add_argument("--cara", action="store_true")
    ap.add_argument("--marca"); ap.add_argument("--cortos", type=int); ap.add_argument("--medios", type=int)
    ap.add_argument("--corto"); ap.add_argument("--medio")
    a = ap.parse_args()
    video = Path(a.video).resolve(); out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    cfg = {"cortos": {"cantidad": 6, "min": 20, "max": 60}, "medios": {"cantidad": 2, "min": 90, "max": 240}, "ganchos_extra": []}
    if a.marca and Path(a.marca).exists():
        f = json.loads(Path(a.marca).read_text("utf-8-sig")).get("fabrica", {})
        for k in ("cortos", "medios"): cfg[k].update(f.get(k, {}))
        cfg["ganchos_extra"] = f.get("ganchos_extra", [])
    if a.cortos is not None: cfg["cortos"]["cantidad"] = a.cortos
    if a.medios is not None: cfg["medios"]["cantidad"] = a.medios
    for k, v in (("cortos", a.corto), ("medios", a.medio)):
        if v: lo, hi = v.split("-"); cfg[k]["min"], cfg[k]["max"] = float(lo), float(hi)
    ganchos = GANCHOS + [(re.escape(g.lower()), 1.0, "del proyecto") for g in cfg["ganchos_extra"]]

    pal = palabras_de(video, out)
    dur = pal[-1]["end"] if pal else 0
    fr = frases_de(pal)
    db = energia(video, dur); db_voz = np.percentile(db, 60); db_sd = np.std(db[db > db_voz - 20]) + 1e-6
    caras = expresividad(video) if a.cara else []
    for i, f in enumerate(fr):
        t = f["txt"].lower()
        hits = [(p, et) for r, p, et in ganchos if re.search(r, t)]
        f["gancho"] = min(1.0, sum(p for p, _ in hits) / 1.6); f["etiquetas"] = sorted({et for _, et in hits})
        f["remate"] = 1.0 if any(re.search(r, t) for r in REMATES) or (f["n"] <= 9 and t.endswith(".")) else 0.0
        f["conector"] = bool(CONECTORES.match(t)); f["orden"] = bool(ORDENES.search(t))
        if f["orden"]: f["remate"] = 0.0; f["gancho"] = 0.0
        seg = db[int(f["ini"] / 0.05): max(int(f["ini"] / 0.05) + 1, int(f["fin"] / 0.05))]
        f["energia"] = float(np.clip((np.percentile(seg, 80) - db_voz) / db_sd / 2 + 0.5, 0, 1)) if len(seg) else 0.5
        f["pausa"] = round(f["ini"] - fr[i - 1]["fin"], 2) if i else 1.0
        f["velocidad"] = f["n"] / max(0.3, f["fin"] - f["ini"])
        ex = [v for t_, v in caras if f["ini"] <= t_ <= f["fin"]]
        f["cara"] = float(max(ex)) if ex else None
    vel = np.array([f["velocidad"] for f in fr]); vm, vs = vel.mean(), vel.std() + 1e-6

    def calificar(i, j):
        A, Z = fr[i], fr[j]; seg = fr[i: j + 1]; d = Z["fin"] - A["ini"]
        por = {}
        por["gancho inicial"] = 0.30 * max(A["gancho"], 0.7 * fr[i + 1]["gancho"] if i + 1 <= j else 0)
        por["pausa antes"] = 0.06 * min(1, A["pausa"] / 0.8)
        por["energía"] = 0.16 * float(np.mean([f["energia"] for f in seg]))
        por["ritmo"] = 0.06 * float(np.clip(0.5 + np.mean([(f["velocidad"] - vm) / vs for f in seg]) / 3, 0, 1))
        caras_seg = [f["cara"] for f in seg if f["cara"] is not None]
        por["expresión"] = 0.12 * min(1, max(caras_seg) * 2.2) if caras_seg else 0.06
        por["remate final"] = 0.14 * Z["remate"]
        por["densidad de ganchos"] = 0.16 * min(1, sum(f["gancho"] for f in seg) / max(1, len(seg)) * 1.8)
        castigos = {}
        if A["conector"]: castigos["empieza a media idea"] = -0.15
        if Z["orden"] or A["orden"]: castigos["orden al editor en el borde"] = -0.25
        if Z["txt"].strip().endswith("?"): castigos["termina con pregunta sin respuesta"] = -0.12
        total = sum(por.values()) + sum(castigos.values())
        return round(max(0, total) * 100, 1), d, {**por, **castigos}

    resultado = {"video": str(video), "duracion": round(dur, 2), "frases": len(fr), "con_cara": a.cara, "momentos": []}
    for tipo in ("cortos", "medios"):
        c = cfg[tipo]; cands = []
        if c["cantidad"] <= 0: continue
        for i in range(len(fr)):
            for j in range(i, len(fr)):
                d = fr[j]["fin"] - fr[i]["ini"]
                if d > c["max"]: break
                if d >= c["min"]:
                    p, d, por = calificar(i, j); cands.append((p, i, j, d, por))
        cands.sort(key=lambda x: -x[0]); elegidos = []
        for p, i, j, d, por in cands:
            a_, b_ = fr[i]["ini"], fr[j]["fin"]
            if all(min(b_, e["fin"]) - max(a_, e["inicio"]) < 0.3 * min(d, e["fin"] - e["inicio"]) for e in elegidos):
                elegidos.append({"tipo": tipo[:-1], "inicio": round(max(0, a_ - 0.15), 2), "fin": round(b_ + 0.25, 2), "dur": round(d, 1), "puntaje": p,
                                 "gancho": fr[i]["txt"], "cierre": fr[j]["txt"], "etiquetas": sorted({e for f in fr[i:j + 1] for e in f["etiquetas"]}),
                                 "por_que": {k: round(v * 100, 1) for k, v in por.items() if abs(v) > 0.005}})
            if len(elegidos) >= c["cantidad"]: break
        resultado["momentos"] += sorted(elegidos, key=lambda e: -e["puntaje"])
    (out / "momentos.json").write_text(json.dumps(resultado, ensure_ascii=False, indent=1), "utf-8")
    L = [f"MOMENTOS · {video.name} · {dur / 60:.1f} min · {len(fr)} frases" + (" · con análisis de cara" if a.cara else ""), ""]
    for n, m in enumerate(resultado["momentos"], 1):
        mm = lambda s: f"{int(s // 60):02d}:{s % 60:04.1f}"
        L += [f"#{n:02d} [{m['tipo'].upper()}] {mm(m['inicio'])}–{mm(m['fin'])} ({m['dur']} s) · puntaje {m['puntaje']}",
              f"    GANCHO: {m['gancho'][:140]}", f"    CIERRE: {m['cierre'][:140]}",
              f"    señales: {', '.join(m['etiquetas']) or '—'} · " + ", ".join(f"{k} {v:+.0f}" for k, v in m["por_que"].items()), ""]
    (out / "momentos.txt").write_text("\n".join(L), "utf-8")
    print("\n".join(L[:40]))


if __name__ == "__main__":
    main()
