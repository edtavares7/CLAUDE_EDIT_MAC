"""Prepara los medios de DEMOSTRACIÓN del arsenal con un video TUYO (tu cara, tu voz).
Sin esto el código funciona igual; solo hace falta para ver los catálogos (ARS-, FIR-, SUB-, SND-).

Uso:  .venv/bin/python herramientas/preparar_demo.py VIDEO [--inicio 5] [--voz-inicio 5] [--clips CARPETA]
  VIDEO        una grabación tuya hablando a cámara (vertical de preferencia, 30 s o más)
  --inicio     segundo donde empieza la toma de 12 s para los efectos con persona
  --voz-inicio segundo donde empieza la toma de 12 s con voz (subtítulos y sonido); por defecto = --inicio
  --clips      carpeta con otros videos para el muro de clips (si no, se cortan del mismo VIDEO)

Escribe en motion/remotion/public/arsenal/:
  toma.mp4, persona.webm, mascara.mp4, toma.track.json, voz_demo.mp4, voz_demo.track.json, clips/c01..c18.mp4
y en motion/remotion/src/Arsenal/: voz_demo.words.json, voz_demo.ricas.json
"""
import argparse, json, shutil, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from plataforma import PY, RAIZ, video  # noqa: E402

H = RAIZ / "herramientas"
PUB = RAIZ / "motion" / "remotion" / "public" / "arsenal"
SRC = RAIZ / "motion" / "remotion" / "src" / "Arsenal"
VERTICAL = "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1"


def correr(cmd):
    print("  →", " ".join(str(c) for c in cmd[1:3]), "…", flush=True)
    subprocess.run([str(c) for c in cmd], check=True)


def duracion(v):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(v)]).strip())


def cortar(src, ini, seg, dst, vf=VERTICAL, audio=False, cq=18):
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{ini:.2f}", "-i", str(src), "-t", f"{seg:.2f}", "-vf", vf, *video(cq), "-pix_fmt", "yuv420p"]
    cmd += ["-c:a", "aac", "-b:a", "192k", "-ar", "48000"] if audio else ["-an"]
    subprocess.run(cmd + [str(dst)], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--inicio", type=float, default=0.0)
    ap.add_argument("--voz-inicio", type=float, default=None)
    ap.add_argument("--clips", default=None)
    a = ap.parse_args()
    v = Path(a.video).resolve()
    if not v.exists():
        sys.exit(f"No existe {v}")
    dur = duracion(v)
    if dur < 12.5:
        sys.exit(f"El video dura {dur:.1f} s; hacen falta al menos 13 s.")
    ini = min(a.inicio, dur - 12.1)
    vini = min(a.voz_inicio if a.voz_inicio is not None else ini, dur - 12.1)
    PUB.mkdir(parents=True, exist_ok=True)
    (PUB / "clips").mkdir(exist_ok=True)

    print("1/6 Toma de 12 s (9:16, 30 fps)")
    cortar(v, ini, 12, PUB / "toma.mp4")
    print("2/6 Toma con voz de 12 s")
    cortar(v, vini, 12, PUB / "voz_demo.mp4", audio=True)

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        print("3/6 Recortar a la persona (RVM) — tarda unos minutos")
        correr([PY, H / "recortar.py", PUB / "toma.mp4", "--out", tmp, "--modelo", "mobilenetv3"])
        shutil.move(str(tmp / "toma_persona.webm"), PUB / "persona.webm")
        shutil.move(str(tmp / "toma_mascara.mp4"), PUB / "mascara.mp4")

        print("4/6 Seguir cara y manos (MediaPipe)")
        correr([PY, H / "seguir.py", PUB / "toma.mp4", "--out", PUB / "toma.track.json"])
        correr([PY, H / "seguir.py", PUB / "voz_demo.mp4", "--out", PUB / "voz_demo.track.json"])

        print("5/6 Transcribir la voz (Whisper) y marcar palabras")
        correr([PY, H / "transcribir.py", PUB / "voz_demo.mp4", "--out", tmp, "--idioma", "es"])
        palabras = json.loads((tmp / "voz_demo.words.json").read_text(encoding="utf-8"))
    (SRC / "voz_demo.words.json").write_text(json.dumps(palabras, ensure_ascii=False), encoding="utf-8")
    import palabras as PAL
    ricas = PAL.enriquecer([dict(p) for p in palabras], video=str(PUB / "voz_demo.mp4"))
    (SRC / "voz_demo.ricas.json").write_text(json.dumps(ricas, ensure_ascii=False), encoding="utf-8")

    print("6/6 Muro de 18 clips de 6 s")
    fuentes = []
    if a.clips:
        exts = {".mp4", ".mov", ".m4v", ".webm", ".mkv"}
        fuentes = sorted(p for p in Path(a.clips).iterdir() if p.suffix.lower() in exts)
    chico = "scale=360:640:force_original_aspect_ratio=increase,crop=360:640,fps=30,setsar=1"
    for i in range(18):
        if fuentes:
            f = fuentes[i % len(fuentes)]
            d = duracion(f)
            t0 = 0.0 if d <= 6.5 else ((i // len(fuentes)) * 7.0) % max(0.1, d - 6.1)
        else:
            f, d = v, dur
            t0 = (i * (d - 6.1) / 17) if d > 6.5 else 0.0
        cortar(f, t0, 6, PUB / "clips" / f"c{i + 1:02d}.mp4", vf=chico, cq=24)
    print(f"\nListo. Demos en {PUB}\nAhora puedes abrir Remotion Studio y ver ARS-Catalogo, FIR-Catalogo, SUB-Catalogo, SND-Catalogo.")


if __name__ == "__main__":
    main()
