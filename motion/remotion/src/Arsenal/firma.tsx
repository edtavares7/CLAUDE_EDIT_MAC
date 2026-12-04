/* ARSENAL · FIRMA — efectos propios que usan tu silueta recortada y el seguimiento de cara/manos (MediaPipe).
   Rayos X, silueta-ventana (doble exposición), tú en ASCII/puntos, mini tú, salir del celular, pensamientos,
   foco de confesión, congelado con jugada, etiqueta que sigue la cabeza, tarjeta en tu mano.
   Medios: m.toma + m.persona (recortar.py) + m.track (seguir.py). Todo con `tema`. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AbsoluteFill, Easing, Freeze, OffthreadVideo, cancelRender, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cuadricula, MEDIOS_PRUEBA, MONO, Medios, Persona, SANS, Tema, Toma, Vineta, cl, sal, useT } from "./base";
import { Garabato } from "./interfaz";
import { AppTerminal, Ventana, sobreAcento } from "./pantalla";
import { Ventas } from "./prueba";

type P = { tema: Tema; m?: Medios; desde?: number };
const W = 1080, H = 1920;
const src = (p: string) => (p.startsWith("http") ? p : staticFile(p));
const ap = (s: number, t: number, d = 0.3) => interpolate(s, [t, t + d], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });

/* ============================== seguimiento (seguir.py) ============================== */
export type Track = { fps: number; w: number; h: number; n: number; cara: (number[] | null)[]; manos: (number | string)[][][]; eventos: { t: number; fin: number; gesto: string; mano: number[] }[] };
export const useTrack = (ruta?: string) => {
  const [d, setD] = useState<Track | null>(null);
  const [h] = useState(() => (ruta ? delayRender(`seguimiento ${ruta}`) : null));
  useEffect(() => {
    if (!ruta || h === null) return;
    fetch(src(ruta)).then((r) => r.json()).then((j) => { setD(j); continueRender(h); }).catch((e) => cancelRender(e));
  }, [ruta, h]);
  return d;
};
/** Cara en el cuadro actual (cx, cy, ancho, alto, frente_y…), con respaldo si no hay seguimiento. */
export const useCara = (m?: Medios, desde = 0) => {
  const { fr, fps } = useT(); const tr = useTrack(m?.track ?? (m?.toma ? undefined : MEDIOS_PRUEBA.track));
  const i = Math.round(desde * fps) + fr;
  const c = tr?.cara[Math.min(i, (tr?.n ?? 1) - 1)];
  return c ? { x: c[0], y: c[1], w: c[2], h: c[3], frente: c[4], nx: c[5], ny: c[6] } : { x: 540, y: 820, w: 420, h: 520, frente: 600, nx: 540, ny: 860 };
};
export const useMano = (m?: Medios, desde = 0) => {
  const { fr, fps } = useT(); const tr = useTrack(m?.track ?? (m?.toma ? undefined : MEDIOS_PRUEBA.track));
  const i = Math.round(desde * fps) + fr;
  const lista = tr?.manos[Math.min(i, (tr?.n ?? 1) - 1)] ?? [];
  const h = lista.length ? [...lista].sort((a, b) => (a[1] as number) - (b[1] as number))[0] : null; // la mano más alta
  return h ? { x: h[0] as number, y: h[1] as number, ix: h[2] as number, iy: h[3] as number, gesto: h[5] as string } : null;
};

/* ============================== lienzo: video → canvas (para enmascarar con la silueta) ============================== */
type Fuente = { src: string; desde: number; transparent?: boolean };
/** Dibuja en un canvas usando los cuadros actuales de uno o más videos (p. ej. persona con alfa + otro clip). */
export const Lienzo: React.FC<{ fuentes: Fuente[]; dibujar: (ctx: CanvasRenderingContext2D, cuadros: CanvasImageSource[], s: number) => void; style?: React.CSSProperties }> =
  ({ fuentes, dibujar, style }) => {
    const { fps } = useVideoConfig(); const fr = useCurrentFrame();
    const lienzo = useRef<HTMLCanvasElement>(null); const cuadros = useRef<(CanvasImageSource | null)[]>(fuentes.map(() => null));
    const marcas = useRef<number[]>(fuentes.map(() => -1)); const frRef = useRef(fr); frRef.current = fr;
    const intentar = useCallback(() => {
      if (marcas.current.some((x) => x !== frRef.current)) return;
      const c = lienzo.current; if (!c) return; const ctx = c.getContext("2d", { willReadFrequently: true }); if (!ctx) return;
      ctx.save(); ctx.clearRect(0, 0, W, H); dibujar(ctx, cuadros.current as CanvasImageSource[], frRef.current / fps); ctx.restore();
    }, [dibujar, fps]);
    return <AbsoluteFill style={style}>
      {fuentes.map((f, i) => <OffthreadVideo key={i} src={src(f.src)} muted transparent={f.transparent} trimBefore={Math.round(f.desde * fps)}
        style={{ position: "absolute", width: 2, height: 2, opacity: 0 }} crossOrigin="anonymous"
        onVideoFrame={(img) => { cuadros.current[i] = img; marcas.current[i] = frRef.current; intentar(); }} />)}
      <canvas ref={lienzo} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </AbsoluteFill>;
  };
const personaDe = (m?: Medios) => m?.persona ?? MEDIOS_PRUEBA.persona;
/** dibuja una imagen cubriendo W×H (como object-fit: cover) */
const cubrir = (ctx: CanvasRenderingContext2D, img: CanvasImageSource, w = W, h = H) => {
  const iw = (img as HTMLImageElement).naturalWidth || (img as HTMLVideoElement).videoWidth || w, ih = (img as HTMLImageElement).naturalHeight || (img as HTMLVideoElement).videoHeight || h;
  const k = Math.max(w / iw, h / ih); ctx.drawImage(img, (w - iw * k) / 2, (h - ih * k) / 2, iw * k, ih * k);
};

/* ============================== 1. Rayos X ============================== */
const CODIGO = ["cliente.consulta()", "→ IA.entiende", "cotizar(500, '5x5')", "enviar.chat()", "crm.registrar()", "seguimiento(24h)", "✓ venta", "leads += 1", "responder < 5 min", "if (dueño.duerme) ia.atiende()"];
/** Una franja de escáner recorre tu cuerpo y por dentro se ve el "sistema". escaner (huesos de luz y cuadrícula) · sistema (código y datos dentro de ti). */
export const RayosX: React.FC<P & { variante?: "escaner" | "sistema"; textos?: string[] }> = ({ tema, m, desde = 0, variante = "escaner", textos = CODIGO }) => {
  const dib = useCallback((ctx: CanvasRenderingContext2D, [per]: CanvasImageSource[], s: number) => {
    const p = Easing.inOut(Easing.cubic)(interpolate(s, [0.2, 1.4, 1.7, 2.7], [0, 1, 1, 0.35], cl));
    const y0 = 120 + p * 820, alto = 520;
    ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, alto); ctx.clip();
    ctx.filter = "grayscale(1) invert(1) contrast(1.6) brightness(0.9)"; cubrir(ctx, per); ctx.filter = "none";
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalCompositeOperation = "color"; ctx.fillStyle = tema.acento; ctx.globalAlpha = 0.85; ctx.fillRect(0, y0, W, alto); ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-in"; cubrir(ctx, per); ctx.globalCompositeOperation = "source-atop";
    if (variante === "escaner") {
      ctx.strokeStyle = tema.acento2; ctx.lineWidth = 2; ctx.globalAlpha = 0.5;
      for (let y = Math.floor(y0 / 36) * 36; y < y0 + alto; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (let x = 0; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + alto); ctx.stroke(); }
    } else {
      ctx.font = `700 34px ${MONO}`; ctx.fillStyle = "#FFFFFF"; ctx.globalAlpha = 0.95;
      for (let k = 0; k < 40; k++) { const ty = Math.floor(y0 / 48) * 48 + k * 48; if (ty > y0 + alto) break;
        ctx.fillText(textos[(k + Math.floor(ty / 48)) % textos.length], 120 + ((k * 137) % 380), ty); }
    }
    ctx.restore();
    // línea de luz del escáner
    const g = ctx.createLinearGradient(0, y0 + alto - 40, 0, y0 + alto + 10); g.addColorStop(0, "transparent"); g.addColorStop(1, tema.acento);
    ctx.fillStyle = g; ctx.fillRect(0, y0 + alto - 40, W, 50);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, y0 + alto + 6, W, 4);
    ctx.font = `700 30px ${MONO}`; ctx.fillStyle = tema.acento; ctx.fillText(`ESCANEANDO · ${Math.round(p * 100)} %`, 40, Math.max(70, y0 + alto + 50));
  }, [tema, variante, textos]);
  return <AbsoluteFill><Toma m={m} desde={desde} /><AbsoluteFill style={{ background: "rgba(0,0,0,0.25)" }} />
    <Lienzo fuentes={[{ src: personaDe(m), desde, transparent: true }]} dibujar={dib} /></AbsoluteFill>;
};

/* ============================== 2. Silueta-ventana (doble exposición) ============================== */
/** Tu silueta se vuelve una ventana a otro video. clip (otro video dentro de ti) · color (degradado de marca dentro, fondo oscuro). */
export const SiluetaVentana: React.FC<P & { variante?: "clip" | "color"; clip?: string; texto?: string }> = ({ tema, m, desde = 0, variante = "clip", clip, texto }) => {
  const { s } = useT(); const fuenteClip = clip ?? (m?.clips ?? MEDIOS_PRUEBA.clips)[3];
  const dib = useCallback((ctx: CanvasRenderingContext2D, [per, otro]: CanvasImageSource[], t: number) => {
    const mez = interpolate(t, [0.3, 1.0], [0, 1], cl);
    ctx.filter = "grayscale(1) contrast(1.2)"; cubrir(ctx, per); ctx.filter = "none";
    ctx.globalCompositeOperation = "source-atop"; ctx.globalAlpha = 0.25 + 0.65 * mez;
    if (variante === "clip" && otro) { ctx.filter = "saturate(1.3)"; cubrir(ctx, otro); ctx.filter = "none"; }
    else { const g = ctx.createLinearGradient(0, 300 + t * 200, W, H); g.addColorStop(0, tema.acento); g.addColorStop(0.5, tema.acento2); g.addColorStop(1, tema.fondo2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  }, [tema, variante]);
  const fondo = interpolate(s, [0.2, 0.8], [0, 1], cl);
  return <AbsoluteFill>
    <Toma m={m} desde={desde} />
    <AbsoluteFill style={{ background: tema.fondo, opacity: 0.92 * fondo }} />
    {variante === "color" && <AbsoluteFill style={{ opacity: fondo }}><Cuadricula tema={tema} /></AbsoluteFill>}
    <Lienzo fuentes={[{ src: personaDe(m), desde, transparent: true }, ...(variante === "clip" ? [{ src: fuenteClip, desde: 0 }] : [])]} dibujar={dib}
      style={{ filter: `drop-shadow(0 0 30px ${tema.acento}66)` }} />
    {texto && <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 96, color: "#fff",
      opacity: ap(s, 0.8), letterSpacing: "-0.02em" }}>{texto}</div>}
  </AbsoluteFill>;
};

/* ============================== 3. Tú en ASCII / puntos ============================== */
const RAMPA = " .:-=+*#%@";
/** "La IA te está leyendo": te conviertes en letras (ascii) o en trama de puntos (puntos) y vuelves. */
export const PersonaASCII: React.FC<P & { variante?: "ascii" | "puntos"; celda?: number }> = ({ tema, m, desde = 0, variante = "ascii", celda = 22 }) => {
  const peq = useRef<HTMLCanvasElement | null>(null);
  const dib = useCallback((ctx: CanvasRenderingContext2D, [per]: CanvasImageSource[], s: number) => {
    const cols = Math.floor(W / celda), filas = Math.floor(H / celda);
    if (!peq.current) { peq.current = document.createElement("canvas"); }
    const pc = peq.current; pc.width = cols; pc.height = filas; const px = pc.getContext("2d", { willReadFrequently: true })!;
    px.clearRect(0, 0, cols, filas); cubrir(px, per, cols, filas);
    const d = px.getImageData(0, 0, cols, filas).data;
    const avance = interpolate(s, [0.2, 0.9], [0, 1], cl) * (1 - interpolate(s, [2.6, 3.1], [0, 1], cl)); // barrido de entrada y salida
    ctx.fillStyle = tema.fondo; ctx.globalAlpha = 0.94 * Math.min(1, avance * 1.5); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    ctx.font = `700 ${celda}px ${MONO}`; ctx.textBaseline = "top";
    for (let y = 0; y < filas; y++) {
      if (y / filas > avance) break;
      for (let x = 0; x < cols; x++) {
        const k = (y * cols + x) * 4; const a = d[k + 3] / 255; if (a < 0.3) continue;
        const l = (0.3 * d[k] + 0.59 * d[k + 1] + 0.11 * d[k + 2]) / 255;
        if (variante === "puntos") {
          const r = (celda / 2) * (0.25 + 0.75 * l); ctx.fillStyle = l > 0.55 ? tema.acento2 : tema.acento;
          ctx.beginPath(); ctx.arc(x * celda + celda / 2, y * celda + celda / 2, r, 0, Math.PI * 2); ctx.fill();
        } else {
          const ch = RAMPA[Math.min(RAMPA.length - 1, Math.floor(l * RAMPA.length))];
          const viva = random(`a${x}-${y}-${Math.floor(s * 12)}`) < 0.04; // letras que "titilan"
          ctx.fillStyle = viva ? "#fff" : l > 0.6 ? tema.acento2 : tema.acento; ctx.fillText(viva ? "01"[(x + y) % 2] : ch, x * celda, y * celda);
        }
      }
    }
    // línea de barrido
    const yb = avance * H; ctx.fillStyle = tema.acento; ctx.globalAlpha = avance < 1 ? 0.9 : 0; ctx.fillRect(0, yb - 3, W, 6); ctx.globalAlpha = 1;
  }, [tema, variante, celda]);
  return <AbsoluteFill><Toma m={m} desde={desde} /><Lienzo fuentes={[{ src: personaDe(m), desde, transparent: true }]} dibujar={dib} /></AbsoluteFill>;
};

/* ============================== 4. Mini tú ============================== */
/** Una versión pequeña de ti parada sobre una pantalla (tablero de ventas o terminal), presentándola. */
export const MiniTu: React.FC<P & { variante?: "tablero" | "terminal"; contenido?: React.ReactNode; escala?: number; x?: number }> =
  ({ tema, m, desde = 0, variante = "tablero", contenido, escala = 0.42, x = 640 }) => {
    const { s } = useT(); const e = sal(s * 30, 8, 22, 1.8); const bob = Math.sin(s * 2.2) * 6;
    const cara = useCara(m, desde);
    const pantalla = contenido ?? (variante === "tablero" ? <Ventas tema={tema} variante="tablero" /> :
      <AbsoluteFill><Cuadricula tema={tema} /><Ventana tema={tema} titulo="Terminal" style={{ left: 50, top: 250, width: 980, height: 1000 }}>
        <AppTerminal tema={tema} tam={34} lineas={[{ t: 0.2, tipo: "cmd", txt: "ia cotiza 500 etiquetas" }, { t: 1.2, tipo: "ok", txt: "Cotización lista" }, { t: 1.5, tipo: "ok", txt: "Enviada al cliente" }]} />
      </Ventana></AbsoluteFill>);
    // pies de la persona ≈ abajo del cuadro: anclar la parte baja del recorte sobre el "piso" (y=1500)
    const piso = 1530, alto = H * escala;
    return <AbsoluteFill>
      <AbsoluteFill>{pantalla}</AbsoluteFill>
      <div style={{ position: "absolute", left: x - 180, top: piso - 26, width: 360, height: 52, borderRadius: "50%", background: "rgba(0,0,0,0.5)", filter: "blur(14px)", opacity: e }} />
      <div style={{ position: "absolute", left: x - (W * escala) / 2 + (540 - cara.x) * escala, top: piso - alto + bob, width: W * escala, height: alto,
        transform: `scale(${e})`, transformOrigin: "50% 100%", filter: `drop-shadow(0 0 18px ${tema.acento}88)`,
        WebkitMaskImage: "linear-gradient(black 62%, transparent 92%)", maskImage: "linear-gradient(black 62%, transparent 92%)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `scale(${escala})`, transformOrigin: "0 0" }}><Persona m={m} desde={desde} /></div>
      </div>
    </AbsoluteFill>;
  };

/* ============================== 5. Salir del celular ============================== */
/** Empiezas dentro de un celular y "brincas" afuera a tamaño completo. */
export const SalirCelular: React.FC<P & { texto?: string }> = ({ tema, m, desde = 0, texto }) => {
  const { s } = useT();
  const sale = Easing.inOut(Easing.cubic)(interpolate(s, [0.9, 1.6], [0, 1], cl)); const fin = interpolate(s, [1.6, 2.1], [0, 1], cl);
  const tel = { w: 520, h: 1060, x: 280, y: 380 }; const k = tel.w / W;
  const ent = sal(s * 30, 0, 14, 1.5);
  return <AbsoluteFill>
    <Cuadricula tema={tema} /><Vineta />
    {texto && <div style={{ position: "absolute", left: 0, right: 0, top: 180, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 72, color: "#fff", opacity: 1 - fin }}>{texto}</div>}
    {/* teléfono con tu video adentro */}
    <div style={{ position: "absolute", left: tel.x, top: tel.y, width: tel.w, height: tel.h, borderRadius: 70, border: "14px solid #1B1F26", overflow: "hidden", background: "#000",
      boxShadow: `0 40px 100px rgba(0,0,0,0.7), 0 0 60px ${tema.acento}44`, transform: `scale(${ent * (1 - 0.1 * sale)}) rotate(${-4 * (1 - ent)}deg)`, opacity: 1 - fin }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `scale(${k})`, transformOrigin: "0 0", opacity: 1 - sale }}><Toma m={m} desde={desde} /></div>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 40%, ${tema.acento}55, transparent 60%)`, opacity: sale }} />
    </div>
    {/* la persona sale y crece hasta tamaño completo */}
    <div style={{ position: "absolute", left: tel.x + (0 - tel.x) * sale, top: tel.y + (0 - tel.y) * sale, width: W, height: H,
      transform: `scale(${k + (1 - k) * sale})`, transformOrigin: "0 0", opacity: s < 0.9 ? 0 : 1, filter: `drop-shadow(0 0 ${30 * (1 - fin)}px ${tema.acento})` }}>
      <Persona m={m} desde={desde} />
    </div>
    <AbsoluteFill style={{ opacity: fin }}><Toma m={m} desde={desde} /></AbsoluteFill>
  </AbsoluteFill>;
};

/* ============================== 6. Pensamientos ============================== */
/** Burbujas o íconos que nacen detrás de tu cabeza y suben (pendientes, miedos, ideas). */
export const Pensamientos: React.FC<P & { items?: string[]; variante?: "burbujas" | "iconos" }> =
  ({ tema, m, desde = 0, items = ["¿Ya contestaron?", "Cotizar…", "Facturas", "Seguimiento", "WhatsApp: 23"], variante = "burbujas" }) => {
    const { s } = useT(); const cara = useCara(m, desde);
    const iconos = ["📩", "🧾", "⏰", "📞", "💬", "📊"];
    return <AbsoluteFill>
      <Toma m={m} desde={desde} />
      {(variante === "burbujas" ? items : iconos).map((it, i) => {
        const t0 = 0.2 + i * 0.35; const d = s - t0; if (d < 0) return null;
        const lado = i % 2 ? 1 : -1; const sube = Math.min(1, d / 1.4);
        const x = cara.x + lado * (120 + (i % 3) * 90) * Easing.out(Easing.cubic)(sube); const y = Math.max(150, cara.frente + 80 - 380 * Easing.out(Easing.quad)(sube) - (i % 3) * 55);
        const e = sal(d * 30, 0, 12, 1.6); const o = interpolate(d, [2.2, 2.8], [1, 0.85], cl);
        return variante === "burbujas"
          ? <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${e})`, opacity: o, fontFamily: SANS, fontWeight: 800, fontSize: 40,
              color: tema.claro ? "#111" : "#fff", background: tema.tarjeta, border: `2px solid ${tema.borde}`, padding: "16px 26px", borderRadius: 40, whiteSpace: "nowrap",
              boxShadow: `0 10px 30px rgba(0,0,0,0.4)` }}>{it}</div>
          : <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${e}) rotate(${lado * 8}deg)`, fontSize: 110, opacity: o,
              filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.5))" }}>{it}</div>;
      })}
      {/* la persona tapa el nacimiento de las burbujas: salen de detrás de la cabeza */}
      <Persona m={m} desde={desde} />
    </AbsoluteFill>;
  };

/* ============================== 7. Foco de confesión ============================== */
/** Todo se oscurece menos tú (o tu cara), con un ligero acercamiento: para el momento importante. */
export const FocoConfesion: React.FC<P & { variante?: "persona" | "cara"; texto?: string }> = ({ tema, m, desde = 0, variante = "persona", texto }) => {
  const { s } = useT(); const cara = useCara(m, desde);
  const o = ap(s, 0.05, 0.5); const z = 1 + 0.07 * Easing.out(Easing.cubic)(interpolate(s, [0, 2.5], [0, 1], cl));
  const T = `scale(${z})`, O = `${cara.x}px ${cara.y}px`;
  return <AbsoluteFill style={{ transform: T, transformOrigin: O }}>
    <Toma m={m} desde={desde} style={{ filter: `saturate(${1 - 0.6 * o})` }} />
    {variante === "cara"
      ? <AbsoluteFill style={{ background: `radial-gradient(ellipse ${cara.w * 1.1}px ${cara.h * 1.2}px at ${cara.x}px ${cara.y}px, transparent 40%, rgba(0,0,0,${0.85 * o}) 100%)` }} />
      : <><AbsoluteFill style={{ background: `rgba(0,0,0,${0.78 * o})` }} />
        <Persona m={m} desde={desde} style={{ filter: `drop-shadow(0 0 ${24 * o}px ${tema.acento}55)` }} /></>}
    {texto && <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 64, color: "#fff", opacity: ap(s, 0.6),
      letterSpacing: "0.04em" }}>{texto}</div>}
  </AbsoluteFill>;
};

/* ============================== 8. Congelado con jugada ============================== */
export type Anotacion = { tipo: "circulo" | "flecha" | "subrayado" | "tache" | "check"; texto?: string; en?: "cabeza" | "mano" | [number, number] };
/** Se congela la imagen y se dibujan flechas y círculos sobre ti, como análisis deportivo. */
export const CongeladoJugada: React.FC<P & { anotaciones?: Anotacion[]; titulo?: string; cuadro?: number }> =
  ({ tema, m, desde = 0, anotaciones = [{ tipo: "circulo", texto: "el dueño que hace TODO", en: "cabeza" }, { tipo: "flecha", texto: "cero tiempo libre", en: "mano" }], titulo = "PAUSA.", cuadro = 0 }) => {
    const { s, fr } = useT(); const cara = useCara(m, desde); const mano = useMano(m, desde);
    const flash = interpolate(s, [0, 0.12], [0.8, 0], cl);
    return <AbsoluteFill>
      <Freeze frame={cuadro}><AbsoluteFill style={{ filter: "saturate(0.4) contrast(1.1) brightness(0.85)" }}><Toma m={m} desde={desde} /></AbsoluteFill></Freeze>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <div style={{ position: "absolute", left: 50, top: 140, fontFamily: SANS, fontWeight: 900, fontSize: 80, color: "#05070A", background: tema.acento, padding: "6px 22px",
        transform: `rotate(-3deg) scale(${sal(fr, 3, 12, 2)})`, transformOrigin: "0 50%" }}>{titulo}</div>
      {anotaciones.map((a, i) => {
        const pos = a.en === "mano" && mano ? [mano.x, mano.y] : Array.isArray(a.en) ? a.en : [cara.x, cara.y];
        const t0 = 0.35 + i * 0.6; const ini = Math.round(t0 * 30);
        const w = a.tipo === "circulo" ? cara.w * 1.35 : 280, h = a.tipo === "circulo" ? cara.h * 1.3 : 160;
        const gx = a.tipo === "flecha" ? pos[0] - 300 : pos[0] - w / 2, gy = a.tipo === "flecha" ? pos[1] - 260 : pos[1] - h / 2;
        const tx = a.tipo === "flecha" ? Math.max(40, gx - 140) : Math.max(40, Math.min(W - 520, pos[0] - 260)); const ty = a.tipo === "flecha" ? gy - 80 : gy - 90;
        return <React.Fragment key={i}>
          <Garabato tipo={a.tipo} x={gx} y={gy} w={w} h={h} color={i % 2 ? "#FFE14D" : tema.acento} grosor={12} inicio={ini} dur={12} />
          {a.texto && <div style={{ position: "absolute", left: tx, top: ty, width: 520, fontFamily: SANS, fontWeight: 900, fontSize: 46, color: i % 2 ? "#FFE14D" : tema.acento,
            textShadow: "0 4px 14px rgba(0,0,0,0.9)", opacity: ap(s, t0 + 0.3, 0.25), transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>{a.texto}</div>}
        </React.Fragment>;
      })}
    </AbsoluteFill>;
  };

/* ============================== 9. Etiqueta que sigue tu cabeza ============================== */
/** Una etiqueta pegada a tu cabeza con línea guía: se mueve contigo (seguimiento de cara). */
export const EtiquetaSigue: React.FC<P & { texto?: string; sub?: string; lado?: "izq" | "der" }> = ({ tema, m, desde = 0, texto = "Dueño de negocio", sub = "10 años · fábrica de etiquetas", lado = "der" }) => {
  const { s } = useT(); const c = useCara(m, desde); const e = ap(s, 0.1, 0.4);
  const ax = c.x + (lado === "der" ? c.w * 0.55 : -c.w * 0.55), ay = c.frente + 20; const ex = lado === "der" ? Math.min(W - 420, ax + 90) : Math.max(40, ax - 470), ey = ay - 230;
  return <AbsoluteFill>
    <Toma m={m} desde={desde} />
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <circle cx={ax} cy={ay} r={12 * e} fill={tema.acento} style={{ filter: `drop-shadow(0 0 10px ${tema.acento})` }} />
      <path d={`M${ax} ${ay} L${lado === "der" ? ex : ex + 420} ${ey + 60}`} stroke={tema.acento} strokeWidth={4} strokeDasharray={`${500 * e} 500`} />
    </svg>
    <div style={{ position: "absolute", left: ex, top: ey, width: 420, opacity: e, transform: `translateY(${(1 - e) * 20}px)`, fontFamily: SANS, background: "rgba(5,7,10,0.85)",
      border: `2px solid ${tema.acento}`, borderRadius: 20, padding: "16px 22px", boxShadow: `0 0 30px ${tema.acento}44` }}>
      <div style={{ fontWeight: 900, fontSize: 40, color: "#fff" }}>{texto}</div>
      {sub && <div style={{ fontFamily: MONO, fontSize: 24, color: tema.acento, marginTop: 6 }}>{sub}</div>}
    </div>
  </AbsoluteFill>;
};

/* ============================== 10. Tarjeta en tu mano ============================== */
/** Aparece una tarjeta (cotización, notificación, dato) flotando sobre tu mano y la sigue. Si no hay mano visible, flota abajo al centro. */
export const TarjetaEnMano: React.FC<P & { variante?: "cotizacion" | "notificacion" | "dato"; titulo?: string; valor?: string }> =
  ({ tema, m, desde = 0, variante = "cotizacion", titulo, valor }) => {
    const { s } = useT(); const mano = useMano(m, desde); const e = sal(s * 30, 4, 16, 1.7);
    const x = mano ? mano.x : 540, y = mano ? mano.y - 230 : 1250; const flot = Math.sin(s * 3) * 8;
    const cont = variante === "cotizacion" ? { t: titulo ?? "COTIZACIÓN #0142", v: valor ?? "$1,850", ic: "🧾" }
      : variante === "notificacion" ? { t: titulo ?? "Nuevo cliente", v: valor ?? "¿Me cotizas 500?", ic: "💬" } : { t: titulo ?? "Respuesta", v: valor ?? "4 min", ic: "⚡" };
    return <AbsoluteFill>
      <Toma m={m} desde={desde} />
      <div style={{ position: "absolute", left: Math.max(30, Math.min(W - 460, x - 215)), top: Math.max(120, y + flot), width: 430, transform: `scale(${e}) rotate(${-4 + 4 * e}deg)`,
        transformOrigin: "50% 100%", fontFamily: SANS, background: tema.tarjeta, border: `2px solid ${tema.borde}`, borderRadius: 28, padding: "22px 26px",
        boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 40px ${tema.acento}44` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: tema.acento, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>{cont.ic}</div>
          <div style={{ fontFamily: MONO, fontSize: 24, color: tema.suave, letterSpacing: "0.06em" }}>{cont.t}</div>
        </div>
        <div style={{ fontWeight: 900, fontSize: cont.v.length > 10 ? 46 : 64, lineHeight: 1.1, color: tema.claro ? "#111" : "#fff", marginTop: 12 }}>{cont.v}</div>
      </div>
      {mano && <div style={{ position: "absolute", left: x - 60, top: y + 200, width: 120, height: 40, borderRadius: "50%", background: `radial-gradient(${tema.acento}88, transparent 70%)`, opacity: e }} />}
    </AbsoluteFill>;
  };

export const _usarF = { sobreAcento };
