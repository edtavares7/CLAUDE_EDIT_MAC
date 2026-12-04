/* ARSENAL · PRUEBA Y DINERO — vender con evidencia: tickets, facturas, ventas que suben, pagos recibidos,
   reseñas, testimonios, antes/después con números, embudo, calculadora, sellos y clientes.
   Todo recibe `tema` (sin marca fija) y los datos por props (los ejemplos son inventados: en un video real van los datos verdaderos). */
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { DISPLAY, MONO, SANS, SERIF, Tema, cl, sal, useT } from "./base";
import { dinero, piel, sobreAcento } from "./pantalla";

/* ============================== utilidades ============================== */
const ap = (s: number, t: number, d = 0.3) => interpolate(s, [t, t + d], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
const cuenta = (s: number, t0: number, t1: number) => interpolate(s, [t0, t1], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
const blancoDe = (t: Tema) => (t.claro ? "#111114" : "#FFFFFF");
const iniciales = (n: string) => n.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

/** Estrella con relleno parcial (0–1). */
export const Estrella: React.FC<{ lleno: number; tam?: number; color?: string; vacio?: string; id: string }> = ({ lleno, tam = 40, color = "#FFC23D", vacio = "rgba(128,128,128,0.3)", id }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" style={{ display: "block" }}>
    <defs><clipPath id={id}><rect x={0} y={0} width={24 * Math.max(0, Math.min(1, lleno))} height={24} /></clipPath></defs>
    <path d="M12 1.8l3.1 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.7 9.2l7.2-.8z" fill={vacio} />
    <path d="M12 1.8l3.1 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.7 9.2l7.2-.8z" fill={color} clipPath={`url(#${id})`} />
  </svg>
);
export const Estrellas: React.FC<{ valor: number; p: number; tam?: number; id: string; gap?: number }> = ({ valor, p, tam = 40, id, gap = 6 }) => (
  <div style={{ display: "flex", gap }}>{[0, 1, 2, 3, 4].map((i) => <Estrella key={i} id={`${id}-${i}`} tam={tam} lleno={Math.min(valor - i, p * 5 - i)} />)}</div>
);

/** Odómetro: cada dígito gira hasta su número (los de la izquierda dan más vueltas). */
export const Odometro: React.FC<{ texto: string; p: number; tam: number; color: string; fuente?: string }> = ({ texto, p, tam, color, fuente = SANS }) => {
  const digitos = texto.split(""); const nD = digitos.filter((c) => /\d/.test(c)).length; let k = 0;
  return (
    <div style={{ display: "flex", fontFamily: fuente, fontWeight: 900, fontSize: tam, color, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.03em" }}>
      {digitos.map((c, i) => {
        if (!/\d/.test(c)) return <span key={i}>{c}</span>;
        const fin = Number(c); const vueltas = nD - k++; const pos = p * (fin + 10 * vueltas); const ver = pos % 10;
        return <div key={i} style={{ height: tam, overflow: "hidden", position: "relative", width: "0.62em" }}>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-ver * tam}px)` }}>
            {Array.from({ length: 11 }, (_, d) => <div key={d} style={{ height: tam, textAlign: "center", width: "0.62em" }}>{d % 10}</div>)}
          </div>
        </div>;
      })}
    </div>
  );
};

/** Confeti (partículas con física simple) que explota en t0 desde (x,y). */
export const Confeti: React.FC<{ t0: number; x?: number; y?: number; n?: number; colores: string[] }> = ({ t0, x = 540, y = 900, n = 90, colores }) => {
  const { s } = useT(); const d = s - t0; if (d < 0) return null;
  return <AbsoluteFill style={{ pointerEvents: "none", zIndex: 60 }}>
    {Array.from({ length: n }, (_, i) => {
      const a = random(`a${i}`) * Math.PI * 2, v = 700 + random(`v${i}`) * 1300;
      const px = x + Math.cos(a) * v * d * 0.8, py = y + Math.sin(a) * v * d * 0.8 - 900 * d + 1800 * d * d;
      const rot = d * (400 + random(`r${i}`) * 900); const o = interpolate(d, [1.6, 2.4], [1, 0], cl);
      return <div key={i} style={{ position: "absolute", left: px, top: py, width: 16 + random(`w${i}`) * 14, height: 9 + random(`h${i}`) * 8,
        background: colores[i % colores.length], transform: `rotate(${rot}deg)`, opacity: o, borderRadius: 3 }} />;
    })}
  </AbsoluteFill>;
};

/** Marcatextos que se pasa sobre un texto (progreso p 0–1). */
export const Marcador: React.FC<{ p: number; color: string; children: React.ReactNode }> = ({ p, color, children }) => (
  <span style={{ backgroundImage: `linear-gradient(transparent 52%, ${color} 52%, ${color} 92%, transparent 92%)`, backgroundRepeat: "no-repeat",
    backgroundSize: `${Math.max(0, Math.min(1, p)) * 100}% 100%`, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "0 4px" }}>{children}</span>
);

/** Sello con tinta (textura de ruido) que cae de golpe. */
export const SelloTinta: React.FC<{ texto: string; color: string; t0: number; rot?: number; tam?: number; x?: number; y?: number }> = ({ texto, color, t0, rot = -12, tam = 120, x = 540, y = 900 }) => {
  const { s } = useT(); if (s < t0) return null;
  const e = interpolate(s, [t0, t0 + 0.12], [2.4, 1], { ...cl, easing: Easing.in(Easing.cubic) }); const o = interpolate(s, [t0, t0 + 0.08], [0, 1], cl);
  const id = `tinta-${texto.replace(/\W/g, "")}`;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${e})`, opacity: o * 0.92, zIndex: 55 }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.5" /><feComposite in="SourceGraphic" operator="in" /></filter></svg>
    <div style={{ filter: `url(#${id})`, border: `${tam * 0.09}px solid ${color}`, borderRadius: tam * 0.18, padding: `${tam * 0.08}px ${tam * 0.3}px`,
      fontFamily: SANS, fontWeight: 900, fontSize: tam, color, letterSpacing: "0.06em", whiteSpace: "nowrap", lineHeight: 1.1 }}>{texto}</div>
  </div>;
};
/** Sacudida de pantalla tras un golpe. */
const sacudida = (s: number, t0: number, f = 18) => { const d = s - t0; if (d < 0 || d > 0.35) return "none"; const k = (1 - d / 0.35) * f; return `translate(${Math.sin(d * 90) * k}px, ${Math.cos(d * 70) * k}px)`; };

/* ============================== 1. tickets y facturas ============================== */
export type Concepto = [string, number, number]; // descripción, cantidad, precio unitario
/** ticket (sale de la impresora) · factura (hoja formal) · recibo (pago digital exitoso). */
export const Comprobante: React.FC<{ tema: Tema; variante?: "ticket" | "factura" | "recibo"; negocio?: string; cliente?: string; conceptos: Concepto[]; folio?: string; sello?: string }> =
  ({ tema, variante = "ticket", negocio = "TU NEGOCIO", cliente = "Ferretería López", conceptos, folio = "0142", sello = "PAGADO" }) => {
    const { s } = useT(); const p = piel(tema); const total = conceptos.reduce((a, [, c, u]) => a + c * u, 0);
    if (variante === "ticket") {
      const alto = 360 + conceptos.length * 62; const imp = Math.floor(interpolate(s, [0.2, 1.8], [0, 1], cl) * 14) / 14; // avance a saltos, como impresora
      return <AbsoluteFill style={{ transform: sacudida(s, 2.2, 10) }}>
        <div style={{ position: "absolute", left: 140, top: 300, width: 800, height: alto + 20, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 50, top: 0, width: 700, height: alto, transform: `translateY(${(imp - 1) * alto}px)`, background: "#FBF8F1", color: "#1D1A16",
            fontFamily: MONO, fontSize: 30, padding: "40px 46px", boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
            clipPath: "polygon(0 0,100% 0,100% calc(100% - 16px),95% 100%,90% calc(100% - 16px),85% 100%,80% calc(100% - 16px),75% 100%,70% calc(100% - 16px),65% 100%,60% calc(100% - 16px),55% 100%,50% calc(100% - 16px),45% 100%,40% calc(100% - 16px),35% 100%,30% calc(100% - 16px),25% 100%,20% calc(100% - 16px),15% 100%,10% calc(100% - 16px),5% 100%,0 calc(100% - 16px))" }}>
            <div style={{ textAlign: "center", fontWeight: 700, fontSize: 36 }}>{negocio}</div>
            <div style={{ textAlign: "center", fontSize: 24, color: "#6B655C", marginTop: 6 }}>01/12/2026 · 10:24 · #{folio}</div>
            <div style={{ borderTop: "3px dashed #B9B2A6", margin: "22px 0" }} />
            {conceptos.map(([d, c, u], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", height: 62, alignItems: "center" }}>
              <span>{c} × {d}</span><span>{dinero(c * u)}</span></div>)}
            <div style={{ borderTop: "3px dashed #B9B2A6", margin: "18px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 44 }}><span>TOTAL</span><span>{dinero(total)}</span></div>
            <div style={{ textAlign: "center", fontSize: 24, color: "#6B655C", marginTop: 26 }}>¡Gracias por su compra!</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 120, top: 250, width: 840, height: 70, borderRadius: 24, background: tema.claro ? "#2A2D34" : "#1A2028",
          boxShadow: `0 20px 40px rgba(0,0,0,0.5), inset 0 -8px 0 #0008`, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 30px" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: s < 1.8 ? tema.acento : "#3a3", boxShadow: `0 0 14px ${s < 1.8 ? tema.acento : "#3a3"}` }} /></div>
        <SelloTinta texto={sello} color={tema.alerta} t0={2.2} x={540} y={420 + alto * 0.55} tam={110} />
      </AbsoluteFill>;
    }
    if (variante === "factura") {
      const e = ap(s, 0.05, 0.5);
      return <AbsoluteFill style={{ transform: sacudida(s, 2.6, 10) }}>
        <div style={{ position: "absolute", left: 90, top: 230, width: 900, height: 1180, background: "#fff", borderRadius: 10, color: "#16181D", fontFamily: SANS,
          padding: "60px 60px", boxSizing: "border-box", boxShadow: "0 40px 90px rgba(0,0,0,0.35)", transform: `translateY(${(1 - e) * 500}px) rotate(${(1 - e) * 6 - 1}deg)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div><div style={{ fontWeight: 900, fontSize: 56, letterSpacing: "-0.02em" }}>FACTURA</div><div style={{ fontSize: 24, color: "#777", marginTop: 6 }}>{negocio}</div></div>
            <div style={{ textAlign: "right", fontFamily: MONO, fontSize: 24, color: "#555" }}>Folio {folio}<br />01/12/2026</div>
          </div>
          <div style={{ marginTop: 40, fontSize: 24, color: "#777" }}>Cliente</div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{cliente}</div>
          <div style={{ marginTop: 40, display: "flex", fontSize: 22, color: "#888", fontWeight: 700, borderBottom: "2px solid #eee", paddingBottom: 12 }}>
            <span style={{ flex: 1 }}>CONCEPTO</span><span style={{ width: 120, textAlign: "right" }}>CANT.</span><span style={{ width: 200, textAlign: "right" }}>IMPORTE</span></div>
          {conceptos.map(([d, c, u], i) => { const o = ap(s, 0.6 + i * 0.22, 0.25);
            return <div key={i} style={{ display: "flex", fontSize: 28, padding: "18px 0", borderBottom: "1px solid #f0f0f0", opacity: o, transform: `translateX(${(1 - o) * 30}px)` }}>
              <span style={{ flex: 1 }}>{d}</span><span style={{ width: 120, textAlign: "right", fontFamily: MONO }}>{c}</span><span style={{ width: 200, textAlign: "right", fontFamily: MONO }}>{dinero(c * u)}</span></div>; })}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "baseline", gap: 30, marginTop: 40 }}>
            <span style={{ fontSize: 28, color: "#777", fontWeight: 700 }}>TOTAL</span>
            <span style={{ fontSize: 70, fontWeight: 900, fontFamily: SANS }}><Marcador p={ap(s, 1.8, 0.5)} color={`${tema.acento}66`}>{dinero(total * cuenta(s, 0.8, 1.8))}</Marcador></span></div>
        </div>
        <SelloTinta texto="PAGADA" color={tema.claro ? "#1DA851" : tema.acento} t0={2.6} x={560} y={1180} tam={120} rot={-14} />
      </AbsoluteFill>;
    }
    const check = ap(s, 0.3, 0.6), monto = cuenta(s, 0.6, 1.6);
    return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
      <div style={{ marginTop: 260, width: 900, borderRadius: 40, background: p.fondo, border: `1px solid ${tema.borde}`, padding: "70px 60px", boxSizing: "border-box",
        boxShadow: `0 40px 100px rgba(0,0,0,${tema.claro ? 0.15 : 0.6})`, textAlign: "center", opacity: ap(s, 0, 0.3), transform: `scale(${0.92 + 0.08 * ap(s, 0, 0.4)})` }}>
        <svg width={220} height={220} viewBox="0 0 100 100" style={{ filter: `drop-shadow(0 0 ${20 * check}px ${tema.acento})` }}>
          <circle cx={50} cy={50} r={44} fill={`${tema.acento}22`} stroke={tema.acento} strokeWidth={5} strokeDasharray={`${277 * check} 277`} transform="rotate(-90 50 50)" />
          <path d="M30 52 L44 65 L71 37" fill="none" stroke={tema.acento} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${62 * ap(s, 0.75, 0.3)} 62`} />
        </svg>
        <div style={{ fontSize: 44, fontWeight: 800, color: p.texto, marginTop: 26 }}>Pago recibido</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: blancoDe(tema), letterSpacing: "-0.03em", marginTop: 10 }}>{dinero(total * monto)}</div>
        <div style={{ marginTop: 40, textAlign: "left" }}>
          {[["De", cliente], ["Concepto", `Cotización #${folio}`], ["Fecha", "1 dic 2026 · 10:24"], ["Referencia", "9F3A-22C1"]].map(([a, b], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 30, padding: "20px 0", borderTop: `1px solid ${p.linea}`, opacity: ap(s, 1.4 + i * 0.15, 0.25) }}>
              <span style={{ color: p.suave }}>{a}</span><span style={{ color: p.texto, fontWeight: 600 }}>{b}</span></div>))}
        </div>
      </div>
    </AbsoluteFill>;
  };

/* ============================== 2. ventas ============================== */
/** tablero (dashboard con gráfica y KPIs) · contador (odómetro gigante) · meta (barra a la meta + confeti). */
export const Ventas: React.FC<{ tema: Tema; variante?: "tablero" | "contador" | "meta"; monto?: number; meta?: number; etiqueta?: string; crecimiento?: string; serie?: number[] }> =
  ({ tema, variante = "tablero", monto = 248500, meta = 200000, etiqueta = "vendido este mes", crecimiento = "+38 %", serie = [22, 30, 26, 41, 38, 52, 49, 66, 71, 84, 80, 100] }) => {
    const { s } = useT(); const p = piel(tema); const B = blancoDe(tema);
    if (variante === "contador") {
      const pr = interpolate(s, [0.3, 2.4], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
      return <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
        <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", background: `radial-gradient(circle, ${tema.acento}30, transparent 65%)`, opacity: pr }} />
        <div style={{ fontSize: 40, fontWeight: 700, color: p.suave, letterSpacing: "0.16em", marginBottom: 30 }}>{etiqueta.toUpperCase()}</div>
        <Odometro texto={dinero(monto)} p={pr} tam={170} color={B} />
        <div style={{ marginTop: 40, fontSize: 56, fontWeight: 900, color: sobreAcento(tema), background: tema.acento, padding: "12px 30px", borderRadius: 20,
          transform: `scale(${sal(s * 30, 75, 85, 2.2)})` }}>▲ {crecimiento}</div>
      </AbsoluteFill>;
    }
    if (variante === "meta") {
      const curva = (t: number) => interpolate(t, [0.4, 2.2], [0, monto / meta], { ...cl, easing: Easing.inOut(Easing.cubic) });
      const pr = curva(s); const logrado = pr >= 1;
      let tLog = 99; for (let t = 0.4; t <= 2.2; t += 1 / 60) if (curva(t) >= 1) { tLog = t; break; }
      return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS, transform: sacudida(s, tLog, 12) }}>
        <div style={{ marginTop: 420, fontSize: 40, fontWeight: 700, color: p.suave, letterSpacing: "0.14em" }}>META DEL MES · {dinero(meta)}</div>
        <div style={{ fontSize: 160, fontWeight: 900, color: logrado ? tema.acento : B, letterSpacing: "-0.04em", marginTop: 20, textShadow: logrado ? `0 0 60px ${tema.acento}88` : "none" }}>{dinero(meta * pr)}</div>
        <div style={{ position: "relative", width: 900, height: 80, borderRadius: 40, background: p.linea, marginTop: 50, overflow: "visible" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 40, width: `${Math.min(pr, 1.2) / 1.2 * 100}%`,
            background: logrado ? `linear-gradient(90deg, ${tema.acento}, ${tema.acento2})` : `${tema.acento}AA`, boxShadow: logrado ? `0 0 40px ${tema.acento}` : "none" }} />
          <div style={{ position: "absolute", left: `${100 / 1.2}%`, top: -30, bottom: -30, width: 6, background: B, borderRadius: 3 }} />
          <div style={{ position: "absolute", left: `${100 / 1.2}%`, top: -80, transform: "translateX(-50%)", fontSize: 28, fontWeight: 800, color: B }}>META</div>
        </div>
        <div style={{ marginTop: 70, fontSize: 80, fontWeight: 900, color: tema.acento, transform: `scale(${sal(s * 30, tLog * 30 + 3, tLog * 30 + 14, 2.4)})` }}>¡Meta superada!</div>
        <Confeti t0={tLog} y={1000} colores={[tema.acento, tema.acento2, "#FFFFFF", tema.alerta]} />
      </AbsoluteFill>;
    }
    // tablero
    const pr = cuenta(s, 0.3, 2.0); const mx = Math.max(...serie); const W2 = 900, H2 = 420;
    const pts = serie.map((v, i) => [i / (serie.length - 1) * W2, H2 - v / mx * (H2 - 30)]);
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" "); const area = `${d} L${W2} ${H2} L0 ${H2} Z`; const dib = ap(s, 0.5, 1.6);
    const kpis: [string, number, (n: number) => string][] = [["Pedidos", 124, (n) => String(Math.round(n))], ["Ticket prom.", 1950, dinero], ["Clientes nuevos", 37, (n) => "+" + Math.round(n)]];
    return <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 220, borderRadius: 36, background: tema.claro ? "#fff" : p.panel, border: `1px solid ${p.linea}`, padding: 50,
        boxShadow: `0 40px 100px rgba(0,0,0,${tema.claro ? 0.12 : 0.55})`, opacity: ap(s, 0, 0.3) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 30, color: p.suave, fontWeight: 700 }}>Ventas del mes</span>
          <span style={{ fontSize: 30, fontWeight: 900, color: tema.claro ? "#1DA851" : tema.acento, background: tema.claro ? "#1DA85120" : `${tema.acento}22`, padding: "8px 16px", borderRadius: 12,
            opacity: ap(s, 1.8, 0.3) }}>▲ {crecimiento}</span></div>
        <div style={{ fontSize: 120, fontWeight: 900, color: B, letterSpacing: "-0.04em", marginTop: 10, fontVariantNumeric: "tabular-nums" }}>{dinero(monto * pr)}</div>
        <svg width={W2 - 100} height={H2} viewBox={`0 0 ${W2} ${H2}`} style={{ marginTop: 20, overflow: "visible" }}>
          <defs><linearGradient id="relleno-ventas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tema.acento} stopOpacity={0.45} /><stop offset="1" stopColor={tema.acento} stopOpacity={0} /></linearGradient>
            <clipPath id="clip-ventas"><rect x={0} y={-20} width={W2 * dib} height={H2 + 40} /></clipPath></defs>
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={0} x2={W2} y1={H2 * f} y2={H2 * f} stroke={p.linea} strokeWidth={2} />)}
          <g clipPath="url(#clip-ventas)"><path d={area} fill="url(#relleno-ventas)" /><path d={d} fill="none" stroke={tema.acento} strokeWidth={7} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 10px ${tema.acento})` }} /></g>
          {dib > 0.98 && <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={14} fill={tema.acento} style={{ filter: `drop-shadow(0 0 14px ${tema.acento})` }} />}
        </svg>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1110, display: "flex", gap: 24 }}>
        {kpis.map(([n, v, f], i) => <div key={n} style={{ flex: 1, borderRadius: 28, background: tema.claro ? "#fff" : p.panel, border: `1px solid ${p.linea}`, padding: "30px 26px",
          opacity: ap(s, 0.8 + i * 0.15, 0.3), transform: `translateY(${(1 - ap(s, 0.8 + i * 0.15, 0.4)) * 40}px)` }}>
          <div style={{ fontSize: 24, color: p.suave, fontWeight: 600 }}>{n}</div>
          <div style={{ fontSize: 54, fontWeight: 900, color: B, marginTop: 8 }}>{f(v * cuenta(s, 0.9 + i * 0.15, 2.2))}</div></div>)}
      </div>
    </AbsoluteFill>;
  };

/* ============================== 3. pagos ============================== */
export type Pago = { de: string; monto: number };
/** notificaciones (pantalla de bloqueo con pagos llegando) · lluvia (monedas que caen y se apilan con el total). */
export const PagosRecibidos: React.FC<{ tema: Tema; variante?: "notificaciones" | "monedas"; pagos: Pago[]; paso?: number }> = ({ tema, variante = "notificaciones", pagos, paso = 0.42 }) => {
  const { s, fr } = useT(); const llegados = pagos.filter((_, i) => s >= 0.4 + i * paso); const suma = llegados.reduce((a, x) => a + x.monto, 0);
  if (variante === "monedas") {
    const oro = "#FFC94A";
    return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
      <div style={{ marginTop: 300, fontSize: 40, fontWeight: 700, color: tema.claro ? "#555" : "#ccc", letterSpacing: "0.14em" }}>COBRADO HOY</div>
      <div style={{ fontSize: 170, fontWeight: 900, color: oro, letterSpacing: "-0.04em", textShadow: `0 0 50px ${oro}66`, transform: `scale(${1 + 0.05 * Math.max(0, 1 - ((s - 0.4) % paso) / 0.15)})` }}>{dinero(suma)}</div>
      {Array.from({ length: 46 }, (_, i) => {
        const t = 0.3 + i * 0.06; const d = s - t; if (d < 0) return null;
        const col = i % 9, fila = Math.floor(i / 9); const fx = 160 + col * 95 + (fila % 2) * 45, fy = 1600 - fila * 46;
        const caida = Math.min(1, d / 0.45); const y = -100 + (fy + 100) * Easing.in(Easing.quad)(caida); const rebote = d > 0.45 ? Math.abs(Math.sin((d - 0.45) * 14)) * 30 * Math.exp(-(d - 0.45) * 8) : 0;
        return <div key={i} style={{ position: "absolute", left: fx - 50 + (random(`m${i}`) - 0.5) * 20, top: y - rebote, width: 100, height: 100, borderRadius: "50%",
          background: `radial-gradient(circle at 35% 30%, #FFE9A8, ${oro} 55%, #B7801A)`, border: "4px solid #C8901F", display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 50, color: "#8A5B0C", transform: `rotateX(${caida < 1 ? fr * 20 : 62}deg)`, boxShadow: "0 8px 14px rgba(0,0,0,0.4)" }}>$</div>;
      })}
    </AbsoluteFill>;
  }
  return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
    <div style={{ position: "absolute", top: 140, textAlign: "center" }}>
      <div style={{ fontSize: 32, fontWeight: 700, color: tema.acento, letterSpacing: "0.14em" }}>HOY</div>
      <div style={{ fontSize: 110, fontWeight: 900, color: blancoDe(tema), letterSpacing: "-0.03em" }}>{dinero(suma)}</div></div>
    <div style={{ position: "absolute", top: 440, width: 760, height: 1100, borderRadius: 90, background: "linear-gradient(160deg, #1C2430, #07090C)", border: "14px solid #1B1F26",
      boxShadow: `0 50px 120px rgba(0,0,0,0.7), 0 0 0 2px #333`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 0%, ${tema.acento}44, transparent 60%)` }} />
      <div style={{ textAlign: "center", marginTop: 70, color: "#fff", fontSize: 150, fontWeight: 300, letterSpacing: "-0.02em" }}>10:24</div>
      <div style={{ textAlign: "center", color: "#ddd", fontSize: 30, marginTop: -6 }}>lunes, 1 de diciembre</div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 340 }}>
        {llegados.slice(-6).reverse().map((x, j) => {
          const i = pagos.indexOf(x); const o = ap(s, 0.4 + i * paso, 0.25);
          return <div key={i} style={{ display: "flex", gap: 20, alignItems: "center", padding: "22px 22px", marginBottom: 16, borderRadius: 30,
            background: "rgba(255,255,255,0.16)", backdropFilter: "blur(20px)", opacity: j === 0 ? o : 1 - j * 0.08, transform: `translateY(${j === 0 ? (1 - o) * -60 : 0}px) scale(${j === 0 ? 0.9 + 0.1 * o : 1})` }}>
            <div style={{ width: 76, height: 76, borderRadius: 20, background: tema.acento, color: sobreAcento(tema), fontSize: 44, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>$</div>
            <div style={{ flex: 1, color: "#fff" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}><b>Pago recibido</b><span style={{ color: "#bbb", fontSize: 22 }}>ahora</span></div>
              <div style={{ fontSize: 27, color: "#eee", marginTop: 4 }}>{x.de} te envió <b>{dinero(x.monto)}.00</b></div>
            </div>
          </div>;
        })}
      </div>
    </div>
  </AbsoluteFill>;
};

/* ============================== 4. reseñas ============================== */
export type Resena = { n: string; txt: string; cuando?: string; est?: number };
/** tarjetas (llegan una a una con estrellas) · muro (columnas que suben) · calificacion (número gigante + barras). */
export const Resenas: React.FC<{ tema: Tema; variante?: "tarjetas" | "muro" | "calificacion"; resenas: Resena[]; promedio?: number; total?: number }> =
  ({ tema, variante = "tarjetas", resenas, promedio = 4.9, total = 312 }) => {
    const { s } = useT(); const p = piel(tema); const B = blancoDe(tema);
    const Tarjeta: React.FC<{ r: Resena; k: string; t: number; ancho?: number; estilo?: React.CSSProperties }> = ({ r, k, t, ancho = 820, estilo }) => (
      <div style={{ width: ancho, boxSizing: "border-box", borderRadius: 30, background: tema.claro ? "#fff" : p.panel, border: `1px solid ${p.linea}`, padding: "30px 34px",
        boxShadow: `0 24px 60px rgba(0,0,0,${tema.claro ? 0.12 : 0.5})`, fontFamily: SANS, ...estilo }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: `${tema.acento}30`, color: tema.acento, fontWeight: 900, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>{iniciales(r.n)}</div>
          <div style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 30, color: p.texto }}>{r.n}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}><Estrellas id={k} valor={r.est ?? 5} p={ap(s, t + 0.15, 0.6)} tam={30} gap={3} />
              <span style={{ fontSize: 22, color: p.suave }}>{r.cuando ?? "hace 2 días"}</span></div></div>
        </div>
        <div style={{ fontSize: 30, color: p.texto, lineHeight: 1.4, marginTop: 18 }}>{r.txt}</div>
      </div>
    );
    if (variante === "calificacion") {
      const pr = cuenta(s, 0.2, 1.6);
      return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
        <div style={{ marginTop: 300, fontSize: 280, fontWeight: 900, color: B, letterSpacing: "-0.05em", lineHeight: 1 }}>{(promedio * pr).toFixed(1)}</div>
        <div style={{ marginTop: 30 }}><Estrellas id="cal" valor={promedio} p={ap(s, 0.3, 1.3) * promedio / 5} tam={110} gap={14} /></div>
        <div style={{ fontSize: 40, color: p.suave, marginTop: 30 }}>de 5 · {Math.round(total * pr)} reseñas</div>
        <div style={{ width: 860, marginTop: 70 }}>
          {[[5, 0.88], [4, 0.08], [3, 0.02], [2, 0.01], [1, 0.01]].map(([n, f], i) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18 }}>
              <span style={{ width: 50, fontSize: 30, fontWeight: 800, color: p.texto }}>{n}★</span>
              <div style={{ flex: 1, height: 26, borderRadius: 13, background: p.linea }}><div style={{ height: "100%", borderRadius: 13, background: "#FFC23D", width: `${f * 100 * ap(s, 0.8 + i * 0.1, 0.6)}%` }} /></div>
              <span style={{ width: 80, fontFamily: MONO, fontSize: 26, color: p.suave, textAlign: "right" }}>{Math.round(f * 100)}%</span>
            </div>))}
        </div>
      </AbsoluteFill>;
    }
    if (variante === "muro") {
      return <AbsoluteFill style={{ overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", gap: 24, padding: "0 24px", transform: "rotate(-6deg) scale(1.15)" }}>
          {[0, 1, 2].map((c) => <div key={c} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, transform: `translateY(${-200 - (s * (90 + c * 40)) % 600 + (c === 1 ? -300 : 0)}px)` }}>
            {Array.from({ length: 9 }, (_, i) => { const r = resenas[(i * 3 + c) % resenas.length];
              return <Tarjeta key={i} r={r} k={`m${c}${i}`} t={-1} ancho={330} estilo={{ padding: "22px 22px" }} />; })}
          </div>)}
        </div>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${tema.fondo}F5 30%, ${tema.fondo}99 55%, transparent 80%)` }} />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
          <div style={{ fontSize: 220, fontWeight: 900, color: B, letterSpacing: "-0.05em", transform: `scale(${sal(s * 30, 6, 20, 1.6)})` }}>{promedio}</div>
          <Estrellas id="muro" valor={promedio} p={ap(s, 0.5, 1)} tam={80} gap={10} />
          <div style={{ fontSize: 40, color: B, fontWeight: 700, marginTop: 20, opacity: ap(s, 0.9) }}>{total} clientes lo dicen</div>
        </AbsoluteFill>
      </AbsoluteFill>;
    }
    return <AbsoluteFill style={{ alignItems: "center" }}>
      {resenas.slice(0, 4).map((r, i) => { const t = 0.2 + i * 0.55; const o = sal(s * 30, t * 30, t * 30 + 12, 1.3);
        return <div key={i} style={{ position: "absolute", top: 220 + i * 300, left: 130 + (i % 2 ? 40 : -40), opacity: Math.min(1, o), transform: `translateX(${(1 - o) * (i % 2 ? 400 : -400)}px) rotate(${(i % 2 ? 1.5 : -1.5)}deg)` }}>
          <Tarjeta r={r} k={`t${i}`} t={t} /></div>; })}
    </AbsoluteFill>;
  };

/* ============================== 5. testimonios ============================== */
/** cita (frase con marcatextos, nombre y negocio) · chat (captura de mensaje del cliente, se acerca y se marca) · correo. */
export const Testimonio: React.FC<{ tema: Tema; variante?: "cita" | "chat" | "correo"; antes?: string; clave?: string; despues?: string; nombre?: string; negocio?: string }> =
  ({ tema, variante = "cita", antes = "En la primera semana", clave = "me llegaron 30 pedidos", despues = "y no contesté ni uno a mano.", nombre = "Mariana R.", negocio = "Dulces Mary · Puebla" }) => {
    const { s } = useT(); const p = piel(tema); const B = blancoDe(tema); const mk = `${tema.acento}66`;
    if (variante === "cita") {
      const pal = `${antes} ${clave} ${despues}`.split(" "); const nA = antes.split(" ").length, nC = clave.split(" ").length; const ver = Math.floor((s - 0.4) * 9);
      return <AbsoluteFill style={{ padding: "0 90px", justifyContent: "center", fontFamily: SANS }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 320, color: tema.acento, lineHeight: 0.6, height: 180, opacity: ap(s, 0, 0.3), transform: `translateY(${(1 - ap(s, 0, 0.4)) * -60}px)` }}>“</div>
        <div style={{ fontFamily: SERIF, fontSize: 84, lineHeight: 1.2, color: B }}>
          {pal.map((w, i) => i >= ver ? null : (i >= nA && i < nA + nC)
            ? <span key={i}><Marcador p={ap(s, 0.4 + (nA + nC) / 9 + 0.1, 0.5)} color={mk}><span style={{ fontStyle: "italic" }}>{w}</span></Marcador> </span>
            : <span key={i}>{w} </span>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 70, opacity: ap(s, 2.4, 0.4) }}>
          <div style={{ width: 100, height: 100, borderRadius: 50, background: tema.acento, color: sobreAcento(tema), fontWeight: 900, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>{iniciales(nombre)}</div>
          <div><div style={{ fontWeight: 900, fontSize: 40, color: B }}>{nombre}</div><div style={{ fontSize: 30, color: p.suave }}>{negocio}</div>
            <div style={{ marginTop: 8 }}><Estrellas id="cita" valor={5} p={ap(s, 2.6, 0.6)} tam={34} gap={4} /></div></div>
        </div>
      </AbsoluteFill>;
    }
    if (variante === "chat") {
      const z = interpolate(s, [1.4, 2.0], [1, 1.15], { ...cl, easing: Easing.inOut(Easing.cubic) });
      const msgs = ["Oye, te cuento", `${antes} ${clave} 😱`, despues, "Gracias!! 🙏"];
      return <AbsoluteFill style={{ fontFamily: SANS }}>
        <div style={{ position: "absolute", left: 90, top: 260, width: 900, height: 1200, borderRadius: 40, overflow: "hidden", background: tema.claro ? "#EFEAE2" : "#0A0F14",
          boxShadow: "0 40px 100px rgba(0,0,0,0.5)", transform: `scale(${z})`, transformOrigin: "30% 50%" }}>
          <div style={{ padding: "28px 30px", background: p.barra, display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: `${tema.acento}33`, color: tema.acento, fontWeight: 900, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>{iniciales(nombre)}</div>
            <div><div style={{ fontWeight: 800, fontSize: 30, color: p.texto }}>{nombre}</div><div style={{ fontSize: 22, color: p.suave }}>{negocio}</div></div></div>
          <div style={{ padding: 30, display: "flex", flexDirection: "column", gap: 16, justifyContent: "flex-end", height: 1000 }}>
            {msgs.map((m, i) => { const t = 0.2 + i * 0.3; const o = ap(s, t, 0.2); const esClave = i === 1;
              return <div key={i} style={{ alignSelf: "flex-start", maxWidth: "85%", background: tema.claro ? "#fff" : "#1A232E", color: p.texto, fontSize: 36, lineHeight: 1.35,
                padding: "18px 24px", borderRadius: "26px 26px 26px 6px", opacity: o, transform: `translateY(${(1 - o) * 20}px)`,
                outline: esClave && s > 2.0 ? `4px solid ${tema.acento}` : "none", boxShadow: esClave && s > 2.0 ? `0 0 40px ${tema.acento}66` : "0 2px 6px rgba(0,0,0,0.15)" }}>
                {esClave ? <>{antes} <Marcador p={ap(s, 2.0, 0.5)} color={mk}>{clave}</Marcador> 😱</> : m}
                <div style={{ fontSize: 18, color: p.suave, textAlign: "right", marginTop: 4 }}>10:2{i}</div></div>; })}
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 34, fontWeight: 800, color: tema.acento, letterSpacing: "0.12em", opacity: ap(s, 2.2, 0.3) }}>MENSAJE DE UNA CLIENTA</div>
      </AbsoluteFill>;
    }
    const circ = ap(s, 2.0, 0.6);
    return <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 70, top: 280, width: 940, borderRadius: 30, background: "#fff", color: "#1d1d1f", boxShadow: "0 40px 100px rgba(0,0,0,0.35)",
        opacity: ap(s, 0, 0.3), transform: `translateY(${(1 - ap(s, 0, 0.4)) * 80}px)`, overflow: "hidden" }}>
        <div style={{ padding: "30px 40px", borderBottom: "1px solid #eee" }}>
          <div style={{ fontSize: 24, color: "#888" }}>De: <b style={{ color: "#333" }}>{nombre}</b> · {negocio}</div>
          <div style={{ fontSize: 38, fontWeight: 800, marginTop: 10 }}>Re: Resultados del primer mes</div></div>
        <div style={{ padding: "36px 40px 50px", fontSize: 34, lineHeight: 1.5, position: "relative" }}>
          <p style={{ margin: 0 }}>¡Hola! Solo para contarte cómo nos fue.</p>
          <p>{antes}, <span style={{ position: "relative", display: "inline-block" }}><Marcador p={ap(s, 1.2, 0.6)} color="#FFE66D">{clave}</Marcador>
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ position: "absolute", left: "-8%", top: "-35%", width: "116%", height: "170%", overflow: "visible" }}>
              <ellipse cx={50} cy={20} rx={49} ry={19} fill="none" stroke={tema.alerta} strokeWidth={1.6} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 6 }} pathLength={100} strokeDasharray={`${100 * circ} 100`} transform="rotate(-3 50 20)" strokeLinecap="round" /></svg></span> {despues}</p>
          <p style={{ margin: 0, color: "#666" }}>Saludos,<br />{nombre.split(" ")[0]}</p>
        </div>
      </div>
    </AbsoluteFill>;
  };

/* ============================== 6. comparar números ============================== */
export type Metrica = { n: string; antes: number; despues: number; fmt?: (v: number) => string; menosEsMejor?: boolean };
/** columnas (métricas antes → después) · deslizador (barra que revela la gráfica de después) · embudo (visitas → ventas). */
export const Comparar: React.FC<{ tema: Tema; variante?: "columnas" | "deslizador" | "embudo"; metricas?: Metrica[]; etapas?: [string, number][]; serieAntes?: number[]; serieDespues?: number[] }> =
  ({ tema, variante = "columnas", metricas = [], etapas = [], serieAntes = [30, 28, 34, 31, 29, 33], serieDespues = [36, 48, 57, 70, 82, 96] }) => {
    const { s } = useT(); const p = piel(tema); const B = blancoDe(tema);
    if (variante === "embudo") {
      const top = 300, alto = 230, gap = 26; const mx = etapas[0]?.[1] ?? 1;
      return <AbsoluteFill style={{ fontFamily: SANS }}>
        {etapas.map(([n, v], i) => { const w1 = 980 - i * 170, w2 = 980 - (i + 1) * 170; const o = ap(s, 0.2 + i * 0.4, 0.35); const y = top + i * (alto + gap);
          const ult = i === etapas.length - 1;
          return <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 50, top: y, width: 980, height: alto, opacity: o, transform: `scaleX(${0.6 + 0.4 * o})`,
              clipPath: `polygon(${(980 - w1) / 2}px 0, ${(980 + w1) / 2}px 0, ${(980 + w2) / 2}px 100%, ${(980 - w2) / 2}px 100%)`,
              background: ult ? `linear-gradient(90deg, ${tema.acento}, ${tema.acento2})` : `${tema.acento}${["38", "2C", "22", "18"][i] ?? "18"}`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 96, fontWeight: 900, color: ult ? sobreAcento(tema) : B, lineHeight: 1 }}>{Math.round(v * cuenta(s, 0.2 + i * 0.4, 0.9 + i * 0.4)).toLocaleString("es-MX")}</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: ult ? sobreAcento(tema) : p.suave, marginTop: 6 }}>{n}</div>
            </div>
            {i > 0 && <div style={{ position: "absolute", right: 40, top: y - gap / 2 - 26, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: tema.acento, opacity: o,
              background: tema.claro ? "#fff" : "#0B1016", border: `1px solid ${tema.borde}`, padding: "6px 12px", borderRadius: 10 }}>{Math.round(v / etapas[i - 1][1] * 100)} %</div>}
          </React.Fragment>; })}
        <div style={{ position: "absolute", left: 0, right: 0, top: top + etapas.length * (alto + gap) + 10, textAlign: "center", fontSize: 34, color: p.suave, opacity: ap(s, 2.4) }}>
          De cada {mx.toLocaleString("es-MX")}, {etapas[etapas.length - 1]?.[1]} compran</div>
      </AbsoluteFill>;
    }
    if (variante === "deslizador") {
      const x = interpolate(s, [0.8, 2.4], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) }); const mx = Math.max(...serieDespues);
      const Barras: React.FC<{ serie: number[]; color: string }> = ({ serie, color }) => <div style={{ position: "absolute", left: 60, right: 60, bottom: 0, top: 0, display: "flex", alignItems: "flex-end", gap: 26 }}>
        {serie.map((v, i) => <div key={i} style={{ flex: 1, height: `${v / mx * 90}%`, background: color, borderRadius: "18px 18px 0 0" }} />)}</div>;
      return <AbsoluteFill style={{ fontFamily: SANS }}>
        <div style={{ position: "absolute", left: 50, top: 330, width: 980, height: 1000, borderBottom: `4px solid ${p.linea}` }}>
          <Barras serie={serieAntes} color={tema.claro ? "#C7CBD4" : "#2A3340"} />
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - x) * 100}% 0 0)` }}><Barras serie={serieDespues} color={tema.acento} /></div>
          <div style={{ position: "absolute", top: -60, bottom: -20, left: `${x * 100}%`, width: 6, marginLeft: -3, background: B, boxShadow: `0 0 20px ${tema.acento}` }}>
            <div style={{ position: "absolute", top: "45%", left: -36, width: 78, height: 78, borderRadius: 39, background: B, color: tema.fondo, fontSize: 36, fontWeight: 900,
              display: "flex", alignItems: "center", justifyContent: "center" }}>⇆</div></div>
        </div>
        <div style={{ position: "absolute", left: 70, top: 200, fontSize: 44, fontWeight: 900, color: p.suave, opacity: 1 - x }}>ANTES</div>
        <div style={{ position: "absolute", right: 70, top: 200, fontSize: 44, fontWeight: 900, color: tema.acento, opacity: x }}>DESPUÉS</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1380, textAlign: "center", fontSize: 40, color: B, fontWeight: 700 }}>Cotizaciones por semana</div>
      </AbsoluteFill>;
    }
    return <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 220, display: "flex", fontSize: 34, fontWeight: 900, letterSpacing: "0.12em" }}>
        <span style={{ flex: 1 }} /><span style={{ width: 260, textAlign: "center", color: p.suave }}>ANTES</span><span style={{ width: 300, textAlign: "center", color: tema.acento }}>DESPUÉS</span></div>
      {metricas.map((m, i) => { const t = 0.3 + i * 0.45; const o = ap(s, t, 0.3); const f = m.fmt ?? ((v: number) => String(Math.round(v)));
        const mejor = m.menosEsMejor ? m.antes / Math.max(0.01, m.despues) : m.despues / Math.max(0.01, m.antes);
        return <div key={i} style={{ position: "absolute", left: 60, right: 60, top: 320 + i * 280, height: 240, borderRadius: 30, background: tema.claro ? "#fff" : p.panel,
          border: `1px solid ${p.linea}`, display: "flex", alignItems: "center", padding: "0 34px", opacity: o, transform: `translateX(${(1 - o) * -80}px)` }}>
          <div style={{ flex: 1, fontSize: 36, fontWeight: 800, color: p.texto, lineHeight: 1.15 }}>{m.n}</div>
          <div style={{ width: 230, textAlign: "center", fontSize: 54, fontWeight: 800, color: p.suave, textDecoration: s > t + 0.6 ? "line-through" : "none", textDecorationColor: tema.alerta }}>{f(m.antes)}</div>
          <div style={{ width: 290, textAlign: "center" }}>
            <div style={{ fontSize: 76, fontWeight: 900, color: tema.acento, lineHeight: 1 }}>{f(m.antes + (m.despues - m.antes) * cuenta(s, t + 0.3, t + 1.1))}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: tema.acento, marginTop: 6, opacity: ap(s, t + 1.0) }}>{m.menosEsMejor ? `−${Math.round((1 - m.despues / Math.max(0.01, m.antes)) * 100)} %` : mejor >= 1.95 ? `×${mejor.toFixed(1)}` : `+${Math.round((mejor - 1) * 100)} %`}</div></div>
        </div>; })}
    </AbsoluteFill>;
  };

/* ============================== 7. calculadora y fuga ============================== */
/** roi (datos → resultado al mes) · fuga (dinero que se te escapa, contador rojo). */
export const Calculadora: React.FC<{ tema: Tema; variante?: "roi" | "fuga"; datos?: [string, string][]; resultado?: number; titulo?: string; pie?: string }> =
  ({ tema, variante = "roi", datos = [["Cotizaciones al mes", "40"], ["Cierras", "30 %"], ["Ticket promedio", "$1,950"]], resultado = 23400, titulo = "Ventas extra al mes", pie = "clientes que no respondiste a tiempo" }) => {
    const { s } = useT(); const p = piel(tema); const B = blancoDe(tema);
    if (variante === "fuga") {
      const v = resultado * interpolate(s, [0.3, 3.6], [0, 1], cl);
      return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
        <div style={{ marginTop: 420, fontSize: 40, fontWeight: 800, color: tema.alerta, letterSpacing: "0.14em" }}>SE TE ESTÁ ESCAPANDO</div>
        <div style={{ fontSize: 170, fontWeight: 900, color: tema.alerta, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.04em", textShadow: `0 0 60px ${tema.alerta}66` }}>{dinero(v)}</div>
        <div style={{ fontSize: 38, color: p.suave, maxWidth: 800, textAlign: "center" }}>{pie}</div>
        {Array.from({ length: 22 }, (_, i) => { const t0 = 0.4 + i * 0.15; const d = s - t0; if (d < 0) return null; const y = 760 + d * d * 1400 + d * 200;
          return <div key={i} style={{ position: "absolute", left: 200 + random(`f${i}`) * 680, top: y, fontSize: 50 + random(`g${i}`) * 40, fontWeight: 900, color: tema.alerta,
            opacity: interpolate(y, [760, 1700], [0.9, 0], cl), transform: `rotate(${(random(`h${i}`) - 0.5) * 60 + d * 90}deg)` }}>$</div>; })}
        <div style={{ position: "absolute", bottom: 380, fontFamily: MONO, fontSize: 32, color: tema.alerta, opacity: 0.8 }}>{dinero(v / 30)} por día</div>
      </AbsoluteFill>;
    }
    return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
      <div style={{ marginTop: 230, width: 920, borderRadius: 40, background: tema.claro ? "#fff" : p.panel, border: `1px solid ${p.linea}`, padding: "46px 50px", boxSizing: "border-box",
        boxShadow: `0 40px 100px rgba(0,0,0,${tema.claro ? 0.12 : 0.55})` }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: p.suave, letterSpacing: "0.1em" }}>CALCULADORA</div>
        {datos.map(([a, b], i) => { const o = ap(s, 0.3 + i * 0.35, 0.25);
          return <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 0", borderBottom: `1px solid ${p.linea}`, opacity: o }}>
            <span style={{ fontSize: 36, color: p.texto }}>{a}</span>
            <span style={{ fontFamily: MONO, fontSize: 46, fontWeight: 700, color: B, background: p.panel === "#F4F5F8" ? "#F4F5F8" : "#0B1016", padding: "8px 20px", borderRadius: 14, border: `1px solid ${p.linea}` }}>{b}</span></div>; })}
        <div style={{ marginTop: 34, fontSize: 32, fontWeight: 700, color: p.suave, opacity: ap(s, 1.5) }}>{titulo}</div>
        <div style={{ fontSize: 140, fontWeight: 900, color: tema.acento, letterSpacing: "-0.04em", lineHeight: 1.05, textShadow: `0 0 50px ${tema.acento}55` }}>
          {s > 1.5 ? dinero(resultado * cuenta(s, 1.5, 2.6)) : ""}</div>
      </div>
      <div style={{ marginTop: 30, fontSize: 26, color: p.suave, opacity: 0.8 }}>Ejemplo con números de muestra</div>
    </AbsoluteFill>;
  };

/* ============================== 8. sellos e insignias ============================== */
/** golpe (sello sobre un documento, con sacudida) · insignia (sello circular que gira con texto alrededor). */
export const Sello: React.FC<{ tema: Tema; variante?: "golpe" | "insignia"; texto?: string; centro?: string; sub?: string; color?: string; fondo?: React.ReactNode }> =
  ({ tema, variante = "golpe", texto = "PAGADO", centro = "30", sub = "DÍAS", color, fondo }) => {
    const { s } = useT(); const B = blancoDe(tema); const c = color ?? tema.alerta;
    if (variante === "insignia") {
      const e = sal(s * 30, 4, 22, 1.6); const txt = `${texto} · ${texto} · ${texto} · `;
      return <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
        <div style={{ position: "relative", width: 760, height: 760, transform: `scale(${e}) rotate(${(1 - e) * -90}deg)` }}>
          <svg width={760} height={760} viewBox="0 0 760 760" style={{ position: "absolute", inset: 0, transform: `rotate(${s * 30}deg)` }}>
            <defs><path id="circ-sello" d="M380 380 m-300 0 a300 300 0 1 1 600 0 a300 300 0 1 1 -600 0" /></defs>
            <circle cx={380} cy={380} r={370} fill={tema.acento} />
            <circle cx={380} cy={380} r={250} fill="none" stroke={sobreAcento(tema)} strokeWidth={6} strokeDasharray="4 14" />
            <text fill={sobreAcento(tema)} style={{ fontFamily: SANS, fontWeight: 900, fontSize: 58, letterSpacing: "0.12em" }}><textPath href="#circ-sello">{txt}</textPath></text>
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: sobreAcento(tema) }}>
            <div style={{ fontSize: 230, fontWeight: 900, lineHeight: 0.9, letterSpacing: "-0.05em" }}>{centro}</div>
            <div style={{ fontSize: 60, fontWeight: 900, letterSpacing: "0.2em" }}>{sub}</div></div>
        </div>
        <div style={{ position: "absolute", top: 1440, fontSize: 40, color: B, fontWeight: 700, opacity: ap(s, 1.0) }}>Si no funciona, te devolvemos tu dinero</div>
      </AbsoluteFill>;
    }
    return <AbsoluteFill style={{ transform: sacudida(s, 1.2, 22) }}>
      {fondo ?? <div style={{ position: "absolute", left: 130, top: 380, width: 820, height: 1000, background: "#FBFAF7", borderRadius: 12, boxShadow: "0 40px 90px rgba(0,0,0,0.45)",
        padding: 70, boxSizing: "border-box", fontFamily: SANS, color: "#222", transform: "rotate(-2deg)" }}>
        <div style={{ fontWeight: 900, fontSize: 52 }}>Pedido #0142</div><div style={{ fontSize: 28, color: "#888", marginTop: 8 }}>Ferretería López · 500 etiquetas</div>
        {[0.9, 0.7, 0.85, 0.6, 0.8, 0.5].map((w, i) => <div key={i} style={{ height: 22, width: `${w * 100}%`, background: "#E8E4DC", borderRadius: 11, marginTop: i ? 26 : 70 }} />)}
        <div style={{ fontWeight: 900, fontSize: 70, marginTop: 80 }}>$1,850</div></div>}
      <SelloTinta texto={texto} color={c} t0={1.2} tam={150} x={540} y={900} rot={-15} />
      <AbsoluteFill style={{ background: c, opacity: interpolate(s, [1.2, 1.32, 1.5], [0, 0.25, 0], cl), mixBlendMode: "screen" }} />
    </AbsoluteFill>;
  };

/* ============================== 9. clientes y efectivo ============================== */
/** avatares (rejilla de clientes que se llena + contador) · billetes (fajo que crece). */
export const Clientes: React.FC<{ tema: Tema; variante?: "avatares" | "billetes"; total?: number; texto?: string; monto?: number }> =
  ({ tema, variante = "avatares", total = 127, texto = "negocios ya lo usan", monto = 50000 }) => {
    const { s } = useT(); const p = piel(tema); const B = blancoDe(tema);
    if (variante === "billetes") {
      const n = 22; const caidos = Math.min(n, Math.max(0, Math.floor((s - 0.3) / 0.1)));
      return <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS, perspective: 1600 }}>
        <div style={{ marginTop: 260, fontSize: 40, fontWeight: 700, color: p.suave, letterSpacing: "0.14em" }}>EN UN MES</div>
        <div style={{ fontSize: 160, fontWeight: 900, color: B, letterSpacing: "-0.04em" }}>{dinero(monto * caidos / n)}</div>
        {Array.from({ length: n }, (_, i) => { const t = 0.3 + i * 0.1; const d = s - t; if (d < 0) return null; const c = Math.min(1, d / 0.3);
          const y = 1420 - i * 22; const yy = -200 + (y + 200) * Easing.in(Easing.quad)(c); const r = (random(`b${i}`) - 0.5) * 14;
          return <div key={i} style={{ position: "absolute", left: 190 + (random(`x${i}`) - 0.5) * 40, top: yy, width: 700, height: 300, transform: `rotateX(66deg) rotateZ(${r + (1 - c) * 40}deg)`,
            background: `linear-gradient(135deg, ${tema.acento}, ${tema.acento2})`, borderRadius: 14, border: `6px solid ${tema.fondo}`, boxShadow: "0 10px 20px rgba(0,0,0,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 200, height: 200, borderRadius: "50%", border: `8px solid ${sobreAcento(tema)}55`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 130, fontWeight: 900, color: `${sobreAcento(tema)}AA` }}>$</div></div>; })}
      </AbsoluteFill>;
    }
    const cols = 9, filas = 11, N = cols * filas; const pr = interpolate(s, [0.2, 2.4], [0, 1], cl); const on = Math.floor(pr * N);
    const nombres = ["Ana", "Luis", "Mar", "José", "Paty", "Raúl", "Sofi", "Toño", "Lupe", "Beto", "Caro", "Dani", "Eli", "Fer", "Gaby", "Hugo"];
    return <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 50, top: 180, width: 980, display: "flex", flexWrap: "wrap", gap: 14 }}>
        {Array.from({ length: N }, (_, i) => { const orden = Math.floor(random(`o${i}`) * N); const vis = orden < on; const o = vis ? 1 : 0.12;
          return <div key={i} style={{ width: 96, height: 96, borderRadius: 48, background: vis ? `hsl(${(i * 47) % 360} 55% ${tema.claro ? 72 : 42}%)` : p.linea, opacity: o,
            color: "#fff", fontWeight: 800, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${vis ? 1 : 0.8})` }}>{vis ? nombres[i % nombres.length].slice(0, 2) : ""}</div>; })}
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(transparent 35%, ${tema.fondo}F2 62%)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center" }}>
        <div style={{ fontSize: 200, fontWeight: 900, color: tema.acento, letterSpacing: "-0.04em", lineHeight: 1, textShadow: `0 0 60px ${tema.acento}55` }}>+{Math.round(total * pr)}</div>
        <div style={{ fontSize: 50, fontWeight: 800, color: B, marginTop: 10 }}>{texto}</div></div>
    </AbsoluteFill>;
  };
