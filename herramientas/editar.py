"""EDITA ESTE VIDEO CON MI ESTILO — de la grabación cruda a la primera edición (nivel 1), con la marca del proyecto.

Pasos: transcribir → elegir mejores tomas (tomas.py) → cortar → (vertical 9:16 si hace falta)
       → subtítulos con la marca del proyecto → volumen estándar de redes (-14 LUFS) → hoja de control de calidad.
El nivel 2 (gráficos, rótulos, efectos según la ficha/guía de estilo) lo agrega Claude encima de `nivel1.mp4`.

Correr SIEMPRE con la carpeta del proyecto como directorio actual (ahí está marca/estilo.json).

Uso:
  python <estudio>/herramientas/editar.py VIDEO --pieza NOMBRE [--formato igual|9x16] [--pausa 0.30]
         [--solo-plan] [--sin-subs] [--rehacer]
  --solo-plan : se detiene después del plan de cortes (plan.txt) para revisarlo antes de cortar.
  --rehacer   : vuelve a transcribir aunque ya exista la transcripción.
Salida: <proyecto>/10_TRABAJO/<pieza>\\  (plan.txt, corte.mp4, nivel1.mp4, qa.png, resumen.json)
"""
import argparse, json, subprocess, sys, time
from pathlib import Path
from plataforma import video, video_seguro

EST = Path(__file__).resolve().parents[1]
PY = sys.executable
H = EST / "herramientas"


def correr(cmd, **kw):
    print("  $ " + " ".join(str(c) for c in cmd[:3]) + " ...", flush=True)
    return subprocess.run([str(c) for c in cmd], check=True, **kw)


def probe(video):
    o = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                                            "format=duration:stream=codec_type,width,height", "-of", "json", str(video)]))
    v = next(s for s in o["streams"] if s["codec_type"] == "video")
    return v["width"], v["height"], float(o["format"]["duration"]), any(s["codec_type"] == "audio" for s in o["streams"])


def proyecto():
    for d in (Path.cwd().resolve(), *Path.cwd().resolve().parents):
        if (d / "marca" / "estilo.json").exists():
            return d
    sys.exit("No encuentro la carpeta del proyecto (marca/estilo.json). Corre editar.py desde la carpeta del proyecto.")


def codificar(cmd_base, salida):
    """Codificador de la computadora (NVENC / libx264) y, si falla, libx264."""
    r = subprocess.run(cmd_base + [*video(19), str(salida)])
    if r.returncode != 0:
        subprocess.run(cmd_base + [*video_seguro(19), str(salida)], check=True)


def cortar(video, segs, salida, trabajo, con_audio, zoom=1.0, W=1080, H=1920):
    """zoom > 1: en tramos alternos se acerca la toma (disimula el salto de cabeza en cada corte)."""
    partes, une = [], ""
    for i, (a, b) in enumerate(segs):
        z = (f",crop=trunc(iw/{zoom}/2)*2:trunc(ih/{zoom}/2)*2:(iw-ow)/2:(ih-oh)*0.3,scale={W}:{H}:flags=lanczos"
             if zoom > 1 and i % 2 else "")
        partes.append(f"[0:v]trim=start={a}:end={b},setpts=PTS-STARTPTS{z},setsar=1[v{i}];")
        if con_audio:
            d = b - a
            partes.append(f"[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,"
                          f"afade=t=in:d=0.012,afade=t=out:st={max(0, d - 0.018):.3f}:d=0.018[a{i}];")
            une += f"[v{i}][a{i}]"
        else:
            une += f"[v{i}]"
    grafo = "".join(partes) + une + f"concat=n={len(segs)}:v=1:a={1 if con_audio else 0}" + ("[v][a]" if con_audio else "[v]")
    f_grafo = trabajo / "corte.filtro.txt"
    f_grafo.write_text(grafo, "utf-8")
    base = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-stats", "-i", str(video),
            "-/filter_complex", str(f_grafo), "-map", "[v]"]
    if con_audio:
        base += ["-map", "[a]", "-c:a", "aac", "-b:a", "192k"]
    codificar(base, salida)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("--pieza", required=True)
    ap.add_argument("--formato", default="igual", choices=["igual", "9x16"])
    ap.add_argument("--pausa", type=float, help="pausa máxima entre frases (s); por defecto la de estilo.json o 0.30")
    ap.add_argument("--solo-plan", action="store_true"); ap.add_argument("--sin-subs", action="store_true")
    ap.add_argument("--rehacer", action="store_true")
    ap.add_argument("--quitar", action="append", help="tramo extra a quitar, tiempos del ORIGINAL: 01:23.5-01:25 (repetible)")
    ap.add_argument("--dejar", action="append", help="tramo que tomas.py quitó pero SÍ se queda (repetible)")
    ap.add_argument("--zoom", type=float, help="acercamiento en cortes alternos (1 = sin zoom; por defecto el de estilo.json)")
    a = ap.parse_args()

    t_ini = time.time()
    video = Path(a.video).resolve()
    proy = proyecto()
    trabajo = proy / "10_TRABAJO" / a.pieza
    trabajo.mkdir(parents=True, exist_ok=True)
    W, Hh, dur, con_audio = probe(video)
    estilo = json.loads((proy / "marca" / "estilo.json").read_text("utf-8-sig"))
    if a.pausa is None:
        a.pausa = float(estilo.get("corte", {}).get("pausa_max", 0.30))
    print(f"Proyecto: {proy.name} · Pieza: {a.pieza}\nVideo: {video.name} · {W}x{Hh} · {dur:.1f} s")

    # 1) transcribir
    trans = trabajo / "transcripcion"
    f_words = trans / f"{video.stem}.words.json"
    if a.rehacer or not f_words.exists():
        print("[1/6] Transcribiendo…"); correr([PY, H / "transcribir.py", video, "--idioma", "es", "--out", trans])
    else:
        print("[1/6] Transcripción ya existe (usa --rehacer para repetirla)")

    # 2) mejores tomas
    print("[2/6] Eligiendo mejores tomas…")
    extra = ["--correcciones", proy / "marca" / "correcciones.json"] if (proy / "marca" / "correcciones.json").exists() else []
    for r in a.quitar or []: extra += ["--quitar", r]
    for r in a.dejar or []: extra += ["--dejar", r]
    correr([PY, H / "tomas.py", f_words, "--out", trabajo, "--pausa", a.pausa, "--duracion", round(dur, 2), *extra])
    plan = json.loads((trabajo / "plan.json").read_text("utf-8"))
    if a.solo_plan:
        print(f"\nPlan listo para revisar → {trabajo / 'plan.txt'}"); return

    # 3) cortar
    print(f"[3/6] Cortando {len(plan['segmentos'])} tramos…")
    corte = trabajo / "corte.mp4"
    zoom = a.zoom if a.zoom is not None else float(estilo.get("corte", {}).get("zoom_en_cortes", 1.0))
    cortar(video, plan["segmentos"], corte, trabajo, con_audio, zoom, W, Hh)

    # 4) formato
    base = corte
    if a.formato == "9x16" and W > Hh:
        print("[4/6] Reencuadre a vertical 9:16 siguiendo la cara…")
        base = trabajo / "corte_9x16.mp4"
        correr([PY, H / "vertical.py", corte, "--salida", base])
    else:
        print("[4/6] Formato: se queda como está")

    # 5) subtítulos con la marca del proyecto
    con_subs = base
    if not a.sin_subs:
        print("[5/6] Subtítulos con la marca del proyecto…")
        con_subs = trabajo / "subs.mp4"
        correr([PY, H / "subtitular.py", base, trabajo / "corte.words.json", "--salida", con_subs,
                "--marca", proy / "marca"], cwd=proy)
    else:
        print("[5/6] Sin subtítulos")

    # 6) audio a -14 LUFS + hoja de control
    print("[6/6] Volumen estándar de redes y hoja de control…")
    final = trabajo / "nivel1.mp4"
    if con_audio:
        subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(con_subs), "-c:v", "copy",
                        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k",
                        str(final)], check=True)
    else:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(con_subs), "-c", "copy", str(final)], check=True)
    _, _, dur_f, _ = probe(final)
    n = 8
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(final), "-vf",
                    f"fps={n}/{dur_f:.3f},scale=270:-2,tile={n}x1:padding=4", "-frames:v", "1",
                    str(trabajo / "qa.png")], check=True)

    resumen = {"pieza": a.pieza, "origen": str(video), "duracion_original": round(dur, 2),
               "duracion_final": round(dur_f, 2), "tramos": len(plan["segmentos"]),
               "descartes": len(plan["descartes"]), "nivel1": str(final), "minutos_proceso": round((time.time() - t_ini) / 60, 1)}
    (trabajo / "resumen.json").write_text(json.dumps(resumen, ensure_ascii=False, indent=1), "utf-8")
    print(f"\nLISTO nivel 1: {dur:.1f} s → {dur_f:.1f} s · {len(plan['descartes'])} descartes · "
          f"{resumen['minutos_proceso']} min\n  → {final}\n  → {trabajo / 'plan.txt'}\n  → {trabajo / 'qa.png'}")


if __name__ == "__main__":
    main()
