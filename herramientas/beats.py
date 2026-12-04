"""Detecta los golpes (beats) de una pista y los guarda en JSON para cortar al ritmo en Remotion.
Uso: .venv/bin/python herramientas\beats.py PISTA.wav SALIDA.json
Salida: {"bpm": n, "beats": [segundos desde el inicio de la pista]}"""
import json, sys
import librosa, numpy as np
y, sr = librosa.load(sys.argv[1], sr=None, mono=True)
tempo, b = librosa.beat.beat_track(y=y, sr=sr)
t = librosa.frames_to_time(b, sr=sr)
json.dump({"bpm": round(float(np.atleast_1d(tempo)[0]), 1), "beats": [round(float(x), 3) for x in t]}, open(sys.argv[2], "w"), indent=1)
print(sys.argv[2], round(float(np.atleast_1d(tempo)[0]), 1), "bpm,", len(t), "golpes")
