"""Música en dos actos: pista de TENSIÓN hasta el segundo `corte`, y desde ahí la pista de MARCA entrando en un beat.

La tensión se alarga con un cruce suave si no alcanza. La marca arranca en el beat N (groove ya establecido).

Uso: .venv/bin/python herramientas/musica_dos_actos.py TENSION.wav MARCA.wav SALIDA.wav --corte 33.2 --dur 60 [--beat 16]
"""
import argparse, subprocess
import numpy as np, librosa


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("tension"); ap.add_argument("marca"); ap.add_argument("salida")
    ap.add_argument("--corte", type=float, required=True); ap.add_argument("--dur", type=float, required=True)
    ap.add_argument("--beat", type=int, default=16)
    a = ap.parse_args()

    dt = dur(a.tension)
    y, sr = librosa.load(a.marca, sr=None)
    _, b = librosa.beat.beat_track(y=y, sr=sr)
    bt = librosa.frames_to_time(b, sr=sr)
    desde = float(bt[min(a.beat, len(bt) - 1)])
    resto = a.dur - a.corte
    if dur(a.marca) - desde < resto:
        desde = max(0.0, float(bt[0]))  # si no alcanza, arranca desde el primer beat

    # tensión: si es corta, se encadena consigo misma con un cruce de 3 s
    t_in = "[0]aresample=44100,aformat=channel_layouts=stereo,asplit[t1][t2];[t1][t2]acrossfade=d=3[tl];" if dt < a.corte + 0.5 else "[0]aresample=44100,aformat=channel_layouts=stereo[tl];"
    fc = (t_in +
          # cada acto se normaliza por separado (una pista de piano no debe quedar 13 dB debajo del house)
          f"[tl]atrim=0:{a.corte:.3f},asetpts=PTS-STARTPTS,loudnorm=I=-21:TP=-2,aresample=44100,afade=t=out:st={a.corte - 0.35:.3f}:d=0.35[ta];"
          f"[1]aresample=44100,aformat=channel_layouts=stereo,atrim=start={desde:.4f},asetpts=PTS-STARTPTS,loudnorm=I=-19:TP=-2,aresample=44100,afade=t=in:d=0.02[mb];"
          f"[ta][mb]concat=n=2:v=0:a=1,apad,atrim=0:{a.dur}")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", a.tension, "-i", a.marca, "-filter_complex", fc, a.salida], check=True)
    print(f"tensión 0–{a.corte:.2f}s · marca desde beat {a.beat} ({desde:.2f}s del original) · total {dur(a.salida):.2f}s")


if __name__ == "__main__":
    main()
