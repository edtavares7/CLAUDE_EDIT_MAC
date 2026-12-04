"""Sintetiza 12 efectos de sonido nuevos (sin licencias de terceros), 2026-11-26, para la serie de contenido orgánico y cualquier video.

zoomin      : barrido que sube (acompaña zoom hacia adentro / crash zoom)
zoomout     : barrido que baja (zoom hacia afuera)
swipe       : deslizamiento corto de interfaz (tarjetas, pantallas)
obturador   : obturador de cámara (foto, congelado)
kaching     : caja registradora (dinero, ahorro, precio)
tapestop    : cinta que se frena (parar la historia, error)
scratch     : rayón de disco (giro, "un momento…")
bajo808     : golpe 808 con caída de tono (drop, revelación)
tartamudeo  : glitch tartamudo digital (falla, error)
platillo_rev: platillo en reversa (sube hacia un golpe)
boom        : boom de cine con cola larga (título, impacto)
burbuja     : pop de burbuja (aparición de elementos)

Uso: .venv/bin/python herramientas/sfx_nuevos.py CARPETA
"""
import argparse
from pathlib import Path
import numpy as np
import scipy.io.wavfile as wav
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
rng = np.random.default_rng(7)


def guardar(f, x, pico=0.9):
    x = np.asarray(x, dtype=np.float64)
    x = x / (np.abs(x).max() + 1e-9) * pico
    n = int(0.004 * SR)
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    wav.write(f, SR, (x * 32767).astype(np.int16))


def t_(seg):
    return np.arange(int(seg * SR)) / SR


def banda(x, lo, hi, orden=4):
    return sosfilt(butter(orden, [lo, hi], btype="band", fs=SR, output="sos"), x)


def pasa_bajos(x, fc, orden=4):
    return sosfilt(butter(orden, fc, btype="low", fs=SR, output="sos"), x)


def pasa_altos(x, fc, orden=4):
    return sosfilt(butter(orden, fc, btype="high", fs=SR, output="sos"), x)


def barrido_ruido(seg, f0, f1, ancho=0.35, pasos=60):
    """Ruido filtrado por una banda que se mueve de f0 a f1 (por bloques con traslape)."""
    n = int(seg * SR)
    ruido = rng.standard_normal(n + SR)
    out = np.zeros(n)
    blk = n // pasos
    ventana = np.hanning(blk * 2)
    for i in range(pasos):
        fc = f0 * (f1 / f0) ** (i / (pasos - 1))
        seg_r = banda(ruido[i * blk: i * blk + blk * 2 + 2000], fc * (1 - ancho), min(fc * (1 + ancho), SR / 2 - 100))[1000: 1000 + blk * 2]
        a, b = i * blk, min(n, i * blk + blk * 2)
        out[a:b] += (seg_r[: b - a] * ventana[: b - a])
    return out


def reverb(x, seg=1.6, mezcla=0.35):
    ir = rng.standard_normal(int(seg * SR)) * np.exp(-np.linspace(0, 7, int(seg * SR)))
    ir = pasa_bajos(ir, 6000)
    h = fftconvolve(x, ir)[: len(x) + len(ir) - 1]
    h /= np.abs(h).max() + 1e-9
    seco = np.concatenate([x / (np.abs(x).max() + 1e-9), np.zeros(len(h) - len(x))])
    return seco * (1 - mezcla) + h * mezcla


def zoomin(seg=0.75):
    t = t_(seg)
    env = (t / seg) ** 1.8
    ruido = barrido_ruido(seg, 300, 6000) * env
    f = 180 * (1800 / 180) ** (t / seg) ** 2
    tono = np.sin(2 * np.pi * np.cumsum(f) / SR) * env * 0.35
    return ruido + tono


def zoomout(seg=0.75):
    return zoomin(seg)[::-1].copy()


def swipe(seg=0.28):
    t = t_(seg)
    env = np.sin(np.pi * t / seg) ** 2
    return barrido_ruido(seg, 1200, 5000, 0.5, 30) * env


def obturador():
    def clic(dur, fc, dec):
        t = t_(dur)
        return banda(rng.standard_normal(len(t)), fc * 0.6, fc * 1.6) * np.exp(-t * dec) + 0.4 * np.sin(2 * np.pi * fc * 0.25 * t) * np.exp(-t * dec * 1.5)
    x = np.zeros(int(0.32 * SR))
    a = clic(0.06, 3200, 90); x[: len(a)] += a
    b = clic(0.08, 2200, 60); i = int(0.11 * SR); x[i: i + len(b)] += b * 0.8
    c = pasa_altos(rng.standard_normal(int(0.1 * SR)), 4000) * np.exp(-t_(0.1) * 40) * 0.25; x[i: i + len(c)] += c
    return x


def kaching():
    seg = 1.3
    t = t_(seg)
    x = np.zeros_like(t)
    for f, a, d in [(2093, 1.0, 3.2), (3136, 0.7, 4.0), (4186, 0.5, 5.0), (5274, 0.35, 6.5), (2637, 0.6, 3.6)]:
        x += a * np.sin(2 * np.pi * f * t) * np.exp(-t * d)
    ini = int(0.09 * SR)
    x = np.concatenate([np.zeros(ini), x[:-ini]])
    clack = banda(rng.standard_normal(int(0.12 * SR)), 300, 2500) * np.exp(-t_(0.12) * 45)
    x[: len(clack)] += clack * 1.6
    cajon = pasa_bajos(rng.standard_normal(int(0.35 * SR)), 900) * np.exp(-t_(0.35) * 9) * 0.6
    j = int(0.18 * SR); x[j: j + len(cajon)] += cajon
    return x


def tapestop(seg=0.9):
    t = t_(seg)
    vel = (1 - t / seg) ** 1.6
    fase = 2 * np.pi * np.cumsum(vel) / SR
    x = 0
    for f, a in [(110, 1.0), (165, 0.6), (220, 0.5), (330, 0.3)]:
        x = x + a * (2 * ((f * fase / (2 * np.pi)) % 1) - 1)
    x = pasa_bajos(x, 2500) * np.minimum(1, (1 - t / seg) * 4)
    return x


def scratch(seg=0.55):
    t = t_(seg)
    mov = np.sin(2 * np.pi * 3.6 * t)  # adelante-atrás
    vel = np.abs(mov) + 0.05
    fase = np.cumsum(vel) / SR
    base = np.interp(fase * SR * 1.0, np.arange(SR), rng.standard_normal(SR) )
    tono = np.sin(2 * np.pi * np.cumsum(300 + 900 * vel) / SR)
    x = banda(base, 400, 4000) * 0.7 + tono * 0.5
    return x * (0.3 + 0.7 * vel)


def bajo808(seg=1.4):
    t = t_(seg)
    f = 45 + 130 * np.exp(-t * 18)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.4)
    x = np.tanh(x * 2.2)
    clic = pasa_altos(rng.standard_normal(int(0.01 * SR)), 2000) * 0.4
    x[: len(clic)] += clic
    return x


def tartamudeo(seg=0.6):
    trozo = np.concatenate([np.sin(2 * np.pi * 880 * t_(0.03)) * 0.6 + banda(rng.standard_normal(int(0.03 * SR)), 1500, 7000)])
    x = np.zeros(int(seg * SR))
    pos, paso, k = 0, 0.07, 0
    while pos < seg - 0.03:
        i = int(pos * SR)
        g = trozo[: int(SR * max(0.012, paso * 0.7))]
        g = np.round(g * 6) / 6  # bitcrush
        if k % 3 == 2:
            g = g[::2].repeat(2)[: len(g)]
        x[i: i + len(g)] += g * (0.6 + 0.4 * rng.random())
        pos += paso; paso = max(0.022, paso * 0.82); k += 1
    return x


def platillo_rev(seg=1.5):
    t = t_(seg)
    ruido = pasa_altos(rng.standard_normal(len(t)), 3500)
    metal = sum(np.sin(2 * np.pi * f * t + rng.random() * 6) for f in [3150, 4720, 5890, 7420, 8810]) * 0.08
    x = (ruido + metal) * np.exp(-(seg - t) * 3.2)
    return x


def boom(seg=3.0):
    t = t_(seg)
    sub = np.sin(2 * np.pi * np.cumsum(38 + 40 * np.exp(-t * 8)) / SR) * np.exp(-t * 1.6)
    cuerpo = pasa_bajos(rng.standard_normal(len(t)), 220) * np.exp(-t * 3) * 1.4
    golpe = pasa_bajos(rng.standard_normal(len(t)), 1800) * np.exp(-t * 30) * 0.8
    x = np.tanh((sub + cuerpo + golpe) * 1.5)
    return reverb(x, 2.2, 0.3)[: int(seg * SR)]


def burbuja():
    t = t_(0.09)
    f = 280 + 1100 * (t / 0.09) ** 0.6
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38)
    return np.concatenate([x, np.zeros(int(0.03 * SR))])


EFECTOS = {"zoomin": zoomin, "zoomout": zoomout, "swipe": swipe, "obturador": obturador, "kaching": kaching, "tapestop": tapestop,
           "scratch": scratch, "bajo808": bajo808, "tartamudeo": tartamudeo, "platillo_rev": platillo_rev, "boom": boom, "burbuja": burbuja}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("carpeta")
    a = ap.parse_args()
    d = Path(a.carpeta); d.mkdir(parents=True, exist_ok=True)
    for k, fn in EFECTOS.items():
        x = fn()
        guardar(d / f"{k}.wav", x)
        print(f"{k:13s} {len(x) / SR:.2f} s")


if __name__ == "__main__":
    main()
