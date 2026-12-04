"""Chequeo del estudio: dice qué está listo y qué falta (Mac, Windows o Linux).
Uso: .venv/bin/python herramientas/doctor.py
"""
import importlib, shutil, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import plataforma  # noqa: E402

RAIZ = Path(__file__).resolve().parents[1]
ok_total = True


def linea(ok, nombre, extra="", obligatorio=True):
    global ok_total
    if obligatorio:
        ok_total &= ok
    marca = "✔" if ok else ("✘" if obligatorio else "·")
    print(f"  {marca} {nombre} {extra}")


print("Computadora")
print("  " + plataforma.resumen())

print("Programas")
for c in ["ffmpeg", "ffprobe", "yt-dlp", "tesseract", "node", "npx", "git"]:
    linea(shutil.which(c) is not None, c)

print("Python (.venv)")
for m in ["faster_whisper", "stable_whisper", "auto_editor", "scenedetect", "cv2", "mediapipe", "torch", "transformers",
          "librosa", "soundfile", "edge_tts", "demucs", "rembg", "pyloudnorm", "noisereduce", "numpy", "scipy", "PIL"]:
    try:
        importlib.import_module(m); linea(True, m)
    except Exception as e:
        linea(False, m, f"({type(e).__name__})")

print("Modelos de IA (herramientas/modelos)")
M = RAIZ / "herramientas" / "modelos"
linea((M / "whisper-large-v3-turbo" / "model.bin").exists(), "Whisper large-v3-turbo (transcribir)")
linea((M / "rvm" / "rvm_mobilenetv3_fp32.torchscript").exists(), "RVM (recortar persona)")
linea((M / "mediapipe" / "face_landmarker.task").exists(), "MediaPipe cara")
linea((M / "mediapipe" / "gesture_recognizer.task").exists(), "MediaPipe gestos")
linea((M / "face_detection_yunet_2023mar.onnx").exists(), "YuNet (detector de caras)")
linea(any((M / "musicgen-small").glob("*.safetensors")), "MusicGen small (música)", "— opcional, se baja al primer uso", obligatorio=False)

print("Motion graphics")
linea((RAIZ / "motion/remotion/node_modules/remotion").exists(), "Remotion (npm install hecho)")
linea((RAIZ / "motion/hyperframes/node_modules").exists(), "HyperFrames (npm install hecho)", obligatorio=False)
linea((RAIZ / "motion/remotion/public/sfx/manifest.json").exists(), "Sonidos del arsenal")
linea((RAIZ / "motion/remotion/public/arsenal/toma.mp4").exists(), "Demos del arsenal (preparar_demo.py)",
      "— opcional: solo para ver los catálogos", obligatorio=False)

print("\nLISTO ✔" if ok_total else "\nFALTAN PIEZAS ✘ (ver arriba; INSTALAR.md dice cómo arreglar cada una)")
sys.exit(0 if ok_total else 1)
