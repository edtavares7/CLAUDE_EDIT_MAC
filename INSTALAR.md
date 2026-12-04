# Instalar el estudio en una Mac

Escrito para que **Claude Code lo siga solo**. La persona solo abre Claude Code en esta carpeta y dice:
«instala el estudio siguiendo INSTALAR.md».

## Qué se necesita
- Mac con chip Apple (M1, M2, M3, M4 o más nuevo). Con Intel funciona, pero la IA es muy lenta.
- macOS 15 (Sequoia) o más nuevo. En versiones viejas el instalador baja versiones compatibles.
- Memoria: 16 GB recomendados. Con 8 GB funciona, pero los modelos grandes van justos.
- Disco: unos 20 GB libres.
- Internet. La primera vez se descargan unos 8–10 GB.
- Tiempo: de 30 a 60 minutos según el internet.

## Pasos (Claude)
1. **Revisar.** Corre `uname -m`, `sw_vers -productVersion` y `df -h .`, y dile al usuario qué encontraste.
2. **Homebrew.** Si `brew` no existe, NO lo instales tú: pide contraseña de administrador. Dale al usuario estas instrucciones y espera a que diga que terminó:
   - abrir la app **Terminal**;
   - pegar:
     ```bash
     /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
     ```
   - escribir su contraseña de la Mac cuando la pida (no se ve al escribir; es normal);
   - copiar y pegar las 2 líneas de «Next steps» que aparecen al final.
3. **Instalar todo.** Corre `bash instalar.sh` en segundo plano (tarda). Si el usuario quiere generar música con IA: `bash instalar.sh --musica` (+2.3 GB). El script:
   1. instala FFmpeg, yt-dlp, Tesseract, Node.js, git y uv con Homebrew;
   2. crea `.venv` con Python 3.11 e instala los paquetes de `requirements-mac.lock.txt` (versiones exactas). Si alguna no existe para esa Mac, usa `requirements-mac.txt` y, como último recurso, las versiones más nuevas;
   3. baja los modelos de IA a `herramientas/modelos/` (`descargar_modelos.py`);
   4. hace `npm ci` en `motion/remotion` y `motion/hyperframes`;
   5. corre `doctor.py`.
4. **Comprobar.** `doctor.py` debe terminar en «LISTO ✔». Si algo sale con ✘, usa la tabla de abajo.
5. **Prueba real** (5 minutos):
   ```bash
   .venv/bin/python herramientas/plataforma.py
   cd motion/remotion && npx remotion still LUZ-Restricciones-Cian-Neon ../../10_TRABAJO/prueba.png --frame=120 --bundle-cache=false
   ```
   Abre `10_TRABAJO/prueba.png` y míralo: debe verse un titular con letras en degradado cian sobre fondo oscuro.
6. **Demos del arsenal** (opcional; sirven para ver los catálogos con su cara). Pide al usuario un video suyo hablando a cámara de 30 s o más, ponlo en `00_ENTRADA/` y corre:
   ```bash
   .venv/bin/python herramientas/preparar_demo.py 00_ENTRADA/SU_VIDEO.mov --inicio 3
   ```
   Luego abre `npx remotion studio` (en `motion/remotion`) y muéstrale `ARS-Catalogo`, `FIR-Catalogo` y `SUB-Catalogo`.
7. **Su primera marca.** Pregunta el nombre, las siglas y 2 colores (principal y fondo) y crea su proyecto:
   ```bash
   .venv/bin/python herramientas/nuevo_proyecto.py "$HOME/Videos/MI_MARCA_VIDEO" --nombre "Mi Marca" --corto MM --primario "#HEX" --fondo "#HEX"
   ```
   Desde entonces se trabaja abriendo Claude Code en esa carpeta del proyecto.

## Si algo falla

| Síntoma | Arreglo |
|---|---|
| `brew: command not found` después de instalarlo | Faltaron las líneas de «Next steps». Corre `eval "$(/opt/homebrew/bin/brew shellenv)"` y agrégalo a `~/.zprofile` |
| `doctor.py`: FFmpeg sin `subtitles`, `drawtext` o `lut3d` | FFmpeg completo: `brew uninstall --ignore-dependencies ffmpeg && brew tap homebrew-ffmpeg/ffmpeg && brew install homebrew-ffmpeg/ffmpeg/ffmpeg` |
| Falla un paquete de Python al instalar | Reintenta `bash instalar.sh`. Si sigue, instala solo ese paquete sin versión: `uv pip install --python .venv/bin/python NOMBRE` |
| `transcribir.py` lento | En Mac Whisper corre en CPU (no hay GPU para CTranslate2). Es normal: ~1 min de cómputo por cada 2–4 min de audio en un chip M. Para pruebas rápidas: `--modelo small` |
| `recortar.py` dice «MPS no sirve para RVM» | Usa la CPU sola; es más lento pero sale igual. Para ir más rápido: `--modelo mobilenetv3` |
| Error de MPS en `musica.py` u otra herramienta con IA | `PYTORCH_ENABLE_MPS_FALLBACK=1` ya viene puesto. Si aun así falla, fuerza la CPU: `ESTUDIO_TORCH=cpu .venv/bin/python herramientas/musica.py …` |
| Remotion: «Cannot find module @remotion/compositor-darwin-arm64» | `cd motion/remotion && rm -rf node_modules && npm ci` |
| Remotion se ve sin 3D o lento | `remotion.config.ts` usa `angle` (GPU con Metal). Si da error: cambia a `Config.setChromiumOpenGlRenderer("swangle")` |
| Video final que no se reproduce en el iPhone | Revisa que lleve `-pix_fmt yuv420p` (las herramientas ya lo ponen) |
| Descarga de modelos cortada | Vuelve a correr `.venv/bin/python herramientas/descargar_modelos.py`; solo baja lo que falta |

## Actualizar
Cuando el dueño del repositorio agregue efectos nuevos: `git pull` y luego `bash instalar.sh` (solo instala lo nuevo).
