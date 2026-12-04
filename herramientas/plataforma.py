"""Detecta en qué computadora corre el estudio (Mac, Windows o Linux) y elige lo correcto:
ruta de Python, codificador de video de FFmpeg y motor de IA (CUDA en NVIDIA, MPS en chips Apple, o CPU).

Uso en las herramientas:
    from plataforma import PY, video, dispositivo_torch, whisper_dispositivo
    cmd = ["ffmpeg", "-i", x, *video(cq=19), salida]

Variables opcionales:
    ESTUDIO_CODEC=libx264 | h264_videotoolbox | h264_nvenc   (forzar codificador)
    ESTUDIO_TORCH=cpu | mps | cuda                           (forzar dónde corre la IA)
"""
import os
import shutil
import subprocess
import sys
from functools import lru_cache
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
ES_MAC = sys.platform == "darwin"
ES_WIN = os.name == "nt"

# Python del entorno del estudio (.venv); si no existe, el que esté corriendo
_py = RAIZ / ".venv" / ("Scripts/python.exe" if ES_WIN else "bin/python")
PY = _py if _py.exists() else Path(sys.executable)

# En Mac, si una operación no existe en el chip Apple (MPS), PyTorch la hace en CPU en vez de fallar
os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")


@lru_cache(maxsize=1)
def _encoders() -> str:
    try:
        return subprocess.run(["ffmpeg", "-hide_banner", "-encoders"], capture_output=True, text=True).stdout
    except Exception:
        return ""


@lru_cache(maxsize=1)
def codificador() -> str:
    """h264_nvenc (Windows/Linux con NVIDIA) · libx264 (Mac y todo lo demás). En Mac libx264 es rápido
    en chips M y da la misma calidad en todas partes; h264_videotoolbox se puede forzar con ESTUDIO_CODEC."""
    forzado = os.environ.get("ESTUDIO_CODEC")
    if forzado:
        return forzado
    if not ES_MAC and "h264_nvenc" in _encoders() and shutil.which("nvidia-smi"):
        return "h264_nvenc"
    return "libx264"


def video(cq: int = 19, rapido: bool = True) -> list:
    """Argumentos de FFmpeg para codificar H.264 con calidad ~constante (cq/crf: menor = mejor)."""
    c = codificador()
    if c == "h264_nvenc":
        return ["-c:v", "h264_nvenc", "-preset", "p5", "-cq", str(cq)]
    if c == "h264_videotoolbox":
        return ["-c:v", "h264_videotoolbox", "-q:v", str(max(40, min(90, 100 - 2 * cq))), "-allow_sw", "1"]
    return ["-c:v", "libx264", "-preset", "fast" if rapido else "medium", "-crf", str(cq)]


def video_seguro(cq: int = 19) -> list:
    """Siempre libx264 (para reintentar si el codificador por hardware falla)."""
    return ["-c:v", "libx264", "-preset", "medium", "-crf", str(cq)]


def dispositivo_torch() -> str:
    """'cuda' (NVIDIA) · 'mps' (chip Apple M1–M4) · 'cpu'. Se puede forzar con ESTUDIO_TORCH=cpu|mps|cuda."""
    forzado = os.environ.get("ESTUDIO_TORCH")
    if forzado:
        return forzado
    import torch
    if torch.cuda.is_available():
        return "cuda"
    mps = getattr(torch.backends, "mps", None)
    if mps is not None and mps.is_available():
        return "mps"
    return "cpu"


def whisper_dispositivo():
    """(device, compute_type) para faster-whisper. En Mac no hay GPU para CTranslate2: CPU int8 (rápido en chips M)."""
    try:
        import ctranslate2
        if ctranslate2.get_cuda_device_count() > 0:
            return "cuda", "int8_float16"
    except Exception:
        pass
    return "cpu", "int8"


def resumen() -> str:
    try:
        dev = dispositivo_torch()
    except Exception:
        dev = "sin PyTorch"
    return f"sistema={'Mac' if ES_MAC else 'Windows' if ES_WIN else 'Linux'} · python={PY} · video={codificador()} · IA={dev} · whisper={whisper_dispositivo()[0]}"


if __name__ == "__main__":
    print(resumen())
