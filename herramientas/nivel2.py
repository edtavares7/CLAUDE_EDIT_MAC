"""NIVEL 2 AUTOMÁTICO — plantilla universal de pieza (composición Remotion "Pieza").

Un video = corte.mp4 (de editar.py) + pieza.json (qué efecto del arsenal va en qué segundo) → nivel2.mp4.
Correr desde la carpeta del PROYECTO (la que tiene marca/estilo.json).

  preparar --pieza AN01     crea 10_TRABAJO/AN01/pieza.json (si no existe) con la toma, palabras, subtítulos y colores
                            de la marca, y frases.txt (frases con tiempos para planear los efectos). Enlaza el corte en Remotion.
  render   --pieza AN01 [--borrador] [--desde S --hasta S]
                            prepara recortes de persona por tramo (solo donde hacen falta), pone la receta de sonido
                            de cada efecto, valida, renderiza, normaliza audio a -14 LUFS y hace la hoja de revisión.
  revisar  --pieza AN01     solo la hoja de revisión (un fotograma a la mitad de cada efecto) del último render.

pieza.json → "efectos": [{"desde": 0.2, "hasta": 3.0, "efecto": "TextoDetras", "variante": "revista",
                         "props": {"texto": "ESCALA"}, "nota": "gancho"}]
Efectos válidos: los de motion/remotion/src/Arsenal/pieza/registro.tsx (ver ARSENAL/CATALOGO.md).
"""
import argparse, json, os, shutil, subprocess, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REMOTION = RAIZ / "motion" / "remotion"
from plataforma import PY, video
PERSONA = {"TextoDetras", "RompeMarco", "Orbita", "MuroDetras", "TarjetasDetras", "FondoNuevo", "RecortePapel", "Holograma", "ContornoNeon", "LluviaDetras",
           "RayosX", "SiluetaVentana", "PersonaASCII", "MiniTu", "SalirCelular", "Pensamientos", "FocoConfesion"}
# efectos que se pegan a la cara o a la mano (seguir.py / MediaPipe)
SEGUIMIENTO = {"MiniTu", "Pensamientos", "FocoConfesion", "CongeladoJugada", "EtiquetaSigue", "TarjetaEnMano"}
ALIAS_CATALOGO = {"Garabatos": "Garabato"}


def proyecto_corto(carpeta: Path):
    pj = RAIZ / "ARSENAL" / "aprendizaje" / "proyectos.json"
    if pj.exists():
        for p in json.loads(pj.read_text(encoding="utf-8")):
            if Path(p["carpeta"]).resolve() == carpeta.resolve():
                return p["corto"]
    return carpeta.name[:12].replace(" ", "_")


def tema_de(estilo):
    c = estilo.get("colores", {})
    fondo = c.get("fondo", "#05070A")
    lum = sum(int(fondo[i:i + 2], 16) for i in (1, 3, 5)) / 3
    claro = lum > 128
    # acento = el color de la marca que MÁS se distingue del fondo (p. ej. con fondo azul oscuro: el amarillo, no el azul)
    def luz(h):
        r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
        f = lambda x: x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
    contraste = lambda a, b: (max(luz(a), luz(b)) + 0.05) / (min(luz(a), luz(b)) + 0.05)
    cands = [c[k] for k in ("primario", "primario_suave", "secundario", "acento_cta") if c.get(k)]
    cands = sorted(cands, key=lambda x: -contraste(x, fondo)) or ["#00E5FF"]
    acento = c.get("primario") if c.get("primario") and contraste(c["primario"], fondo) >= 4.5 else cands[0]
    acento2 = c.get("primario_suave") or next((x for x in cands if x != acento), acento)
    return {"nombre": estilo.get("marca", "marca")[:30], "fondo": fondo, "fondo2": c.get("fondo_2", c.get("secundario", fondo) if claro else fondo), "acento": acento,
            "acento2": acento2, "alerta": c.get("acento", "#FF4A5E") if c.get("acento") != acento else "#FF4A5E", "texto": c.get("texto", "#111" if claro else "#FFF"),
            "suave": c.get("gris", "#8A94A6"), "tarjeta": "rgba(255,255,255,0.96)" if claro else "rgba(14,20,28,0.92)",
            "borde": acento + "73", "claro": claro}


def subs_de(estilo):
    s = estilo.get("subtitulos", {})
    return {"activo": True, "tamano": s.get("tamano", 90), "color": s.get("color", "#FFFFFF"), "resaltado": s.get("resaltado", "#00E5FF"),
            "borde": s.get("borde", "#000000"), "grosor_borde": s.get("grosor_borde", 6), "sombra": s.get("sombra", 2), "mayusculas": s.get("mayusculas", True),
            "posicion_vertical": s.get("posicion_vertical", 0.7), "palabras_por_linea": s.get("palabras_por_linea", 3), "pop": s.get("pop", True),
            "estilo": s.get("estilo", "karaoke"), "fuente": s.get("fuente"), "color_enfasis": s.get("color_enfasis"),
            "esquivar_cara": s.get("esquivar_cara", True), "ocultar_en_pausas": s.get("ocultar_en_pausas", False)}


def probe(v):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate:format=duration", "-of", "json", str(v)],
                       capture_output=True, text=True, check=True)
    j = json.loads(o.stdout); st = j["streams"][0]; n, d = st["r_frame_rate"].split("/")
    return st["width"], st["height"], round(int(n) / int(d)), float(j["format"]["duration"])


def enlazar(origen: Path, destino: Path):
    destino.parent.mkdir(parents=True, exist_ok=True)
    if destino.exists() and destino.stat().st_size == origen.stat().st_size:
        return
    if destino.exists():
        destino.unlink()
    try:
        os.link(origen, destino)          # mismo disco: no ocupa espacio extra
    except OSError:
        shutil.copy2(origen, destino)


def frases(palabras):
    out, cur = [], []
    for i, w in enumerate(palabras):
        cur.append(w); sig = palabras[i + 1] if i + 1 < len(palabras) else None
        if w["word"].strip()[-1:] in ".?!" or not sig or sig["start"] - w["end"] > 0.6:
            out.append((cur[0]["start"], cur[-1]["end"], " ".join(x["word"].strip() for x in cur))); cur = []
    return out


def rutas(a):
    proy = Path.cwd()
    if not (proy / "marca" / "estilo.json").exists():
        sys.exit("Corre nivel2.py desde la carpeta del proyecto (la que tiene marca/estilo.json).")
    trab = proy / "10_TRABAJO" / a.pieza
    corto = proyecto_corto(proy)
    pub_rel = f"piezas/{corto}/{a.pieza}"
    return proy, trab, corto, pub_rel, REMOTION / "public" / pub_rel


LAYOUTS = {"vertical": (1080, 1920), "mitad": (1080, 1920), "pantalla_y_cara": (1080, 1920), "horizontal": (1920, 1080), "4x5": (1080, 1350), "1x1": (1080, 1080)}


def rect_cara(video):
    """Zona típica de la cara en el video (mediana del seguimiento, muestreando 1 de cada 6 cuadros)."""
    pista = video.with_suffix(".cara.json")
    if not pista.exists():
        subprocess.run([str(PY), str(RAIZ / "herramientas" / "seguir.py"), str(video), "--out", str(pista), "--cada", "6", "--ancho", "1920"], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    t = json.loads(pista.read_text(encoding="utf-8")); cs = [c for c in t["cara"] if c]
    import statistics as st
    if not cs:
        cs = caras_pequenas(video)   # MediaPipe no ve caras chicas (burbuja de cámara): respaldo con YuNet
    if not cs:
        return None
    cx, cy, w, h = (st.median(c[k] for c in cs) for k in range(4))
    return [round(cx - w / 2), round(cy - h / 2), round(w), round(h)]


def caras_pequenas(video, muestras=24):
    """Detecta caras pequeñas (p. ej. la cámara en una esquina de una grabación de pantalla) con YuNet. Devuelve [cx, cy, w, h]."""
    import cv2
    cap = cv2.VideoCapture(str(video)); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1
    W, H = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    det = cv2.FaceDetectorYN.create(str(RAIZ / "herramientas" / "modelos" / "face_detection_yunet_2023mar.onnx"), "", (W, H), 0.6)
    out = []
    for k in range(muestras):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(n * (k + 0.5) / muestras)); ok, fr = cap.read()
        if not ok: continue
        _, caras = det.detect(fr)
        if caras is not None and len(caras):
            x, y, w, h = max(caras, key=lambda c: c[14])[:4]
            out.append([x + w / 2, y + h / 2, w, h])
    cap.release()
    return out


def preparar(a):
    proy, trab, corto, pub_rel, pub = rutas(a)
    base = trab / (a.base or ("corte_9x16.mp4" if (trab / "corte_9x16.mp4").exists() and (a.layout or "vertical") in ("vertical", "mitad", "4x5", "1x1") else "corte.mp4"))
    if not base.exists():
        sys.exit(f"No existe {base}. Primero: editar.py VIDEO --pieza {a.pieza}")
    enlazar(base, pub / base.name)
    W, H, fps, dur = probe(base)
    layout = a.layout or ("horizontal" if W > H else "vertical")
    ancho, alto = LAYOUTS[layout]
    formato = {"layout": layout, "fuente": {"w": W, "h": H}}
    if layout in ("mitad", "pantalla_y_cara", "4x5", "1x1") or a.tambien:
        c = rect_cara(base)
        if c: formato["cara"] = c
    if layout == "pantalla_y_cara":
        formato["pantalla"] = json.loads(a.pantalla) if a.pantalla else [round(W * 0.03), round(H * 0.05), round(W * 0.62), round(H * 0.88)]
    estilo = json.loads((proy / "marca" / "estilo.json").read_text(encoding="utf-8-sig"))
    palabras = [{"word": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3)} for w in json.loads((trab / "corte.words.json").read_text(encoding="utf-8"))]
    sys.path.insert(0, str(RAIZ / "herramientas")); import palabras as PAL
    claves = estilo.get("fabrica", {}).get("ganchos_extra", []) + estilo.get("subtitulos", {}).get("palabras_clave", [])
    palabras = PAL.enriquecer(palabras, base, claves)
    vieja = json.loads((trab / "pieza.json").read_text(encoding="utf-8")).get("palabras", []) if (trab / "pieza.json").exists() else []
    if len(vieja) == len(palabras) and all(x["word"] == y["word"] for x, y in zip(vieja, palabras)):
        for x, y in zip(vieja, palabras):   # respetar lo que Claude o el usuario marcaron a mano
            for k in ("e", "ic", "tachar"):
                if k in x: y[k] = x[k]
                elif k in y and x.get("_auto") is False: y.pop(k)
    pista = None
    if estilo.get("subtitulos", {}).get("esquivar_cara", True) and layout in ("vertical", "4x5", "1x1"):
        pista = pub / f"{base.stem}.track.json"
        if not pista.exists():
            subprocess.run([str(PY), str(RAIZ / "herramientas" / "seguir.py"), str(pub / base.name), "--out", str(pista), "--cada", "3"], check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    cortes = []
    if (trab / "plan.json").exists():
        acum = 0.0
        for sg in json.loads((trab / "plan.json").read_text(encoding="utf-8")).get("segmentos", [])[:-1]:
            ini, fin = (sg["inicio"], sg["fin"]) if isinstance(sg, dict) else (sg[0], sg[1])
            acum += fin - ini; cortes.append(round(acum, 2))
    acabado = {**estilo.get("acabado", {}), "cortes": cortes}
    pj = trab / "pieza.json"
    comun = {"base": f"{pub_rel}/{base.name}", "palabras": palabras, "dur": round(dur, 3), "fps": fps, "ancho": ancho, "alto": alto, "formato": formato}
    if pj.exists():
        p = json.loads(pj.read_text(encoding="utf-8"))
        if not a.layout and p.get("formato"):     # conservar el formato elegido antes
            comun["formato"] = {**formato, **p["formato"], "fuente": formato["fuente"]}
            comun["ancho"], comun["alto"] = LAYOUTS[comun["formato"]["layout"]]
        p.update(comun)
        p.setdefault("acabado", {}); p["acabado"]["cortes"] = cortes
        for k, v in acabado.items(): p["acabado"].setdefault(k, v)
        p["subs"] = {**subs_de(estilo), **{k: v for k, v in p.get("subs", {}).items() if k not in ("track",)}}
        print("pieza.json ya existía: actualicé toma, palabras, duración y formato; tus efectos se conservan.")
    else:
        p = {"proyecto": estilo.get("marca", proy.name), "pieza": a.pieza, **comun, "tema": tema_de(estilo), "subs": subs_de(estilo),
             "efectos": [], "sonidos": [], "musica": None, "volumen_sfx": 1, "acabado": acabado}
    if pista: p["subs"]["track"] = f"{pub_rel}/{pista.name}"
    pj.write_text(json.dumps(p, ensure_ascii=False, indent=1), encoding="utf-8")
    fr = frases(palabras)
    (trab / "frases.txt").write_text("\n".join(f"{a_:7.2f} – {b:7.2f}  {t}" for a_, b, t in fr), encoding="utf-8")
    print(f"Listo: {pj}\n{len(fr)} frases en frases.txt · fuente {W}×{H} → {p['formato']['layout']} {p['ancho']}×{p['alto']} · {fps} fps · {dur:.1f} s")


def catalogo_demos():
    cat = json.loads((RAIZ / "ARSENAL" / "catalogo.json").read_text(encoding="utf-8"))
    d = {}
    for c in cat["componentes"]:
        for v in c["variantes"]:
            d[(c["id"], v["v"])] = v["demo"]
            d.setdefault((c["id"], None), v["demo"])
    return d


def preparar_tramos(p, pub, pub_rel, sufijo_lut=""):
    demos = catalogo_demos()
    for e in p["efectos"]:
        cid = ALIAS_CATALOGO.get(e["efecto"], e["efecto"])
        if e.get("sonido", True) is not False and not e.get("sonidos_demo"):
            dn = demos.get((cid, e.get("variante"))) or demos.get((cid, None))
            if dn: e["sonidos_demo"] = dn
        necesita = e["efecto"] in PERSONA or (e["efecto"] == "CamaraYPantalla" and e.get("variante") == "delante")
        sigue = e["efecto"] in SEGUIMIENTO
        if not necesita and not sigue:
            continue
        a_, b = e["desde"], e["hasta"]
        nombre = (f"tramo_{a_:07.2f}_{b:07.2f}".replace(".", "-")) + (f"_{sufijo_lut}" if sufijo_lut else "")
        toma, persona = pub / f"{nombre}.mp4", pub / f"{nombre}_persona.webm"
        if not toma.exists():
            print(f"  cortando tramo {a_}–{b} s …")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a_), "-i", str(pub / Path(p["base"]).name), "-t", str(b - a_), "-an",
                            *video(17), "-pix_fmt", "yuv420p", str(toma)], check=True)
        tramo = {"toma": f"{pub_rel}/{toma.name}"}
        if necesita:
            if not persona.exists():
                print(f"  recortando persona {a_}–{b} s (≈{(b - a_) * 30 / 8:.0f} s de GPU) …")
                subprocess.run([str(PY), str(RAIZ / "herramientas" / "recortar.py"), str(toma), "--out", str(pub)], check=True)
                m = pub / f"{nombre}_mascara.mp4"
                if m.exists(): m.unlink()
            tramo["persona"] = f"{pub_rel}/{persona.name}"
        if sigue:
            pista = pub / f"{nombre}.track.json"
            if not pista.exists():
                print(f"  siguiendo cara y manos {a_}–{b} s …")
                subprocess.run([str(PY), str(RAIZ / "herramientas" / "seguir.py"), str(toma), "--out", str(pista)], check=True,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            tramo["track"] = f"{pub_rel}/{pista.name}"
        e["tramo"] = tramo


def normalizar(entrada, salida, vf=None):
    """-14 LUFS en dos pasadas (una sola se queda corta ~1.5 dB)."""
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(entrada), "-vn", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    txt = o.stderr[o.stderr.rfind("{"):o.stderr.rfind("}") + 1]
    m = json.loads(txt)
    filtro = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
              f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    video = ["-c:v", "copy"] if not vf else ["-filter_complex", vf, "-map", "[v]", "-map", "0:a?", *video(18), "-pix_fmt", "yuv420p"]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(entrada), *video, "-af", filtro, "-ar", "48000", "-c:a", "aac", "-b:a", "192k", str(salida)], check=True)


def buscar_lut(proy, nombre):
    for d in (proy / "marca" / "luts", RAIZ / "FABRICA" / "luts"):
        f = d / (nombre if nombre.endswith(".cube") else f"{nombre}.cube")
        if f.exists(): return f
    sys.exit(f"No encuentro el look '{nombre}' (marca/luts o FABRICA/luts). Looks: " + ", ".join(x.stem for x in (RAIZ / "FABRICA" / "luts").glob("*.cube")))


def etalonar(proy, pub, nombre_base, lut, fuerza=1.0):
    """Color solo a la TOMA (antes de los gráficos). Devuelve el nombre del archivo etalonado en public."""
    f = buscar_lut(proy, lut); salida = pub / f"{Path(nombre_base).stem}__{f.stem}_{int(fuerza * 100)}.mp4"
    if not salida.exists():
        print(f"  color: look {f.stem} ({int(fuerza * 100)} %) …")
        lut_txt = str(f).replace(chr(92), "/").replace(":", chr(92) + ":")
        vf = f"lut3d='{lut_txt}'" if fuerza >= 0.99 else f"split[a][b];[b]lut3d='{lut_txt}'[c];[a][c]blend=all_mode=normal:all_opacity={fuerza:.2f}"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pub / nombre_base), "-vf", vf, *video(16),
                        "-pix_fmt", "yuv420p", "-c:a", "copy", str(salida)], check=True)
    return salida.name


def filtros_acabado(ac):
    """Grano, viñeta, aberración cromática y halación sobre TODO el cuadro (como una cámara de cine). None si no hay nada."""
    g, v, ab, h = (float(ac.get(k, 0) or 0) for k in ("grano", "vineta", "aberracion", "halacion"))
    if not any((g, v, ab, h)): return None
    cad = "[0:v]format=gbrp"
    if h:
        cad += f",split[x][y];[y]curves=all='0/0 0.72/0 1/1',gblur=sigma=22,colorchannelmixer=rr=1:gg=0.62:bb=0.42[hh];[x][hh]blend=all_mode=screen:all_opacity={min(0.6, h * 0.5):.2f}"
    if ab:
        n = max(1, round(1 + 4 * ab)); cad += f",rgbashift=rh=-{n}:bh={n}"
    cad += ",format=yuv420p"
    if v: cad += f",vignette=a={0.2 + 0.45 * v:.2f}"
    if g: cad += f",noise=alls={max(2, round(14 * g))}:allf=t+u"
    return cad + "[v]"


def hoja(trab, video, p, sufijo):
    """Un fotograma a la mitad de cada efecto (máx. 24) en una cuadrícula + lista para revisar."""
    efs = sorted(p["efectos"], key=lambda e: e["desde"])[:24]
    if not efs:
        return
    tmp = trab / "_hoja"; tmp.mkdir(exist_ok=True)
    for f in tmp.glob("*.png"): f.unlink()
    lista = []
    for i, e in enumerate(efs):
        t = (e["desde"] + e["hasta"]) / 2
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1", "-vf", "scale=270:-2", str(tmp / f"{i:02d}.png")], check=False)
        lista.append(f"{i + 1:2d}. {e['desde']:6.2f}–{e['hasta']:6.2f}  {e['efecto']}{':' + e['variante'] if e.get('variante') else ''}  {e.get('nota', '')}")
    cols = 6; filas = -(-len(efs) // cols)
    salida = trab / f"revision{sufijo}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", str(tmp / "%02d.png"), "-vf", f"tile={cols}x{filas}:padding=4:color=black", "-frames:v", "1", str(salida)], check=False)
    (trab / f"revision{sufijo}.txt").write_text("\n".join(lista), encoding="utf-8")
    shutil.rmtree(tmp, ignore_errors=True)
    print(f"Hoja de revisión: {salida}\n" + "\n".join(lista))


def render(a):
    proy, trab, corto, pub_rel, pub = rutas(a)
    pj = trab / "pieza.json"
    if not pj.exists():
        sys.exit("Falta pieza.json: corre primero  nivel2.py preparar --pieza " + a.pieza)
    p = json.loads(pj.read_text(encoding="utf-8"))
    p["efectos"].sort(key=lambda e: e["desde"])
    for e in p["efectos"]:
        if e["hasta"] <= e["desde"] or e["hasta"] > p["dur"] + 0.01:
            sys.exit(f"Tiempo inválido en {e}")
    ac = p.get("acabado", {}) or {}
    pr = dict(p)
    if ac.get("lut"):
        pr["base"] = etalonar(proy, pub, Path(p["base"]).name, ac["lut"], ac.get("lut_fuerza", 1.0))
        pr["base"] = f"{pub_rel}/{pr['base']}"
    preparar_tramos(pr, pub, pub_rel, sufijo_lut=(ac.get("lut") or ""))
    pj.write_text(json.dumps(p, ensure_ascii=False, indent=1), encoding="utf-8")
    props = trab / "_props.json"
    props.write_text(json.dumps(pr, ensure_ascii=False), encoding="utf-8")
    sufijo = "_borrador" if a.borrador else ""
    crudo = trab / f"_nivel2{sufijo}_crudo.mp4"
    cmd = ["npx", "remotion", "render", "Pieza", str(crudo), f"--props={props}", "--log=error", "--bundle-cache=false"]
    if a.borrador: cmd += ["--scale=0.5", "--crf=26"]
    else: cmd += ["--crf=18"]
    if a.desde is not None or a.hasta is not None:   # solo un tramo, para probar rápido
        f0 = round((a.desde or 0) * p["fps"]); f1 = round(min(a.hasta or p["dur"], p["dur"]) * p["fps"]) - 1
        cmd += [f"--frames={f0}-{f1}"]; sufijo += "_tramo"
        crudo = trab / f"_nivel2{sufijo}_crudo.mp4"; cmd[4] = str(crudo)
    print("Renderizando…", " ".join(cmd[3:5]))
    subprocess.run(cmd, cwd=REMOTION, check=True, shell=(os.name == "nt"))
    final = trab / f"nivel2{sufijo}.mp4"
    normalizar(crudo, final, filtros_acabado(ac))
    crudo.unlink(missing_ok=True)
    print(f"Listo: {final}")
    hoja(trab, final, p, sufijo)
    # el mismo video en otros formatos (p. ej. --tambien 4x5,1x1), sin volver a preparar
    for fmt in [x for x in (a.tambien or "").split(",") if x]:
        if fmt not in LAYOUTS: print(f"  formato desconocido: {fmt}"); continue
        if not pr["formato"].get("cara") and fmt in ("4x5", "1x1", "mitad"):
            c = rect_cara(trab / Path(p["base"]).name)
            if c: pr["formato"]["cara"] = c
        px = {**pr, "formato": {**pr["formato"], "layout": fmt}, "ancho": LAYOUTS[fmt][0], "alto": LAYOUTS[fmt][1]}
        props.write_text(json.dumps(px, ensure_ascii=False), encoding="utf-8")
        crudo_x = trab / f"_nivel2{sufijo}_{fmt}_crudo.mp4"; cmd[4] = str(crudo_x)
        print(f"Renderizando también {fmt}…")
        subprocess.run(cmd, cwd=REMOTION, check=True, shell=(os.name == "nt"))
        fin_x = trab / f"nivel2{sufijo}_{fmt}.mp4"
        normalizar(crudo_x, fin_x, filtros_acabado(ac)); crudo_x.unlink(missing_ok=True)
        print(f"Listo: {fin_x}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("accion", choices=["preparar", "render", "revisar"])
    ap.add_argument("--pieza", required=True); ap.add_argument("--borrador", action="store_true")
    ap.add_argument("--desde", type=float); ap.add_argument("--hasta", type=float)
    ap.add_argument("--base", help="video base dentro de 10_TRABAJO/<pieza> (por defecto corte.mp4, o corte_9x16.mp4 si existe)")
    ap.add_argument("--layout", choices=list(LAYOUTS), help="vertical · mitad · pantalla_y_cara · horizontal · 4x5 · 1x1")
    ap.add_argument("--pantalla", help="zona de la pantalla en la fuente, JSON [x,y,w,h] (pantalla_y_cara)")
    ap.add_argument("--tambien", help="render: otros formatos además del principal, p. ej. 4x5,1x1,horizontal")
    a = ap.parse_args()
    if a.accion == "preparar": preparar(a)
    elif a.accion == "render": render(a)
    else:
        proy, trab, *_ = rutas(a)
        v = trab / "nivel2.mp4" if (trab / "nivel2.mp4").exists() else trab / "nivel2_borrador.mp4"
        hoja(trab, v, json.loads((trab / "pieza.json").read_text(encoding="utf-8")), "")


if __name__ == "__main__":
    main()
