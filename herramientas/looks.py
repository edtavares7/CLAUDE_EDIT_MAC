"""LOOKS — genera LUTs de color (.cube, 33³) para etalonar la TOMA (no los gráficos) y una hoja de muestra.

  .venv/bin/python herramientas/looks.py                 → FABRICA/luts/*.cube
  .venv/bin/python herramientas/looks.py --muestra VIDEO  → FABRICA/luts/muestra_looks.png (mismo cuadro con cada look)

En un proyecto: marca/estilo.json → "acabado": {"lut": "calido", "lut_fuerza": 0.8, "grano": 0.3, ...}
Un proyecto puede tener LUTs propios en marca/luts\\ (p. ej. hechos en DaVinci Resolve): se buscan ahí primero.
"""
import argparse, subprocess
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
DEST = RAIZ / "FABRICA" / "luts"
N = 33


def lum(c):
    return c[..., 0] * 0.2126 + c[..., 1] * 0.7152 + c[..., 2] * 0.0722


def saturar(c, s):
    y = lum(c)[..., None]; return y + (c - y) * s


def curva_s(c, fuerza):
    return c + fuerza * (c - 0.5) * (1 - np.abs(2 * c - 1)) * 1.0


def tonos(c, sombras, luces, ancho=0.5):
    """split toning: sombras y luces (RGB aditivo) según la luminancia"""
    y = lum(c)[..., None]
    ws = np.clip(1 - y / ancho, 0, 1); wl = np.clip((y - (1 - ancho)) / ancho, 0, 1)
    return c + ws * np.array(sombras) + wl * np.array(luces)


def lgg(c, lift=(0, 0, 0), gamma=(1, 1, 1), gain=(1, 1, 1)):
    c = c * np.array(gain) + np.array(lift) * (1 - c)
    return np.clip(c, 0, 1) ** (1 / np.array(gamma))


LOOKS = {
    "natural": ("limpio: un poco más de contraste y color", lambda c: saturar(curva_s(c, 0.12), 1.06)),
    "calido": ("piel cálida, negros suaves (tomas a cámara)", lambda c: saturar(tonos(lgg(curva_s(c, 0.15), lift=(0.025, 0.015, 0.0), gain=(1.04, 1.0, 0.93)), (0.012, 0.002, -0.01), (0.012, 0.004, -0.012)), 1.05)),
    "frio": ("tech/limpio: sombras frías, luces neutras", lambda c: saturar(tonos(curva_s(c, 0.18), (-0.015, 0.0, 0.035), (0.0, 0.0, 0.0)), 0.95)),
    "teal_naranja": ("comercial de cine: sombras verde-azul, piel naranja", lambda c: saturar(tonos(curva_s(c, 0.22), (-0.03, 0.015, 0.04), (0.045, 0.012, -0.035)), 1.08)),
    "cine_suave": ("fílmico: negros levantados, luces suaves, menos saturación", lambda c: saturar(lgg(curva_s(c, 0.2), lift=(0.04, 0.04, 0.045), gain=(0.97, 0.97, 0.96)), 0.88)),
    "noche": ("nocturno azulado y contrastado", lambda c: saturar(tonos(lgg(curva_s(c, 0.25), gain=(0.88, 0.92, 1.0)), (-0.02, 0.0, 0.05), (0.0, 0.0, 0.02)), 0.8)),
    "vivo": ("redes: color y contraste con punch", lambda c: saturar(curva_s(c, 0.3), 1.25)),
    "documental": ("sobrio: poco color, contraste suave, leve verde", lambda c: saturar(tonos(curva_s(c, 0.1), (0.0, 0.012, 0.0), (0.01, 0.012, -0.01)), 0.78)),
    "dorado": ("atardecer: todo con luz dorada", lambda c: saturar(tonos(lgg(c, gain=(1.06, 1.0, 0.86)), (0.02, 0.005, -0.02), (0.05, 0.025, -0.03)), 1.08)),
    "blanco_negro": ("blanco y negro con contraste", lambda c: np.repeat(curva_s(lum(c)[..., None], 0.35), 3, axis=-1)),
}


def escribir_cube(nombre, f, desc):
    g = np.linspace(0, 1, N)
    b, gg, r = np.meshgrid(g, g, g, indexing="ij")          # .cube: R varía más rápido
    c = np.stack([r, gg, b], axis=-1).reshape(-1, 3)
    o = np.clip(f(c), 0, 1)
    L = [f"TITLE \"{nombre}\"", f"# {desc}", f"LUT_3D_SIZE {N}", "DOMAIN_MIN 0 0 0", "DOMAIN_MAX 1 1 1"] + [f"{x:.6f} {y:.6f} {z:.6f}" for x, y, z in o]
    (DEST / f"{nombre}.cube").write_text("\n".join(L) + "\n", encoding="utf-8")


def muestra(video, t=2.0):
    tmp = DEST / "_m"; tmp.mkdir(exist_ok=True)
    nombres = ["original"] + list(LOOKS)
    for i, n in enumerate(nombres):
        vf = "scale=360:-2" if n == "original" else f"lut3d={n}.cube,scale=360:-2"
        vf += f",drawbox=y=ih-56:w=iw:h=56:color=black@0.7:t=fill,drawtext=fontfile=../../marca/fuentes/Inter-800.ttf:text='{n}':x=16:y=h-44:fontsize=30:fontcolor=white"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(video), "-frames:v", "1", "-vf", vf, f"_m/{i:02d}.png"], cwd=DEST, check=True)
    cols = 6; filas = -(-len(nombres) // cols)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", "_m/%02d.png", "-vf", f"tile={cols}x{filas}:padding=4:color=black", "-frames:v", "1", "muestra_looks.png"], cwd=DEST, check=True)
    for f in tmp.glob("*.png"): f.unlink()
    tmp.rmdir()
    print("Muestra:", DEST / "muestra_looks.png")


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--muestra"); ap.add_argument("--t", type=float, default=2.0); a = ap.parse_args()
    DEST.mkdir(parents=True, exist_ok=True)
    for n, (d, f) in LOOKS.items():
        escribir_cube(n, f, d)
    (DEST / "LEEME.md").write_text("# Looks de color (LUT)\n\nSe aplican SOLO a la toma, antes de los gráficos, para que la marca no cambie de color.\n\n| Look | Para qué |\n|---|---|\n" +
                                   "\n".join(f"| `{n}` | {d} |" for n, (d, _) in LOOKS.items()) + "\n\nUso: `marca/estilo.json → acabado.lut` o `pieza.json → acabado.lut`. Muestra: `muestra_looks.png`.\n", encoding="utf-8")
    print(f"{len(LOOKS)} LUTs en {DEST}")
    if a.muestra:
        muestra(Path(a.muestra).resolve(), a.t)


if __name__ == "__main__":
    main()
