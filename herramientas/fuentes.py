"""Descarga fuentes libres de Google Fonts (licencia OFL) como .ttf a marca/fuentes (para FFmpeg, subtitular.py, Blender, etc.).
En Remotion no hace falta: se cargan con @remotion/google-fonts.

Uso: .venv/bin/python herramientas/fuentes.py ["Familia:400,700" ...]   (sin argumentos baja el set del estudio)
"""
import re, sys, urllib.request
from pathlib import Path

DEST = Path(__file__).resolve().parent.parent / "marca" / "fuentes"
SET = ["Anton:400", "Bebas Neue:400", "Archivo Black:400", "Barlow Condensed:600,800", "Big Shoulders Display:800,900", "Sora:600,800",
       "Manrope:500,800", "Plus Jakarta Sans:500,800", "Space Grotesk:500,700", "Unbounded:700,900", "Syne:700,800", "Fraunces:600,900",
       "DM Serif Display:400", "Caveat:600,700", "Permanent Marker:400", "Kalam:400,700", "IBM Plex Mono:500,700", "Space Mono:400,700",
       "Bungee:400", "Lilita One:400", "Chango:400", "Titan One:400"]


def bajar(fam_pesos):
    """Baja los .ttf de la familia desde el repositorio oficial google/fonts (carpeta ofl/<familia>), sin itálicas."""
    import json
    fam = fam_pesos.split(":")[0]
    carpeta = fam.lower().replace(" ", "")
    lista = None
    for lic in ("ofl", "apache", "ufl"):   # cada familia vive en la carpeta de su licencia
        try:
            req = urllib.request.Request(f"https://api.github.com/repos/google/fonts/contents/{lic}/{carpeta}", headers={"User-Agent": "estudio-video"})
            lista = json.loads(urllib.request.urlopen(req, timeout=30).read()); break
        except Exception:
            continue
    if lista is None:
        raise RuntimeError("no está en google/fonts")
    out = []
    for it in lista:
        n = it["name"]
        if not n.endswith(".ttf") or "Italic" in n:
            continue
        f = DEST / n.replace("[", "_").replace("]", "").replace(",", "_")
        if not f.exists():
            f.write_bytes(urllib.request.urlopen(it["download_url"], timeout=60).read())
        out.append(f.name)
    return out


def main():
    DEST.mkdir(parents=True, exist_ok=True)
    for fp in (sys.argv[1:] or SET):
        try:
            print(f"{fp:28s} → {', '.join(bajar(fp))}")
        except Exception as e:
            print(f"{fp:28s} ✗ {e}")


if __name__ == "__main__":
    main()
