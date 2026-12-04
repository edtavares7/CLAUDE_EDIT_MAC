"""Recorta a la persona de un video (sin pantalla verde) con Robust Video Matting en la GPU.

Sirve para: texto o tarjetas DETRÁS de la persona, "rompe el marco", muro de videos detrás,
cambiar el fondo, portada de revista con el titular detrás de la cabeza.

Uso:
  .venv/bin/python herramientas/recortar.py VIDEO [--inicio S] [--fin S] [--out CARPETA]
        [--modelo resnet50|mobilenetv3] [--verde] [--mov]

Salidas (en --out, por defecto junto al video):
  <nombre>_persona.webm   persona con fondo transparente (VP9 + alfa) → Remotion / HyperFrames / Chrome
  <nombre>_mascara.mp4    máscara blanco/negro (para FFmpeg: alphamerge, efectos de profundidad)
  <nombre>_verde.mp4      (con --verde) persona sobre verde puro, por si un editor lo pide
  <nombre>_persona.mov    (con --mov) ProRes 4444 con alfa, para Premiere / Resolve / After Effects

Modelo: resnet50 = mejor borde (pelo, manos) · mobilenetv3 = más rápido. Pesos en herramientas/modelos/rvm.
"""
import argparse, json, subprocess, time
from pathlib import Path
from plataforma import dispositivo_torch

import numpy as np
import torch

RAIZ = Path(__file__).resolve().parents[1]
MODELOS = RAIZ / "herramientas" / "modelos" / "rvm"


def probe(video):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                   "stream=width,height,r_frame_rate", "-of", "json", str(video)])
    s = json.loads(out)["streams"][0]
    n, d = s["r_frame_rate"].split("/")
    return s["width"], s["height"], s["r_frame_rate"], float(n) / float(d)


def escritor(ruta, W, H, fps, pix_in, args):
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", pix_in,
           "-s", f"{W}x{H}", "-r", fps, "-i", "-", *args, str(ruta)]
    return subprocess.Popen(cmd, stdin=subprocess.PIPE)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--inicio", type=float); ap.add_argument("--fin", type=float)
    ap.add_argument("--out")
    ap.add_argument("--modelo", default="resnet50", choices=["resnet50", "mobilenetv3"])
    ap.add_argument("--verde", action="store_true"); ap.add_argument("--mov", action="store_true")
    a = ap.parse_args()

    video = Path(a.video).resolve()
    out = Path(a.out).resolve() if a.out else video.parent
    out.mkdir(parents=True, exist_ok=True)
    base = out / video.stem
    W, H, fps_txt, fps = probe(video)
    dev = dispositivo_torch()
    modelo = torch.jit.load(str(MODELOS / f"rvm_{a.modelo}_fp32.torchscript"), map_location=dev).eval()
    if dev == "mps":   # probar el chip Apple; si alguna operación no existe ahí, usar CPU
        try:
            with torch.no_grad():
                modelo(torch.zeros(1, 3, 64, 64, device=dev), None, None, None, None, downsample_ratio=1.0)
        except Exception as e:
            print(f"[aviso] MPS no sirve para RVM ({type(e).__name__}); uso CPU")
            dev = "cpu"
            modelo = torch.jit.load(str(MODELOS / f"rvm_{a.modelo}_fp32.torchscript"), map_location=dev).eval()
    print(f"[recortar] dispositivo: {dev}")
    # que la imagen reducida que ve el modelo quede ~512 px en su lado mayor
    ratio = min(1.0, 512 / max(W, H))

    corte = []
    if a.inicio is not None: corte += ["-ss", str(a.inicio)]
    if a.fin is not None: corte += ["-to", str(a.fin)]
    lector = subprocess.Popen(["ffmpeg", "-hide_banner", "-loglevel", "error", *corte, "-i", str(video),
                               "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)

    w_webm = escritor(f"{base}_persona.webm", W, H, fps_txt, "rgba",
                      ["-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "24",
                       "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", "-auto-alt-ref", "0"])
    w_mask = escritor(f"{base}_mascara.mp4", W, H, fps_txt, "gray",
                      ["-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p"])
    w_verde = escritor(f"{base}_verde.mp4", W, H, fps_txt, "rgb24",
                       ["-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p"]) if a.verde else None
    w_mov = escritor(f"{base}_persona.mov", W, H, fps_txt, "rgba",
                     ["-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le"]) if a.mov else None

    rec = [None] * 4
    tam = W * H * 3
    n, t0 = 0, time.time()
    verde = torch.tensor([0, 255, 0], device=dev, dtype=torch.float32).view(3, 1, 1)
    with torch.no_grad():
        while True:
            buf = lector.stdout.read(tam)
            if len(buf) < tam:
                break
            src = torch.frombuffer(bytearray(buf), dtype=torch.uint8).to(dev).view(H, W, 3).permute(2, 0, 1)
            fgr, pha, *rec = modelo(src.unsqueeze(0).float() / 255, *rec, downsample_ratio=ratio)
            alfa = (pha[0].clamp(0, 1) * 255)                         # 1,H,W
            # el color de la persona se toma del ORIGINAL (más fiel); el modelo solo decide la transparencia
            rgba = torch.cat([src.float(), alfa], 0).byte().permute(1, 2, 0).cpu().numpy()
            w_webm.stdin.write(rgba.tobytes())
            w_mask.stdin.write(alfa.byte()[0].cpu().numpy().tobytes())
            if w_verde:
                a1 = alfa / 255
                comp = (src.float() * a1 + verde * (1 - a1)).byte().permute(1, 2, 0).cpu().numpy()
                w_verde.stdin.write(comp.tobytes())
            if w_mov:
                w_mov.stdin.write(rgba.tobytes())
            n += 1
            if n % 60 == 0:
                print(f"  {n} cuadros · {n / (time.time() - t0):.1f} cuadros/s", flush=True)

    for w in (w_webm, w_mask, w_verde, w_mov):
        if w:
            w.stdin.close(); w.wait()
    lector.wait()
    seg = time.time() - t0
    print(f"Listo: {n} cuadros ({n / fps:.1f} s de video) en {seg:.0f} s · modelo {a.modelo} · {dev}")
    for suf in ("_persona.webm", "_mascara.mp4", "_verde.mp4", "_persona.mov"):
        p = Path(f"{base}{suf}")
        if p.exists():
            print(f"  → {p}")


if __name__ == "__main__":
    main()
