"""Transcribe un video/audio con faster-whisper (GPU si hay) con tiempos por palabra.

Salidas (junto a --out, por defecto 10_TRABAJO/<nombre>/):
  <nombre>.words.json     lista de palabras {word,start,end,prob}
  <nombre>.srt / .vtt     subtítulos clásicos por frase
  <nombre>.captions.json  formato @remotion/captions (Caption[]) para Remotion
  <nombre>.txt            texto plano con marcas de tiempo por segmento (para elegir cortes)

Uso:
  python herramientas/transcribir.py VIDEO [--modelo large-v3-turbo] [--idioma es] [--out DIR]
"""
import argparse, json, os, sys, glob
from pathlib import Path
from plataforma import whisper_dispositivo

RAIZ = Path(__file__).resolve().parents[1]


def _registrar_dlls_cuda():
    # faster-whisper (ctranslate2) necesita cublas/cudnn de los paquetes nvidia-* en Windows
    base = Path(sys.prefix) / "Lib" / "site-packages" / "nvidia"
    for d in glob.glob(str(base / "*" / "bin")):
        try:
            os.add_dll_directory(d)
            os.environ["PATH"] = d + os.pathsep + os.environ["PATH"]
        except Exception:
            pass


def ts(t, sep=","):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d}{sep}{int(round((s % 1) * 1000)):03d}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada")
    ap.add_argument("--modelo", default="large-v3-turbo")
    ap.add_argument("--idioma", default=None, help="es, en... (vacío = autodetectar)")
    ap.add_argument("--out", default=None)
    ap.add_argument("--cpu", action="store_true")
    a = ap.parse_args()

    _registrar_dlls_cuda()
    os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    from faster_whisper import WhisperModel
    from faster_whisper.utils import _MODELS
    from huggingface_hub import snapshot_download

    def local(nombre):
        # Windows sin modo desarrollador no permite symlinks del caché de HF: bajamos a una carpeta normal
        if Path(nombre).exists() or nombre not in _MODELS:
            return nombre
        destino = RAIZ / "herramientas" / "modelos" / f"whisper-{nombre}"
        if not (destino / "model.bin").exists():
            print(f"Descargando modelo {nombre} (solo la primera vez)...")
            snapshot_download(_MODELS[nombre], local_dir=str(destino))
        return str(destino)

    src = Path(a.entrada).resolve()
    out = Path(a.out) if a.out else RAIZ / "10_TRABAJO" / src.stem
    out.mkdir(parents=True, exist_ok=True)

    modelo = None
    if not a.cpu and whisper_dispositivo()[0] == "cuda":
        try:
            modelo = WhisperModel(local(a.modelo), device="cuda", compute_type="int8_float16")
            print(f"[GPU] modelo {a.modelo}")
        except Exception as e:
            print(f"[aviso] GPU no disponible ({e}); uso CPU")
    if modelo is None:   # Mac (chip M) o sin NVIDIA: mismo modelo en CPU, int8
        modelo = WhisperModel(local(a.modelo), device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4)
        print(f"[CPU] modelo {a.modelo}")

    segs, info = modelo.transcribe(str(src), language=a.idioma, word_timestamps=True,
                                   vad_filter=True, beam_size=5)
    print(f"idioma: {info.language} ({info.language_probability:.2f}) · duración {info.duration:.1f}s")

    palabras, frases = [], []
    for s in segs:
        frases.append({"start": s.start, "end": s.end, "text": s.text.strip()})
        for w in (s.words or []):
            palabras.append({"word": w.word.strip(), "start": round(w.start, 3),
                             "end": round(w.end, 3), "prob": round(w.probability, 3)})
        print(f"[{ts(s.start, '.')}] {s.text.strip()}")

    n = src.stem
    (out / f"{n}.words.json").write_text(json.dumps(palabras, ensure_ascii=False, indent=1), "utf-8")
    (out / f"{n}.srt").write_text("".join(
        f"{i}\n{ts(f['start'])} --> {ts(f['end'])}\n{f['text']}\n\n" for i, f in enumerate(frases, 1)), "utf-8")
    (out / f"{n}.vtt").write_text("WEBVTT\n\n" + "".join(
        f"{ts(f['start'], '.')} --> {ts(f['end'], '.')}\n{f['text']}\n\n" for f in frases), "utf-8")
    (out / f"{n}.txt").write_text("\n".join(
        f"[{ts(f['start'], '.')} - {ts(f['end'], '.')}] {f['text']}" for f in frases), "utf-8")
    captions = [{"text": (" " if i else "") + p["word"], "startMs": int(p["start"] * 1000),
                 "endMs": int(p["end"] * 1000), "timestampMs": int((p["start"] + p["end"]) * 500),
                 "confidence": p["prob"]} for i, p in enumerate(palabras)]
    (out / f"{n}.captions.json").write_text(json.dumps(captions, ensure_ascii=False, indent=1), "utf-8")
    print(f"\nListo → {out}")


if __name__ == "__main__":
    main()
