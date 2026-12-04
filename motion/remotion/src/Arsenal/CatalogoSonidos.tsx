/* CATÁLOGO DE SONIDOS (SND-Catalogo): cada sonido del arsenal con su nombre, categoría, para qué sirve y su forma de onda.
   Al final, demostración de ducking automático (la música baja sola cuando hablas). */
import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { Cuadricula, MONO, SANS, TEMAS, Vineta, useT } from "./base";
import { MusicaConDucking, Sfx } from "./sonido";
import manifest from "./sfx_manifest.json";
import palabrasDemo from "./voz_demo.words.json";

type Item = { n: string; cat: string; uso: string; dur: number; forma: number[] };
const LISTA = manifest as Item[];
const FPS = 30;
const slot = (d: number) => Math.min(3.0, Math.max(1.5, d + 0.35));
const INICIOS: number[] = []; let acc = 0; LISTA.forEach((it) => { INICIOS.push(acc); acc += slot(it.dur); });
const DUR_LISTA = acc;
const VOZ_DESDE = 1.5, VOZ_SEG = 9.5, DUR_DUCK = 13;
export const DUR_SND = DUR_LISTA + DUR_DUCK;

const COLOR_CAT: Record<string, string> = { GOLPES: "#FF4A5E", WHOOSH: "#7FEFFF", INTERFAZ: "#00E5FF", TEXTO: "#FFD166", DINERO: "#FFC94A", "TENSIÓN": "#B388FF", "TRANSICIÓN": "#5EF2A0", "CELEBRACIÓN": "#FF8AD8" };

const Ficha: React.FC<{ it: Item; i: number }> = ({ it, i }) => {
  const { s } = useT(); const T = TEMAS.cian; const c = COLOR_CAT[it.cat] ?? T.acento;
  const cab = Math.min(1, Math.max(0, s / Math.max(0.2, it.dur)));
  const e = interpolate(s, [0, 0.18], [0, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ fontFamily: SANS, alignItems: "center" }}>
    <Cuadricula tema={T} /><Vineta />
    <div style={{ position: "absolute", top: 200, fontFamily: MONO, fontSize: 30, color: "#8A94A6", letterSpacing: "0.12em" }}>{String(i + 1).padStart(2, "0")} / {LISTA.length}</div>
    <div style={{ position: "absolute", top: 300, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#05070A", background: c, padding: "8px 20px", borderRadius: 10, letterSpacing: "0.12em", opacity: e }}>{it.cat}</div>
    <div style={{ position: "absolute", top: 420, fontWeight: 900, fontSize: it.n.length > 14 ? 92 : 120, color: "#fff", letterSpacing: "-0.02em", transform: `scale(${0.9 + 0.1 * e})` }}>{it.n.replace(/_/g, " ")}</div>
    <div style={{ position: "absolute", top: 590, width: 900, textAlign: "center", fontSize: 44, color: "#B8C2D3", lineHeight: 1.3 }}>{it.uso}</div>
    <div style={{ position: "absolute", top: 820, left: 90, width: 900, height: 420, display: "flex", alignItems: "center", gap: 6 }}>
      {it.forma.map((a, k) => { const pasado = k / it.forma.length <= cab;
        return <div key={k} style={{ flex: 1, height: `${Math.max(2, a * 100)}%`, borderRadius: 6, background: pasado ? c : "#26303D", boxShadow: pasado && k / it.forma.length > cab - 0.05 ? `0 0 24px ${c}` : "none" }} />; })}
    </div>
    <div style={{ position: "absolute", top: 1290, fontFamily: MONO, fontSize: 32, color: "#8A94A6" }}>{it.dur.toFixed(2)} s · sfx/{it.n}.wav</div>
    <Sfx t={0.1} n={it.n} v={it.cat === "TENSIÓN" ? 0.75 : 0.85} />
  </AbsoluteFill>;
};

const Ducking: React.FC = () => {
  const { s } = useT(); const T = TEMAS.cian;
  const pal = (palabrasDemo as { start: number; end: number }[]).filter((w) => w.end <= VOZ_SEG).map((w) => ({ start: w.start + VOZ_DESDE, end: w.end + VOZ_DESDE }));
  const hablando = pal.some((w) => s >= w.start - 0.1 && s <= w.end + 0.3);
  // mismo cálculo visual aproximado que MusicaConDucking (para el medidor)
  const enVoz = s >= VOZ_DESDE - 0.15 && s <= VOZ_DESDE + VOZ_SEG + 0.45;
  const nivel = enVoz ? 0.08 : 0.28;
  return <AbsoluteFill style={{ background: "#000", fontFamily: SANS }}>
    <Sequence from={Math.round(VOZ_DESDE * FPS)} durationInFrames={Math.round(VOZ_SEG * FPS)} layout="none">
      <OffthreadVideo src={staticFile("arsenal/voz_demo.mp4")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    </Sequence>
    {(s < VOZ_DESDE || s > VOZ_DESDE + VOZ_SEG) && <AbsoluteFill><Cuadricula tema={T} /></AbsoluteFill>}
    <MusicaConDucking src="arsenal/musica_demo.wav" palabras={pal} base={0.3} bajo={0.07} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 90, background: "rgba(5,7,10,0.82)", borderRadius: 26, padding: "26px 30px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: "#05070A", background: T.acento, display: "inline-block", padding: "6px 14px", borderRadius: 8, letterSpacing: "0.12em" }}>DUCKING AUTOMÁTICO</div>
      <div style={{ fontWeight: 900, fontSize: 46, color: "#fff", marginTop: 12 }}>La música baja sola cuando hablas</div>
      {[["MÚSICA", nivel / 0.3, T.acento2], ["VOZ", hablando ? 1 : 0.05, "#FFD166"]].map(([n, v, c]) => (
        <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 18 }}>
          <span style={{ width: 130, fontFamily: MONO, fontSize: 26, color: "#B8C2D3" }}>{n as string}</span>
          <div style={{ flex: 1, height: 26, borderRadius: 13, background: "#1A222D", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(v as number) * 100}%`, background: c as string, borderRadius: 13, transition: "none" }} /></div>
        </div>))}
    </div>
  </AbsoluteFill>;
};

export const CatalogoSonidos: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {LISTA.map((it, i) => (
      <Sequence key={it.n} from={Math.round(INICIOS[i] * FPS)} durationInFrames={Math.round(slot(it.dur) * FPS)}><Ficha it={it} i={i} /></Sequence>
    ))}
    <Sequence from={Math.round(DUR_LISTA * FPS)} durationInFrames={Math.round(DUR_DUCK * FPS)}><Ducking /></Sequence>
  </AbsoluteFill>
);
export const DuckingDemo = Ducking;
