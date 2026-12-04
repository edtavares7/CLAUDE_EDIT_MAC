"""Descarga los modelos de IA del estudio a herramientas/modelos/ (solo lo que falte).

Uso:  .venv/bin/python herramientas/descargar_modelos.py [--musica] [--sin-resnet]
  --musica      también MusicGen small (2.3 GB, para generar música; si no, se baja la primera vez que se use)
  --sin-resnet  no bajar RVM resnet50 (mejor borde, 100 MB); basta con mobilenetv3

Modelos y licencias:
  Whisper large-v3-turbo (faster-whisper)  transcribir          MIT
  RVM mobilenetv3 / resnet50               recortar persona     GPL-3.0 (pesos del proyecto RobustVideoMatting)
  MediaPipe cara, manos, gestos            seguir.py            Apache-2.0
  YuNet                                    detector de caras    MIT (OpenCV Zoo)
  MusicGen small (opcional)                música               CC-BY-NC 4.0 (no comercial)
"""
import argparse, os, sys, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from plataforma import RAIZ  # noqa: E402

M = RAIZ / "herramientas" / "modelos"
ARCHIVOS = [
    ("rvm/rvm_mobilenetv3_fp32.torchscript",
     "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.torchscript"),
    ("rvm/rvm_resnet50_fp32.torchscript",
     "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.torchscript"),
    ("mediapipe/face_landmarker.task",
     "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"),
    ("mediapipe/gesture_recognizer.task",
     "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task"),
    ("mediapipe/hand_landmarker.task",
     "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"),
    ("face_detection_yunet_2023mar.onnx",
     "https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx"),
]


def bajar(rel, url):
    dst = M / rel
    if dst.exists() and dst.stat().st_size > 10_000:
        print(f"  ✔ ya está: {rel}")
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    tmp = dst.with_suffix(dst.suffix + ".parcial")
    print(f"  ↓ {rel} …", flush=True)
    req = urllib.request.Request(url, headers={"User-Agent": "estudio-video"})
    with urllib.request.urlopen(req, timeout=120) as r, open(tmp, "wb") as f:
        while True:
            b = r.read(1 << 20)
            if not b:
                break
            f.write(b)
    if tmp.stat().st_size < 10_000:   # una página de error o un puntero de Git LFS, no el modelo
        tmp.unlink()
        raise SystemExit(f"La descarga de {rel} salió vacía. Revisa la conexión y vuelve a correr este script.")
    tmp.replace(dst)


def whisper():
    from faster_whisper.utils import _MODELS
    from huggingface_hub import snapshot_download
    dst = M / "whisper-large-v3-turbo"
    if (dst / "model.bin").exists():
        print("  ✔ ya está: whisper-large-v3-turbo")
        return
    print("  ↓ whisper-large-v3-turbo (1.6 GB) …", flush=True)
    snapshot_download(_MODELS["large-v3-turbo"], local_dir=str(dst))


def musicgen():
    from huggingface_hub import snapshot_download
    dst = M / "musicgen-small"
    if any(dst.glob("*.safetensors")):
        print("  ✔ ya está: musicgen-small")
        return
    print("  ↓ musicgen-small (2.3 GB) …", flush=True)
    snapshot_download("facebook/musicgen-small", local_dir=str(dst),
                      allow_patterns=["*.json", "*.safetensors", "*.bin", "*.model", "*.txt"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--musica", action="store_true")
    ap.add_argument("--sin-resnet", action="store_true")
    a = ap.parse_args()
    os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    print("Modelos de IA →", M)
    for rel, url in ARCHIVOS:
        if a.sin_resnet and "resnet50" in rel:
            continue
        bajar(rel, url)
    whisper()
    if a.musica:
        musicgen()
    print("Modelos listos.")


if __name__ == "__main__":
    main()
