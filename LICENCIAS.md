# Licencias y condiciones

## Lo propio del estudio
Herramientas, componentes de motion graphics, manuales, fichas y sonidos sintetizados (`motion/remotion/public/sfx/`, `herramientas/sfx_*.py`). Los compartió su autor para uso de quien recibe este repositorio. Los sonidos son 100 % sintetizados: no tienen derechos de terceros.

## Programas y bibliotecas de terceros (se instalan, no vienen copiados)

| Qué | Licencia / condición |
|---|---|
| **Remotion** | **Gratis para personas y empresas de hasta 3 personas.** Empresas más grandes necesitan licencia: remotion.dev/license |
| HyperFrames | Ver su repositorio (heygen-com/hyperframes) |
| FFmpeg | LGPL/GPL según la compilación |
| PyTorch, transformers, faster-whisper, MediaPipe, OpenCV, librosa, demucs, rembg, auto-editor, scenedetect | Licencias libres (BSD, MIT, Apache-2.0) |
| edge-tts (voz en off) | Usa el servicio de voz de Microsoft Edge; revisa sus condiciones si el uso es comercial |

## Modelos de IA (se descargan al instalar)

| Modelo | Uso | Licencia |
|---|---|---|
| Whisper large-v3-turbo | transcribir | MIT |
| RobustVideoMatting (RVM) | recortar a la persona | GPL-3.0 |
| MediaPipe (cara, manos, gestos) | seguir.py | Apache-2.0 |
| YuNet | detectar caras | MIT |
| **MusicGen** (opcional) | generar música | **CC-BY-NC 4.0: NO comercial.** Para anuncios de clientes, usa música con licencia |

## Fuentes (`marca/fuentes/`)
Fuentes de Google Fonts con licencia SIL Open Font License (OFL): se pueden usar y redistribuir libremente.

## Habilidades de Claude (`.claude/skills/`, `motion/remotion/.claude/skills/`)
Vienen de los repositorios públicos de Remotion (remotion-dev) y HyperFrames (heygen-com/hyperframes). El origen exacto está en `skills-lock.json`.

## Ejemplos
`motion/remotion/public/luz/`: voz generada con edge-tts y música con MusicGen. Son solo para ver el ejemplo; no uses esa música en videos comerciales.

`motion/remotion/public/arsenal/musica_demo.wav`: música MusicGen (no comercial), solo para el catálogo de sonidos.
