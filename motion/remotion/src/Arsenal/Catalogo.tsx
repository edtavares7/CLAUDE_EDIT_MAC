/* CATÁLOGOS DEL ARSENAL — cada efecto y variante con su nombre, para verlos todos de corrido.
   ARS-* = arsenal de persona/interfaz (demos.tsx) · PAN-* = pantalla y demo (demosPantalla.tsx).
   Cada catálogo tiene: -Catalogo (video), -Hoja (12 demos por imagen, prop desde), -Uno (prop n). */
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { MONO, SANS, TEMAS, Tema, sal, useT } from "./base";
import { DEMOS, Demo } from "./demos";
import { DEMOS_PANTALLA } from "./demosPantalla";
import { DEMOS_PRUEBA } from "./demosPrueba";
import { DEMOS_FIRMA } from "./demosFirma";
import { Sonidos } from "./sonido";
import { SFX_POR_CATEGORIA, SFX_POR_DEMO } from "./sfxDemos";

export const FPS_ARS = 30;

const Rotulo: React.FC<{ n: number; total: number; cat: string; nombre: string; tema: Tema }> = ({ n, total, cat, nombre, tema }) => {
  const { fr } = useT();
  const e = sal(fr, 0, 8, 1.4);
  return (
    <div style={{ position: "absolute", left: 30, right: 30, bottom: 60, zIndex: 100, opacity: e, transform: `translateY(${(1 - e) * 40}px)` }}>
      <div style={{ display: "inline-block", background: "rgba(5,7,10,0.82)", borderRadius: 20, padding: "16px 22px 18px", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "inline-block", fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: "0.12em", color: tema.claro ? "#fff" : "#05070A",
          background: tema.acento, padding: "6px 14px", borderRadius: 8 }}>{String(n + 1).padStart(2, "0")}/{total} · {cat}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 52, color: "#fff", marginTop: 8 }}>{nombre}</div>
      </div>
    </div>
  );
};

const hacerCatalogo = (lista: Demo[], seg: number) => {
  const Catalogo: React.FC = () => (
    <AbsoluteFill style={{ background: "#000" }}>
      {lista.map((d, i) => (
        <Sequence key={i} from={Math.round(i * seg * FPS_ARS)} durationInFrames={Math.round(seg * FPS_ARS)}>
          <AbsoluteFill>{d.el}</AbsoluteFill>
          <Sonidos lista={SFX_POR_DEMO[d.nombre] ?? SFX_POR_CATEGORIA[d.cat] ?? [[0, "whoosh_corto", 0.4]]} />
          <Rotulo n={i} total={lista.length} cat={d.cat} nombre={d.nombre} tema={TEMAS[d.tema ?? "cian"]} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
  /** Hoja de contactos para revisar: 12 demos a la vez (4×3). */
  const Hoja: React.FC<{ desde: number }> = ({ desde }) => (
    <AbsoluteFill style={{ background: "#222", display: "flex", flexWrap: "wrap", alignContent: "flex-start" }}>
      {lista.slice(desde, desde + 12).map((d, i) => (
        <div key={i} style={{ width: 540, height: 960, position: "relative", overflow: "hidden", outline: "3px solid #222" }}>
          <div style={{ width: 1080, height: 1920, transform: "scale(0.5)", transformOrigin: "0 0", position: "relative" }}>{d.el}</div>
          <div style={{ position: "absolute", left: 10, top: 10, background: "#f00", color: "#fff", fontFamily: MONO, fontSize: 22, padding: "2px 8px" }}>
            {desde + i + 1}. {d.nombre}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
  const Uno: React.FC<{ n: number }> = ({ n }) => <AbsoluteFill style={{ background: "#000" }}>{lista[n]?.el}</AbsoluteFill>;
  return { Catalogo, Hoja, Uno, dur: lista.length * seg };
};

export const SEG = 3.2;
const ars = hacerCatalogo(DEMOS, SEG);
export const CatalogoArsenal = ars.Catalogo, HojaArsenal = ars.Hoja, UnoArsenal = ars.Uno, DUR_ARS = ars.dur;

export const SEG_PAN = 4;
const pan = hacerCatalogo(DEMOS_PANTALLA, SEG_PAN);
export const CatalogoPantalla = pan.Catalogo, HojaPantalla = pan.Hoja, UnoPantalla = pan.Uno, DUR_PAN = pan.dur;

export const SEG_PRU = 3.6;
const pru = hacerCatalogo(DEMOS_PRUEBA, SEG_PRU);
export const CatalogoPrueba = pru.Catalogo, HojaPrueba = pru.Hoja, UnoPrueba = pru.Uno, DUR_PRU = pru.dur;

export const SEG_FIR = 3.6;
const fir = hacerCatalogo(DEMOS_FIRMA, SEG_FIR);
export const CatalogoFirma = fir.Catalogo, HojaFirma = fir.Hoja, UnoFirma = fir.Uno, DUR_FIR = fir.dur;
