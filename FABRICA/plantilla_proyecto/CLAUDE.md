# Videos de {{NOMBRE}}

El usuario edita videos hablando en español. Tú ejecutas. Responde siempre en español, simple y sin jerga.
No quiere tocar la terminal: corre tú los comandos, muestra el resultado y pregunta solo lo necesario.
Al empezar una sesión lee `PROGRESO.md` y `marca/GUIA_DE_ESTILO.md`.

## Qué es de ESTE proyecto (identidad y memoria)
- `marca/estilo.json`: colores, letras, subtítulos, cortes y ajustes de la fábrica de clips (`fabrica`). Los gustos se cambian aquí y quedan para siempre.
- `marca/GUIA_DE_ESTILO.md`: lo aprobado ✅, lo que está en prueba 🧪 y lo descartado ❌, con historial. Se actualiza después de cada pieza.
- `marca/correcciones.json`: palabras que la transcripción escribe mal.
- `ARSENAL_{{CORTO}}.md`: qué efecto del arsenal cuenta cada idea de este negocio, la receta por tipo de pieza y las reglas de marca.
- `estructuras/`: recetas del proyecto en datos (momento → efectos → sonido).
- `aprendizaje/`: qué se usó en cada pieza, opinión del usuario y métricas. `RANKING.md` dice qué funciona.
- `00_ENTRADA/` (crudos, nunca se borran) · `10_TRABAJO/<pieza o lote>/` · `20_ENTREGA/` (solo finales, sin sobrescribir: `_v2`).

## Qué viene del ESTUDIO (reutilizable, no se copia aquí)
Estudio: `{{EST}}` (`$EST`). Herramientas en `$EST/herramientas/`, Python `$EST/.venv/bin/python`.
Arquitectura y formatos: `$EST/FABRICA/LEEME.md` · efectos: `$EST/ARSENAL/` (CATALOGO, INDICE_RAPIDO, RECETAS, GUIA_MOTION) · inspiración: `$EST/inspiracion/`.
Corre los comandos con ESTA carpeta como directorio actual (así toman `marca/` de aquí).

## Cómo se trabaja
- **Editar una grabación** → habilidad `editar-con-mi-estilo` (`editar.py` → `nivel2.py`).
- **Video largo → muchos clips** → habilidad `fabrica-de-clips` (`fabrica.py analizar → elegir → producir → hoja → entregar`).
- Al entregar: registrar en `aprendizaje/` y actualizar la guía y `PROGRESO.md`.

## Reglas de marca
- Nada de la marca de otros proyectos (colores, logos, CTA, kits con marca). La técnica sí se reutiliza.
- Datos, precios, fechas y testimonios: solo los verdaderos de este proyecto.
