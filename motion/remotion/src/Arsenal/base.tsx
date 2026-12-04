/* ARSENAL — base compartida: temas de color (sin marca fija), fuentes, medios y utilidades.
   Todo efecto del arsenal recibe `tema` y rutas de medios, así sirve a cualquier proyecto. */
import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as serifI } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as playfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as mono } from "@remotion/google-fonts/JetBrainsMono";

export const SANS = inter("normal", { weights: ["400", "600", "800", "900"], subsets: ["latin"] }).fontFamily;
export const SERIF = serifI("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
serifI("italic", { weights: ["400"], subsets: ["latin"] });
export const DISPLAY = playfair("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily;
playfair("italic", { weights: ["700"], subsets: ["latin"] });
export const MONO = mono("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;

export type Tema = {
  nombre: string; fondo: string; fondo2: string; acento: string; acento2: string; alerta: string;
  texto: string; suave: string; tarjeta: string; borde: string; claro: boolean;
};
export const TEMAS: Record<string, Tema> = {
  cian: { nombre: "cian", fondo: "#05070A", fondo2: "#0A0E14", acento: "#00E5FF", acento2: "#7FEFFF", alerta: "#FF4A5E",
    texto: "#FFFFFF", suave: "#8A94A6", tarjeta: "rgba(14,20,28,0.92)", borde: "rgba(0,229,255,0.45)", claro: false },
  apple: { nombre: "apple", fondo: "#EEF0F5", fondo2: "#FFFFFF", acento: "#0A84FF", acento2: "#5E5CE6", alerta: "#FF6B2C",
    texto: "#111114", suave: "#6E6E73", tarjeta: "rgba(255,255,255,0.96)", borde: "rgba(0,0,0,0.08)", claro: true },
  editorial: { nombre: "editorial", fondo: "#0B1A33", fondo2: "#132A52", acento: "#6FA8FF", acento2: "#C9DCFF", alerta: "#FF8A5B",
    texto: "#F4F1EA", suave: "#9FB0CC", tarjeta: "rgba(10,24,48,0.88)", borde: "rgba(201,220,255,0.35)", claro: false },
  calido: { nombre: "calido", fondo: "#16110D", fondo2: "#231A13", acento: "#FFB547", acento2: "#FFD79A", alerta: "#FF5A3C",
    texto: "#FFF7EC", suave: "#B9A58C", tarjeta: "rgba(35,26,19,0.92)", borde: "rgba(255,181,71,0.45)", claro: false },
};

export const W = 1080, H = 1920;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const sal = (fr: number, a: number, b: number, back = 1.4) =>
  interpolate(fr, [a, b], [0, 1], { ...cl, easing: Easing.out(Easing.back(back)) });
export const suave = (fr: number, a: number, b: number) =>
  interpolate(fr, [a, b], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
export const rnd = (s: string | number) => random(String(s));

/* ---------- medios (por defecto los de prueba; en un proyecto real se pasan las rutas) ---------- */
export type Medios = { toma?: string; persona?: string; clips?: string[]; track?: string };
export const MEDIOS_PRUEBA: Required<Medios> = {
  toma: "arsenal/toma.mp4", persona: "arsenal/persona.webm", track: "arsenal/toma.track.json",
  clips: Array.from({ length: 18 }, (_, i) => `arsenal/clips/c${String(i + 1).padStart(2, "0")}.mp4`),
};
const src = (p: string) => (p.startsWith("http") ? p : staticFile(p));

export const Toma: React.FC<{ m?: Medios; desde?: number; style?: React.CSSProperties }> = ({ m, desde = 0, style }) => {
  const { fps } = useVideoConfig();
  return <OffthreadVideo src={src(m?.toma ?? MEDIOS_PRUEBA.toma)} muted trimBefore={Math.round(desde * fps)}
    style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", ...style }} />;
};
/** Persona sin fondo (salida _persona.webm de herramientas/recortar.py), mismo encuadre que la toma. */
export const Persona: React.FC<{ m?: Medios; desde?: number; style?: React.CSSProperties }> = ({ m, desde = 0, style }) => {
  const { fps } = useVideoConfig();
  return <OffthreadVideo src={src(m?.persona ?? MEDIOS_PRUEBA.persona)} muted transparent trimBefore={Math.round(desde * fps)}
    style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", ...style }} />;
};
export const Clip: React.FC<{ m?: Medios; i: number; style?: React.CSSProperties }> = ({ m, i, style }) => {
  const lista = m?.clips ?? MEDIOS_PRUEBA.clips;
  return <OffthreadVideo src={src(lista[i % lista.length])} muted
    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", ...style }} />;
};

/** Capa a pantalla completa con la caja exacta del video (para que toma y persona coincidan). */
export const Capa: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={style}>{children}</AbsoluteFill>
);

/** Fondo de cuadrícula (Apple claro u oscuro). */
export const Cuadricula: React.FC<{ tema: Tema; paso?: number }> = ({ tema, paso = 72 }) => {
  const linea = tema.claro ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)";
  return (
    <AbsoluteFill style={{
      background: `radial-gradient(ellipse at 50% 35%, ${tema.fondo2}, ${tema.fondo} 75%)`,
    }}>
      <AbsoluteFill style={{
        backgroundImage: `linear-gradient(${linea} 1px, transparent 1px), linear-gradient(90deg, ${linea} 1px, transparent 1px)`,
        backgroundSize: `${paso}px ${paso}px`,
        maskImage: "radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)",
      }} />
    </AbsoluteFill>
  );
};

/** Textura de papel (sin imágenes: ruido SVG). */
export const TexturaPapel: React.FC<{ color?: string }> = ({ color = "#EDE6D6" }) => (
  <AbsoluteFill style={{ background: color }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.35, mixBlendMode: "multiply" }}>
      <filter id="papel"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={4} />
        <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0 0.33  0 0 0 0.9 0" /></filter>
      <rect width="100%" height="100%" filter="url(#papel)" />
    </svg>
  </AbsoluteFill>
);

/** Viñeta para dar profundidad. */
export const Vineta: React.FC<{ fuerza?: number }> = ({ fuerza = 0.55 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,${fuerza}) 100%)`, pointerEvents: "none" }} />
);

export const useT = () => {
  const fr = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig();
  return { fr, fps, dur: durationInFrames, s: fr / fps };
};
