"""Genera música de fondo local con MusicGen (Meta) en la GPU. Sin cuenta, uso comercial según licencia del modelo
(pesos CC-BY-NC 4.0 → ver nota en CLAUDE.md antes de usarla en anuncios pagados).

Uso:
  .venv/bin/python herramientas/musica.py "prompt" --seg 30 --variantes 3 --out carpeta [--modelo small|medium]
Salida: musica_1.wav ... + análisis (BPM, sonoridad, silencios) para elegir la mejor.
"""
import argparse, os
from pathlib import Path
from plataforma import dispositivo_torch

RAIZ = Path(__file__).resolve().parents[1]
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")


def cargar(nombre):
    import torch
    from huggingface_hub import snapshot_download
    from transformers import AutoProcessor, MusicgenForConditionalGeneration
    repo = f"facebook/musicgen-{nombre}"
    local = RAIZ / "herramientas" / "modelos" / f"musicgen-{nombre}"
    if not any(local.glob("*.safetensors")) and not any(local.glob("*.bin")):
        print(f"Descargando {repo} (solo la primera vez)...")
        snapshot_download(repo, local_dir=str(local), allow_patterns=["*.json", "*.safetensors", "*.bin", "*.model", "*.txt"])
    proc = AutoProcessor.from_pretrained(local)
    dev = dispositivo_torch()
    modelo = MusicgenForConditionalGeneration.from_pretrained(
        local, torch_dtype=torch.float16 if dev == "cuda" else torch.float32).to(dev)
    return proc, modelo, dev


def analizar(f):
    import librosa, numpy as np
    y, sr = librosa.load(f, sr=None, mono=True)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    rms = librosa.feature.rms(y=y)[0]
    silencio = float((rms < 0.01).mean())
    onset = librosa.onset.onset_strength(y=y, sr=sr)
    regularidad = float(np.std(np.diff(librosa.frames_to_time(beats, sr=sr)))) if len(beats) > 2 else 9
    return {"bpm": float(np.atleast_1d(tempo)[0]), "silencio_%": round(silencio * 100, 1),
            "rms_var": round(float(np.std(rms) / (np.mean(rms) + 1e-9)), 2),
            "pulso_irregular": round(regularidad, 3), "energia_onset": round(float(onset.mean()), 2)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("prompt")
    ap.add_argument("--seg", type=float, default=30)
    ap.add_argument("--variantes", type=int, default=3)
    ap.add_argument("--modelo", default="medium")
    ap.add_argument("--out", required=True)
    ap.add_argument("--semilla", type=int, default=7)
    a = ap.parse_args()
    import torch, scipy.io.wavfile as wav, numpy as np
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    try:
        proc, modelo, dev = cargar(a.modelo)
    except Exception as e:
        print(f"[aviso] {a.modelo} no cabe/falló ({e}); uso small")
        proc, modelo, dev = cargar("small")
    sr = modelo.config.audio_encoder.sampling_rate
    tokens = int(a.seg * modelo.config.audio_encoder.frame_rate)
    for i in range(a.variantes):
        torch.manual_seed(a.semilla + i)
        ent = proc(text=[a.prompt], padding=True, return_tensors="pt").to(dev)
        with torch.no_grad():
            audio = modelo.generate(**ent, do_sample=True, guidance_scale=3.5, max_new_tokens=tokens)
        x = audio[0, 0].float().cpu().numpy()
        x = x / (np.abs(x).max() + 1e-9) * 0.89
        f = out / f"musica_{i + 1}.wav"
        wav.write(f, sr, (x * 32767).astype(np.int16))
        print(f"{f.name}: {analizar(str(f))}")


if __name__ == "__main__":
    main()
