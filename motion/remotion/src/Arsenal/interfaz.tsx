/* ARSENAL · interfaz, texto, garabatos y zooms (no necesitan recorte). */
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Clip, Cuadricula, DISPLAY, MONO, Medios, SANS, SERIF, Tema, Toma, cl, rnd, sal, suave, useT } from "./base";

type P = { tema: Tema; m?: Medios; desde?: number };

/* ============ TELÉFONO FLOTANTE (mockup 3D con video adentro) ============ */
const Telefono: React.FC<{ w: number; children: React.ReactNode; tema: Tema; brillo?: number }> = ({ w, children, tema, brillo = 0 }) => {
  const h = w * 2.05;
  return (
    <div style={{ width: w, height: h, borderRadius: w * 0.16, background: "#0b0d10", padding: w * 0.035, position: "relative",
      boxShadow: `0 ${w * 0.15}px ${w * 0.3}px rgba(0,0,0,0.55), 0 0 0 2px #2a2f36, 0 0 ${w * 0.25}px ${tema.acento}22` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: w * 0.13, overflow: "hidden", position: "relative", background: "#000" }}>
        {children}
        <div style={{ position: "absolute", top: w * 0.03, left: "50%", width: w * 0.3, height: w * 0.075, borderRadius: 99, background: "#000", transform: "translateX(-50%)" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent 30%, rgba(255,255,255,${0.10 + brillo}) 45%, transparent 60%)` }} />
      </div>
    </div>
  );
};

export const TelefonoFlotante: React.FC<P & { variante?: "solo" | "trio" | "mano" }> = ({ tema, m, desde = 0, variante = "solo" }) => {
  const { fr } = useT();
  const e = sal(fr, 0, 18, 1.2);
  if (variante === "trio") {
    return (
      <AbsoluteFill style={{ perspective: 1800 }}>
        <Cuadricula tema={tema} />
        {[-1, 0, 1].map((k) => {
          const ek = sal(fr, 4 + (k + 1) * 4, 20 + (k + 1) * 4, 1.2);
          const fl = Math.sin((fr + k * 15) / 20) * 16;
          return (
            <div key={k} style={{ position: "absolute", left: 540 + k * 330 - 170, top: 520 + Math.abs(k) * 70 + fl + (1 - ek) * 600,
              transform: `rotateY(${k * -22}deg) rotateZ(${k * 4}deg) scale(${k === 0 ? 1.08 : 0.9})`, zIndex: k === 0 ? 2 : 1 }}>
              <Telefono w={340} tema={tema}><Clip m={m} i={k + 3} /></Telefono>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }
  const ry = Math.sin(fr / 28) * 16, rx = Math.cos(fr / 34) * 6, fl = Math.sin(fr / 20) * 20;
  return (
    <AbsoluteFill style={{ perspective: 1600 }}>
      {variante === "mano"
        ? <Toma m={m} desde={desde} style={{ filter: "blur(16px) brightness(0.5)", transform: "scale(1.1)" }} />
        : <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${tema.acento}30, ${tema.fondo} 65%)` }} />}
      <div style={{ position: "absolute", left: 540 - 250, top: 330 + fl + (1 - e) * 700,
        transform: `rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${-3 + ry * 0.15}deg)` }}>
        <Telefono w={500} tema={tema} brillo={Math.max(0, Math.sin(fr / 28)) * 0.08}>
          {variante === "mano" ? <Toma m={m} desde={desde} /> : <Clip m={m} i={1} />}
        </Telefono>
      </div>
      <div style={{ position: "absolute", left: 340, right: 340, top: 1460, height: 50, borderRadius: "50%", background: "rgba(0,0,0,0.5)", filter: "blur(20px)",
        transform: `scaleX(${1 - fl / 200})` }} />
    </AbsoluteFill>
  );
};

/* ============ MUNDO INTERFAZ (tarjetas de app flotando sobre el video) ============ */
export type TarjetaUI = { tipo: "notif" | "chat" | "grafica" | "boton" | "dato" | "toggle"; titulo?: string; texto?: string; valor?: string };
const UI_DEF: TarjetaUI[] = [
  { tipo: "notif", titulo: "Nuevo lead", texto: "María · Remodelación · hace 1 min" },
  { tipo: "chat", texto: "¿Me puedes mandar la cotización hoy?" },
  { tipo: "grafica", titulo: "Consultas por semana", valor: "+38 %" },
  { tipo: "dato", titulo: "Respuesta", valor: "4 min" },
  { tipo: "boton", texto: "Enviar cotización" },
  { tipo: "toggle", texto: "Seguimiento automático" },
];
export const Tarjeta: React.FC<{ t: TarjetaUI; tema: Tema; fr: number }> = ({ t, tema, fr }) => {
  const caja: React.CSSProperties = { background: tema.tarjeta, border: `1.5px solid ${tema.borde}`, borderRadius: 30, padding: "24px 28px",
    color: tema.texto, fontFamily: SANS, boxShadow: `0 24px 50px rgba(0,0,0,${tema.claro ? 0.12 : 0.5})`, backdropFilter: "blur(14px)" };
  if (t.tipo === "notif") return (
    <div style={{ ...caja, display: "flex", gap: 20, alignItems: "center", width: 560 }}>
      <div style={{ width: 70, height: 70, borderRadius: 18, background: tema.acento, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38 }}>✉️</div>
      <div><div style={{ fontWeight: 800, fontSize: 34 }}>{t.titulo}</div><div style={{ fontSize: 26, color: tema.suave }}>{t.texto}</div></div>
    </div>);
  if (t.tipo === "chat") return (
    <div style={{ ...caja, borderRadius: "30px 30px 30px 8px", maxWidth: 520, fontSize: 32, fontWeight: 600 }}>{t.texto}</div>);
  if (t.tipo === "grafica") {
    const b = [0.35, 0.5, 0.45, 0.7, 0.62, 0.9];
    return (
      <div style={{ ...caja, width: 420 }}>
        <div style={{ fontSize: 24, color: tema.suave }}>{t.titulo}</div>
        <div style={{ fontWeight: 900, fontSize: 56, color: tema.acento }}>{t.valor}</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 120, marginTop: 10 }}>
          {b.map((v, i) => <div key={i} style={{ flex: 1, borderRadius: 8, background: i === b.length - 1 ? tema.acento : `${tema.acento}55`,
            height: `${v * 100 * suave(fr, 6 + i * 2, 20 + i * 2)}%` }} />)}
        </div>
      </div>);
  }
  if (t.tipo === "dato") return (
    <div style={{ ...caja, width: 300, textAlign: "center" }}>
      <div style={{ fontSize: 24, color: tema.suave }}>{t.titulo}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 70, color: tema.acento }}>{t.valor}</div></div>);
  if (t.tipo === "boton") return (
    <div style={{ ...caja, background: tema.acento, color: tema.claro ? "#fff" : "#05070A", fontWeight: 900, fontSize: 36, textAlign: "center", width: 460,
      transform: `scale(${1 + 0.05 * Math.max(0, Math.sin(fr / 5))})` }}>{t.texto} →</div>);
  const on = fr > 30;
  return (
    <div style={{ ...caja, display: "flex", alignItems: "center", gap: 24, width: 520 }}>
      <div style={{ flex: 1, fontWeight: 700, fontSize: 30 }}>{t.texto}</div>
      <div style={{ width: 100, height: 56, borderRadius: 99, background: on ? tema.acento : "#555", position: "relative" }}>
        <div style={{ position: "absolute", top: 6, left: on ? 50 : 6, width: 44, height: 44, borderRadius: 99, background: "#fff" }} /></div>
    </div>);
};

export const MundoInterfaz: React.FC<P & { tarjetas?: TarjetaUI[]; variante?: "flotando" | "pila" | "alrededor" }> = ({
  tema, m, desde = 0, tarjetas = UI_DEF, variante = "flotando",
}) => {
  const { fr } = useT();
  const pos = variante === "pila"
    ? tarjetas.map((_, i) => ({ x: 540, y: 380 + i * 170, rz: 0, ry: 0, z: 0 }))
    : variante === "alrededor"
      ? tarjetas.map((_, i) => ({ x: i % 2 ? 790 : 290, y: 300 + Math.floor(i / 2) * 430, rz: i % 2 ? 4 : -4, ry: i % 2 ? -18 : 18, z: 0 }))
      : [{ x: 330, y: 330, rz: -5, ry: 20, z: 60 }, { x: 760, y: 560, rz: 4, ry: -20, z: 0 }, { x: 300, y: 1050, rz: -3, ry: 18, z: 40 },
         { x: 820, y: 1150, rz: 6, ry: -16, z: 0 }, { x: 540, y: 1450, rz: 0, ry: 0, z: 80 }, { x: 560, y: 820, rz: -2, ry: 8, z: -40 }];
  return (
    <AbsoluteFill>
      {variante === "pila" ? <Cuadricula tema={tema} /> : <Toma m={m} desde={desde} style={{ filter: tema.claro ? "brightness(1.05)" : "brightness(0.55)" }} />}
      <AbsoluteFill style={{ perspective: 1500 }}>
        {tarjetas.map((t, i) => {
          const p = pos[i % pos.length];
          const e = sal(fr, i * 5, i * 5 + 14, 1.5);
          const fl = Math.sin((fr + i * 17) / 24) * 10;
          return (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y + fl, opacity: e,
              transform: `translate(-50%,-50%) translateZ(${p.z}px) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale(${0.6 + 0.4 * e})` }}>
              <Tarjeta t={t} tema={tema} fr={fr - i * 5} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============ MURO DE TITULARES (notas, noticias o comentarios que se apilan) ============ */
export type Titular = { fuente?: string; texto: string };
const TIT_DEF: Titular[] = [
  { fuente: "Forbes", texto: "Las pymes que responden en menos de 5 minutos venden más" },
  { fuente: "@cliente_feliz", texto: "Me contestaron en 3 minutos 🔥" },
  { fuente: "Nota", texto: "Cada consulta sin respuesta es una venta perdida" },
  { fuente: "Reporte 2026", texto: "La IA ya escribe la primera cotización" },
  { fuente: "@dueña_pyme", texto: "¿Esto funciona para mi negocio?" },
];
export const MuroTitulares: React.FC<P & { titulares?: Titular[]; variante?: "notas" | "noticias" | "comentarios" }> = ({
  tema, m, desde = 0, titulares = TIT_DEF, variante = "noticias",
}) => {
  const { fr } = useT();
  const sitios = [{ x: 60, y: 160, r: -5 }, { x: 560, y: 250, r: 4 }, { x: 90, y: 470, r: 3 }, { x: 600, y: 560, r: -4 }, { x: 300, y: 1290, r: 2 }];
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} style={{ filter: "brightness(0.8)" }} />
      {titulares.map((t, i) => {
        const s = sitios[i % sitios.length];
        const e = sal(fr, 4 + i * 7, 16 + i * 7, 1.8);
        const st: React.CSSProperties = { position: "absolute", left: s.x, top: s.y, width: 430, transform: `rotate(${s.r}deg) scale(${e})`, opacity: e,
          boxShadow: "0 16px 30px rgba(0,0,0,0.35)" };
        if (variante === "notas") return (
          <div key={i} style={{ ...st, background: ["#FFF6A8", "#FFFFFF", "#CFF7FF", "#FFE0EC", "#E6FFD6"][i % 5], padding: "26px 28px", color: "#1a1a1a",
            fontFamily: SERIF, fontStyle: "italic", fontSize: 40, lineHeight: 1.1 }}>{t.texto}</div>);
        if (variante === "comentarios") return (
          <div key={i} style={{ ...st, background: tema.claro ? "#fff" : "#16181d", borderRadius: 26, padding: "20px 24px", color: tema.claro ? "#111" : "#fff", fontFamily: SANS }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 99, background: `hsl(${i * 70}, 70%, 60%)` }} />
              <div style={{ fontWeight: 800, fontSize: 26 }}>{t.fuente}</div></div>
            <div style={{ fontSize: 30, marginTop: 10, fontWeight: 500 }}>{t.texto}</div>
            <div style={{ fontSize: 22, color: "#888", marginTop: 8 }}>♥ {12 + i * 37} · Responder</div></div>);
        return (
          <div key={i} style={{ ...st, background: "#FAF8F3", padding: "22px 26px", color: "#141414" }}>
            <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.2em", color: tema.alerta, textTransform: "uppercase" }}>{t.fuente}</div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 38, lineHeight: 1.08, marginTop: 6 }}>{t.texto}</div></div>);
      })}
    </AbsoluteFill>
  );
};

/* ============ GARABATO VIVO (trazos a mano que se dibujan y "hierven") ============ */
export type TipoGarabato = "circulo" | "subrayado" | "flecha" | "tache" | "check" | "estrellas" | "corchete" | "resaltador";
const tembla = (fr: number, k: number, a = 3) => (rnd(`${Math.floor(fr / 4)}-${k}`) - 0.5) * a;
export const Garabato: React.FC<{ tipo: TipoGarabato; x: number; y: number; w: number; h: number; color: string; grosor?: number;
  inicio?: number; dur?: number; trazo?: "marcador" | "tiza" }> = ({ tipo, x, y, w, h, color, grosor = 10, inicio = 0, dur = 14, trazo = "marcador" }) => {
  const { fr } = useT();
  const p = suave(fr, inicio, inicio + dur);
  const t = (k: number) => tembla(fr, k);
  let d = "";
  if (tipo === "circulo") {
    const pts: string[] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2.25 - 0.6;
      const r = 1 + 0.06 * Math.sin(i * 0.7) + (i > 56 ? 0.08 : 0);
      pts.push(`${x + w / 2 + (w / 2) * r * Math.cos(a) + t(i)},${y + h / 2 + (h / 2) * r * Math.sin(a) + t(i + 99)}`);
    }
    d = "M" + pts.join(" L");
  } else if (tipo === "subrayado") d = `M${x + t(1)},${y + h + t(2)} Q${x + w / 2},${y + h + 18 + t(3)} ${x + w + t(4)},${y + h - 6 + t(5)}`;
  else if (tipo === "flecha") d = `M${x + t(1)},${y + t(2)} Q${x + w * 0.2},${y + h * 0.9} ${x + w + t(3)},${y + h + t(4)} M${x + w - 50 + t(5)},${y + h - 10} L${x + w},${y + h} L${x + w - 25},${y + h - 55 + t(6)}`;
  else if (tipo === "tache") d = `M${x + t(1)},${y + t(2)} L${x + w + t(3)},${y + h + t(4)} M${x + w + t(5)},${y + t(6)} L${x + t(7)},${y + h + t(8)}`;
  else if (tipo === "check") d = `M${x + t(1)},${y + h * 0.55} L${x + w * 0.38 + t(2)},${y + h + t(3)} L${x + w + t(4)},${y + t(5)}`;
  else if (tipo === "corchete") d = `M${x + 30},${y + t(1)} Q${x},${y} ${x + t(2)},${y + h / 2} Q${x},${y + h} ${x + 30},${y + h + t(3)}`;
  else if (tipo === "resaltador") d = `M${x + t(1)},${y + h / 2 + t(2)} L${x + w + t(3)},${y + h / 2 + t(4)}`;
  else {
    const est = (cx: number, cy: number, r: number) => {
      const q: string[] = [];
      for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.45 : r; q.push(`${cx + rr * Math.cos(a) + t(i)},${cy + rr * Math.sin(a) + t(i + 5)}`); }
      return "M" + q.join(" L");
    };
    d = est(x + w * 0.2, y + h * 0.5, h * 0.4) + " " + est(x + w * 0.55, y + h * 0.3, h * 0.28) + " " + est(x + w * 0.85, y + h * 0.6, h * 0.2);
  }
  const ancho = tipo === "resaltador" ? h : grosor;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none",
      mixBlendMode: tipo === "resaltador" ? "multiply" : undefined }}>
      {trazo === "tiza" && <filter id="tiza"><feTurbulence baseFrequency="0.8" numOctaves={2} seed={Math.floor(fr / 4)} /><feDisplacementMap in="SourceGraphic" scale={6} /></filter>}
      <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round" pathLength={1}
        strokeDasharray={1} strokeDashoffset={1 - p} opacity={tipo === "resaltador" ? 0.55 : 1}
        filter={trazo === "tiza" ? "url(#tiza)" : undefined} style={{ filter: trazo === "marcador" ? "drop-shadow(0 3px 0 rgba(0,0,0,0.25))" : undefined }} />
    </svg>
  );
};

export const DemoGarabatos: React.FC<P & { variante?: "marcador" | "tiza" | "pizarra" }> = ({ tema, m, desde = 0, variante = "marcador" }) => {
  const color = variante === "marcador" ? tema.alerta : variante === "tiza" ? "#ffffff" : tema.acento;
  return (
    <AbsoluteFill>
      {variante === "pizarra"
        ? <AbsoluteFill style={{ background: "#14251f" }}><AbsoluteFill style={{ background: "radial-gradient(ellipse, transparent 40%, rgba(0,0,0,0.5))" }} /></AbsoluteFill>
        : <Toma m={m} desde={desde} style={{ filter: variante === "tiza" ? "brightness(0.5)" : undefined }} />}
      <div style={{ position: "absolute", left: 90, top: 220, fontFamily: SANS, fontWeight: 900, fontSize: 92, color: variante === "marcador" ? "#111" : "#fff", lineHeight: 1 }}>
        responde en<br />5 minutos</div>
      <Garabato tipo="circulo" x={60} y={300} w={460} h={140} color={color} inicio={2} trazo={variante === "marcador" ? "marcador" : "tiza"} />
      <Garabato tipo="subrayado" x={90} y={330} w={330} h={90} color={color} inicio={14} trazo={variante === "marcador" ? "marcador" : "tiza"} />
      <Garabato tipo="flecha" x={620} y={420} w={180} h={300} color={color} inicio={20} trazo={variante === "marcador" ? "marcador" : "tiza"} />
      <Garabato tipo="check" x={760} y={160} w={170} h={140} color={variante === "marcador" ? "#20C26B" : color} grosor={16} inicio={30} />
      <Garabato tipo="estrellas" x={120} y={1300} w={420} h={200} color={variante === "marcador" ? "#FFC21A" : color} grosor={7} inicio={36} />
    </AbsoluteFill>
  );
};

/* ============ LETRAS DE VIDRIO ============ */
export const LetrasVidrio: React.FC<P & { texto: string; variante?: "pastilla" | "gigante" | "teclas" }> = ({ tema, m, desde = 0, texto, variante = "gigante" }) => {
  const { fr } = useT();
  const brillo = interpolate(fr % 60, [0, 60], [-30, 130]);
  const vidrio: React.CSSProperties = {
    background: "rgba(255,255,255,0.14)", border: "1.5px solid rgba(255,255,255,0.45)", backdropFilter: "blur(18px) saturate(1.6)",
    boxShadow: "inset 0 2px 0 rgba(255,255,255,0.5), inset 0 -10px 30px rgba(255,255,255,0.06), 0 20px 50px rgba(0,0,0,0.35)",
  };
  let capa: React.ReactNode;
  if (variante === "pastilla") {
    const e = sal(fr, 0, 14);
    capa = <div style={{ position: "absolute", left: 90, right: 90, top: 760, padding: "40px 30px", borderRadius: 60, textAlign: "center", ...vidrio,
      fontFamily: SANS, fontWeight: 800, fontSize: 80, color: "#fff", transform: `scale(${e})` }}>{texto}</div>;
  } else if (variante === "teclas") {
    capa = (
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 16 }}>
        {texto.split("").map((l, i) => {
          const e = sal(fr, i * 3, i * 3 + 12, 1.8);
          return <div key={i} style={{ width: 130, height: 150, borderRadius: 30, ...vidrio, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: SANS, fontWeight: 900, fontSize: 96, color: "#fff", transform: `translateY(${(1 - e) * 200}px) scale(${e})` }}>{l}</div>;
        })}
      </div>);
  } else {
    capa = (
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: Math.min(300, 1500 / texto.length),
        lineHeight: 1, letterSpacing: "-0.02em", color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.8)",
        backgroundImage: `linear-gradient(110deg, rgba(255,255,255,0.18) ${brillo - 20}%, rgba(255,255,255,0.85) ${brillo}%, rgba(255,255,255,0.18) ${brillo + 15}%)`,
        WebkitBackgroundClip: "text", backgroundClip: "text", filter: "drop-shadow(0 12px 30px rgba(0,0,0,0.4))", opacity: suave(fr, 0, 10) }}>{texto}</div>);
  }
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} style={{ filter: "saturate(1.2)" }} />
      {capa}
    </AbsoluteFill>
  );
};

/* ============ ZOOM DIGITAL (recuadro tipo "mejorar imagen" y acercamiento) ============ */
export const ZoomDigital: React.FC<P & { x?: number; y?: number; w?: number; h?: number; etiqueta?: string; variante?: "mira" | "lupa" }> = ({
  tema, m, desde = 0, x = 330, y = 520, w = 420, h = 420, etiqueta = "ZOOM ×2.6", variante = "mira",
}) => {
  const { fr } = useT();
  const marco = suave(fr, 0, 10);
  const z = interpolate(fr, [16, 30], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const esc = 1 + z * (1080 / w - 1);
  const cx = x + w / 2, cy = y + h / 2;
  if (variante === "lupa") {
    const R = 230, lx = 540, ly = 760;
    return (
      <AbsoluteFill>
        <Toma m={m} desde={desde} />
        <div style={{ position: "absolute", left: lx - R, top: ly - R, width: R * 2, height: R * 2, borderRadius: "50%", overflow: "hidden",
          border: `10px solid ${tema.acento}`, boxShadow: "0 20px 60px rgba(0,0,0,0.6)", transform: `scale(${marco})` }}>
          <div style={{ position: "absolute", left: R - cx * 2.2, top: R - cy * 2.2, width: 1080 * 2.2, height: 1920 * 2.2 }}>
            <Toma m={m} desde={desde} /></div>
        </div>
        <div style={{ position: "absolute", left: lx + R * 0.6, top: ly + R * 0.6, width: 60, height: 260, background: tema.acento, borderRadius: 30,
          transform: `rotate(-45deg) scale(${marco})`, transformOrigin: "top" }} />
      </AbsoluteFill>
    );
  }
  const esq = (st: React.CSSProperties) => <div style={{ position: "absolute", width: 60, height: 60, borderColor: tema.acento, borderStyle: "solid", ...st }} />;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${esc})`, transformOrigin: `${cx}px ${cy}px`, filter: `blur(${z > 0 && z < 1 ? 4 : 0}px)` }}>
        <Toma m={m} desde={desde} style={{ filter: z > 0.5 ? "contrast(1.15) saturate(1.1)" : undefined }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: marco * (1 - z), transform: `scale(${1.3 - 0.3 * marco})` }}>
        {esq({ left: 0, top: 0, borderWidth: "6px 0 0 6px" })}{esq({ right: 0, top: 0, borderWidth: "6px 6px 0 0" })}
        {esq({ left: 0, bottom: 0, borderWidth: "0 0 6px 6px" })}{esq({ right: 0, bottom: 0, borderWidth: "0 6px 6px 0" })}
        <div style={{ position: "absolute", left: 0, right: 0, top: `${(fr * 7) % 100}%`, height: 3, background: tema.acento, boxShadow: `0 0 16px ${tema.acento}` }} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 120, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: tema.acento, opacity: marco,
        background: "rgba(0,0,0,0.6)", padding: "8px 16px", borderRadius: 8 }}>{z > 0.9 ? etiqueta : "ANALIZANDO…"}</div>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 5px)", opacity: z }} />
    </AbsoluteFill>
  );
};

/* ============ DESTELLO + ETIQUETA "SIMULACIÓN CON IA" + CORTE CON ZOOM ============ */
export const Destello: React.FC<{ en: number; dur?: number; color?: string }> = ({ en, dur = 8, color = "#fff" }) => {
  const { fr } = useT();
  const o = interpolate(fr, [en - dur / 2, en, en + dur], [0, 1, 0], cl);
  return <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} />;
};
export const EtiquetaIA: React.FC<{ texto: string; tema: Tema; y?: number }> = ({ texto, tema, y = 1180 }) => {
  const { fr } = useT();
  const e = sal(fr, 0, 10);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", opacity: e }}>
      <span style={{ background: "rgba(0,0,0,0.72)", color: "#fff", fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: "0.14em",
        padding: "10px 18px", borderRadius: 99, border: `1px solid ${tema.borde}` }}>✦ {texto}</span>
    </div>
  );
};
export const CambioEscena: React.FC<P & { texto?: string }> = ({ tema, m, desde = 0, texto = "SIMULACIÓN CON IA · ABOGADO" }) => {
  const { fr } = useT();
  const corte = 40;
  return (
    <AbsoluteFill>
      {fr < corte ? <Toma m={m} desde={desde} />
        : <AbsoluteFill style={{ transform: `scale(${interpolate(fr, [corte, corte + 50], [1.25, 1.05], cl)})` }}><Clip m={m} i={9} /></AbsoluteFill>}
      {fr >= corte + 4 && <EtiquetaIA texto={texto} tema={tema} />}
      <Destello en={corte} dur={10} />
    </AbsoluteFill>
  );
};

/* ============ CHECKLIST y GRÁFICA QUE CRECE (versiones neutras con tema) ============ */
export const Checklist: React.FC<P & { items?: string[]; titulo?: string }> = ({ tema, items = ["Página con formulario", "Respuesta en minutos", "Cotización con IA", "Seguimiento automático"], titulo = "Tu sistema" }) => {
  const { fr } = useT();
  return (
    <AbsoluteFill>
      <Cuadricula tema={tema} />
      <div style={{ position: "absolute", left: 100, top: 420, fontFamily: SANS, fontWeight: 900, fontSize: 90, color: tema.texto }}>{titulo}</div>
      {items.map((it, i) => {
        const e = sal(fr, 8 + i * 12, 18 + i * 12);
        const ok = suave(fr, 14 + i * 12, 22 + i * 12);
        return (
          <div key={i} style={{ position: "absolute", left: 100, top: 600 + i * 170, display: "flex", alignItems: "center", gap: 34, opacity: e, transform: `translateX(${(1 - e) * -80}px)` }}>
            <div style={{ width: 96, height: 96, borderRadius: 26, border: `4px solid ${tema.acento}`, background: ok > 0.5 ? tema.acento : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60, color: tema.claro ? "#fff" : "#05070A", fontWeight: 900 }}>{ok > 0.5 ? "✓" : ""}</div>
            <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 56, color: tema.texto, textDecoration: "none" }}>{it}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
export const GraficaCrece: React.FC<P & { datos?: number[]; etiqueta?: string; variante?: "barras" | "linea" }> = ({
  tema, datos = [12, 18, 15, 26, 34, 52], etiqueta = "Consultas atendidas", variante = "barras",
}) => {
  const { fr } = useT();
  const max = Math.max(...datos);
  const p = suave(fr, 6, 50);
  const n = datos.length, gw = 860, gh = 760, gx = 110, gy = 1450;
  const valor = Math.round(datos[n - 1] * p);
  return (
    <AbsoluteFill>
      <Cuadricula tema={tema} />
      <div style={{ position: "absolute", left: gx, top: 340, fontFamily: SANS, fontSize: 40, color: tema.suave }}>{etiqueta}</div>
      <div style={{ position: "absolute", left: gx, top: 390, fontFamily: SANS, fontWeight: 900, fontSize: 170, color: tema.acento }}>{valor}</div>
      {variante === "barras" ? datos.map((v, i) => {
        const hi = (v / max) * gh * suave(fr, 6 + i * 5, 26 + i * 5);
        return <div key={i} style={{ position: "absolute", left: gx + i * (gw / n) + 12, top: gy - hi, width: gw / n - 24, height: hi, borderRadius: "18px 18px 4px 4px",
          background: i === n - 1 ? tema.acento : `${tema.acento}55` }} />;
      }) : (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={datos.map((v, i) => `${i ? "L" : "M"}${gx + (i / (n - 1)) * gw},${gy - (v / max) * gh}`).join(" ")} fill="none" stroke={tema.acento}
            strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}
            style={{ filter: `drop-shadow(0 0 14px ${tema.acento})` }} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const _usarI = { Clip };
