"""Genera locución frase por frase (edge-tts) + tiempos por palabra (Whisper) para sincronizar animación.

Entrada: JSON  {"voz": "es-MX-JorgeNeural", "rate": "+15%", "lineas": [{"id": "l1", "texto": "...", "rate": "+10%"?, "pitch": "-2Hz"?}]}
Salida en --out: <id>.mp3 por línea + lineas.json con {id, texto, archivo, dur, words[]} (tiempos relativos a la línea)

Uso: .venv/bin/python herramientas/voz_lineas.py guion.json --out carpeta
"""
import argparse, asyncio, json, subprocess, sys, os, glob
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]


async def tts(texto, voz, rate, pitch, destino):
    import edge_tts
    for intento in range(4):  # el servicio a veces falla de forma pasajera
        try:
            await edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch).save(str(destino))
            return
        except Exception:
            if intento == 3:
                raise
            await asyncio.sleep(2 + intento * 2)


def recortar_silencio(f, pausa_max=None):
    """Quita silencio al inicio/fin. Con pausa_max (s), además acorta las pausas internas más largas que eso."""
    tmp = f.with_name(f.stem + "_t.mp3")
    interno = (f"silenceremove=stop_periods=-1:stop_duration={pausa_max}:stop_threshold=-42dB:stop_silence={pausa_max},"
               if pausa_max else "")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(f), "-af",
                    interno +
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse",
                    "-b:a", "192k", str(tmp)], check=True)
    tmp.replace(f)


def duracion(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", str(f)]).strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("guion"); ap.add_argument("--out", required=True)
    a = ap.parse_args()
    g = json.loads(Path(a.guion).read_text("utf-8"))
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)

    for d in glob.glob(str(Path(sys.prefix) / "Lib/site-packages/nvidia/*/bin")):
        os.add_dll_directory(d); os.environ["PATH"] = d + os.pathsep + os.environ["PATH"]
    from faster_whisper import WhisperModel
    modelo_dir = RAIZ / "herramientas/modelos/whisper-large-v3-turbo"
    from plataforma import whisper_dispositivo
    dev, ct = whisper_dispositivo()
    try:
        m = WhisperModel(str(modelo_dir), device=dev, compute_type=ct)
    except Exception:
        m = WhisperModel(str(modelo_dir), device="cpu", compute_type="int8")

    res, total = [], 0.0
    for l in g["lineas"]:
        f = out / f"{l['id']}.mp3"
        asyncio.run(tts(l["texto"], l.get("voz", g["voz"]), l.get("rate", g.get("rate", "+0%")),
                        l.get("pitch", g.get("pitch", "+0Hz")), f))
        recortar_silencio(f, l.get("pausa_max", g.get("pausa_max")))
        segs, _ = m.transcribe(str(f), language=g.get("idioma", "es"), word_timestamps=True)
        words = [{"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)}
                 for s in segs for w in (s.words or [])]
        d = duracion(f); total += d
        res.append({"id": l["id"], "texto": l["texto"], "archivo": f.name, "dur": round(d, 3), "words": words})
        print(f"{l['id']:>4} {d:5.2f}s  {l['texto']}")
    (out / "lineas.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), "utf-8")
    print(f"Voz total (sin pausas): {total:.2f}s")


if __name__ == "__main__":
    main()
