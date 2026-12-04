"""Reencuadre horizontal → vertical 9:16 siguiendo la cara (OpenCV YuNet), con cámara suavizada.

Uso:
  python herramientas/vertical.py VIDEO [--salida X.mp4] [--inicio S] [--fin S] [--ancho 1080]
  --inicio/--fin recortan el tramo (segundos) en la misma pasada.
"""
import argparse, json, subprocess
from pathlib import Path
from plataforma import video, video_seguro
import cv2
import numpy as np

RAIZ = Path(__file__).resolve().parents[1]
MODELO = RAIZ / "herramientas" / "modelos" / "face_detection_yunet_2023mar.onnx"


def detectar_centros(video, inicio, fin, muestras_por_seg=4):
    cap = cv2.VideoCapture(str(video))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    W = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)); H = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    total = cap.get(cv2.CAP_PROP_FRAME_COUNT) / fps
    fin = fin or total
    esc = 640 / W
    det = cv2.FaceDetectorYN.create(str(MODELO), "", (640, int(H * esc)), 0.7)
    tiempos, xs = [], []
    t = inicio
    paso = 1 / muestras_por_seg
    while t < fin:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
        ok, fr = cap.read()
        if not ok: break
        peq = cv2.resize(fr, (640, int(H * esc)))
        _, caras = det.detect(peq)
        if caras is not None and len(caras):
            # la cara más grande (el que habla, normalmente)
            c = max(caras, key=lambda f: f[2] * f[3])
            xs.append((c[0] + c[2] / 2) / esc)
        else:
            xs.append(np.nan)
        tiempos.append(t - inicio)
        t += paso
    cap.release()
    return np.array(tiempos), np.array(xs), W, H, fps


def suavizar(xs, W):
    if np.all(np.isnan(xs)):
        return np.full_like(xs, W / 2)
    idx = np.arange(len(xs)); ok = ~np.isnan(xs)
    xs = np.interp(idx, idx[ok], xs[ok])
    # mediana para quitar saltos falsos + media móvil para movimiento de cámara suave
    k = 5
    med = np.array([np.median(xs[max(0, i - k):i + k + 1]) for i in idx])
    ker = np.ones(9) / 9
    return np.convolve(np.pad(med, 4, mode="edge"), ker, mode="valid")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("--salida")
    ap.add_argument("--inicio", type=float, default=0.0); ap.add_argument("--fin", type=float)
    ap.add_argument("--ancho", type=int, default=1080)
    a = ap.parse_args()
    video = Path(a.video).resolve()
    salida = Path(a.salida).resolve() if a.salida else RAIZ / "10_TRABAJO" / f"{video.stem}_9x16.mp4"
    salida.parent.mkdir(parents=True, exist_ok=True)

    tiempos, xs, W, H, fps = detectar_centros(video, a.inicio, a.fin)
    cw = int(H * 9 / 16) // 2 * 2
    xs = suavizar(xs, W)
    xs = np.clip(xs - cw / 2, 0, W - cw).astype(int)

    cmds = salida.with_suffix(".cmd.txt")
    with open(cmds, "w") as f:
        for t, x in zip(tiempos, xs):
            f.write(f"{t:.3f} crop x {x};\n")
    print(f"{len(xs)} muestras de cara · recorte {cw}x{H} → {a.ancho}x{a.ancho * 16 // 9}")

    vf = (f"sendcmd=f='{cmds.name}',crop={cw}:{H}:{xs[0]}:0,"
          f"scale={a.ancho}:{a.ancho * 16 // 9}:flags=lanczos,setsar=1")
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-stats"]
    if a.inicio: cmd += ["-ss", str(a.inicio)]
    if a.fin: cmd += ["-to", str(a.fin)]
    cmd += ["-i", str(video), "-vf", vf, *video(19),
            "-c:a", "aac", "-b:a", "192k", str(salida)]
    r = subprocess.run(cmd, cwd=cmds.parent)
    if r.returncode != 0:
        i = cmd.index("-c:v"); cmd[i:i + len(video(19))] = video_seguro(19)
        subprocess.run(cmd, cwd=cmds.parent, check=True)
    print(f"Vertical → {salida}")


if __name__ == "__main__":
    main()
