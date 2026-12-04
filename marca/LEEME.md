# marca/ del estudio

Aquí solo viven las **fuentes libres** (`fuentes/`, 54 archivos OFL) que usan FFmpeg y `subtitular.py` cuando un proyecto no trae las suyas.

La marca de verdad (colores, letra, subtítulos, logo, música, correcciones de palabras) es **de cada proyecto**. Vive en `<carpeta del proyecto>/marca/` y se crea con:

```bash
.venv/bin/python herramientas/nuevo_proyecto.py "RUTA/MI_MARCA_VIDEO" --nombre "Mi Marca" --corto MM --primario "#HEX" --fondo "#HEX"
```

Más fuentes: `.venv/bin/python herramientas/fuentes.py "Familia:400,700"`.
