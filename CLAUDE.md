# Estudio de video con Claude Code (Mac)

El usuario edita videos hablando en español. Tú ejecutas. Responde siempre en español, simple y sin jerga.
El usuario NO quiere tocar la terminal: corre tú todos los comandos, muestra el resultado y pregunta solo lo necesario.

**¿Primera vez en esta Mac?** Si no existe `.venv/` o `motion/remotion/node_modules/`, el estudio no está instalado: sigue `INSTALAR.md` paso a paso antes de cualquier otra cosa.

## Carpetas
- `00_ENTRADA/`: videos crudos del usuario (o se descargan aquí con yt-dlp si da un enlace).
- `10_TRABAJO/<nombre>/`: transcripciones, intermedios y pruebas. Se puede borrar.
- `20_ENTREGA/`: SOLO videos finales aprobados. Nombre: `AAAA-MM-DD_<tema>_<formato>.mp4`.
- `marca/fuentes/`: 54 fuentes libres (OFL) que usa FFmpeg. La marca de cada proyecto vive en la carpeta del proyecto (ver «Proyectos»).
- `motion/remotion/`: proyecto Remotion (React) para motion graphics, subtítulos animados, intros y gráficas.
- `motion/hyperframes/`: proyecto HyperFrames (HTML/CSS/GSAP → MP4) para gráficos rápidos, títulos y slides.
- `FABRICA/`: arquitectura de la fábrica creativa (estudio → proyecto → pieza), formatos, criterios de momentos y plantilla de proyecto nuevo. Empezar por `FABRICA/LEEME.md`.
- `ARSENAL/`: biblioteca madre de efectos: catálogo, índice rápido, recetas, guía de motion y ranking global (ver `ARSENAL/LEEME.md`).
- `inspiracion/`: biblioteca compartida por todos los proyectos. `fichas/` describe estilos en neutro; los videos de referencia del usuario van en `inspiracion/videos/` (no se suben a GitHub). Ver `inspiracion/LEEME.md`.
- `ejemplos/`: ejemplos completos para aprender (guion → voz → video).
- `herramientas/`: scripts propios (tabla abajo).

## Python
Usa SIEMPRE `.venv/bin/python` (Python 3.11). Nunca el `python3` del sistema.
`herramientas/plataforma.py` elige solo lo correcto en cada computadora:
- **Mac con chip M:** video con `libx264`, IA en el chip Apple (MPS) y Whisper en CPU int8.
- **Windows/Linux con NVIDIA:** video con NVENC e IA en CUDA.

Para ver qué eligió: `.venv/bin/python herramientas/plataforma.py`.

## Proyectos (una carpeta por marca)
Cada marca tiene su propia carpeta con `marca/estilo.json` (colores, letra, subtítulos), su guía, su aprendizaje y sus habilidades. Se crea con:
`.venv/bin/python herramientas/nuevo_proyecto.py "RUTA/MI_MARCA_VIDEO" --nombre "Mi Marca" --corto MM --primario "#HEX" --fondo "#HEX"`

Las herramientas de editar se corren **desde la carpeta del proyecto** (ahí está `marca/estilo.json`). La técnica es de todos; los colores, logos y datos son de cada proyecto y nunca se mezclan.

## Herramientas (qué usar para qué)
`EST` = la carpeta de este estudio. Todas se corren con `"$EST/.venv/bin/python" "$EST/herramientas/<script>.py" …`

| Tarea | Herramienta |
|---|---|
| **«Edita este video con mi estilo»**: crudo → nivel 1. Hace mejores tomas, cortes con zoom alterno, subtítulos de la marca, −14 LUFS y hoja QA | `editar.py VIDEO --pieza X [--solo-plan] [--formato 9x16] [--quitar mm:ss-mm:ss] [--dejar …]` (desde la carpeta del proyecto) |
| **Nivel 2 automático**: `pieza.json` con efectos del arsenal, subtítulos, sonidos y música con ducking → video terminado | `nivel2.py preparar --pieza X` → editar `10_TRABAJO/X/pieza.json` → `nivel2.py render --pieza X --borrador [--desde S --hasta S]` → `nivel2.py render --pieza X [--tambien 4x5,1x1]` · guía `ARSENAL/PLANTILLA_PIEZA.md` |
| **Fábrica de clips**: video largo → muchos cortos y medianos con la marca | `fabrica.py analizar VIDEO --lote L` → `elegir --lote L --auto` → `producir --lote L --borrador` → `hoja --lote L` → `producir` → `entregar --lote L --clips C01,..` · `FABRICA/LEEME.md`, `FABRICA/CRITERIOS_MOMENTOS.md` |
| Elegir mejores tomas sin tocar el video (repeticiones, arranques en falso, muletillas) | `tomas.py WORDS.json` → `plan.txt`, `plan.json`, `corte.words.json` |
| Transcribir con tiempos por palabra (SRT, VTT, JSON, captions de Remotion) | `transcribir.py VIDEO --idioma es` |
| Palabras con intención (énfasis, volumen, íconos) | `palabras.py` (lo usa `nivel2.py`) |
| Subtítulos animados quemados con el estilo de la marca | `subtitular.py VIDEO WORDS.json [--offset S] [--marca RUTA]` |
| Horizontal → vertical 9:16 siguiendo la cara | `vertical.py VIDEO --inicio S --fin S` |
| Recortar a la persona en video (texto detrás, rompe el marco) | `recortar.py VIDEO [--inicio S --fin S] [--verde] [--mov]` → `_persona.webm` (alfa) + `_mascara.mp4` |
| Seguir cara, manos y gestos (MediaPipe) | `seguir.py VIDEO` → `VIDEO.track.json` |
| Mejores momentos con puntaje explicable | `momentos.py VIDEO --out CARPETA [--cara]` |
| Looks de color (LUT) y muestra | `looks.py` · `looks.py --muestra VIDEO` → `FABRICA/luts/` |
| Fuentes libres de Google Fonts | `fuentes.py ["Familia:400,700"]` → `marca/fuentes/` |
| Voz en off por frases con tiempos por palabra (edge-tts) | `voz_lineas.py guion.json --out carpeta` · ejemplo `ejemplos/luz-restricciones/` |
| Música generada local (MusicGen; licencia NO comercial) | `musica.py "prompt" --seg 30 --variantes 4 --modelo small --out carpeta` |
| Música por partes, dos actos, alargar pista en el beat, detectar beats | `musica_por_partes.py` · `musica_dos_actos.py` · `extender_musica.py ENTRADA SALIDA --seg 46` · `beats.py` |
| Mezclar música bajo un video (ducking, tensión, silencio, −14 LUFS) | `mezclar_musica.py VIDEO MUSICA SALIDA --tension A-B --silencio B-C` |
| Sonidos 100 % sintetizados (64 del arsenal + cine + extra) | `sfx_arsenal.py` → `motion/remotion/public/sfx/` · `sfx_cine.py CARPETA` · `sfx_nuevos.py CARPETA` |
| Catálogo del arsenal (regenerar textos e índices) | `catalogo_arsenal.py [--indices]` (fuente: `ARSENAL/catalogo.json`) |
| Aprendizaje por proyecto (qué se usó, opinión, métricas → ranking) | `aprendizaje.py registrar\|opinion\|resultado\|ranking` (desde la carpeta del proyecto) |
| Demos del arsenal con la cara y la voz del usuario | `preparar_demo.py VIDEO [--inicio S] [--clips CARPETA]` |
| Modelos de IA (si falta alguno) | `descargar_modelos.py [--musica]` |
| Revisión rápida de todo | `doctor.py` |
| Quitar silencios | `.venv/bin/auto-editor VIDEO --margin 0.15s -o salida.mp4` |
| Cambios de escena | `.venv/bin/scenedetect -i VIDEO detect-adaptive list-scenes` |
| Descargar de YouTube/IG/TikTok (solo con permiso del usuario y para uso propio) | `yt-dlp -f "bv*+ba/b" -o "00_ENTRADA/%(title)s.%(ext)s" URL` |
| Separar voz y música, limpiar audio, quitar fondo de imagen | `.venv/bin/demucs --two-stems=vocals` · `noisereduce` · `pyloudnorm` · `rembg` |
| Leer texto en pantalla | `tesseract` |

## Motion graphics (Remotion)
`cd motion/remotion` · vista previa: `npx remotion studio` · render: `npx remotion render <Composicion> salida.mp4 --bundle-cache=false`

| Kit | Qué trae | Dónde |
|---|---|---|
| **Arsenal neutro** (63 demos) | texto detrás de la persona, rompe el marco, órbita, muro de videos, tarjetas 3D, holograma, neón, teléfono flotante, estilo Apple, checklist, gráficas, carrusel | `src/Arsenal/` · guía `src/Arsenal/ARSENAL.md` · revisar con `ARS-Hoja` |
| **Pantalla y demo** (27) | terminal, chat con IA, navegador, flujo de automatización, CRM, cursor con clics, zoom que sigue, cámara burbuja | `src/Arsenal/pantalla.tsx` · `PAN-Catalogo` |
| **Prueba y dinero** (24) | ticket, factura, pagos, tablero de ventas, odómetro, reseñas, testimonios, antes→después, embudo, calculadora | `src/Arsenal/prueba.tsx` · `PRU-Catalogo` · datos SIEMPRE reales en videos publicados |
| **Firma** (17) | rayos X en tu silueta, doble exposición, tú en ASCII, mini tú, salir del celular, pensamientos, etiqueta que sigue tu cabeza | `src/Arsenal/firma.tsx` · `FIR-Catalogo` |
| **Sonido** (64 + ducking) | golpes, whoosh, interfaz, dinero, tensión, transiciones, celebración; la música baja sola cuando hablas | `src/Arsenal/sonido.tsx` · qué sonido va con cada efecto: `src/Arsenal/sfxDemos.ts` · `SND-Catalogo` |
| **Subtítulos** (15 estilos) | karaoke, golpe, caja, íconos, volumen, gigante, editorial, mano, decodificar, tachar, contador, 3D, bilingüe, esquivar la cara | `src/Arsenal/pieza/Subtitulos.tsx` · `SUB-Catalogo` · guía `FABRICA/SUBTITULOS_Y_ACABADO.md` |
| **Luz** (explicador claro con IA) | titulares con desenfoque, palabra en degradado, escenas oscuras ↔ blancas, número de partículas, orbe, insignia, tarjetas de vidrio. Temas: `luz`, `luz_noche`, `cian_claro`, `cian_neon` (y propios) | `src/Arsenal/luz.tsx` (`<ConTema tema="…">`) · ficha `inspiracion/fichas/07_luz-explicador-ia.md` · ejemplo `LUZ-Restricciones` |
| **Pieza** (plantilla universal) | lo que arma `nivel2.py`: formatos vertical, mitad, pantalla_y_cara, horizontal, 4:5 y 1:1 | `src/Arsenal/pieza/` |

Para elegir efectos, empieza por `ARSENAL/INDICE_RAPIDO.md` (por momento, emoción o requisito) y luego `ARSENAL/CATALOGO.md` y `ARSENAL/RECETAS.md`.
Los catálogos con persona (ARS, FIR, SUB, SND) necesitan antes `preparar_demo.py`.

## FFmpeg
- Codificar: `herramientas/plataforma.py` da los argumentos (`video(cq=19)`). A mano en Mac: `-c:v libx264 -preset fast -crf 19`.
- Audio final para redes: `loudnorm=I=-14:TP=-1.5:LRA=11`.

## Flujo estándar «hazme clips de esto»
1. Si es enlace: yt-dlp a `00_ENTRADA/`. Con `ffprobe` mira duración y resolución.
2. Transcribe con `transcribir.py` y lee el `.txt` con marcas de tiempo.
3. Elige los mejores momentos:
   - gancho fuerte en los primeros 2 s;
   - una sola idea;
   - final con remate;
   - de 20 a 60 s para shorts.

   Propón la lista (tiempo, título y por qué) y espera el OK, salvo que el usuario haya dicho «decide tú».
4. Produce con la fábrica (`fabrica.py`) o a mano: `vertical.py` → `subtitular.py` → música y logo → loudnorm.
5. Control de calidad antes de entregar:
   - saca 3 o 4 fotogramas con `ffmpeg -ss T -frames:v 1` y MÍRALOS: encuadre de la cara, subtítulos legibles y fuera del 20 % inferior (ahí va la interfaz de TikTok y Reels);
   - revisa que no haya cortes a media palabra;
   - revisa que el audio no tenga picos.
6. Guarda en `20_ENTREGA/` y muéstraselo al usuario.

## Reglas
- Nunca borres ni sobrescribas videos en `00_ENTRADA/`.
- Cambios de gusto («letra más grande», «otro color») → edita `marca/estilo.json` del proyecto y vuelve a renderizar; así quedan para siempre.
- Remotion: todos los `@remotion/*` deben tener exactamente la misma versión que `remotion` (`npx remotion versions`).
- Remotion es gratis para personas y equipos de hasta 3; empresas más grandes necesitan licencia (remotion.dev/license).
- La música de MusicGen es de uso NO comercial (CC-BY-NC). Para anuncios de clientes, usa música con licencia.
- Datos, precios, reseñas y testimonios en un video publicado: solo los verdaderos.
- Inspiración: se copia la técnica, nunca el contenido ajeno (música, logos, clips).
- Videos largos: trabaja por tramos, avisa del tiempo estimado y corre los renders largos en segundo plano.
- Nunca escribas llaves de API ni contraseñas en archivos del estudio. Las guarda el usuario en sus variables de entorno.
