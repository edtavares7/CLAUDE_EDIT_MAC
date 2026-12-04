/* ARSENAL · LUZ — estilo "explicador claro con IA" (ficha inspiracion/fichas/07_luz-explicador-ia.md).
   Titulares que suben con desenfoque, palabra clave en degradado, brillo de fondo, tarjetas de vidrio, orbe,
   insignia que gira, número de partículas, líneas de velocidad, marco de luz.
   TEMAS: el mismo estilo con otra paleta y otros efectos (claro/oscuro, neón en palabras clave, cuadrícula, color de "dolor").
     <ConTema tema="cian_neon"> … </ConTema>   ·   temas en TEMAS (abajo) · crear uno nuevo = copiar uno y cambiar colores.
   Todo usa el TIEMPO GLOBAL (segundos desde el inicio de la composición): no envolver en <Sequence>. */
import React, { createContext, useContext, useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, interpolate, random, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/InterTight";

const fuente = loadFont("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });
export const LETRA = fuente.fontFamily;

/* ═════════════ TEMAS ═════════════ */
export type TemaLuz = {
  nombre: string;
  modo: "claro" | "oscuro";
  colores: string[];          // paradas del degradado de las palabras clave (de izquierda a derecha)
  dolor?: string[];           // degradado para palabras de problema/dolor (si no hay, usa `colores`)
  fondo: string; fondo2: string; tinta: string; gris: string;
  brillo: string;             // color del brillo difuso de fondo
  oscuro: [string, string];   // fondo de las escenas de estudio (donde va la toma a cámara)
  luces: string[];            // luces que respiran en el estudio
  neon: boolean;              // TODAS las palabras en degradado brillan como neón
  cuadricula?: boolean;       // cuadrícula tenue de fondo (look tecnológico)
};

export const TEMAS: Record<string, TemaLuz> = {
  /** El original de la referencia: claro, multicolor. */
  luz: {
    nombre: "Luz (original)", modo: "claro", colores: ["#4F8BFF", "#8B5CF6", "#EC4899", "#FB923C"],
    fondo: "#F3F3F6", fondo2: "#FFFFFF", tinta: "#1D1D1F", gris: "#8A8A93", brillo: "rgba(139,92,246,0.42)",
    oscuro: ["#0E1B38", "#04070F"], luces: ["rgba(56,110,255,0.35)", "rgba(0,170,200,0.22)", "rgba(120,80,255,0.25)"], neon: false,
  },
  /** Mismo multicolor, de noche, con neón en las palabras clave. */
  luz_noche: {
    nombre: "Luz noche neón", modo: "oscuro", colores: ["#4F8BFF", "#8B5CF6", "#EC4899", "#FB923C"],
    fondo: "#07070C", fondo2: "#12121C", tinta: "#FFFFFF", gris: "#8C8C9A", brillo: "rgba(139,92,246,0.32)",
    oscuro: ["#140E2E", "#040408"], luces: ["rgba(139,92,246,0.30)", "rgba(236,72,153,0.20)", "rgba(79,139,255,0.25)"], neon: true,
  },
  /** Cian en claro: cian → azul → índigo (complementarios fríos). Rojo solo para el dolor. */
  cian_claro: {
    nombre: "Cian claro", modo: "claro", colores: ["#00C8E6", "#0A9BFF", "#3D6BFF", "#7C5CFF"], dolor: ["#FF4A5E", "#FF7A59"],
    fondo: "#F1F6F8", fondo2: "#FFFFFF", tinta: "#0A0E14", gris: "#5B6472", brillo: "rgba(0,229,255,0.32)",
    oscuro: ["#06202A", "#020406"], luces: ["rgba(0,229,255,0.28)", "rgba(10,155,255,0.22)", "rgba(61,107,255,0.22)"], neon: false,
  },
  /** Cian de noche: negro profundo, cian neón, cuadrícula. Rojo solo para el dolor. */
  cian_neon: {
    nombre: "Cian neón", modo: "oscuro", colores: ["#00E5FF", "#00A3FF", "#3D6BFF", "#7C5CFF"], dolor: ["#FF4A5E", "#FF7A59"],
    fondo: "#05070A", fondo2: "#0A0E14", tinta: "#FFFFFF", gris: "#7E8896", brillo: "rgba(0,229,255,0.20)",
    oscuro: ["#062530", "#020406"], luces: ["rgba(0,229,255,0.22)", "rgba(0,120,255,0.20)", "rgba(124,92,255,0.18)"], neon: true, cuadricula: true,
  },
};
export const TEMA_LUZ = TEMAS.luz;

const Ctx = createContext<TemaLuz>(TEMA_LUZ);
export const useTema = () => useContext(Ctx);
export const ConTema: React.FC<{ tema: string | TemaLuz; children: React.ReactNode }> = ({ tema, children }) =>
  <Ctx.Provider value={typeof tema === "string" ? TEMAS[tema] ?? TEMA_LUZ : tema}>{children}</Ctx.Provider>;

/* utilidades de color */
export const conAlfa = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
export const degradado = (c: string[], ang = 90) => `linear-gradient(${ang}deg, ${c.map((x, i) => `${x} ${Math.round((i / (c.length - 1)) * 100)}%`).join(", ")})`;
export const conico = (c: string[], giro: number) => `conic-gradient(from ${giro}deg at 50% 50%, ${[...c, c[0]].join(", ")})`;
export const acento = (T: TemaLuz) => T.colores[1] ?? T.colores[0];
export const vidrio = (T: TemaLuz): React.CSSProperties => T.modo === "oscuro"
  ? { background: "rgba(16,20,30,0.78)", border: `1px solid ${conAlfa(T.colores[0], 0.22)}`, boxShadow: `0 0 50px ${conAlfa(T.colores[0], 0.12)}, 0 20px 60px rgba(0,0,0,0.5)` }
  : { background: "rgba(255,255,255,0.92)", border: "1px solid rgba(0,0,0,0.05)", boxShadow: `0 20px 60px ${conAlfa(acento(T), 0.14)}, 0 2px 6px rgba(0,0,0,0.05)` };

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const sal = Easing.out(Easing.cubic);

/** Texto con degradado. `neon` = halo de luz detrás de las letras (como un letrero). `dolor` = usa el degradado de dolor del tema. */
export const Grad: React.FC<{ children: React.ReactNode; neon?: boolean; dolor?: boolean; style?: React.CSSProperties }> = ({ children, neon, dolor, style }) => {
  const T = useTema();
  const cols = dolor && T.dolor ? T.dolor : T.colores;
  const g = degradado(cols);
  const texto: React.CSSProperties = { backgroundImage: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingBottom: "0.08em" };
  const enciende = neon ?? T.neon;
  if (!enciende) return <span style={{ ...texto, ...style }}>{children}</span>;
  const fuerte = T.modo === "oscuro" ? 1 : 0.55;
  return <span style={{ position: "relative", display: "inline-block", ...style }}>
    <span aria-hidden style={{ position: "absolute", left: "-18%", right: "-18%", top: "-10%", bottom: "-10%", borderRadius: "50%",
      background: `radial-gradient(ellipse at center, ${conAlfa(cols[Math.floor(cols.length / 2)], 0.38 * fuerte)} 0%, rgba(0,0,0,0) 70%)`, filter: "blur(26px)" }} />
    <span aria-hidden style={{ position: "absolute", inset: 0, ...texto, filter: "blur(16px)", opacity: 0.95 * fuerte }}>{children}</span>
    <span aria-hidden style={{ position: "absolute", inset: 0, ...texto, filter: "blur(4px)", opacity: 0.9 * fuerte }}>{children}</span>
    <span style={{ position: "relative", ...texto, filter: T.modo === "oscuro" ? "brightness(1.15) saturate(1.2)" : undefined }}>{children}</span>
  </span>;
};

/* ───────── Fondos ───────── */
const Cuadricula: React.FC = () => {
  const T = useTema(); const t = useT();
  return <AbsoluteFill style={{ backgroundImage: `linear-gradient(${conAlfa(T.colores[0], 0.07)} 1px, transparent 1px), linear-gradient(90deg, ${conAlfa(T.colores[0], 0.07)} 1px, transparent 1px)`,
    backgroundSize: "72px 72px", backgroundPosition: `0 ${(t * 12) % 72}px`, WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, #000 20%, transparent 75%)" }} />;
};

export const FondoLuz: React.FC<{ brillo?: { x?: number; y?: number; w?: number; h?: number; o?: number } }> = ({ brillo = {} }) => {
  const T = useTema(); const t = useT();
  const { x = 540, y = 1000, w = 900, h = 520, o = 1 } = brillo;
  const r = 1 + 0.06 * Math.sin(t * 1.3);
  return <AbsoluteFill style={{ background: T.fondo }}>
    {T.cuadricula ? <Cuadricula /> : null}
    <div style={{ position: "absolute", left: x - (w * r) / 2, top: y - (h * r) / 2, width: w * r, height: h * r, borderRadius: "50%",
      background: `radial-gradient(ellipse at center, ${T.brillo} 0%, rgba(0,0,0,0) 70%)`, filter: "blur(40px)", opacity: o }} />
  </AbsoluteFill>;
};

/** Fondo oscuro de estudio (luces que respiran). Es el lugar de la TOMA A CÁMARA cuando se grabe. */
export const FondoEstudio: React.FC = () => {
  const T = useTema(); const t = useT();
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${T.oscuro[0]} 0%, ${T.oscuro[1]} 80%)` }}>
    {T.cuadricula ? <Cuadricula /> : null}
    {T.luces.map((c, i) => {
      const x = 540 + Math.sin(t * 0.3 + i * 2.1) * 300, y = 500 + i * 420 + Math.cos(t * 0.25 + i) * 120;
      return <div key={i} style={{ position: "absolute", left: x - 380, top: y - 380, width: 760, height: 760, borderRadius: "50%", background: `radial-gradient(circle, ${c} 0%, rgba(0,0,0,0) 70%)`, filter: "blur(30px)" }} />;
    })}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>;
};

/* ───────── Escena: entra y sale con desenfoque (la transición del estilo) ───────── */
export const Escena: React.FC<{ desde: number; hasta: number; children: React.ReactNode; entrada?: number; salida?: number }> = ({ desde, hasta, children, entrada = 0.32, salida = 0.3 }) => {
  const t = useT();
  if (t < desde || t > hasta + salida) return null;
  const a = interpolate(t, [desde, desde + entrada], [0, 1], { ...clamp, easing: sal });
  const b = interpolate(t, [hasta, hasta + salida], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return <AbsoluteFill style={{ opacity: a * (1 - b), filter: `blur(${(1 - a) * 18 + b * 22}px)`, transform: `scale(${0.97 + 0.03 * a + 0.05 * b})` }}>{children}</AbsoluteFill>;
};

/* ───────── Titular: palabras que suben con desenfoque (líneas que se apilan) ───────── */
export type PalabraLuz = { w: string; t: number; grad?: boolean; gris?: boolean; s?: number; neon?: boolean; dolor?: boolean };
export type LineaLuz = { p: PalabraLuz[]; s?: number; gris?: boolean; sale?: number };
/** `claro` = escena de estudio (letra blanca aunque el tema sea claro). Las palabras con neón "se encienden" con un parpadeo. */
export const Titular: React.FC<{ lineas: LineaLuz[]; y: number; size?: number; claro?: boolean; alinear?: "center" | "left"; sale?: number; interlineado?: number }> =
  ({ lineas, y, size = 110, claro = false, alinear = "center", sale, interlineado = 1.04 }) => {
    const T = useTema(); const t = useT();
    const color = claro ? "#FFFFFF" : T.tinta;
    const gris = claro && T.modo === "claro" ? "rgba(255,255,255,0.6)" : T.gris;
    return <div style={{ position: "absolute", left: 60, right: 60, top: y, textAlign: alinear, fontFamily: LETRA }}>
      {lineas.map((L, i) => {
        const fin = L.sale ?? sale;
        const out = fin === undefined ? 0 : interpolate(t, [fin, fin + 0.28], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
        if (out >= 1) return null;
        const sz = L.s ?? size;
        return <div key={i} style={{ lineHeight: interlineado, opacity: 1 - out, filter: `blur(${out * 16}px)`, whiteSpace: "nowrap" }}>
          {L.p.map((p, j) => {
            const a = interpolate(t, [p.t - 0.05, p.t + 0.32], [0, 1], { ...clamp, easing: sal });
            const g = p.gris || L.gris;
            const neon = p.grad && (p.neon || T.neon);
            const dt = t - p.t;
            const parpadeo = neon && dt > 0 && dt < 0.42 ? [1, 0.35, 1, 0.55, 1, 0.8, 1][Math.floor(dt / 0.06)] ?? 1 : 1;
            const estilo: React.CSSProperties = { display: "inline-block", fontSize: p.s ?? sz, fontWeight: g ? 500 : 700, letterSpacing: "-0.035em",
              color: g ? gris : color, opacity: a * parpadeo, transform: `translateY(${(1 - a) * 0.45 * sz}px)`, filter: `blur(${(1 - a) * 12}px)`, marginRight: "0.24em" };
            return p.grad ? <span key={j} style={estilo}><Grad neon={neon} dolor={p.dolor}>{p.w}</Grad></span> : <span key={j} style={estilo}>{p.w}</span>;
          })}
        </div>;
      })}
    </div>;
  };

/* ───────── Tarjeta de vidrio ───────── */
export const Tarjeta: React.FC<{ t0: number; x: number; y: number; w: number; h?: number; children?: React.ReactNode; sale?: number; borde?: boolean; style?: React.CSSProperties }> =
  ({ t0, x, y, w, h, children, sale, borde, style }) => {
    const T = useTema(); const t = useT();
    const a = interpolate(t, [t0, t0 + 0.4], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
    const o = sale === undefined ? 0 : interpolate(t, [sale, sale + 0.25], [0, 1], clamp);
    if (t < t0 || o >= 1) return null;
    const v = vidrio(T);
    const relleno = T.modo === "oscuro" ? "#0E131C" : "#FFFFFF";
    return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 30, color: T.tinta, ...v,
      ...(borde ? { border: "3px solid transparent", backgroundImage: `linear-gradient(${relleno},${relleno}), ${degradado(T.colores)}`, backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box",
        boxShadow: `${v.boxShadow}, 0 0 ${T.neon ? 40 : 0}px ${conAlfa(T.colores[0], 0.35)}` } : {}),
      opacity: Math.min(1, a) * (1 - o), transform: `translateY(${(1 - Math.min(1, a)) * 40}px) scale(${0.92 + 0.08 * a})`, filter: `blur(${o * 12}px)`, fontFamily: LETRA, ...style }}>{children}</div>;
  };

/* ───────── Orbe / insignia que gira ───────── */
export const Orbe: React.FC<{ t0: number; x: number; y: number; size?: number; children?: React.ReactNode }> = ({ t0, x, y, size = 300, children }) => {
  const T = useTema(); const t = useT();
  if (t < t0) return null;
  const a = interpolate(t, [t0, t0 + 0.5], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const giro = (t - t0) * 90;
  return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${a})` }}>
    <div style={{ position: "absolute", inset: -size * 0.12, borderRadius: "50%", background: conico(T.colores, giro), filter: `blur(${size * 0.1}px)`, opacity: T.neon ? 1 : 0.85 }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: conico(T.colores, giro) }} />
    <div style={{ position: "absolute", inset: size * 0.035, borderRadius: "50%", background: T.modo === "oscuro" ? T.fondo2 : "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: LETRA, color: T.tinta }}>{children}</div>
  </div>;
};

export const Insignia: React.FC<{ t0: number; x: number; y: number; texto: string; size?: number; children?: React.ReactNode }> = ({ t0, x, y, texto, size = 460, children }) => {
  const T = useTema(); const t = useT();
  if (t < t0) return null;
  const r = size / 2 - 46;
  const giro = (t - t0) * 24;
  return <Orbe t0={t0} x={x} y={y} size={size}>
    <svg width={size} height={size} style={{ position: "absolute", inset: 0, transform: `rotate(${giro}deg)` }}>
      <defs><path id="circ" d={`M ${size / 2} ${size / 2} m -${r} 0 a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 1 1 -${2 * r} 0`} /></defs>
      <text style={{ fontFamily: LETRA, fontWeight: 600, fontSize: size * 0.052, letterSpacing: "0.18em", fill: T.tinta }}><textPath href="#circ">{texto}</textPath></text>
    </svg>
    <div style={{ position: "relative", textAlign: "center" }}>{children}</div>
  </Orbe>;
};

/* ───────── Número hecho de partículas que se juntan ───────── */
export const NumeroParticulas: React.FC<{ t0: number; texto: string; x?: number; y: number; size?: number; paso?: number; dur?: number }> = ({ t0, texto, x = 540, y, size = 620, paso = 9, dur = 0.9 }) => {
  const T = useTema(); const t = useT();
  const [puntos, setPuntos] = useState<{ x: number; y: number }[] | null>(null);
  const [h] = useState(() => delayRender("particulas"));
  useEffect(() => {
    fuente.waitUntilDone().then(() => {
      const W = Math.round(size * texto.length * 0.75), H = Math.round(size * 1.1);
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const g = c.getContext("2d")!; g.fillStyle = "#000"; g.font = `800 ${size}px ${LETRA}`; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(texto, W / 2, H / 2);
      const d = g.getImageData(0, 0, W, H).data; const out: { x: number; y: number }[] = [];
      for (let yy = 0; yy < H; yy += paso) for (let xx = 0; xx < W; xx += paso) if (d[(yy * W + xx) * 4 + 3] > 128) out.push({ x: xx - W / 2, y: yy - H / 2 });
      setPuntos(out); continueRender(h);
    });
  }, [h, size, texto, paso]);
  if (!puntos || t < t0 - 0.05) return null;
  const minX = Math.min(...puntos.map((p) => p.x));
  const ancho = Math.max(...puntos.map((p) => p.x)) - minX || 1;
  const cols = T.colores;
  const color = (u: number) => cols[Math.min(cols.length - 1, Math.round(u * (cols.length - 1)))];
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: T.neon ? `drop-shadow(0 0 14px ${conAlfa(cols[0], 0.7)})` : undefined }}>
    {puntos.map((p, i) => {
      const dl = random(`d${i}`) * 0.35;
      const a = interpolate(t, [t0 + dl, t0 + dl + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      const ox = (random(`x${i}`) - 0.5) * 1400, oy = (random(`y${i}`) - 0.5) * 1600;
      const late = 1 + 0.15 * Math.sin(t * 3 + i * 0.3) * a;
      return <circle key={i} cx={x + p.x + (1 - a) * ox} cy={y + p.y + (1 - a) * oy} r={paso * 0.36 * late} fill={color((p.x - minX) / ancho)} opacity={0.25 + 0.75 * a} />;
    })}
  </svg>;
};

/* ───────── Líneas de velocidad radiales (zoom) ───────── */
export const LineasVelocidad: React.FC<{ t0: number; t1: number; cx?: number; cy?: number; color?: string; n?: number }> = ({ t0, t1, cx = 540, cy = 960, color, n = 70 }) => {
  const T = useTema(); const t = useT();
  if (t < t0 || t > t1 + 0.3) return null;
  const c = color ?? conAlfa(T.modo === "oscuro" ? T.colores[0] : acento(T), T.modo === "oscuro" ? 0.3 : 0.22);
  const o = interpolate(t, [t0, t0 + 0.2, t1, t1 + 0.3], [0, 1, 1, 0], clamp);
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o }}>
    {Array.from({ length: n }, (_, i) => {
      const ang = (i / n) * Math.PI * 2 + random(`a${i}`) * 0.08;
      const vel = 0.6 + random(`v${i}`);
      const fase = ((t - t0) * vel * 1.4 + random(`f${i}`)) % 1;
      const r0 = 260 + fase * 900, r1 = r0 + 80 + random(`l${i}`) * 160;
      return <line key={i} x1={cx + Math.cos(ang) * r0} y1={cy + Math.sin(ang) * r0} x2={cx + Math.cos(ang) * r1} y2={cy + Math.sin(ang) * r1} stroke={c} strokeWidth={2 + random(`w${i}`) * 2} strokeLinecap="round" opacity={1 - fase * 0.6} />;
    })}
  </svg>;
};

/* ───────── Marco de luz (borde en degradado que gira) ───────── */
export const MarcoLuz: React.FC<{ t0: number; t1: number; grosor?: number }> = ({ t0, t1, grosor = 14 }) => {
  const T = useTema(); const t = useT();
  if (t < t0 || t > t1 + 0.3) return null;
  const o = interpolate(t, [t0, t0 + 0.15, t1, t1 + 0.3], [0, 1, 1, 0], clamp);
  const giro = (t - t0) * 80;
  const mask = "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)";
  const capa = (blur: number, op: number) => <AbsoluteFill style={{ padding: grosor, background: conico(T.colores, giro),
    WebkitMask: mask, WebkitMaskComposite: "xor", maskComposite: "exclude", filter: blur ? `blur(${blur}px)` : undefined, opacity: op }} />;
  return <AbsoluteFill style={{ opacity: o }}>{capa(18, 0.9)}{capa(0, 1)}</AbsoluteFill>;
};

/* ───────── Botón de llamada a la acción ───────── */
export const BotonLuz: React.FC<{ t0: number; texto: string; y: number; icono?: React.ReactNode; clic?: number }> = ({ t0, texto, y, icono, clic }) => {
  const T = useTema(); const t = useT();
  if (t < t0) return null;
  const a = interpolate(t, [t0, t0 + 0.45], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
  const k = clic === undefined ? 1 : interpolate(t, [clic, clic + 0.08, clic + 0.25], [1, 0.92, 1], clamp);
  const osc = T.modo === "oscuro";
  return <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ transform: `scale(${a * k})`, display: "flex", alignItems: "center", gap: 20, padding: "30px 64px", borderRadius: 999,
      background: osc ? `linear-gradient(${T.fondo2},${T.fondo2}) padding-box, ${degradado(T.colores)} border-box` : "#FFFFFF", border: osc ? "3px solid transparent" : undefined,
      boxShadow: `0 0 0 3px ${conAlfa(acento(T), osc ? 0 : 0.25)}, 0 20px 60px ${conAlfa(acento(T), osc ? 0.5 : 0.35)}`, fontFamily: LETRA, fontWeight: 700, fontSize: 56, color: T.tinta, letterSpacing: "-0.02em" }}>
      {icono}{texto}<span style={{ marginLeft: 4 }}>→</span>
    </div>
  </div>;
};

/* ───────── Contador que sube ───────── */
export const Cuenta: React.FC<{ t0: number; a: number; dur?: number; style?: React.CSSProperties }> = ({ t0, a, dur = 0.6, style }) => {
  const t = useT();
  const v = interpolate(t, [t0, t0 + dur], [0, a], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{Math.round(v)}</span>;
};

/* ───────── "Espejismo" (onda de calor sobre un texto) ───────── */
export const Espejismo: React.FC<{ t0: number; t1: number; children: React.ReactNode; id?: string }> = ({ t0, t1, children, id = "mirage" }) => {
  const t = useT();
  const k = interpolate(t, [t0, t0 + 0.4, t1, t1 + 0.4], [0, 1, 1, 0], clamp);
  return <>
    <svg width={0} height={0} style={{ position: "absolute" }}><defs><filter id={id}>
      <feTurbulence type="fractalNoise" baseFrequency={`0.008 ${0.04 + 0.01 * Math.sin(t * 4)}`} numOctaves={2} seed={Math.floor(t * 12)} result="r" />
      <feDisplacementMap in="SourceGraphic" in2="r" scale={18 * k} xChannelSelector="R" yChannelSelector="G" /></filter></defs></svg>
    <div style={{ filter: `url(#${id})` }}>{children}</div>
  </>;
};

/** Utilidad: tiempo de una palabra dentro de una línea de voz_lineas (absoluto). */
export type LineaVoz = { id: string; ini: number; fin: number; words: { word: string; start: number; end: number }[] };
export const hacerReloj = (lineas: LineaVoz[]) => {
  const L = (id: string) => { const l = lineas.find((x) => x.id === id); if (!l) throw new Error(`línea ${id}`); return l; };
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  /** inicio de la palabra n-ésima que contiene `w` (o el inicio de la línea si no la encuentra) */
  const w = (id: string, palabra?: string, n = 0) => {
    const l = L(id); if (!palabra) return l.ini;
    const hits = l.words.filter((x) => norm(x.word).includes(norm(palabra)));
    return (hits[n] ?? hits[0])?.start ?? l.ini;
  };
  return { L, w, ini: (id: string) => L(id).ini, fin: (id: string) => L(id).fin };
};
