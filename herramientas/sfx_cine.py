"""Sintetiza efectos de sonido de cine (sin licencias de terceros):

- shepard.wav : tono Shepard ascendente (ilusión de subir sin fin → tensión creciente, recurso de Nolan)
- braam.wav   : golpe de metales graves tipo tráiler ("BRAAAM")
- vibra.wav   : vibración de teléfono sobre mesa (2 pulsos)
- subdrop.wav : caída de sub-bajo para cortes a negro

Uso: .venv/bin/python herramientas/sfx_cine.py CARPETA [--shepard-seg 12]
"""
import argparse
from pathlib import Path
import numpy as np
import scipy.io.wavfile as wav
from scipy.signal import butter, sosfilt

SR = 44100


def guardar(f, x, pico=0.9):
    x = x / (np.abs(x).max() + 1e-9) * pico
    wav.write(f, SR, (x * 32767).astype(np.int16))


def shepard(seg):
    t = np.arange(int(seg * SR)) / SR
    base, octs = 55.0, 7
    x = np.zeros_like(t)
    ciclo = seg  # una octava completa durante todo el tramo
    for k in range(octs):
        pos = (k + t / ciclo) % octs  # posición en octavas (sube continuamente)
        f = base * 2 ** pos
        amp = np.exp(-0.5 * ((pos - octs / 2) / 1.3) ** 2)  # campana: entra por abajo, sale por arriba
        fase = 2 * np.pi * np.cumsum(f) / SR
        x += amp * (np.sin(fase) + 0.25 * np.sin(2 * fase))
    x *= np.linspace(0.25, 1.0, len(t)) ** 1.5  # crescendo
    x *= np.minimum(1, t / 0.5)
    return x


def braam(seg=3.2):
    t = np.arange(int(seg * SR)) / SR
    f0 = 49.0  # G1
    x = np.zeros_like(t)
    for det in (-0.6, 0, 0.5, 1.0):
        for h in (1, 2):
            ph = 2 * np.pi * f0 * h * (1 + det / 100) * t
            x += (2 * ((ph / (2 * np.pi)) % 1) - 1) / h  # diente de sierra
    sos = butter(2, 900, "lp", fs=SR, output="sos")
    x = sosfilt(sos, x)
    x = np.tanh(x * 1.8)  # saturación de metales
    env = np.minimum(1, t / 0.06) * np.exp(-t * 0.9)
    sub = np.sin(2 * np.pi * 41 * t) * np.exp(-t * 1.6)
    return x * env + 0.8 * sub


def vibra():
    t = np.arange(int(1.4 * SR)) / SR
    pulso = ((t % 0.7) < 0.42).astype(float)
    zumb = np.sign(np.sin(2 * np.pi * 165 * t)) * 0.6 + np.sin(2 * np.pi * 330 * t) * 0.4
    sos = butter(2, [120, 1800], "bp", fs=SR, output="sos")
    ruido = sosfilt(sos, np.random.default_rng(1).normal(size=len(t))) * 0.3
    return (zumb + ruido) * pulso * (0.6 + 0.4 * np.sin(2 * np.pi * 25 * t))


def subdrop(seg=1.6):
    t = np.arange(int(seg * SR)) / SR
    f = 90 * np.exp(-t * 2.2) + 28
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.8)


def latido():
    """Un latido (lub-dub) grave. Se repite desde el editor acelerando el ritmo."""
    t = np.arange(int(0.6 * SR)) / SR
    def golpe(t0, f, a):
        tt = np.clip(t - t0, 0, None)
        return a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 18) * (t >= t0)
    x = golpe(0, 55, 1.0) + golpe(0.16, 48, 0.7)
    sos = butter(2, 160, "lp", fs=SR, output="sos")
    return sosfilt(sos, x)


def impresora(seg=1.0):
    """Cabezal de impresora térmica de etiquetas: zumbido con pasos rápidos."""
    t = np.arange(int(seg * SR)) / SR
    pasos = (np.sin(2 * np.pi * 38 * t) > 0).astype(float)
    tono = np.sin(2 * np.pi * 820 * t) * 0.5 + np.sign(np.sin(2 * np.pi * 410 * t)) * 0.25
    sos = butter(2, [300, 4000], "bp", fs=SR, output="sos")
    ruido = sosfilt(sos, np.random.default_rng(2).normal(size=len(t))) * 0.35
    env = np.minimum(1, t / 0.03) * np.minimum(1, (seg - t) / 0.05)
    return (tono * pasos + ruido) * env


def clack():
    """Ficha de dominó de madera golpeando a otra."""
    t = np.arange(int(0.35 * SR)) / SR
    sos = butter(2, [900, 3200], "bp", fs=SR, output="sos")
    ruido = sosfilt(sos, np.random.default_rng(3).normal(size=len(t)))
    cuerpo = np.sin(2 * np.pi * 420 * t) * 0.6 + np.sin(2 * np.pi * 1150 * t) * 0.3
    return (ruido * 0.7 + cuerpo) * np.exp(-t * 38)


def timbre():
    """Timbre de llamada entrante (dos ráfagas)."""
    t = np.arange(int(2.0 * SR)) / SR
    on = (((t % 1.0) < 0.4) | (((t % 1.0) > 0.5) & ((t % 1.0) < 0.9))).astype(float) * (t < 2.0)
    x = (np.sin(2 * np.pi * 880 * t) + 0.6 * np.sin(2 * np.pi * 1320 * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 20 * t))
    return x * on


def tono_marcado():
    """Tono de llamada saliente (425 Hz, 1 s on / 2 s off ×2)."""
    t = np.arange(int(4.2 * SR)) / SR
    on = ((t % 3.0) < 1.0).astype(float)
    return np.sin(2 * np.pi * 425 * t) * on * 0.6


def beep():
    t = np.arange(int(0.6 * SR)) / SR
    return np.sin(2 * np.pi * 1000 * t) * np.minimum(1, t / 0.01) * np.minimum(1, (0.6 - t) / 0.02)


def papel():
    """Etiqueta despegándose (rasgado suave)."""
    t = np.arange(int(0.5 * SR)) / SR
    sos = butter(2, [1500, 7000], "bp", fs=SR, output="sos")
    r = sosfilt(sos, np.random.default_rng(4).normal(size=len(t)))
    env = np.minimum(1, t / 0.05) * np.exp(-t * 6) * (0.6 + 0.4 * np.sin(2 * np.pi * 45 * t))
    return r * env


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out"); ap.add_argument("--shepard-seg", type=float, default=12)
    a = ap.parse_args()
    o = Path(a.out); o.mkdir(parents=True, exist_ok=True)
    guardar(o / "shepard.wav", shepard(a.shepard_seg), 0.8)
    guardar(o / "braam.wav", braam())
    guardar(o / "vibra.wav", vibra(), 0.7)
    guardar(o / "subdrop.wav", subdrop())
    guardar(o / "latido.wav", latido())
    guardar(o / "impresora.wav", impresora(), 0.5)
    guardar(o / "clack.wav", clack(), 0.9)
    guardar(o / "timbre.wav", timbre(), 0.6)
    guardar(o / "marcado.wav", tono_marcado(), 0.5)
    guardar(o / "beep.wav", beep(), 0.5)
    guardar(o / "papel.wav", papel(), 0.7)
    print("listo:", [p.name for p in o.glob("*.wav")])


if __name__ == "__main__":
    main()
