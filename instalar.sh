#!/bin/bash
# Instalador del estudio CLAUDE_EDIT_MAC (Mac con chip Apple, macOS 15 o más nuevo).
# Uso (desde la carpeta del estudio):   bash instalar.sh            → todo menos la música IA
#                                        bash instalar.sh --musica   → también MusicGen (2.3 GB)
# Se puede correr las veces que quieras: solo instala lo que falta.
set -u
cd "$(dirname "$0")"
EST="$(pwd)"
MUSICA=""
[ "${1:-}" = "--musica" ] && MUSICA="--musica"

paso() { printf "\n\033[1;36m▶ %s\033[0m\n" "$1"; }
ok()   { printf "  \033[32m✔\033[0m %s\n" "$1"; }
alto() { printf "\n\033[1;31m✘ %s\033[0m\n" "$1"; exit 1; }

paso "1/7 Revisando la computadora"
[ "$(uname)" = "Darwin" ] || alto "Este instalador es para Mac."
ARQ="$(uname -m)"
VER="$(sw_vers -productVersion)"
ok "macOS $VER · procesador $ARQ"
[ "$ARQ" = "arm64" ] || echo "  ⚠ Mac con Intel: funciona, pero la IA será muy lenta. Se recomienda chip M1 o más nuevo."
MAYOR="${VER%%.*}"
[ "$MAYOR" -ge 15 ] 2>/dev/null || echo "  ⚠ macOS $VER: se recomienda 15 o más nuevo (algunas versiones exactas no existen para macOS viejo; se instalarán otras compatibles)."
LIBRE_GB=$(df -g "$EST" | awk 'NR==2{print $4}')
[ "${LIBRE_GB:-0}" -ge 25 ] || echo "  ⚠ Quedan ${LIBRE_GB} GB libres; la instalación ocupa unos 15–20 GB."

paso "2/7 Homebrew (el instalador de programas de Mac)"
if ! command -v brew >/dev/null 2>&1; then
  for b in /opt/homebrew/bin/brew /usr/local/bin/brew; do [ -x "$b" ] && eval "$("$b" shellenv)"; done
fi
if ! command -v brew >/dev/null 2>&1; then
  cat <<'EOF'

  Falta Homebrew. Lo tiene que instalar la persona dueña de la Mac (pide su contraseña):
    1. Abre la app "Terminal".
    2. Pega esta línea y presiona Enter:
       /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    3. Al terminar, sigue las 2 líneas "Next steps" que imprime (agregan brew al PATH).
    4. Vuelve a correr:  bash instalar.sh
EOF
  exit 1
fi
ok "Homebrew $(brew --version | head -1 | awk '{print $2}')"

paso "3/7 Programas: FFmpeg, yt-dlp, Tesseract, Node.js, git, uv"
for p in ffmpeg yt-dlp tesseract tesseract-lang node git uv; do
  if brew list --formula "$p" >/dev/null 2>&1; then ok "$p"; else echo "  ↓ $p"; brew install "$p" || alto "No se pudo instalar $p"; fi
done
FILTROS="$(ffmpeg -hide_banner -filters 2>/dev/null)"
for f in subtitles drawtext lut3d loudnorm; do
  echo "$FILTROS" | grep -q " $f " && ok "FFmpeg tiene $f" || echo "  ⚠ FFmpeg SIN el filtro '$f'. Arreglo (ver INSTALAR.md, sección FFmpeg completo):
     brew uninstall --ignore-dependencies ffmpeg && brew tap homebrew-ffmpeg/ffmpeg && brew install homebrew-ffmpeg/ffmpeg/ffmpeg"
done

paso "4/7 Python 3.11 y paquetes (unos 3 GB)"
[ -x .venv/bin/python ] || uv venv --python 3.11 .venv || alto "No se pudo crear .venv"
if uv pip install --python .venv/bin/python -r requirements-mac.lock.txt; then
  ok "paquetes con versiones exactas"
elif uv pip install --python .venv/bin/python -r requirements-mac.txt; then
  ok "paquetes principales con versiones exactas (dependencias ajustadas a esta Mac)"
else
  echo "  ⚠ Algunas versiones exactas no existen para esta Mac; instalando las más nuevas compatibles…"
  sed 's/==.*//' requirements-mac.txt | grep -v '^#' | grep -v '^$' > .venv/req-libre.txt
  uv pip install --python .venv/bin/python -r .venv/req-libre.txt || alto "No se pudieron instalar los paquetes de Python"
  ok "paquetes (versiones más nuevas: revisar con doctor.py)"
fi

paso "5/7 Modelos de IA (Whisper, recorte de persona, cara y manos)"
.venv/bin/python herramientas/descargar_modelos.py $MUSICA || alto "Falló la descarga de modelos (vuelve a correr; retoma donde se quedó)"

paso "6/7 Remotion y HyperFrames (motion graphics)"
(cd motion/remotion && npm ci --no-audit --no-fund) || alto "Falló npm ci en motion/remotion"
(cd motion/remotion && npx remotion browser ensure) || echo "  ⚠ El navegador de Remotion se bajará en el primer render."
ok "Remotion"
(cd motion/hyperframes && npm ci --no-audit --no-fund) && ok "HyperFrames" || echo "  ⚠ HyperFrames no se instaló (opcional)."
[ -f motion/remotion/public/sfx/manifest.json ] || .venv/bin/python herramientas/sfx_arsenal.py

paso "7/7 Revisión final"
.venv/bin/python herramientas/doctor.py
echo
echo "Siguiente (opcional): para ver los catálogos del arsenal con TU cara y TU voz:"
echo "  .venv/bin/python herramientas/preparar_demo.py RUTA/A/TU_VIDEO.mov --inicio 3"
