# Criterios para elegir momentos (fábrica de clips)

`momentos.py` propone y Claude decide. El puntaje (0–100) suma señales medibles y se puede explicar:

| Señal | Peso | De dónde sale |
|---|---|---|
| Gancho inicial | 30 | la primera frase (o la segunda) tiene pregunta, número, "nadie/nunca", "error/problema", "si eres…", "secreto/clave", palabras del proyecto (`fabrica.ganchos_extra`) |
| Densidad de ganchos | 16 | cuántas frases del tramo tienen esas señales |
| Energía de la voz | 16 | volumen relativo de la voz en el tramo (picos = convicción) |
| Remate final | 14 | la última frase cierra: "por eso", "así que", "la clave", frase corta con punto |
| Expresión de la cara | 12 | MediaPipe: boca abierta, cejas arriba, sonrisa, ojos abiertos (con `--cara`) |
| Pausa antes | 6 | silencio antes de empezar = arranque limpio |
| Ritmo | 6 | velocidad de habla por encima de lo normal |
| Castigos | −12 a −25 | empieza a media idea ("y…", "pero…"), termina en pregunta sin respuesta, órdenes al editor ("aquí elimina") en los bordes |

## Cómo afina Claude la lista
1. **El gancho manda.** Si la mejor frase de gancho está 1–2 frases antes, mover el inicio ahí (p. ej. empezar en la pregunta "¿Qué vas a aprender?").
2. **Una sola idea por corto.** Si el tramo mezcla dos temas, partirlo en dos clips.
3. **Remate:** terminar en una frase que cierre. Si no hay, cortar en la última frase completa con punto.
4. **Nada fuera de la verdad del proyecto:** precios, fechas y promesas como en los documentos maestros del proyecto. Si una toma dice otra cosa, avisar.
5. **Duración:** cortos 20–60 s (ideal 25–40); medianos 90–240 s; respetar lo que diga `estilo.json → fabrica`.
6. **Títulos:** 3–7 palabras con la promesa o la pregunta. Van como gancho en pantalla y en el nombre del archivo.
7. **Formato por clip:** si hay mucho que mostrar, usar `mitad`; si es pantalla con cara, `pantalla_y_cara`; si es para YouTube o VSL, `horizontal`.

## Señales que todavía no se miden (ideas)
Risa, aplausos o reacción de público · cambio de tono · palabras repetidas para énfasis · métricas de retención reales de clips anteriores para ajustar los pesos (se hará con `aprendizaje/`).
