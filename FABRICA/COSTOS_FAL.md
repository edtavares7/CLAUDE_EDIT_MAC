# Costos de fal.ai — estudio del 2026-12-03

Precios en **dólares (USD)**, tomados de `fal.ai/pricing` y de la página de cada modelo el 2026-12-03.
**Los precios cambian seguido:** antes de recargar saldo, confirmar en la página del modelo.
Se cobra por uso con saldo prepagado. No cobran los errores del servidor (5xx) ni el tiempo en cola.

## 1. Video (los mejores modelos)
| Modelo | Precio | Para qué es bueno |
|---|---|---|
| **Veo 3.1** (Google) | $0.20/s sin audio · $0.40/s con audio (720p/1080p) · 4K $0.40/$0.60 · clips de 4, 6 u 8 s | El más cinematográfico; genera sonido y diálogo. Tomas "héroe" |
| Veo 3.1 Fast | $0.10/s sin audio · $0.15/s con audio · 4K $0.30/$0.35 | Casi igual de bueno, a la mitad |
| Veo 3.1 Lite | 720p $0.03/s ($0.05 con audio) · 1080p $0.05/s ($0.08 con audio) | Volumen barato con calidad Google |
| **Seedance 2.0** (ByteDance) | $0.014 por 1 000 tokens (tokens = alto×ancho×segundos×24/1024) → ≈ $0.30/s en 720p, ≈ $0.68/s en 1080p · audio incluido | El mejor para **personaje consistente** (tu clon en muchas escenas) y movimiento complejo |
| Seedance 2.0 Fast / Mini | $0.0112 / $0.007 por 1 000 tokens | Pruebas y volumen |
| **Kling 3.0 Pro** | $0.112/s sin audio · $0.168/s con audio · $0.196/s con control de voz (la tabla general dice $0.14) | Excelente calidad/precio, buen movimiento humano |
| Kling 2.6 Pro / 2.5 Turbo Pro | $0.07/s | **El caballo de batalla**: B-roll bueno y barato |
| MiniMax Hailuo H3 Max / Max Turbo | $0.05/s / $0.025/s | Volumen masivo |
| Wan 3.0 · Grok Imagine Video | $0.05/s | Alternativas baratas |
| FLUX 3 Max Video | $0.085/s | — |
| PixVerse V6 | $0.005/s | Ultra barato; efectos y memes |

Seedance por clip de 5 s: 720p vertical ≈ $1.51 · 1080p ≈ $3.40 · Fast 720p ≈ $1.21 · Mini 720p ≈ $0.76.

## 2. Imágenes
| Modelo | Precio |
|---|---|
| Nano Banana Pro (Google) | $0.15 por imagen (Nano Banana 2: $0.08 · original: $0.04) |
| Seedream 5.0 Pro / 4.5 | $0.0675 / $0.04 por imagen |
| FLUX 2 / FLUX 2 Flash | $0.012 / $0.005 por megapíxel |
| FLUX 3 edit | $0.048 por imagen |
| **FLUX con LoRA (tu cara)** | $0.035 por megapíxel ≈ **$0.07 por imagen vertical 1080×1920** |
| FLUX.1 schnell · Z Image Turbo | $0.003 / $0.005 por megapíxel |

## 3. Tu clon (cara y voz)
| Cosa | Precio |
|---|---|
| Entrenar tu cara (LoRA retrato, 15–20 fotos) | ≈ $2.40 por 1 000 pasos → **≈ $6 una sola vez** (versión rápida: $2) |
| Avatar que habla (Kling AI Avatar v2) | Pro $0.115/s · Standard $0.056/s |
| VEED Fabric 1.0 (foto → persona hablando) | $0.08/s en 480p · $0.15/s en 720p |
| Sincronizar labios a un video (sync lipsync v2) | $3 por minuto |
| Voz ElevenLabs multilingüe v2 | $0.10 por 1 000 caracteres (≈ $0.10 por minuto de voz) |
| Voz MiniMax speech-02 HD / turbo | $0.10 / $0.06 por 1 000 caracteres |

## 4. Utilidades
- Mejorar resolución de video (SeedVR): ≈ $0.25 por clip vertical de 5 s en 1080p.
- Quitar fondo: video $0.008 por 30 cuadros (VEED); imagen $0.018 (Bria). **Nosotros ya lo hacemos gratis en local** (`recortar.py`, `rembg`).
- GPU rentada H100: desde $2.49/h (lista $4.50/h). Sirve para renders pesados, pero no la necesitamos todavía.

No encontrado en fal.ai: OmniHuman, Runway, Sora y LTX. Runway y Kling se pueden usar con su propia API.

## 5. Qué usar para qué
| Necesidad | Modelo recomendado |
|---|---|
| B-roll del día a día (decir → mostrar) | Kling 2.6 Pro, o Veo 3.1 Lite si es mucho |
| Tu clon en escenas locas (bodega, helicóptero, oso polar…) | Imagen FLUX LoRA → video Seedance 2.0 o Kling 3.0 |
| Toma "héroe" de un anuncio, con sonido | Veo 3.1 (Fast si el presupuesto aprieta) |
| Volumen masivo (100+ reels) | MiniMax H3 Turbo, Veo Lite, PixVerse |
| Tu clon hablando a cámara | Kling AI Avatar (Pro para anuncios, Standard para pruebas) |
| Voz | ElevenLabs (o tu voz real; la IA solo para doblajes o pruebas) |
| Producto o bodega en otra escena | Nano Banana Pro / FLUX 3 edit → Kling |

## 6. Escenarios de gasto
Se suma un **50 % extra por reintentos** (no todo sale bien a la primera), salvo donde se indica.

| Escenario | Qué incluye | Por pieza | Al mes |
|---|---|---|---|
| **F · Prueba inicial** | Entrenar tu cara + 30 imágenes + 20 clips cortos | — | **≈ $20 una vez** |
| **A · Reels con B-roll IA** | 6 clips de 5 s por reel (imagen con tu cara + Kling 2.6) | ≈ $3.80 | 20 reels ≈ **$76** · con Veo Lite: ≈ $2 por reel → **$40** |
| **B · VSL de 10 min** (como el de Facebook) | 50 clips Kling 2.6 + 15 Veo 3.1 Fast 1080p + 5 Seedance "héroe" + 20 mejoras de resolución (+60 % de reintentos) | ≈ **$65 por VSL** | 1 al mes ≈ $65 |
| **C · Anuncio premium** | 8 tomas de 6 s con Veo 3.1 con sonido | ≈ $29 | 10 anuncios ≈ **$288** · con Seedance 1080p ≈ $42 por anuncio → $417 |
| **D · Tu clon hablando** | Videos de 45 s con Kling Avatar | Pro ≈ $5.20 · Standard ≈ $2.50 | 30 videos: **$155** (Pro) / **$76** (Standard) |
| **E · Volumen masivo** | 100 reels × 6 clips con MiniMax Turbo + imágenes FLUX 2 (+30 %) | ≈ $1.20 | 100 reels ≈ **$117** |

**Presupuesto sugerido:** $20 para probar → luego **$50–150 al mes** para un uso normal (reels semanales + un VSL o unos anuncios premium).
Lo caro es Seedance 1080p y Veo con audio: usarlos solo en las tomas que más importan.

## 7. Qué cambia en la fábrica cuando se conecte
- Herramienta futura `herramientas/generar_ia.py` (cliente oficial `fal-client` de Python):
  - lee las marcas de B-roll del guion o de `pieza.json`;
  - genera imagen y video;
  - guarda en la biblioteca de medios del proyecto con etiqueta "simulación con IA";
  - anota lo gastado en un registro por proyecto.
- La llave (FAL_KEY) la crea y la guarda el usuario en una variable de entorno (en Mac: una línea `export FAL_KEY=...` en `~/.zshrc`, escrita por él). Claude nunca la escribe ni la ve.

## Fuentes
- https://fal.ai/pricing
- https://fal.ai/models/fal-ai/veo3.1/llms.txt · /veo3.1/fast · /veo3.1/lite
- https://fal.ai/models/bytedance/seedance-2.0/text-to-video/llms.txt
- https://fal.ai/models/fal-ai/kling-video/v3/pro/text-to-video/llms.txt
- https://fal.ai/models/fal-ai/flux-lora-portrait-trainer/llms.txt
- https://fal.ai/models/fal-ai/kling-video/ai-avatar/v2/pro/llms.txt
- https://fal.ai/models/fal-ai/sync-lipsync/v2/llms.txt
- https://fal.ai/models/veed/fabric-1.0/llms.txt
- https://fal.ai/models/fal-ai/seedvr/upscale/video/llms.txt
- https://fal.ai/models/fal-ai/elevenlabs/tts/multilingual-v2/llms.txt
