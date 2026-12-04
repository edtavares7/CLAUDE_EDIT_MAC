# Biblioteca de inspiración (compartida por TODOS los proyectos)

Aquí se guardan videos que le gustan al usuario y lo que Claude aprende de ellos.
No pertenece a ninguna marca: sirve para cualquier proyecto.

## Cómo se usa
1. **Subir un video:** crea una carpeta en `videos/` con número y nombre corto
   (`videos/01_subtitulos-grandes/`) y pon ahí el video, o pásale el enlace a Claude.
   Opcional: un `notas.txt` con lo que te gusta ("los cortes", "la letra", "el gancho").
2. **Claude lo analiza** (cortes de escena, fotogramas, transcripción, texto en pantalla, audio)
   y escribe una **ficha** en `fichas/` con el mismo número: `fichas/01_subtitulos-grandes.md`.
3. **En cualquier proyecto** se pide "usa el estilo 01" y Claude aplica la ficha
   con la marca DE ESE PROYECTO (sus colores, su letra, su logo).

## Reglas
- Se copia el **estilo y la técnica** (ritmo, tipo de subtítulos, transiciones, estructura, look).
  Nunca el contenido ajeno tal cual: ni su música, ni sus logos, ni sus clips.
- Las fichas no llevan colores de ninguna marca propia: describen la técnica en neutro
  ("resaltado de color de acento", no "el amarillo de mi marca").
- Lo aprendido en una ficha que funcione bien se marca como **probado** con el video donde se usó.

## Formato de una ficha (`fichas/NN_nombre.md`)
```
# NN · Nombre del estilo
Fuente: videos/NN_nombre/archivo.mp4 (o enlace)   ·   Analizado: AAAA-MM-DD
Qué le gusta al usuario: ...
## Ritmo        (duración media de toma, cortes por minuto, dónde cae el gancho)
## Subtítulos   (palabras por línea, tamaño, posición, animación, mayúsculas)
## Look         (encuadre, color, grano, zooms)
## Gráficos     (tipo de animaciones, transiciones)
## Sonido       (música sí/no, efectos, silencios, volumen)
## Estructura   (gancho → desarrollo → remate → CTA, con segundos)
## Cómo replicarlo   (herramienta y ajustes concretos: estilo.json, HyperFrames, Remotion)
## Probado en   (proyecto · video · resultado)
```

## Índice de fichas
| # | Ficha | Necesita recorte | Dificultad |
|---|---|---|---|
| 01 | [Tarjetas flotantes + simulación de nicho](fichas/01_tarjetas-flotantes-nicho.md) | Sí | Media (+ IA de video opcional) |
| 02 | [Estilo Apple — tutorial por pasos](fichas/02_estilo-apple-tutorial.md) | No | Baja |
| 03 | [Lista de efectos (catálogo)](fichas/03_lista-de-efectos.md) | No | Baja · incluye 17 técnicas para la biblioteca |
| 04 | [Muro de videos + sándwich](fichas/04_muro-de-videos-sandwich.md) | Sí (hook) | Media |
| 05 | [Editorial azul (revista)](fichas/05_editorial-revista.md) | Sí | Media |
| 06 | [VSL vertical de curso con B-roll de IA](fichas/06_vsl-vertical-broll-ia.md) | No (sí para la silueta roja) | Alta (B-roll IA con tu clon) |
| 07 | ["Luz" — explicador claro con IA (estudio oscuro ↔ gráficos blancos)](fichas/07_luz-explicador-ia.md) | No | Media · kit `Arsenal/luz.tsx` + ejemplo `LUZ_ejemplo_restricciones_9x16_v1.mp4` |

`videos/00_equipodeia-showreel` = carrusel de decenas de estilos (referencia de "biblioteca", no ficha).

## Arsenal construido a partir de estas fichas
Catálogo maestro de todos los efectos (qué es, cuándo usarlo, recetas, ranking de lo que funciona): `CLAUDE_EDIT_MAC/ARSENAL/LEEME.md`.
Todos los efectos de las fichas 01–05 (y variantes extra) ya existen como componentes en `motion/remotion/src/Arsenal/` — ver `ARSENAL.md` y el video `ARSENAL_catalogo_9x16_v2.mp4` en esta carpeta.
Segundo arsenal, **Pantalla y demo** (enseñar software: terminal, chat con IA, flujos, cursor, zoom que sigue, cámara burbuja…): `PANTALLA_catalogo_9x16_v2.mp4`.
Tercer arsenal, **Prueba y dinero** (tickets, ventas, pagos, reseñas, testimonios, embudo, sellos…): `PRUEBA_catalogo_9x16_v2.mp4`.
Cuarto arsenal, **Sonido** (64 sonidos sintetizados + ducking automático): `SONIDOS_catalogo_9x16_v2.mp4`. Los catálogos v2 ya llevan sonido.

## Herramientas para estas fichas
- Recorte de persona: `herramientas/recortar.py` (RVM en GPU; ~8 cuadros/s en 1080×1920 → un reel de 45 s ≈ 3 min).
- Fuentes libres en `marca/fuentes`: Inter, JetBrains Mono, Instrument Serif, Playfair Display, Montserrat.
