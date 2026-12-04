/* ARSENAL · SONIDO — poner efectos y música con ducking en cualquier composición.
   Sonidos: public/sfx/<nombre>.wav (los genera herramientas/sfx_arsenal.py; lista en sfx_manifest.json). */
import React from "react";
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";

/** Un efecto: [segundo, nombre, volumen (0–1, por defecto 0.6), velocidad (1 = normal; 1.2 = más agudo)]. */
export type Golpe = [number, string, number?, number?, number?]; // … y duración máxima en s (corta el sonido)

export const Sfx: React.FC<{ t: number; n: string; v?: number; vel?: number; dur?: number }> = ({ t, n, v = 0.6, vel = 1, dur }) => {
  const { fps } = useVideoConfig();
  return <Sequence from={Math.max(0, Math.round(t * fps))} layout="none" name={`sfx ${n}`} durationInFrames={dur ? Math.max(1, Math.round(dur * fps)) : undefined}>
    <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} playbackRate={vel} />
  </Sequence>;
};

/** Varios efectos a la vez: <Sonidos lista={[[0, "whoosh_corto"], [0.8, "clic_mouse", 0.7]]} /> */
export const Sonidos: React.FC<{ lista?: Golpe[]; global?: number }> = ({ lista = [], global = 1 }) => (
  <>{lista.map(([t, n, v, vel, dur], i) => <Sfx key={i} t={t} n={n} v={(v ?? 0.6) * global} vel={vel} dur={dur} />)}</>
);

/** Atajos de sonido para patrones que se repiten. */
export const pista = {
  /** clics de teclado mientras se escribe un texto (cps = caracteres por segundo). */
  escribir: (t0: number, chars: number, cps = 28, v = 0.35): Golpe[] => {
    const seg = chars / cps; const out: Golpe[] = [];
    for (let t = 0; t < seg; t += 1.6) out.push([t0 + t, "teclado", v, 1, Math.min(1.6, seg - t)]);
    return out;
  },
  /** una estrella por estrella (sube de tono). */
  estrellas: (t0: number, paso = 0.12, v = 0.4): Golpe[] => [0, 1, 2, 3, 4].map((i) => [t0 + i * paso, "estrella", v, 1 + i * 0.06]),
  /** una serie de pops (elementos que aparecen) */
  pops: (t0: number, n: number, paso: number, v = 0.4, nombre = "pop_ui"): Golpe[] => Array.from({ length: n }, (_, i) => [t0 + i * paso, nombre, v, 1 + (i % 4) * 0.05]),
};

/** Música de fondo que BAJA sola cuando alguien habla (ducking) y sube en los silencios.
    palabras: [{start, end}] en segundos (corte.words.json de editar.py o cualquier transcripción). */
export const MusicaConDucking: React.FC<{ src: string; palabras: { start: number; end: number }[]; base?: number; bajo?: number;
  ataque?: number; suelta?: number; desde?: number; entrada?: number; salida?: number }> =
  ({ src, palabras, base = 0.28, bajo = 0.08, ataque = 0.15, suelta = 0.45, desde = 0, entrada = 0.8, salida = 1.2 }) => {
    const { fps, durationInFrames } = useVideoConfig();
    // tramos de voz unidos cuando el hueco es corto (no "bombea" entre palabras)
    const tramos: [number, number][] = [];
    [...palabras].sort((a, b) => a.start - b.start).forEach((w) => {
      const u = tramos[tramos.length - 1];
      if (u && w.start - u[1] < suelta + ataque) u[1] = Math.max(u[1], w.end); else tramos.push([w.start, w.end]);
    });
    const vol = (f: number) => {
      const s = f / fps; let d = Infinity;
      for (const [a, b] of tramos) { if (s >= a - ataque && s <= b + suelta) { d = 0; break; }
        d = Math.min(d, s < a ? (a - ataque - s) / ataque : (s - b - suelta) / suelta); }
      const v = d === 0 ? bajo : bajo + (base - bajo) * Math.min(1, d);
      const fade = Math.min(interpolate(s, [0, entrada], [0, 1], { extrapolateRight: "clamp" }),
        interpolate(f, [durationInFrames - salida * fps, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      return v * fade;
    };
    return <Audio src={src.startsWith("http") ? src : staticFile(src)} volume={vol} trimBefore={Math.round(desde * fps)} />;
  };
