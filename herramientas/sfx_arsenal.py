"""ARSENAL DE SONIDO (2026-12-02): biblioteca de efectos 100 % sintetizados aquí (sin licencias de terceros),
neutra (sirve a cualquier proyecto). Junta los sonidos nuevos de este archivo + los de sfx_nuevos.py y sfx_cine.py
en una sola carpeta con manifiesto (categoría, duración, para qué sirve y forma de onda para el catálogo).

Uso:  .venv/bin/python herramientas/sfx_arsenal.py [CARPETA]
      (por defecto motion/remotion/public/sfx  → en Remotion: staticFile("sfx/<nombre>.wav"))
También escribe motion/remotion/src/Arsenal/sfx_manifest.json (lo usa el catálogo de sonidos).
"""
import argparse, json, sys
from pathlib import Path
import numpy as np
import scipy.io.wavfile as wav

sys.path.insert(0, str(Path(__file__).parent))
import sfx_nuevos as N  # noqa: E402
import sfx_cine as Cn  # noqa: E402
from sfx_nuevos import SR, banda, pasa_bajos, pasa_altos, barrido_ruido, reverb  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(11)


# ---------------------------------------------------------------- utilidades
def t_(seg):
    return np.arange(int(seg * SR)) / SR


def ruido(seg):
    return rng.standard_normal(int(seg * SR))


def dec(x, tau):
    return x * np.exp(-np.arange(len(x)) / SR / tau)


def tono(f, seg, tau=None):
    x = np.sin(2 * np.pi * f * t_(seg))
    return dec(x, tau) if tau else x


def barrido(f0, f1, seg):
    t = t_(seg); f = f0 * (f1 / f0) ** (t / seg)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def norm(x):
    return x / (np.abs(x).max() + 1e-9)


def mezcla(*partes):
    """partes: (señal, segundo de inicio, ganancia) — cada señal normalizada antes de sumar."""
    n = max(int(o * SR) + len(x) for x, o, g in partes); out = np.zeros(n)
    for x, o, g in partes:
        i = int(o * SR); out[i:i + len(x)] += g * norm(x)
    return out


def campana(f, seg=0.8, tau=0.25):
    """Timbre de campana/marimba: fundamental + parciales inarmónicos que se apagan antes."""
    return mezcla((tono(f, seg, tau), 0, 1), (tono(f * 2.76, seg, tau * 0.4), 0, 0.35), (tono(f * 5.4, seg, tau * 0.2), 0, 0.15))


def guardar(f, x, pico=0.9):
    x = np.asarray(x, dtype=np.float64); x = norm(x) * pico
    n = int(0.003 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    wav.write(f, SR, (x * 32767).astype(np.int16))
    return x


# ---------------------------------------------------------------- GOLPES
def golpe_suave():
    return mezcla((dec(barrido(140, 60, 0.35), 0.08), 0, 1), (dec(pasa_bajos(ruido(0.05), 2000), 0.01), 0, 0.3))

def golpe_seco():
    return mezcla((dec(barrido(190, 50, 0.3), 0.06), 0, 1), (dec(banda(ruido(0.15), 800, 5000), 0.02), 0, 0.6))

def golpe_grave():
    x = mezcla((dec(barrido(95, 28, 1.3), 0.35), 0, 1), (dec(pasa_bajos(ruido(0.4), 400), 0.08), 0, 0.5))
    return reverb(x, 1.0, 0.18)

def golpe_titulo():
    x = mezcla((golpe_grave(), 0, 1), (dec(banda(ruido(0.6), 200, 3000), 0.15), 0, 0.45), (dec(tono(55, 1.8), 0.6), 0, 0.5))
    return reverb(x, 2.2, 0.35)

def sello():
    return mezcla((dec(barrido(170, 70, 0.25), 0.05), 0, 1), (dec(pasa_bajos(ruido(0.12), 1500), 0.03), 0, 0.8),
                  (dec(banda(ruido(0.08), 1500, 6000), 0.012), 0.004, 0.5))


# ---------------------------------------------------------------- WHOOSH
def _env_campana(seg, sube=0.5):
    t = t_(seg) / seg
    return np.where(t < sube, (t / sube) ** 1.6, ((1 - t) / (1 - sube)) ** 1.2)

def whoosh_corto():
    return barrido_ruido(0.35, 500, 4500) * _env_campana(0.35, 0.45)

def whoosh_largo():
    return barrido_ruido(0.9, 250, 5500) * _env_campana(0.9, 0.6) + 0.2 * norm(barrido(120, 300, 0.9)) * _env_campana(0.9, 0.6)

def whoosh_doble():
    return mezcla((whoosh_corto(), 0, 1), (whoosh_corto(), 0.13, 0.8))

def whoosh_reverso():
    seg = 1.0; t = t_(seg) / seg
    return barrido_ruido(seg, 200, 7500) * t ** 3 + 0.3 * norm(barrido(100, 900, seg)) * t ** 3

def aire():
    return pasa_bajos(ruido(1.2), 1400) * np.sin(np.pi * t_(1.2) / 1.2) ** 2


# ---------------------------------------------------------------- CLICS E INTERFAZ
def _clic(lo=2000, hi=9000, tau=0.002, seg=0.012):
    return dec(banda(ruido(seg), lo, hi), tau)

def clic_mouse():
    return mezcla((_clic(), 0, 1), (dec(tono(3200, 0.01), 0.002), 0, 0.3), (_clic(1500, 7000), 0.065, 0.55))

def clic_suave():
    return _clic(900, 5000, 0.003, 0.015)

def tecla():
    return mezcla((dec(banda(ruido(0.035), 1500, 7000), 0.006), 0, 1), (dec(tono(190, 0.05), 0.012), 0, 0.45))

def teclado(seg=1.6):
    out = np.zeros(int(seg * SR) + SR // 10); t = 0.02
    while t < seg:
        k = dec(banda(ruido(0.035), 1200 + rng.random() * 800, 6000 + rng.random() * 2500), 0.004 + rng.random() * 0.004)
        k = norm(k) * (0.5 + rng.random() * 0.5) * (0.6 if rng.random() < 0.12 else 1)
        i = int(t * SR); out[i:i + len(k)] += k
        t += 0.055 + rng.random() * 0.07 + (0.18 if rng.random() < 0.08 else 0)
    return out

def tap():
    return mezcla((dec(tono(950, 0.07), 0.012), 0, 1), (_clic(800, 4000, 0.003), 0, 0.5))

def toggle():
    return mezcla((dec(tono(1400, 0.035), 0.006), 0, 1), (dec(tono(2100, 0.04), 0.007), 0.05, 0.9))

def pop_ui():
    return dec(barrido(320, 950, 0.08), 0.02)

def notificacion():
    return mezcla((campana(1318.5, 0.7, 0.2), 0, 1), (campana(1760, 0.8, 0.28), 0.12, 0.9))

def mensaje_enviado():
    return mezcla((barrido_ruido(0.18, 800, 6000) * _env_campana(0.18, 0.7), 0, 0.5), (dec(barrido(1100, 1900, 0.09), 0.03), 0.1, 1))

def mensaje_recibido():
    return mezcla((campana(1046.5, 0.4, 0.09), 0, 1), (campana(1568, 0.5, 0.12), 0.09, 0.9))

def exito():
    notas = [523.25, 659.25, 783.99, 1046.5]
    return reverb(mezcla(*[(campana(f, 0.9, 0.3), i * 0.075, 1 - i * 0.08) for i, f in enumerate(notas)]), 1.2, 0.25)

def error():
    t = t_(0.13); z = pasa_bajos(np.sign(np.sin(2 * np.pi * 140 * t)) * 0.6, 2200)
    return mezcla((z, 0, 1), (z, 0.17, 1))

def carga():
    return mezcla(*[(dec(tono(880, 0.05), 0.012), i * 0.15, 0.8) for i in range(6)])


# ---------------------------------------------------------------- DINERO
def moneda(f=2637):
    x = mezcla((tono(f, 0.7, 0.22), 0, 1), (tono(f * 1.498, 0.7, 0.18), 0, 0.6), (tono(f * 2.01, 0.6, 0.1), 0, 0.4), (_clic(3000, 12000, 0.002), 0, 0.6))
    return x

def monedas():
    partes = []; t = 0.0
    for i in range(16):
        partes.append((moneda(2637 * (0.82 + rng.random() * 0.4)), t, max(0.25, 1 - i * 0.04)))
        t += 0.04 + rng.random() * 0.07
    partes.append((dec(banda(ruido(0.9), 3000, 12000), 0.25), 0.02, 0.25))
    return mezcla(*partes)

def billete():
    return mezcla((dec(banda(ruido(0.14), 2000, 9000), 0.03), 0, 1), (dec(pasa_bajos(ruido(0.05), 900), 0.01), 0.01, 0.5),
                  (dec(banda(ruido(0.1), 2500, 8000), 0.02), 0.09, 0.6))

def impresora_ticket(seg=1.7):
    t = t_(seg); pasos = (np.sin(2 * np.pi * 34 * t) > 0.2).astype(float)
    pausas = ((t % 0.4) < 0.3).astype(float)
    x = (np.sin(2 * np.pi * 760 * t) * 0.4 + banda(ruido(seg), 400, 5000) * 0.5) * pasos * pausas
    x = x * np.minimum(1, t / 0.03) * np.minimum(1, (seg - t) / 0.05)
    return mezcla((x, 0, 1), (dec(banda(ruido(0.06), 2000, 8000), 0.01), seg - 0.02, 0.8))  # corte del papel


# ---------------------------------------------------------------- TENSIÓN
def _riser(seg):
    t = t_(seg); p = t / seg
    trem = 0.75 + 0.25 * np.sin(2 * np.pi * np.cumsum(4 + 18 * p ** 2) / SR)
    x = barrido_ruido(seg, 200, 8000) * p ** 2.2 + 0.35 * norm(barrido(110, 880, seg)) * p ** 2
    return x * trem

def riser_2s():
    return _riser(2.0)

def riser_4s():
    return _riser(4.0)

def bajada():
    seg = 1.5; p = t_(seg) / seg
    return barrido_ruido(seg, 6500, 180) * (1 - p) ** 1.8 + 0.4 * norm(barrido(700, 60, seg)) * (1 - p) ** 1.5

def tic_tac():
    partes = []
    for i in range(4):
        f = 2600 if i % 2 == 0 else 1900
        partes.append((mezcla((dec(tono(f, 0.04), 0.006), 0, 1), (_clic(1500, 6000, 0.002), 0, 0.6)), i * 0.5, 1))
    return mezcla(*partes)

def pulso_tension():
    partes = []
    for i in range(4):
        golpe = mezcla((dec(barrido(70, 45, 0.4), 0.12), 0, 1), (dec(pasa_bajos(ruido(0.2), 300), 0.05), 0, 0.3))
        partes.append((golpe, i * 0.5, 0.7 + i * 0.1))
    return mezcla(*partes)


# ---------------------------------------------------------------- TRANSICIONES
def glitch_corto():
    trozos = []
    for _ in range(9):
        L = 0.018 + rng.random() * 0.03; k = rng.integers(3)
        if k == 0: trozos.append(banda(ruido(L), 500, 9000))
        elif k == 1: trozos.append(np.sign(np.sin(2 * np.pi * (200 + rng.random() * 2000) * t_(L))) * 0.7)
        else: trozos.append(tono(300 + rng.random() * 3000, L))
        if rng.random() < 0.3: trozos.append(np.zeros(int(0.015 * SR)))
    return np.concatenate(trozos)

def destello():
    cluster = sum(tono(f, 1.0, 0.3) for f in (2093, 2637, 3136, 4186, 5274))
    return reverb(mezcla((dec(banda(ruido(1.0), 4000, 14000), 0.22), 0, 0.8), (cluster, 0.02, 0.6), (whoosh_corto(), 0, 0.4)), 1.4, 0.3)

def rebobinar():
    seg = 0.9; t = t_(seg); f = 900 + 1500 * ((t * 7) % 1)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + banda(ruido(seg), 1000, 6000) * 0.4
    return x * np.minimum(1, t / 0.05) * np.minimum(1, (seg - t) / 0.08)

def estatica():
    seg = 0.6; x = banda(ruido(seg), 500, 9000)
    cruj = (rng.random(len(x)) < 0.002) * rng.standard_normal(len(x)) * 6
    return (x * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t_(seg)))) + cruj) * np.sin(np.pi * t_(seg) / seg) ** 0.5


# ---------------------------------------------------------------- TEXTO Y DIBUJO
def maquina_escribir():
    partes = []
    for i in range(6):
        g = mezcla((dec(tono(2400 + rng.random() * 300, 0.05), 0.008), 0, 0.7), (dec(banda(ruido(0.05), 1000, 7000), 0.01), 0, 1),
                   (dec(tono(140, 0.06), 0.015), 0, 0.4))
        partes.append((g, i * 0.11 + rng.random() * 0.03, 0.8 + rng.random() * 0.2))
    partes.append((campana(2093, 1.0, 0.35), 0.78, 0.7))
    return mezcla(*partes)

def marcador():
    def trazo(seg, f):
        t = t_(seg); v = f + 180 * np.sin(2 * np.pi * 7 * t)
        x = np.sin(2 * np.pi * np.cumsum(v) / SR) * 0.25 + banda(ruido(seg), 2500, 7000) * 0.8
        return x * np.sin(np.pi * t / seg) ** 0.7
    return mezcla((trazo(0.28, 1900), 0, 1), (trazo(0.35, 2200), 0.33, 0.9))

def lapiz():
    seg = 0.7; t = t_(seg)
    am = np.clip(0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 3 * t)) + 0.3 * rng.standard_normal(len(t)) * 0.2, 0, 1)
    return banda(ruido(seg), 1800, 6500) * am * np.sin(np.pi * t / seg) ** 0.4


# ---------------------------------------------------------------- CELEBRACIÓN Y DATOS
def brillo():
    partes = [(dec(tono(3000 + rng.random() * 3500, 0.25), 0.06), rng.random() * 0.7, 0.5 + rng.random() * 0.5) for _ in range(14)]
    return reverb(mezcla(*partes), 1.0, 0.35)

def confeti():
    pop = dec(pasa_bajos(ruido(0.08), 2500), 0.015)
    return mezcla((pop, 0, 1), (dec(barrido(200, 80, 0.15), 0.04), 0, 0.6), (brillo(), 0.05, 0.6))

def estrella():
    return mezcla((campana(1568, 0.5, 0.14), 0, 1), (tono(3136, 0.4, 0.05), 0, 0.25))

def contador(seg=2.0):
    partes = []; t = 0.0; i = 0
    while t < seg:
        p = t / seg; partes.append((_clic(2500, 9000, 0.0015, 0.008), t, 0.7)); i += 1
        t += 0.03 + 0.12 * p ** 2.5  # rápido al inicio, frena al final (odómetro)
    partes.append((campana(1760, 0.6, 0.2), t, 0.8))
    return mezcla(*partes)

def subida_ui():
    return dec(barrido(500, 1500, 0.18), 0.08)


# ---------------------------------------------------------------- catálogo
# nombre: (función, categoría, para qué)
NUEVOS = {
    "golpe_suave": (golpe_suave, "GOLPES", "tarjeta o elemento que aterriza"),
    "golpe_seco": (golpe_seco, "GOLPES", "texto que entra de golpe, palabra clave"),
    "golpe_grave": (golpe_grave, "GOLPES", "revelación, número grande, corte fuerte"),
    "golpe_titulo": (golpe_titulo, "GOLPES", "título de cine, apertura"),
    "sello": (sello, "GOLPES", "sello PAGADO/VENDIDO, aprobado"),
    "whoosh_corto": (whoosh_corto, "WHOOSH", "entrada rápida, cambio de tarjeta"),
    "whoosh_largo": (whoosh_largo, "WHOOSH", "transición entre escenas"),
    "whoosh_doble": (whoosh_doble, "WHOOSH", "dos elementos que pasan"),
    "whoosh_reverso": (whoosh_reverso, "WHOOSH", "sube hacia un golpe o revelación"),
    "aire": (aire, "WHOOSH", "algo que flota, 3D suave"),
    "clic_mouse": (clic_mouse, "INTERFAZ", "clic del cursor en demos de pantalla"),
    "clic_suave": (clic_suave, "INTERFAZ", "botón discreto, foco"),
    "tecla": (tecla, "INTERFAZ", "una tecla, Enter"),
    "teclado": (teclado, "INTERFAZ", "escribir en terminal, chat o formulario"),
    "tap": (tap, "INTERFAZ", "toque en el celular"),
    "toggle": (toggle, "INTERFAZ", "interruptor, activar algo"),
    "pop_ui": (pop_ui, "INTERFAZ", "aparece un elemento o burbuja"),
    "notificacion": (notificacion, "INTERFAZ", "notificación, aviso"),
    "mensaje_enviado": (mensaje_enviado, "INTERFAZ", "mensaje que sale"),
    "mensaje_recibido": (mensaje_recibido, "INTERFAZ", "mensaje que llega"),
    "exito": (exito, "INTERFAZ", "listo, tarea completada, ✓"),
    "error": (error, "INTERFAZ", "error, ✗, lo que hacías mal"),
    "carga": (carga, "INTERFAZ", "cargando, procesando"),
    "subida_ui": (subida_ui, "INTERFAZ", "algo que sube o mejora"),
    "moneda": (moneda, "DINERO", "una moneda, un pago chico"),
    "monedas": (monedas, "DINERO", "lluvia de monedas, dinero acumulándose"),
    "billete": (billete, "DINERO", "billete que cae, fajo"),
    "impresora_ticket": (impresora_ticket, "DINERO", "ticket o factura saliendo"),
    "riser_2s": (riser_2s, "TENSIÓN", "subida corta antes de revelar"),
    "riser_4s": (riser_4s, "TENSIÓN", "subida larga, gancho"),
    "bajada": (bajada, "TENSIÓN", "caída, salida, final de tensión"),
    "tic_tac": (tic_tac, "TENSIÓN", "tiempo que corre, urgencia"),
    "pulso_tension": (pulso_tension, "TENSIÓN", "latido grave, suspenso"),
    "glitch_corto": (glitch_corto, "TRANSICIÓN", "falla, cambio brusco, IA"),
    "destello": (destello, "TRANSICIÓN", "flash, cambio mágico, antes→después"),
    "rebobinar": (rebobinar, "TRANSICIÓN", "volver atrás en la historia"),
    "estatica": (estatica, "TRANSICIÓN", "señal, holograma, TV"),
    "maquina_escribir": (maquina_escribir, "TEXTO", "texto que se escribe, titular"),
    "marcador": (marcador, "TEXTO", "marcatextos, subrayado, círculo"),
    "lapiz": (lapiz, "TEXTO", "garabato, dibujo a mano"),
    "brillo": (brillo, "CELEBRACIÓN", "algo especial, magia, nuevo"),
    "confeti": (confeti, "CELEBRACIÓN", "meta lograda, celebración"),
    "estrella": (estrella, "CELEBRACIÓN", "estrellas de reseña (una por estrella)"),
    "contador": (contador, "CELEBRACIÓN", "número que sube (odómetro) + ding"),
}
DE_NUEVOS = {  # sfx_nuevos.py
    "zoomin": ("TRANSICIÓN", "acercamiento rápido"), "zoomout": ("TRANSICIÓN", "alejamiento"), "swipe": ("WHOOSH", "deslizar tarjeta o pantalla"),
    "obturador": ("TRANSICIÓN", "foto, congelar imagen"), "kaching": ("DINERO", "caja registradora, venta"), "tapestop": ("TRANSICIÓN", "frenar la historia"),
    "scratch": ("TRANSICIÓN", "\"un momento…\""), "bajo808": ("GOLPES", "drop, revelación con bajo"), "tartamudeo": ("TRANSICIÓN", "glitch tartamudo"),
    "platillo_rev": ("TENSIÓN", "platillo en reversa hacia un golpe"), "boom": ("GOLPES", "boom de cine largo"), "burbuja": ("INTERFAZ", "pop de burbuja"),
}
DE_CINE = {  # sfx_cine.py
    "shepard": (lambda: Cn.shepard(8), "TENSIÓN", "tensión que sube sin fin (8 s)"), "braam": (Cn.braam, "GOLPES", "BRAAAM de tráiler"),
    "subdrop": (Cn.subdrop, "GOLPES", "caída de sub-bajo, corte a negro"), "latido": (Cn.latido, "TENSIÓN", "latido de corazón"),
    "vibra": (Cn.vibra, "INTERFAZ", "celular vibrando"), "clack": (Cn.clack, "GOLPES", "ficha de madera"),
    "timbre": (Cn.timbre, "INTERFAZ", "llamada entrante"), "papel": (Cn.papel, "TEXTO", "papel, etiqueta que se despega"),
}


def forma(x, n=48):
    a = np.abs(x); k = max(1, len(a) // n)
    return [round(float(a[i * k:(i + 1) * k].max()), 3) for i in range(n)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("carpeta", nargs="?", default=str(RAIZ / "motion" / "remotion" / "public" / "sfx"))
    a = ap.parse_args()
    d = Path(a.carpeta); d.mkdir(parents=True, exist_ok=True)
    man = []
    todo = [(k, f, c, u) for k, (f, c, u) in NUEVOS.items()]
    todo += [(k, N.EFECTOS[k], c, u) for k, (c, u) in DE_NUEVOS.items()]
    todo += [(k, f, c, u) for k, (f, c, u) in DE_CINE.items()]
    for k, f, c, u in todo:
        x = guardar(d / f"{k}.wav", f(), 0.7 if c == "TENSIÓN" else 0.9)
        man.append({"n": k, "cat": c, "uso": u, "dur": round(len(x) / SR, 2), "forma": forma(x)})
        print(f"{c:12s} {k:18s} {len(x) / SR:5.2f} s")
    orden = ["GOLPES", "WHOOSH", "INTERFAZ", "TEXTO", "DINERO", "TENSIÓN", "TRANSICIÓN", "CELEBRACIÓN"]
    man.sort(key=lambda m: (orden.index(m["cat"]), m["n"]))
    (d / "manifest.json").write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
    dst = RAIZ / "motion" / "remotion" / "src" / "Arsenal" / "sfx_manifest.json"
    dst.write_text(json.dumps(man, ensure_ascii=False), encoding="utf-8")
    (d / "LEEME.txt").write_text("Sonidos 100 % sintetizados en este estudio (herramientas/sfx_arsenal.py). Libres para cualquier uso. Ver manifest.json.\n", encoding="utf-8")
    print(f"\n{len(man)} sonidos en {d}")


if __name__ == "__main__":
    main()
