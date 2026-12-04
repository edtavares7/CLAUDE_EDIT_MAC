---
name: fabrica-de-clips
description: Convierte grabaciones largas en muchos cortos (reels) y medianos terminados con la marca del proyecto. Úsala cuando el usuario diga "sácame clips de este video", "hazme reels de esta grabación", "corta lo mejor", "convierte este en varios videos", o pase un video largo.
---

# Fábrica de clips (cualquier proyecto)

Estudio: `EST={{EST}}`. Directorio actual: la carpeta del proyecto.
`fabrica.py` = `"$EST/.venv/bin/python" "$EST/herramientas/fabrica.py"`. Arquitectura: `$EST/FABRICA/LEEME.md`.

1. **Analizar:** `fabrica.py analizar "VIDEO" --lote <LOTE>`. Por ejemplo, `lote-2026-12-03-podcast`.
   - Transcribe y mide gancho, energía de voz, expresión de la cara y remate.
   - Escribe `10_TRABAJO/<LOTE>/momentos.txt` con el porqué de cada puntaje.
2. **Elegir:** `fabrica.py elegir --lote <LOTE> --auto` → `clips.json`. Afínalo tú con `$EST/FABRICA/CRITERIOS_MOMENTOS.md`:
   - mueve el inicio a la frase gancho;
   - una sola idea por clip;
   - termina en un remate;
   - escribe un título de 3–7 palabras;
   - elige el formato por clip: `vertical`, `mitad`, `pantalla_y_cara` (pon `pantalla` [x,y,w,h]) u `horizontal`.

   Muéstrale al usuario la lista corta: tiempo, título y por qué. Espera su OK, salvo que haya dicho "decide tú".
3. **Producir el borrador:** `fabrica.py producir --lote <LOTE> --borrador`. Por cada clip:
   - corta el tramo;
   - elige las mejores tomas;
   - aplica el formato;
   - pone los efectos base con la marca (gancho, números, preguntas, CTA);
   - renderiza.
4. **Revisar:** `fabrica.py hoja --lote <LOTE>` y MIRA `hoja_lote.png`.
5. **Subir de nivel los mejores:** en `10_TRABAJO/<LOTE>-Cxx/pieza.json` cambia o agrega efectos del arsenal.
   - Usa `ARSENAL_<PROYECTO>.md`, `estructuras/` y `aprendizaje/RANKING.md`.
   - Los efectos de pantalla o app abren el panel en `mitad` y `horizontal`.
   - Después: `nivel2.py render --pieza <LOTE>-Cxx --borrador`.
6. **Final:** `fabrica.py producir --lote <LOTE> --solo C01,C03` (sin `--borrador`). Luego `fabrica.py entregar --lote <LOTE> --clips C01,C03`, que copia a `20_ENTREGA` y registra en aprendizaje.
7. **Opinión:** pregunta qué le gustó.
   - Regístralo con `aprendizaje.py opinion --pieza <LOTE>-Cxx --valor + | -`.
   - Actualiza `marca/GUIA_DE_ESTILO.md`.

Cuidar siempre:
- precios, fechas y promesas como en los documentos del proyecto;
- no cortar a media palabra;
- nada importante en el 20 % inferior;
- revisar fotogramas antes de entregar.
