"""Extiende una pista con ritmo a la duración que necesites, cortando y cruzando EN EL BEAT (sin tropiezos).

Uso: .venv/bin/python herramientas/extender_musica.py ENTRADA.wav SALIDA.wav --seg 46
"""
import argparse, subprocess
import numpy as np, librosa


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada"); ap.add_argument("salida"); ap.add_argument("--seg", type=float, required=True)
    a = ap.parse_args()
    y, sr = librosa.load(a.entrada, sr=None)
    dur = len(y) / sr
    _, b = librosa.beat.beat_track(y=y, sr=sr)
    bt = librosa.frames_to_time(b, sr=sr)
    paso = float(np.median(np.diff(bt)))
    xf = 4  # cruce de 4 beats (1 compás)
    # fin del tramo A: último beat dejando 1 s de margen; inicio B: beat a múltiplo de compás antes
    i = int(np.searchsorted(bt, dur - 1.0)) - 1
    falta = a.seg - bt[i]
    mejor = None
    for j in range(i - 4, 0, -4):  # mismo lugar dentro del compás
        largo = bt[i] + (dur - 0.3 - bt[j - xf if j - xf >= 0 else 0]) - 0
        if bt[i] + (dur - 0.3 - bt[j]) >= a.seg + 0.5:
            mejor = j
            break
    if mejor is None:
        raise SystemExit("La pista es muy corta para extenderla en un solo cruce.")
    j = mejor
    d = xf * paso
    a_fin = bt[i] + d / 2      # A sigue sonando hasta medio cruce después del beat i
    b_ini = bt[j] - d / 2      # B entra medio cruce antes del beat j  → los beats i y j coinciden
    fc = (f"[0]atrim=0:{a_fin:.4f},asetpts=PTS-STARTPTS[a];"
          f"[0]atrim=start={b_ini:.4f},asetpts=PTS-STARTPTS[b];"
          f"[a][b]acrossfade=d={d:.4f}:c1=qsin:c2=qsin,atrim=0:{a.seg}")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", a.entrada, "-filter_complex", fc, a.salida], check=True)
    print(f"beat {paso:.3f}s · corte en beat {i} ({bt[i]:.2f}s) → retoma en beat {j} ({bt[j]:.2f}s) · {a.seg}s")


if __name__ == "__main__":
    main()
