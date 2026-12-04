"""Subtítulos animados estilo redes (palabra activa resaltada) y quemado con FFmpeg.

Lee los tiempos por palabra de transcribir.py y el estilo de <proyecto>/marca/estilo.json.

Uso:
  python herramientas/subtitular.py VIDEO WORDS.json [--salida X.mp4] [--palabras 3]
         [--offset SEG] [--solo-ass] [--marca CARPETA_MARCA]
  --offset: si VIDEO es un recorte que empieza en el segundo N del original, pasa N.
  --marca:  carpeta `marca` del proyecto. Si no se da, se busca `marca/estilo.json` subiendo
            desde la carpeta actual (cwd) y luego desde la del video. Si no hay ninguna,
            se detiene: NUNCA usa en silencio la marca de otro proyecto.
"""
import argparse, json, subprocess, shutil
from pathlib import Path
from plataforma import video, video_seguro

RAIZ = Path(__file__).resolve().parents[1]
ESTILO_DEF = {
    "fuente": "Montserrat ExtraBold", "tamano": 90, "color": "#FFFFFF", "resaltado": "#FFD400",
    "borde": "#000000", "grosor_borde": 6, "sombra": 2, "mayusculas": True,
    "posicion_vertical": 0.70, "palabras_por_linea": 3, "pop": True,
}


def ass_color(hexc, alpha="00"):
    h = hexc.lstrip("#"); return f"&H{alpha}{h[4:6]}{h[2:4]}{h[0:2]}".upper()


def t_ass(t):
    t = max(t, 0); h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def probe(video):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                   "stream=width,height", "-of", "json", str(video)])
    s = json.loads(out)["streams"][0]; return s["width"], s["height"]


def construir_ass(palabras, W, H, e, n_pal, offset):
    escala = H / 1920 if H > W else H / 1080 * 0.75
    tam = int(e["tamano"] * escala)
    marg_v = int(H * (1 - e["posicion_vertical"]))
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,{e['fuente']},{tam},{ass_color(e['color'])},{ass_color(e['resaltado'])},{ass_color(e['borde'])},&H80000000,-1,0,0,0,100,100,0,0,1,{e['grosor_borde']},{e['sombra']},2,60,60,{marg_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ps = [dict(p, start=p["start"] - offset, end=p["end"] - offset) for p in palabras]
    ps = [p for p in ps if p["end"] > 0]
    grupos, g = [], []
    for p in ps:
        if g and (len(g) >= n_pal or p["start"] - g[-1]["end"] > 0.6 or g[-1]["word"][-1:] in ".?!,"):
            grupos.append(g); g = []
        g.append(p)
    if g: grupos.append(g)

    lineas = []
    for gi, g in enumerate(grupos):
        fin_grupo = grupos[gi + 1][0]["start"] if gi + 1 < len(grupos) else g[-1]["end"] + 0.3
        fin_grupo = min(fin_grupo, g[-1]["end"] + 0.6)
        for i, p in enumerate(g):
            ini = p["start"]
            fin = g[i + 1]["start"] if i + 1 < len(g) else fin_grupo
            partes = []
            for j, q in enumerate(g):
                w = q["word"].upper() if e["mayusculas"] else q["word"]
                if j == i:
                    pop = r"\fscx115\fscy115\t(0,80,\fscx100\fscy100)" if e["pop"] else ""
                    partes.append(r"{\c" + ass_color(e["resaltado"]) + pop + "}" + w + r"{\r}")
                else:
                    partes.append(w)
            lineas.append(f"Dialogue: 0,{t_ass(ini)},{t_ass(fin)},Cap,,0,0,0,,{' '.join(partes)}")
    return cab + "\n".join(lineas) + "\n"


def buscar_marca(explicita, video):
    if explicita:
        m = Path(explicita).resolve()
        if m.name != "marca" and (m / "marca").is_dir():
            m = m / "marca"
        if not (m / "estilo.json").exists():
            raise SystemExit(f"No encuentro estilo.json en {m}")
        return m
    for inicio in (Path.cwd().resolve(), video.parent):
        for d in (inicio, *inicio.parents):
            if (d / "marca" / "estilo.json").exists():
                return d / "marca"
    raise SystemExit("No encontré la carpeta 'marca' del proyecto. Corre el comando desde la carpeta "
                     "del proyecto o usa --marca RUTA. (No se usa la marca de otro proyecto por defecto.)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("words")
    ap.add_argument("--salida"); ap.add_argument("--palabras", type=int)
    ap.add_argument("--offset", type=float, default=0.0)
    ap.add_argument("--solo-ass", action="store_true")
    ap.add_argument("--marca", help="carpeta marca del proyecto (por defecto se busca desde cwd)")
    a = ap.parse_args()

    video = Path(a.video).resolve()
    marca = buscar_marca(a.marca, video)
    print(f"Marca → {marca}")
    e = dict(ESTILO_DEF)
    e.update(json.loads((marca / "estilo.json").read_text("utf-8-sig")).get("subtitulos", {}))
    W, H = probe(video)
    palabras = json.loads(Path(a.words).read_text("utf-8"))
    ass = construir_ass(palabras, W, H, e, a.palabras or e["palabras_por_linea"], a.offset)
    salida = Path(a.salida).resolve() if a.salida else video.with_name(video.stem + "_sub.mp4")
    f_ass = salida.with_suffix(".ass"); f_ass.write_text(ass, "utf-8")
    print(f"ASS → {f_ass}")
    if a.solo_ass:
        return
    # fuentes del proyecto si tiene; si no, las compartidas del estudio (son solo tipografías, sin marca)
    fuentes = marca / "fuentes" if any((marca / "fuentes").glob("*.[ot]tf")) else RAIZ / "marca" / "fuentes"
    tmp = salida.parent
    # rutas relativas para evitar el escape de "C:" dentro del filtro de FFmpeg
    shutil.copy(f_ass, tmp / "_tmp_sub.ass")
    vf = f"subtitles=_tmp_sub.ass:fontsdir='{str(fuentes).replace(chr(92), '/').replace(':', chr(92) + ':')}'"
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-stats", "-i", str(video), "-vf", vf,
           *video(19), "-c:a", "copy", str(salida)]
    r = subprocess.run(cmd, cwd=tmp)
    if r.returncode != 0:
        i = cmd.index("-c:v"); cmd[i:i + len(video(19))] = video_seguro(19)
        subprocess.run(cmd, cwd=tmp, check=True)
    (tmp / "_tmp_sub.ass").unlink(missing_ok=True)
    print(f"Video subtitulado → {salida}")


if __name__ == "__main__":
    main()
