/* ARSENAL · efectos con la PERSONA RECORTADA (toma + persona.webm de recortar.py).
   Orden de capas: toma/fondo → efecto (detrás) → persona → efecto (delante). */
import React from "react";
import { AbsoluteFill, Easing, Freeze, interpolate } from "remotion";
import {
  Clip, Cuadricula, DISPLAY, MONO, Medios, Persona, SANS, SERIF, Tema, TexturaPapel, Toma, Vineta, cl, rnd, sal, suave, useT,
} from "./base";

type P = { tema: Tema; m?: Medios; desde?: number };

/* ============ 1. TEXTO DETRÁS DE LA PERSONA (portada de revista) ============ */
export const TextoDetras: React.FC<P & { texto: string; sub?: string; variante?: "revista" | "bloque" | "contorno" | "apilado" }> = ({
  tema, m, desde = 0, texto, sub = "", variante = "bloque",
}) => {
  const { fr } = useT();
  const letras = texto.split("");
  const base: React.CSSProperties = { position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap" };
  let capa: React.ReactNode = null;
  if (variante === "revista") {
    const e = suave(fr, 2, 16);
    capa = (
      <>
        <div style={{ ...base, top: 300, fontFamily: DISPLAY, fontWeight: 900, fontSize: Math.min(200, 1500 / texto.length), color: "#fff", letterSpacing: "-0.02em",
          opacity: e, transform: `translateY(${(1 - e) * 40}px)`, textShadow: "0 10px 40px rgba(0,0,0,0.25)" }}>{texto}</div>
        <div style={{ ...base, top: 250, fontFamily: MONO, fontSize: 22, letterSpacing: "0.35em", color: "rgba(255,255,255,0.85)", opacity: e }}>
          {sub || "EDICIÓN ESPECIAL · Nº 01 · 2026"}</div>
      </>
    );
  } else if (variante === "contorno") {
    const lleno = suave(fr, 14, 40);
    capa = (
      <div style={{ ...base, top: 230, fontFamily: SANS, fontWeight: 900, fontSize: Math.min(320, 1550 / texto.length), lineHeight: 1, color: "transparent",
        WebkitTextStroke: `4px ${tema.acento}`, opacity: suave(fr, 0, 8) }}>
        {texto}
        <div style={{ position: "absolute", inset: 0, color: tema.acento, WebkitTextStroke: "0", clipPath: `inset(0 ${100 - lleno * 100}% 0 0)` }}>{texto}</div>
      </div>
    );
  } else if (variante === "apilado") {
    const palabras = texto.split(" ");
    capa = palabras.map((p, i) => {
      const e = sal(fr, 3 + i * 5, 15 + i * 5, 1.2);
      return <div key={i} style={{ ...base, top: 110 + i * 185, fontFamily: SANS, fontWeight: 900, fontSize: Math.min(200, 1500 / p.length), lineHeight: 1,
        color: i % 2 ? tema.acento : "#fff", opacity: e, transform: `translateX(${(1 - e) * (i % 2 ? 300 : -300)}px)` }}>{p}</div>;
    });
  } else {
    capa = (
      <div style={{ ...base, top: 170, fontFamily: SANS, fontWeight: 900, fontSize: Math.min(420, 1550 / texto.length), lineHeight: 1, color: tema.acento, letterSpacing: "-0.03em",
        textShadow: "0 10px 40px rgba(0,0,0,0.35)" }}>
        {letras.map((l, i) => {
          const e = sal(fr, 2 + i * 1.5, 14 + i * 1.5, 1.6);
          return <span key={i} style={{ display: "inline-block", opacity: e, transform: `translateY(${(1 - e) * 120}px)` }}>{l === " " ? " " : l}</span>;
        })}
      </div>
    );
  }
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} style={variante === "revista" ? { filter: "saturate(0.8) hue-rotate(-8deg) brightness(0.95) contrast(1.05)" } : undefined} />
      {variante === "revista" && <AbsoluteFill style={{ background: "linear-gradient(rgba(20,50,110,0.28), rgba(10,26,51,0.1))" }} />}
      {capa}
      <Persona m={m} desde={desde} />
      {variante === "revista" && <AbsoluteFill style={{ border: "2px solid rgba(255,255,255,0.75)", margin: 36, opacity: suave(fr, 4, 14) }} />}
    </AbsoluteFill>
  );
};

/* ============ 2. ROMPE EL MARCO (la cabeza sale del cuadro) ============ */
export const RompeMarco: React.FC<P & { variante?: "tarjeta" | "telefono" | "polaroid"; etiqueta?: string }> = ({
  tema, m, desde = 0, variante = "tarjeta", etiqueta = "",
}) => {
  const { fr } = useT();
  const e = sal(fr, 0, 14, 1.3);
  const sale = suave(fr, 10, 22);
  const fw = 780, fh = 820, fb = 1660;              // marco: ancho, alto, borde inferior
  const fl = (1080 - fw) / 2, ft = fb - fh;
  const vh = fw * 1920 / 1080;                       // la toma escalada al ancho del marco
  const vt = fb - vh + 40;
  const rad = variante === "telefono" ? 80 : variante === "polaroid" ? 6 : 48;
  const rot = variante === "polaroid" ? -3 : 0;
  const caja: React.CSSProperties = { position: "absolute", left: fl, top: vt, width: fw, height: vh };
  return (
    <AbsoluteFill>
      <Cuadricula tema={tema} />
      <AbsoluteFill style={{ transform: `rotate(${rot}deg) scale(${0.85 + 0.15 * e})`, opacity: e, transformOrigin: "50% 75%" }}>
        {variante === "polaroid" && <div style={{ position: "absolute", left: fl - 28, top: ft - 28, width: fw + 56, height: fh + 170, background: "#fbfaf7", borderRadius: 6, boxShadow: "0 40px 80px rgba(0,0,0,0.35)" }} />}
        {variante === "telefono" && <div style={{ position: "absolute", left: fl - 22, top: ft - 22, width: fw + 44, height: fh + 44, background: "#0d0f12", borderRadius: rad + 22, boxShadow: `0 40px 90px rgba(0,0,0,0.5), 0 0 0 2px ${tema.borde}` }} />}
        {/* toma recortada al marco */}
        <div style={{ position: "absolute", left: fl, top: ft, width: fw, height: fh, borderRadius: rad, overflow: "hidden",
          boxShadow: variante === "tarjeta" ? `0 30px 80px rgba(0,0,0,0.45), 0 0 0 3px ${tema.acento}` : undefined }}>
          <div style={{ ...caja, left: 0, top: vt - ft }}><Toma m={m} desde={desde} /></div>
        </div>
        {/* persona: la parte de arriba del marco se sale */}
        <div style={{ ...caja, clipPath: `inset(0 0 ${vt + vh - fb}px 0)`, opacity: sale }}><Persona m={m} desde={desde} /></div>
        {variante === "polaroid" && <div style={{ position: "absolute", left: fl, top: fb + 30, width: fw, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 64, color: "#222" }}>{etiqueta || "así se ve"}</div>}
        {variante === "tarjeta" && etiqueta && <div style={{ position: "absolute", left: fl + 30, top: fb - 90, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: tema.fondo, background: tema.acento, padding: "8px 16px", borderRadius: 10 }}>{etiqueta}</div>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============ 3. ÓRBITA (objetos que giran alrededor y pasan por detrás) ============ */
export const Orbita: React.FC<P & { items?: string[]; variante?: "fichas" | "anillo" | "palabras"; cx?: number; cy?: number }> = ({
  tema, m, desde = 0, items = ["IA", "📈", "✉️", "⚡", "💬", "✓"], variante = "fichas", cx = 540, cy = 760,
}) => {
  const { fr } = useT();
  const R = variante === "palabras" ? 430 : 400, r = 110;
  const vel = 0.035;
  const pos = items.map((it, i) => {
    const th = fr * vel + (i / items.length) * Math.PI * 2;
    const z = Math.sin(th);
    return { it, i, x: cx + R * Math.cos(th), y: cy + r * z, z, s: 0.7 + 0.3 * (z + 1) / 2 };
  });
  const entra = sal(fr, 0, 16, 1.2);
  const ficha = (p: (typeof pos)[number]) => (
    <div key={p.i} style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${p.s * entra})`,
      filter: p.z < 0 ? "blur(1.5px) brightness(0.7)" : undefined }}>
      {variante === "palabras" ? (
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 72, color: p.i % 2 ? tema.acento : "#fff", textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>{p.it}</div>
      ) : (
        <div style={{ width: 150, height: 150, borderRadius: 38, background: tema.tarjeta, border: `2px solid ${tema.borde}`,
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 64,
          color: tema.acento, boxShadow: `0 20px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)` }}>{p.it}</div>
      )}
    </div>
  );
  const anillo = (frente: boolean) => (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: entra }}>
      <defs><linearGradient id={`an${frente}`} x1="0" x2="1"><stop offset="0" stopColor={tema.acento} stopOpacity={0.1} />
        <stop offset="0.5" stopColor={tema.acento} stopOpacity={1} /><stop offset="1" stopColor={tema.acento} stopOpacity={0.1} /></linearGradient></defs>
      <path d={frente ? `M ${cx - R} ${cy} A ${R} ${r} 0 0 0 ${cx + R} ${cy}` : `M ${cx - R} ${cy} A ${R} ${r} 0 0 1 ${cx + R} ${cy}`}
        fill="none" stroke={`url(#an${frente})`} strokeWidth={frente ? 6 : 4} style={{ filter: `drop-shadow(0 0 12px ${tema.acento})` }} />
    </svg>
  );
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} style={{ filter: "brightness(0.8)" }} />
      {variante === "anillo" && anillo(false)}
      {pos.filter((p) => p.z < 0).map(ficha)}
      <Persona m={m} desde={desde} />
      {variante === "anillo" && anillo(true)}
      {pos.filter((p) => p.z >= 0).map(ficha)}
    </AbsoluteFill>
  );
};

/* ============ 4. MURO DE VIDEOS DETRÁS ============ */
export const MuroDetras: React.FC<P & { variante?: "oleada" | "filas" | "inclinado" }> = ({ tema, m, desde = 0, variante = "oleada" }) => {
  const { fr } = useT();
  const cols = 4, filas = 6, tw = 270, th = 330;
  let muro: React.ReactNode;
  if (variante === "filas" || variante === "inclinado") {
    muro = (
      <AbsoluteFill style={{ transform: variante === "inclinado" ? "rotate(-10deg) scale(1.35)" : undefined }}>
        {Array.from({ length: 5 }).map((_, f) => {
          const dir = f % 2 ? 1 : -1;
          const x = dir * fr * 2.2 - 300;
          return (
            <div key={f} style={{ position: "absolute", top: 40 + f * 380, left: x, display: "flex", gap: 14 }}>
              {Array.from({ length: 7 }).map((__, k) => (
                <div key={k} style={{ width: 210, height: 360, borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
                  <Clip m={m} i={f * 3 + k} /></div>))}
            </div>
          );
        })}
      </AbsoluteFill>
    );
  } else {
    muro = Array.from({ length: cols * filas }).map((_, k) => {
      const c = k % cols, f = Math.floor(k / cols);
      const d = Math.hypot(c - 1.5, f - 2.2);
      const e = sal(fr, d * 3, d * 3 + 10, 1.5);
      return (
        <div key={k} style={{ position: "absolute", left: c * tw + 4, top: f * th + 4, width: tw - 8, height: th - 8, borderRadius: 18, overflow: "hidden",
          transform: `scale(${e})`, opacity: e }}><Clip m={m} i={k} /></div>
      );
    });
  }
  return (
    <AbsoluteFill style={{ background: tema.fondo }}>
      {muro}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 60%, transparent 20%, ${tema.fondo}cc 85%)` }} />
      <Persona m={m} desde={desde} style={{ filter: `drop-shadow(0 0 30px ${tema.fondo}) drop-shadow(0 30px 40px rgba(0,0,0,0.6))` }} />
    </AbsoluteFill>
  );
};

/* ============ 5. TARJETAS FLOTANTES 3D DETRÁS ============ */
export const TarjetasDetras: React.FC<P & { variante?: "abanico" | "cascada" | "flotando" }> = ({ tema, m, desde = 0, variante = "flotando" }) => {
  const { fr } = useT();
  const conf: { x: number; y: number; ry: number; rz: number; s: number }[] =
    variante === "abanico" ? [-2, -1, 0, 1, 2].map((k) => ({ x: 540 + k * 200, y: 520 + Math.abs(k) * 40, ry: k * -18, rz: k * 6, s: 1 - Math.abs(k) * 0.08 }))
    : variante === "cascada" ? [0, 1, 2, 3, 4].map((k) => ({ x: 250 + k * 150, y: 300 + k * 110, ry: -25, rz: -8, s: 0.9 }))
    : [{ x: 200, y: 420, ry: 28, rz: -10, s: 0.9 }, { x: 870, y: 380, ry: -30, rz: 12, s: 0.95 }, { x: 330, y: 760, ry: 22, rz: 6, s: 0.8 },
       { x: 800, y: 820, ry: -22, rz: -6, s: 0.85 }, { x: 560, y: 260, ry: 0, rz: 3, s: 0.75 }];
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} />
      <AbsoluteFill style={{ perspective: 1400 }}>
        {conf.map((c, k) => {
          const e = sal(fr, k * 3, k * 3 + 14, 1.3);
          const flota = Math.sin((fr + k * 20) / 22) * 14;
          return (
            <div key={k} style={{ position: "absolute", left: c.x - 140, top: c.y - 240 + flota, width: 280, height: 480, borderRadius: 28, overflow: "hidden",
              transform: `rotateY(${c.ry}deg) rotateZ(${c.rz}deg) scale(${c.s * e})`, opacity: e,
              boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 0 4px rgba(255,255,255,0.9)` }}><Clip m={m} i={k + 2} /></div>
          );
        })}
      </AbsoluteFill>
      <Persona m={m} desde={desde} />
    </AbsoluteFill>
  );
};

/* ============ 6. FONDO NUEVO (pantalla verde sin pantalla verde) ============ */
export const FondoNuevo: React.FC<P & { variante?: "estudio" | "cuadricula" | "retrato" | "degradado" | "video" }> = ({
  tema, m, desde = 0, variante = "estudio",
}) => {
  const { fr } = useT();
  let fondo: React.ReactNode;
  if (variante === "retrato") fondo = <Toma m={m} desde={desde} style={{ filter: "blur(22px) brightness(0.6) saturate(1.2)", transform: "scale(1.1)" }} />;
  else if (variante === "cuadricula") fondo = <Cuadricula tema={tema} />;
  else if (variante === "video") fondo = <AbsoluteFill style={{ filter: "blur(6px) brightness(0.55)" }}><Clip m={m} i={4} /></AbsoluteFill>;
  else if (variante === "degradado") {
    const a = fr / 30;
    const x1 = 30 + 25 * Math.sin(a), y1 = 30 + 15 * Math.cos(a * 0.8), x2 = 70 - 25 * Math.sin(a * 0.7), y2 = 65 + 15 * Math.sin(a);
    fondo = <AbsoluteFill style={{ background: `radial-gradient(circle at ${x1}% ${y1}%, ${tema.acento}66, transparent 45%),
      radial-gradient(circle at ${x2}% ${y2}%, ${tema.acento2}44, transparent 50%), ${tema.fondo}` }} />;
  } else {
    fondo = (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 45% at 50% 38%, ${tema.acento}33, ${tema.fondo} 70%)` }}>
        <div style={{ position: "absolute", left: 140, right: 140, bottom: 120, height: 180, borderRadius: "50%",
          background: `radial-gradient(ellipse, ${tema.acento}44, transparent 70%)`, filter: "blur(10px)" }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: tema.fondo }}>
      {fondo}
      <Persona m={m} desde={desde} style={variante === "estudio" ? { filter: `drop-shadow(0 0 2px ${tema.acento}aa)` } : undefined} />
      {variante !== "cuadricula" && <Vineta fuerza={0.45} />}
    </AbsoluteFill>
  );
};

/* ============ 7. RECORTE DE PAPEL (sticker / stop-motion) ============ */
export const RecortePapel: React.FC<P & { variante?: "sticker" | "stopmotion" | "collage"; titulo?: string }> = ({
  tema, m, desde = 0, variante = "sticker", titulo = "hecho a mano",
}) => {
  const { fr } = useT();
  const paso = variante === "sticker" ? 1 : 3;
  const f0 = Math.floor(fr / paso) * paso;
  const jit = variante === "sticker" ? 0 : (rnd(`j${f0}`) - 0.5) * 2.4;
  const borde = "drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(0 18px 22px rgba(0,0,0,0.35))";
  const persona = <Persona m={m} desde={desde} style={{ filter: borde }} />;
  const e = sal(fr, 0, 12, 1.6);
  return (
    <AbsoluteFill>
      <TexturaPapel color={variante === "collage" ? "#E9E1CF" : "#F1ECE2"} />
      {variante === "collage" && [0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: [60, 640, 120][k], top: [180, 260, 1200][k], width: 360, height: 300, background: "#fff", padding: 14,
          transform: `rotate(${[-8, 6, 4][k]}deg)`, boxShadow: "0 12px 24px rgba(0,0,0,0.25)" }}>
          <div style={{ width: "100%", height: "100%", overflow: "hidden" }}><Clip m={m} i={k + 6} /></div></div>))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 120,
        color: "#1d1d1d", transform: `rotate(${-3 + jit}deg) scale(${e})` }}>{titulo}</div>
      <AbsoluteFill style={{ transform: `rotate(${jit}deg) scale(${0.92 + 0.08 * e})`, transformOrigin: "50% 90%" }}>
        {paso > 1 ? <Freeze frame={f0}>{persona}</Freeze> : persona}
      </AbsoluteFill>
      {/* cinta adhesiva */}
      <div style={{ position: "absolute", left: 400, top: 560, width: 280, height: 70, background: "rgba(255,235,170,0.75)", transform: `rotate(${-6 + jit}deg)`,
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }} />
    </AbsoluteFill>
  );
};

/* ============ 8. HOLOGRAMA ============ */
export const Holograma: React.FC<P & { variante?: "proyector" | "glitch" }> = ({ tema, m, desde = 0, variante = "proyector" }) => {
  const { fr } = useT();
  const parpadeo = 0.82 + 0.18 * Math.sin(fr * 1.7) * (rnd(`p${Math.floor(fr / 2)}`) > 0.85 ? 1.8 : 0.3);
  const glitch = variante === "glitch" && rnd(`g${Math.floor(fr / 3)}`) > 0.7;
  const dx = glitch ? (rnd(`x${fr}`) - 0.5) * 40 : 0;
  const tinte = `grayscale(1) sepia(1) hue-rotate(${tema.nombre === "calido" ? 0 : 140}deg) saturate(4) brightness(1.25) contrast(1.1)`;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 85%, ${tema.acento}22, #020407 60%)` }}>
      {/* cono de luz del proyector */}
      <div style={{ position: "absolute", left: 140, right: 140, top: 300, bottom: 110, clipPath: "polygon(10% 0, 90% 0, 62% 100%, 38% 100%)",
        background: `linear-gradient(to top, ${tema.acento}55, transparent 85%)`, filter: "blur(8px)", opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 330, right: 330, bottom: 90, height: 60, borderRadius: "50%", background: tema.acento, filter: "blur(18px)", opacity: 0.8 }} />
      <AbsoluteFill style={{ opacity: parpadeo, transform: `translateX(${dx}px) scale(0.86)`, transformOrigin: "50% 100%" }}>
        <Persona m={m} desde={desde} style={{ filter: `${tinte} blur(10px)`, opacity: 0.7 }} />
        <AbsoluteFill style={{ mixBlendMode: "screen" }}><Persona m={m} desde={desde} style={{ filter: tinte, opacity: 0.85 }} /></AbsoluteFill>
        {glitch && <AbsoluteFill style={{ clipPath: `inset(${rnd(`c${fr}`) * 70}% 0 ${rnd(`d${fr}`) * 20}% 0)`, transform: "translateX(-30px)", mixBlendMode: "screen" }}>
          <Persona m={m} desde={desde} style={{ filter: `${tinte} brightness(1.6)` }} /></AbsoluteFill>}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 2px, transparent 2px 6px)`,
        backgroundPosition: `0 ${fr * 2}px`, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", left: 60, top: 80, fontFamily: MONO, fontSize: 26, color: tema.acento, letterSpacing: "0.2em", opacity: 0.8 }}>
        ● TRANSMISIÓN EN VIVO · {String(Math.floor(fr / 30)).padStart(2, "0")}:{String(fr % 30).padStart(2, "0")}</div>
    </AbsoluteFill>
  );
};

/* ============ 9. CONTORNO NEÓN y ECO (estela de copias) ============ */
export const ContornoNeon: React.FC<P & { variante?: "neon" | "eco" | "doble" }> = ({ tema, m, desde = 0, variante = "neon" }) => {
  const { fr, fps } = useT();
  const pulso = 0.75 + 0.25 * Math.sin(fr / 6);
  if (variante === "eco") {
    return (
      <AbsoluteFill style={{ background: tema.fondo }}>
        {[0.6, 0.4, 0.2].map((d, k) => (
          <AbsoluteFill key={k} style={{ opacity: 0.25 + k * 0.12, filter: `drop-shadow(0 0 0 ${tema.acento}) brightness(0.6)`, transform: `translateX(${(3 - k) * -18}px)` }}>
            <Persona m={m} desde={Math.max(0, desde - d)} style={{ filter: `grayscale(1) sepia(1) hue-rotate(140deg) saturate(3)` }} />
          </AbsoluteFill>))}
        <Persona m={m} desde={desde} />
      </AbsoluteFill>
    );
  }
  if (variante === "doble") {
    return (
      <AbsoluteFill style={{ background: tema.fondo }}>
        <AbsoluteFill style={{ transform: "translateX(-250px) scale(0.9)", opacity: 0.5, filter: "grayscale(1) brightness(0.7)" }}>
          <Persona m={m} desde={desde + 1.5} /></AbsoluteFill>
        <AbsoluteFill style={{ transform: "translateX(250px) scale(0.9)", opacity: 0.5, filter: "grayscale(1) brightness(0.7)" }}>
          <Persona m={m} desde={desde + 3} /></AbsoluteFill>
        <Persona m={m} desde={desde} style={{ filter: `drop-shadow(0 0 20px ${tema.fondo})` }} />
      </AbsoluteFill>
    );
  }
  void fps;
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} style={{ filter: "brightness(0.35) saturate(0.6)" }} />
      <Persona m={m} desde={desde} style={{ filter: `drop-shadow(0 0 3px ${tema.acento}) drop-shadow(0 0 ${12 * pulso}px ${tema.acento}) drop-shadow(0 0 ${30 * pulso}px ${tema.acento})` }} />
    </AbsoluteFill>
  );
};

/* ============ 10. CAÍDA DE OBJETOS DETRÁS (lluvia de íconos/monedas/notificaciones) ============ */
export const LluviaDetras: React.FC<P & { items?: string[] }> = ({ tema, m, desde = 0, items = ["$", "✉️", "🔔", "💬", "✓", "📈"] }) => {
  const { fr } = useT();
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} style={{ filter: "brightness(0.75)" }} />
      {Array.from({ length: 26 }).map((_, k) => {
        const x = rnd(`lx${k}`) * 1080, vel = 9 + rnd(`lv${k}`) * 10, y0 = -200 - rnd(`ly${k}`) * 1400;
        const y = y0 + fr * vel, rot = fr * (rnd(`lr${k}`) - 0.5) * 6, s = 0.6 + rnd(`ls${k}`) * 0.8;
        return <div key={k} style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scale(${s})`, fontSize: 90,
          fontFamily: SANS, fontWeight: 900, color: tema.acento, textShadow: "0 8px 20px rgba(0,0,0,0.5)" }}>{items[k % items.length]}</div>;
      })}
      <Persona m={m} desde={desde} />
    </AbsoluteFill>
  );
};

export const _usar = { Easing, interpolate, cl };
