"""PALABRAS RICAS — prepara las palabras de una transcripción para subtítulos con intención:
  e=1  énfasis (números, dinero, palabras del proyecto y la palabra con más peso de cada frase; máx. 2 por frase)
  v    volumen de la voz en esa palabra (0–1) → estilo "volumen" (la letra crece cuando gritas)
  ic   ícono (lucide) para palabras clave → estilo "iconos"
Lo usa nivel2.py (preparar). Claude puede corregir a mano en pieza.json (poner/quitar "e", "ic" o "tachar").
"""
import re, subprocess, unicodedata
import numpy as np

VACIAS = set("""a al algo ante antes así aun aunque bien cada como con contra cual cuando de del desde donde dos el ella ellas ellos en entre era es esa ese eso esta este esto estos fue ha hace hacer hasta hay la las le les lo los más me mi mis mucho muy nada ni no nos o otra otro para pero poco por porque que qué se sea ser si sí sin sobre son su sus también tan tanto te ti tiene tienen todo todos tu tú tus un una uno unos va vamos van vas voy y ya yo eres estás está están puedes puede quiero quieres tengo tener""".split())

ICONOS = {  # raíz sin acentos → ícono de lucide
    "dinero": "DollarSign", "precio": "DollarSign", "peso": "DollarSign", "dolar": "DollarSign", "costo": "DollarSign", "pago": "CreditCard", "cobr": "CreditCard",
    "venta": "TrendingUp", "vend": "TrendingUp", "crec": "TrendingUp", "escal": "Rocket", "client": "Users", "prospect": "UserPlus", "equipo": "Users",
    "tiempo": "Clock", "minuto": "Clock", "hora": "Clock", "rapid": "Zap", "automat": "Zap", "mensaje": "MessageCircle", "whatsapp": "MessageCircle", "chat": "MessageCircle",
    "ia": "Sparkles", "inteligencia": "Sparkles", "claude": "Sparkles", "chatgpt": "Bot", "cotiza": "FileText", "factura": "Receipt", "landing": "Globe", "pagina": "Globe",
    "web": "Globe", "google": "Search", "seo": "Search", "video": "Video", "anuncio": "Megaphone", "campana": "Megaphone", "negocio": "Building2", "empresa": "Building2",
    "fabrica": "Factory", "bodega": "Warehouse", "etiqueta": "Tag", "rollo": "Tag", "entrega": "Truck", "envio": "Truck", "correo": "Mail", "llamad": "Phone",
    "telefono": "Phone", "meta": "Target", "objetivo": "Target", "garanti": "ShieldCheck", "reembolso": "ShieldCheck", "error": "TriangleAlert", "problema": "TriangleAlert",
    "idea": "Lightbulb", "aprend": "GraduationCap", "semana": "Calendar", "diciembre": "Calendar", "enero": "Calendar", "fecha": "Calendar", "oferta": "BadgePercent",
    "confian": "BadgeCheck", "resultado": "ChartLine", "dato": "ChartColumn", "contrat": "Handshake", "talento": "Star", "embudo": "Filter", "testimoni": "Quote",
}


def sin_acentos(t):
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")


def limpia(w):
    return re.sub(r"[^\w$%]", "", w.strip(), flags=re.UNICODE)


def volumenes(video, palabras):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vn", "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    if not len(x):
        return [0.5] * len(palabras)
    n = 160; k = len(x) // n
    db = 20 * np.log10(np.sqrt((x[: k * n].reshape(k, n) ** 2).mean(axis=1) + 1e-9) + 1e-9)
    habla = db[db > np.percentile(db, 35)]
    lo, hi = np.percentile(habla, 15), np.percentile(habla, 97)
    out = []
    for w in palabras:
        seg = db[int(w["start"] * 100): max(int(w["start"] * 100) + 1, int(w["end"] * 100))]
        out.append(round(float(np.clip((np.percentile(seg, 85) - lo) / max(1e-3, hi - lo), 0, 1)), 2) if len(seg) else 0.5)
    return out


def enriquecer(palabras, video=None, claves_proyecto=(), max_por_frase=2):
    claves = [sin_acentos(c) for c in claves_proyecto]
    vols = volumenes(video, palabras) if video else [None] * len(palabras)
    frase = []
    def cerrar(fr):
        if not fr:
            return
        marcadas = [i for i in fr if palabras[i].get("e")]
        if len(marcadas) < max_por_frase:
            cand = [i for i in fr if not palabras[i].get("e") and len(limpia(palabras[i]["word"])) >= 6 and sin_acentos(limpia(palabras[i]["word"])) not in VACIAS]
            cand.sort(key=lambda i: (-(vols[i] or 0.5) * 0.6 - len(limpia(palabras[i]["word"])) / 20))
            for i in cand[: max(0, (1 if len(fr) < 6 else max_por_frase) - len(marcadas))]:
                palabras[i]["e"] = 1
    for i, w in enumerate(palabras):
        t = limpia(w["word"]); ta = sin_acentos(t)
        if vols[i] is not None: w["v"] = vols[i]
        if re.search(r"\d", t) or "$" in t or "%" in t or any(c and c in sin_acentos(w["word"]) for c in claves if " " not in c):
            w["e"] = 1
        for raiz, ic in ICONOS.items():
            if ta.startswith(raiz) or (raiz == "ia" and ta == "ia"):
                w["ic"] = ic; break
        frase.append(i)
        if w["word"].strip()[-1:] in ".?!," or i + 1 == len(palabras) or palabras[i + 1]["start"] - w["end"] > 0.5:
            cerrar(frase); frase = []
    # frases de varias palabras del proyecto ("dueño de negocio")
    texto = [sin_acentos(limpia(w["word"])) for w in palabras]
    for c in claves:
        partes = c.split()
        if len(partes) < 2: continue
        for i in range(len(texto) - len(partes) + 1):
            if texto[i:i + len(partes)] == partes:
                for k in range(i, i + len(partes)): palabras[k]["e"] = 1
    return palabras
