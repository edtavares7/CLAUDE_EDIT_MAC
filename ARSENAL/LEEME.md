# ARSENAL — biblioteca madre de efectos (compartida por TODOS los proyectos)

Aquí vive el mapa de todo lo que el estudio sabe hacer en video y cómo elegirlo.
El código está en `motion/remotion/src/Arsenal/`, los catálogos en video en `inspiracion/`,
y lo que cada proyecto aprende con el uso, en `<proyecto>/aprendizaje/`.

## Qué hay en esta carpeta
| Archivo | Para qué | ¿Se edita a mano? |
|---|---|---|
| `catalogo.json` | **Fuente de verdad**: cada componente, variantes, qué se ve, motion, momentos, usos, usos ampliados, qué evitar, sonido | Sí (Claude), al crear o mejorar un efecto |
| `taxonomia.json` | Vocabulario común: familias de motion, momentos del video (beats), requisitos | Sí, si aparece una etiqueta nueva |
| `CATALOGO.md` | Todo desglosado y legible, con número y minuto en su video catálogo | No: lo genera `herramientas/catalogo_arsenal.py` |
| `INDICE_RAPIDO.md` | Buscar por momento del video, tipo de movimiento, requisito o emoción | No (generado) |
| `indices/*.jpg` | Índice visual: todos los efectos de cada arsenal en una imagen | No (`--indices`) |
| `GUIA_MOTION.md` | Reglas de movimiento, ritmo, tiempos, legibilidad, sonido | Sí |
| `RECETAS.md` | Estructuras por tipo de video (reel, anuncio, VSL, tutorial…) con qué efecto va en cada momento | Sí, mejora con el ranking |
| `RANKING_GLOBAL.md` | Qué efectos funcionan mejor en todos los proyectos | No (`herramientas/aprendizaje.py`) |
| `aprendizaje/proyectos.json` | Lista de proyectos que aportan datos | Sí, al crear un proyecto |
| `PLANTILLA_PIEZA.md` | **Nivel 2 automático**: un video = corte.mp4 + pieza.json con los efectos en el tiempo (`herramientas/nivel2.py`) | Sí |
| `HOJA_DE_RUTA.md` | Qué falta construir y en qué orden | Sí |

## Cómo elegir efectos para un video (4 preguntas)
1. **¿Qué momento es?** Gancho, dolor, explicar, demo, prueba, oferta, CTA, transición o cierre → `INDICE_RAPIDO.md` → "Por momento".
2. **¿Qué tengo?** Solo la toma; persona recortada (`recortar.py`); grabación de pantalla; datos reales → "Por lo que necesitas tener".
3. **¿Qué debe sentir quien lo ve?** Confianza, urgencia, sorpresa, claridad… → "Por emoción".
4. **¿Qué ya funcionó?** Ver `<proyecto>/aprendizaje/RANKING.md`, luego `RANKING_GLOBAL.md`, luego la receta en `RECETAS.md`.

Regla de oro: **un efecto por idea, un cambio visual cada 2–3 s, y el efecto al servicio de lo que se dice** (ver `GUIA_MOTION.md`).

## Cómo crece el arsenal (para que nunca quede viejo)
1. Crear el componente en `src/Arsenal/<x>.tsx` con `tema` (sin colores fijos) y variantes.
2. Agregar su demo en `demos<X>.tsx` y su sonido en `sfxDemos.ts`.
3. Describirlo en `catalogo.json` (si falta, el generador avisa **FALTA DESCRIBIR** y termina con error).
4. Correr `herramientas/catalogo_arsenal.py --indices` y renderizar el catálogo en video (`XXX-Catalogo` → `inspiracion\…_vN.mp4`).
5. Si vino de una referencia, crear o actualizar su ficha en `inspiracion/fichas/`.

## Cómo aprende cada proyecto
Cada pieza entregada se anota en `<proyecto>/aprendizaje/registro.jsonl` con `herramientas/aprendizaje.py`:
- `registrar` al entregar: qué efectos (`Componente:variante@momento`), sonidos, tipo, formato y gancho.
- `opinion` cuando el usuario dice si le gustó (`+`, `=`, `-`), de toda la pieza o de un efecto (`--sobre`).
- `resultado` cuando hay métricas: vistas, retención a 3 s, retención media, guardados, compartidos, clics, leads.
- Cada comando recalcula `RANKING.md` del proyecto y `ARSENAL/RANKING_GLOBAL.md`.

Con 3+ usos, un efecto con buen puntaje pasa a ✅ en la `GUIA_DE_ESTILO.md` del proyecto y su receta sube en `RECETAS.md`. Si sale mal, se marca ❌ con el motivo.
Lo que se aprende de técnica (no de marca) se escribe aquí o en `inspiracion/fichas/` para que lo use cualquier proyecto.

## Arsenales actuales
- **Persona e interfaz:** 63 efectos.
- **Pantalla y demo:** 27.
- **Prueba y dinero:** 24.
- **Sonido:** 64 sonidos más ducking automático.

