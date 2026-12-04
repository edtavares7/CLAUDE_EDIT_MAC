"""Arma la pista de música de un anuncio por partes (tensión → silencio → resolución…), cada parte normalizada.

spec.json:
{"dur": 64.4, "lufs": -20, "partes": [
   {"archivo": "musica_tension/musica_1.wav", "desde": 0, "dur": 25.3, "fade_in": 0.05, "fade_out": 0.08, "gan_db": 0, "tono": 0, "vel": 1},
   {"silencio": 1.1},
   {"archivo": "musica_resolucion/musica_2.wav", "desde": 0, "dur": 38.0, "fade_in": 0.03, "fade_out": 1.5}
]}
Rutas relativas a la carpeta del spec. Si una parte pide más segundos de los que tiene la pista, la alarga con
extender_musica.py (corte en el beat). "tono" en semitonos (negativo = más grave) y "vel" (0.8 = más lenta) para efectos de descenso.

Uso: .venv/bin/python herramientas/musica_por_partes.py spec.json salida.wav
"""
import json, subprocess, sys, tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from plataforma import PY
PY = str(PY)


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]).strip())


def main():
    spec_p = Path(sys.argv[1]); salida = Path(sys.argv[2])
    spec = json.loads(spec_p.read_text("utf-8"))
    base = spec_p.parent
    tmp = Path(tempfile.mkdtemp(prefix="odm_"))
    piezas = []
    for i, p in enumerate(spec["partes"]):
        o = tmp / f"p{i:02d}.wav"
        if "silencio" in p:
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", str(p["silencio"]), str(o)], check=True)
            piezas.append(o); continue
        src = (base / p["archivo"]).resolve()
        vel = p.get("vel", 1.0)
        necesita = p.get("desde", 0) + p["dur"] * vel + 0.5
        k = 0
        while dur(src) < necesita:  # alargar en el beat
            ext = tmp / f"ext{i}_{k}.wav"
            subprocess.run([PY, str(RAIZ / "herramientas/extender_musica.py"), str(src), str(ext), "--seg", str(min(necesita + 1, dur(src) * 1.3))], check=True, capture_output=True)
            src = ext; k += 1
            if k > 4:
                break
        filtros = []
        if p.get("tono", 0) or vel != 1.0:
            r = 2 ** (p.get("tono", 0) / 12)
            filtros.append(f"asetrate=48000*{r:.5f},aresample=48000,atempo={max(0.5, vel / r):.5f}")
        filtros += [f"loudnorm=I={spec.get('lufs', -20)}:TP=-2:LRA=11", "aresample=48000",
                    f"afade=t=in:d={p.get('fade_in', 0.05)}", f"afade=t=out:st={p['dur'] - p.get('fade_out', 0.1):.3f}:d={p.get('fade_out', 0.1)}"]
        if p.get("gan_db", 0):
            filtros.append(f"volume={p['gan_db']}dB")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(p.get("desde", 0)), "-i", str(src), "-af", ",".join(filtros[:1]) if filtros and "asetrate" in filtros[0] else "anull",
                        "-ac", "2", "-ar", "48000", str(o) + ".a.wav"], check=True)
        resto = [x for x in filtros if "asetrate" not in x]
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(o) + ".a.wav", "-t", f"{p['dur']:.3f}", "-af", ",".join(resto), "-ac", "2", "-ar", "48000", str(o)], check=True)
        piezas.append(o)
    lista = tmp / "lista.txt"
    lista.write_text("".join(f"file '{x.as_posix()}'\n" for x in piezas), "utf-8")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lista), "-af", f"apad,atrim=0:{spec['dur']}",
                    "-ac", "2", "-ar", "48000", str(salida)], check=True)
    print(f"Música → {salida} ({dur(salida):.2f} s)")


if __name__ == "__main__":
    main()
