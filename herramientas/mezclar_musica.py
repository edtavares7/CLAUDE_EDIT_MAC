"""Mezcla música de fondo bajo un video ya renderizado (voz + efectos), con diseño sonoro:

- Ducking automático: la música baja cuando suena la voz (sidechain con el audio del video).
- Tramos opcionales: --tension A-B (música filtrada/apagada, sensación de amenaza),
  --silencio B-C (música fuera: silencio dramático), regresa con fade en C.
- Nivel de música fijado en LUFS antes del ducking; máster final a -14 LUFS (redes).

Uso:
  .venv/bin/python herramientas/mezclar_musica.py VIDEO MUSICA SALIDA
        [--lufs-musica -26] [--tension 4.46-8.36] [--silencio 8.36-13.15] [--dur 30]
"""
import argparse, json, re, subprocess


def lufs(f):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    return float(json.loads(re.findall(r"\{[^{}]*\}", r.stderr)[-1])["input_i"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("musica"); ap.add_argument("salida")
    ap.add_argument("--lufs-musica", type=float, default=-26)
    ap.add_argument("--tension"); ap.add_argument("--silencio")
    ap.add_argument("--dur", type=float, default=30)
    ap.add_argument("--regreso", type=float, default=0.8, help="segundos del regreso tras el silencio (0.03 = drop seco)")
    ap.add_argument("--sin-loudnorm", action="store_true", help="no normalizar aquí (el loudnorm dinámico rellena los silencios); normalizar después con ganancia fija")
    a = ap.parse_args()

    gan = 10 ** ((a.lufs_musica - lufs(a.musica)) / 20)
    full, lp = "1", "0"
    if a.tension:
        t1, t2 = map(float, a.tension.split("-"))
        # cruce suave 0.25 s de música completa → filtrada
        full = f"if(lt(t,{t1}),1,if(lt(t,{t1 + 0.25}),1-(t-{t1})/0.25,0))"
        lp = f"if(lt(t,{t1}),0,if(lt(t,{t1 + 0.25}),(t-{t1})/0.25,if(lt(t,{t2 - 0.15}),1,if(lt(t,{t2}),({t2}-t)/0.15,0))))"
    if a.silencio:
        s1, s2 = map(float, a.silencio.split("-"))
        if not a.tension:
            full = f"if(lt(t,{s1 - 0.15}),1,if(lt(t,{s1}),({s1}-t)/0.15,0))"
        full = f"if(lt(t,{s2}),{full},min(1,(t-{s2})/{max(a.regreso, 0.01)}))"
    fin = a.dur
    fc = (
        f"[1:a]aresample=48000,volume={gan:.4f},afade=t=in:d=0.3,afade=t=out:st={fin - 1.4}:d=1.4,asplit[m1][m2];"
        f"[m1]volume='{full}':eval=frame[mf];"
        f"[m2]lowpass=f=550,lowpass=f=550,volume='{lp}':eval=frame[ml];"
        f"[mf][ml]amix=inputs=2:normalize=0[mus];"
        f"[0:a]aresample=48000,asplit[v][key];"
        f"[mus][key]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350:makeup=1[duck];"
        f"[v][duck]amix=inputs=2:normalize=0" + ("" if a.sin_loudnorm else ",loudnorm=I=-14:TP=-1.5:LRA=11") + "[out]"
    )
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", a.video, "-i", a.musica,
                    "-filter_complex", fc, "-map", "0:v", "-map", "[out]", "-c:v", "copy", "-c:a", "aac",
                    "-b:a", "192k", "-t", str(fin), a.salida], check=True)
    print(f"Mezcla -> {a.salida}  (ganancia musica {gan:.3f})")


if __name__ == "__main__":
    main()
