---
name: editar-con-mi-estilo
description: Edita una grabación de principio a fin con el estilo de este proyecto (mejores tomas, cortes, subtítulos de marca, efectos del arsenal, sonido, entrega). Úsala cuando el usuario diga "edita este video", "edítalo con mi estilo", "hazme el reel de esta grabación" o pase un video para editar.
---

# Edita con mi estilo (cualquier proyecto)

`EST={{EST}}` (el estudio). Directorio actual: la carpeta del proyecto.
Cada herramienta se corre así: `"$EST/.venv/bin/python" "$EST/herramientas/<herramienta>.py" …`.

0. **Antes de empezar:**
   - lee `marca/GUIA_DE_ESTILO.md`, `marca/estilo.json`, `ARSENAL_<PROYECTO>.md` y `aprendizaje/RANKING.md`;
   - ponle nombre a la pieza (código corto).
1. **Plan de cortes:** `editar.py "VIDEO" --pieza X --solo-plan`.
   - Revisa `plan.txt` y enséñale al usuario, en pocas líneas, la duración antes → después y qué se quita.
   - Ajustes posibles: `--quitar`, `--dejar`, `--pausa`, `--zoom`.
2. **Corte limpio:** `editar.py "VIDEO" --pieza X [--formato 9x16]`. Mira `qa.png`.
3. **Nivel 2 con la plantilla universal** (`$EST/ARSENAL/PLANTILLA_PIEZA.md`):
   1. `nivel2.py preparar --pieza X [--layout vertical|mitad|pantalla_y_cara|horizontal]`.
   2. Llena `"efectos"` en `pieza.json`, con su `nota` en cada uno. Usa las recetas de `estructuras/`, el arsenal (`$EST/ARSENAL/INDICE_RAPIDO.md`) y el ranking.
   3. `nivel2.py render --pieza X --borrador` → mira `revision_borrador.png` → ajusta.
   4. `nivel2.py render --pieza X`.
4. **Entrega:**
   1. Copia a `20_ENTREGA/AAAA-MM-DD_X_formato.mp4`, sin sobrescribir.
   2. Mándale el archivo.
   3. Pregunta qué le gustó.
   4. Registra: `aprendizaje.py registrar --pieza X …` y luego `opinion`.
   5. Actualiza la guía y `PROGRESO.md`.
