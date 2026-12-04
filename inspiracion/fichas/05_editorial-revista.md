# 05 · Editorial azul (portada de revista)
Fuente: `videos/05_equipodeia-editorial-azul/editado.mp4` (equipodeia.com, muestra de 10 s) · Analizado: 2026-12-01

## Ritmo
- Toma continua (sin cortes de cámara); los cambios son de grafismo cada ~1.5–2 s, sincronizados con lo que dice ("nada de CapCut, nada de Edits, nada de Premiere").

## Subtítulos
- **Con serifa**, blancos, sobre pastilla azul marino semitransparente, centrados a media altura. Frases cortas.

## Look
- Etalonado frío/azulado, contraste suave, look de revista.
- Marco fino blanco a pocos píxeles del borde + línea de texto diminuto tipo cabecera de revista.

## Gráficos
- **Titular gigante con serifa ("YO NO EDITÉ") DETRÁS de la cabeza** (persona recortada encima): efecto portada de revista.
- Logo/ícono de marca con serifa elegante ("Claude") al mencionarla.
- Íconos de apps como fichas cuadradas redondeadas que aparecen una a una en fila.
- Frase en serifa itálica grande arriba ("*una frase.*").

## Estructura
- Afirmación provocadora ("yo no edité ni un segundo") → quién lo hizo → lo que NO usó (lista con fichas) → lo simple que es ("una frase y el video entero queda editado").

## Cómo replicarlo
- `recortar.py` → titular entre fondo y persona. Letras: Playfair Display / Instrument Serif (instaladas en `marca/fuentes`).
- Etalonado frío con FFmpeg (`colorbalance`/`curves`) o LUT; marco y cabecera en Remotion/HyperFrames.
- Ojo: los logos de terceros (CapCut, Premiere) son marcas registradas: mencionarlos está bien, usarlos con cuidado.

## Probado en
- (pendiente)
