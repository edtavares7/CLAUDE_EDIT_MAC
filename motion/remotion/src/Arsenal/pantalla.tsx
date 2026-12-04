/* ARSENAL · PANTALLA Y DEMO — enseñar software sin que se vea aburrido.
   Pantallas simuladas (terminal, chat con IA, hoja, navegador, flujo, código, formulario, CRM, mensajes)
   + efectos que sirven también sobre una grabación de pantalla REAL (cursor, zoom que sigue, foco, 3D, cámara).
   Todo recibe `tema` (sin marca fija). Tiempos en segundos desde el inicio de la secuencia. */
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { MONO, Medios, Persona, SANS, Tema, Toma, cl, sal, suave, useT } from "./base";

/* ============================== utilidades ============================== */
export const piel = (t: Tema) => t.claro
  ? { fondo: "#FFFFFF", panel: "#F4F5F8", linea: "rgba(0,0,0,0.08)", texto: "#111114", suave: "#6E6E73", barra: "#ECEDF1", term: "#FBFBFD" }
  : { fondo: "#0B1016", panel: "#121A24", linea: "rgba(255,255,255,0.08)", texto: "#E8EDF3", suave: "#7C8796", barra: "#0F151D", term: "#06090D" };
export const sobreAcento = (t: Tema) => (t.claro ? "#FFFFFF" : "#05070A");
export const escribe = (txt: string, s: number, t0: number, cps = 28) => txt.slice(0, Math.max(0, Math.floor((s - t0) * cps)));
const ap = (s: number, t: number, d = 0.25) => interpolate(s, [t, t + d], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
export const dinero = (n: number) => "$" + Math.round(n).toLocaleString("es-MX");

export const Caret: React.FC<{ color: string }> = ({ color }) => {
  const { fr } = useT();
  return <span style={{ display: "inline-block", width: "0.5em", height: "1.05em", background: color, opacity: Math.floor(fr / 15) % 2 ? 0 : 1, verticalAlign: "-0.18em", marginLeft: 3 }} />;
};
const Giro: React.FC<{ color: string; tam?: number }> = ({ color, tam = 26 }) => {
  const { fr } = useT();
  return <span style={{ display: "inline-block", width: tam, height: tam, borderRadius: "50%", border: `4px solid ${color}33`, borderTopColor: color,
    transform: `rotate(${fr * 18}deg)`, verticalAlign: "-0.12em", marginRight: 14 }} />;
};

/** Clave de cámara o cursor: en el segundo t, ir al punto (x,y) con acercamiento z (1 = ajustado a lo ancho). */
export type Clave = { t: number; x: number; y: number; z?: number };
export const enClaves = (s: number, k: Clave[]) => {
  const z = (c: Clave) => c.z ?? 1;
  if (s <= k[0].t) return { x: k[0].x, y: k[0].y, z: z(k[0]) };
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i], b = k[i + 1];
    if (s <= b.t) {
      const p = Easing.inOut(Easing.cubic)((s - a.t) / Math.max(0.001, b.t - a.t));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: z(a) + (z(b) - z(a)) * p };
    }
  }
  const u = k[k.length - 1];
  return { x: u.x, y: u.y, z: z(u) };
};

/* ============================== marco de ventana ============================== */
export const Ventana: React.FC<{ tema: Tema; titulo?: string; url?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties }> =
  ({ tema, titulo, url, children, style }) => {
    const p = piel(tema);
    return (
      <div style={{ position: "absolute", borderRadius: 26, overflow: "hidden", background: p.fondo, display: "flex", flexDirection: "column",
        border: `1px solid ${tema.claro ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.12)"}`,
        boxShadow: tema.claro ? "0 40px 90px rgba(20,30,60,0.22)" : `0 40px 110px rgba(0,0,0,0.75), 0 0 60px ${tema.acento}18`, ...style }}>
        <div style={{ height: 64, flexShrink: 0, background: p.barra, borderBottom: `1px solid ${p.linea}`, display: "flex", alignItems: "center", padding: "0 24px", gap: 12 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}
          {url !== undefined
            ? <div style={{ flex: 1, marginLeft: 18, height: 42, borderRadius: 12, background: p.panel, display: "flex", alignItems: "center", padding: "0 18px",
                fontFamily: SANS, fontSize: 24, color: p.texto, gap: 10 }}><span style={{ color: p.suave }}>🔒</span>{url}</div>
            : <div style={{ flex: 1, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 24, color: p.suave, marginRight: 80 }}>{titulo}</div>}
        </div>
        <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>{children}</div>
      </div>
    );
  };

/* ============================== pantallas simuladas ============================== */
export type LineaTerm = { t: number; tipo: "cmd" | "out" | "ok" | "spin" | "ia"; txt: string };
/** Terminal que se escribe sola: comandos tecleados, salida, ✓ y "pensando…". */
export const AppTerminal: React.FC<{ tema: Tema; lineas: LineaTerm[]; tam?: number; max?: number }> = ({ tema, lineas, tam = 30, max = 16 }) => {
  const { s } = useT(); const p = piel(tema);
  const vis = lineas.map((l, i) => ({ l, i })).filter(({ l }) => s >= l.t).slice(-max);
  return (
    <div style={{ position: "absolute", inset: 0, padding: "30px 34px", fontFamily: MONO, fontSize: tam, lineHeight: 1.6, color: p.texto, background: p.term }}>
      {vis.map(({ l, i }) => {
        const sig = lineas[i + 1]; const activa = !sig || s < sig.t; const o = ap(s, l.t, 0.15);
        if (l.tipo === "cmd") return <div key={i}><span style={{ color: tema.acento, fontWeight: 700 }}>❯ </span>{escribe(l.txt, s, l.t, 24)}{activa && <Caret color={tema.acento} />}</div>;
        if (l.tipo === "spin") return <div key={i} style={{ opacity: o, color: p.suave }}>{activa ? <Giro color={tema.acento} /> : <span style={{ color: tema.acento, marginRight: 14 }}>✓</span>}{l.txt}</div>;
        if (l.tipo === "ok") return <div key={i} style={{ opacity: o, transform: `translateX(${(1 - o) * 20}px)` }}><span style={{ color: tema.acento, fontWeight: 700, marginRight: 14 }}>✓</span>{l.txt}</div>;
        if (l.tipo === "ia") return <div key={i}><span style={{ color: tema.acento2, marginRight: 14 }}>●</span>{escribe(l.txt, s, l.t, 70)}</div>;
        return <div key={i} style={{ opacity: o, color: p.suave }}>{l.txt}</div>;
      })}
    </div>
  );
};

/** Chat con IA: se escribe la pregunta, se envía, "pensando" y la respuesta llega palabra por palabra. `extra` aparece al final. */
export const AppChat: React.FC<{ tema: Tema; pregunta: string; respuesta: string; t0?: number; extra?: React.ReactNode; tam?: number; nombre?: string }> =
  ({ tema, pregunta, respuesta, t0 = 0.2, extra, tam = 34, nombre = "Asistente IA" }) => {
    const { s } = useT(); const p = piel(tema);
    const tEnvio = t0 + pregunta.length / 34 + 0.2, tResp = tEnvio + 0.5;
    const palabras = respuesta.split(" "); const nPal = Math.max(0, Math.floor((s - tResp) * 20));
    const tFin = tResp + palabras.length / 20;
    const enviado = s >= tEnvio;
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", fontFamily: SANS, background: p.fondo }}>
        <div style={{ padding: "22px 30px", borderBottom: `1px solid ${p.linea}`, display: "flex", alignItems: "center", gap: 14, fontWeight: 800, fontSize: 28, color: p.texto }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: tema.acento, boxShadow: `0 0 14px ${tema.acento}` }} />{nombre}
        </div>
        <div style={{ flex: 1, padding: "30px 34px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 26 }}>
          {enviado && <div style={{ alignSelf: "flex-end", maxWidth: "82%", background: tema.acento, color: sobreAcento(tema), fontSize: tam, fontWeight: 600,
            padding: "20px 26px", borderRadius: "28px 28px 8px 28px", opacity: ap(s, tEnvio, 0.2), transform: `translateY(${(1 - ap(s, tEnvio, 0.25)) * 30}px)` }}>{pregunta}</div>}
          {s >= tEnvio + 0.15 && <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
            <div style={{ width: 54, height: 54, flexShrink: 0, borderRadius: 16, background: `${tema.acento}22`, border: `1px solid ${tema.borde}`, color: tema.acento,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>✦</div>
            <div style={{ fontSize: tam, color: p.texto, lineHeight: 1.4, paddingTop: 6, flex: 1 }}>
              {s < tResp ? <span style={{ color: p.suave }}><Giro color={tema.acento} tam={24} />Pensando…</span>
                : <>{palabras.slice(0, nPal).join(" ")}{s < tFin && <Caret color={tema.acento} />}</>}
              {extra && s >= tFin && <div style={{ marginTop: 22, opacity: ap(s, tFin, 0.3), transform: `scale(${0.9 + 0.1 * sal(s * 30, tFin * 30, tFin * 30 + 10)})`, transformOrigin: "0 0" }}>{extra}</div>}
            </div>
          </div>}
        </div>
        <div style={{ margin: "0 26px 26px", padding: "20px 24px", borderRadius: 22, border: `1px solid ${enviado ? p.linea : tema.borde}`, background: p.panel,
          fontSize: 30, color: enviado ? p.suave : p.texto, display: "flex", alignItems: "center", minHeight: 40 }}>
          <div style={{ flex: 1 }}>{enviado ? "Escribe un mensaje…" : <>{escribe(pregunta, s, t0, 34)}<Caret color={tema.acento} /></>}</div>
          <div style={{ width: 52, height: 52, borderRadius: 26, background: enviado || s > tEnvio - 0.3 ? tema.acento : p.linea, color: sobreAcento(tema),
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 900 }}>↑</div>
        </div>
      </div>
    );
  };

/** Tarjeta de resultado (cotización, recibo) para poner dentro de un chat o sola. */
export const TarjetaCotizacion: React.FC<{ tema: Tema; folio?: string; concepto: string; total: string; boton?: string }> = ({ tema, folio = "#0142", concepto, total, boton = "Enviar al cliente" }) => {
  const p = piel(tema);
  return (
    <div style={{ background: p.panel, border: `1px solid ${tema.borde}`, borderRadius: 22, padding: "22px 26px", fontFamily: SANS, maxWidth: 640 }}>
      <div style={{ fontFamily: MONO, fontSize: 22, color: p.suave, letterSpacing: "0.08em" }}>COTIZACIÓN {folio}</div>
      <div style={{ fontSize: 30, color: p.texto, fontWeight: 600, marginTop: 8 }}>{concepto}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
        <div style={{ fontSize: 46, fontWeight: 900, color: p.texto }}>{total}</div>
        <div style={{ background: tema.acento, color: sobreAcento(tema), fontWeight: 800, fontSize: 24, padding: "12px 20px", borderRadius: 14 }}>{boton}</div>
      </div>
    </div>
  );
};

export type FilaHoja = { c: string; p: string; m: number };
/** Hoja de cálculo que se llena sola: filas que entran con destello, estado ✓ y total que sube. */
export const AppHoja: React.FC<{ tema: Tema; filas: FilaHoja[]; t0?: number; paso?: number; estado?: string }> = ({ tema, filas, t0 = 0.3, paso = 0.38, estado = "✓ Enviada" }) => {
  const { s } = useT(); const p = piel(tema);
  const cols = [64, 300, 250, 190, 176]; const H_F = 82;
  const celda = (w: number, extra?: React.CSSProperties): React.CSSProperties => ({ width: w, flexShrink: 0, padding: "0 16px", borderRight: `1px solid ${p.linea}`,
    display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap", ...extra });
  const total = filas.reduce((a, f, i) => a + f.m * ap(s, t0 + i * paso + 0.1, 0.35), 0);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: SANS, fontSize: 27, color: p.texto, background: p.fondo }}>
      <div style={{ display: "flex", height: 56, background: p.panel, borderBottom: `1px solid ${p.linea}`, color: p.suave, fontSize: 22, fontWeight: 600 }}>
        {["", "A · Cliente", "B · Producto", "C · Monto", "D · Estado"].map((h, i) => <div key={i} style={celda(cols[i], { justifyContent: i ? "flex-start" : "center" })}>{h}</div>)}
      </div>
      {filas.map((f, i) => {
        const t = t0 + i * paso; const o = ap(s, t, 0.2); const flash = interpolate(s, [t, t + 0.6], [1, 0], cl);
        const ok = ap(s, t + 0.35, 0.2);
        return (
          <div key={i} style={{ display: "flex", height: H_F, borderBottom: `1px solid ${p.linea}`, background: `${tema.acento}${Math.round(flash * 40).toString(16).padStart(2, "0")}` }}>
            <div style={celda(cols[0], { justifyContent: "center", color: p.suave, fontSize: 22, background: p.panel })}>{i + 1}</div>
            <div style={celda(cols[1], { opacity: o, fontWeight: 600 })}>{f.c}</div>
            <div style={celda(cols[2], { opacity: o, color: p.suave })}>{f.p}</div>
            <div style={celda(cols[3], { opacity: o, fontFamily: MONO, justifyContent: "flex-end" })}>{dinero(f.m)}</div>
            <div style={celda(cols[4], { borderRight: "none" })}>{ok > 0 && <span style={{ opacity: ok, transform: `scale(${0.6 + 0.4 * ok})`, background: `${tema.acento}26`,
              color: tema.claro ? tema.acento : tema.acento2, fontWeight: 700, fontSize: 22, padding: "6px 12px", borderRadius: 10 }}>{estado}</span>}</div>
          </div>
        );
      })}
      <div style={{ display: "flex", height: 92, borderTop: `3px solid ${tema.acento}`, fontWeight: 900, fontSize: 32 }}>
        <div style={celda(cols[0] + cols[1] + cols[2], { borderRight: "none" })}>TOTAL</div>
        <div style={celda(cols[3], { fontFamily: MONO, justifyContent: "flex-end", color: tema.claro ? tema.acento : tema.acento2, borderRight: "none" })}>{dinero(total)}</div>
      </div>
    </div>
  );
};

/** Navegador: se escribe la dirección, carga con barra y esqueleto, y aparece la página. */
export const Navegador: React.FC<{ tema: Tema; url: string; titulo: string; sub?: string; boton?: string; t0?: number; style?: React.CSSProperties }> =
  ({ tema, url, titulo, sub = "Respuesta automática a cada cliente, día y noche.", boton = "Cotizar ahora", t0 = 0.2, style }) => {
    const { s } = useT(); const p = piel(tema);
    const tCarga = t0 + url.length / 26 + 0.15, tListo = tCarga + 0.6;
    const listo = s >= tListo;
    const gris = (w: number | string, h: number, mt = 0): React.CSSProperties => ({ width: w, height: h, marginTop: mt, borderRadius: 12,
      background: `linear-gradient(90deg, ${p.panel}, ${p.linea}, ${p.panel})`, backgroundSize: "200% 100%", backgroundPosition: `${(s * 200) % 200}% 0` });
    return (
      <Ventana tema={tema} style={style} url={<>{s < tCarga ? <>{escribe(url, s, t0, 26)}<Caret color={tema.acento} /></> : url}</>}>
        <div style={{ position: "absolute", left: 0, top: 0, height: 5, background: tema.acento, boxShadow: `0 0 12px ${tema.acento}`,
          width: `${interpolate(s, [tCarga, tListo], [0, 100], cl)}%`, opacity: interpolate(s, [tListo, tListo + 0.2], [1, 0], cl) }} />
        <div style={{ position: "absolute", inset: 0, padding: "70px 56px", fontFamily: SANS }}>
          {s < tCarga ? null : !listo ? <>
            <div style={gris("80%", 60)} /><div style={gris("60%", 60, 18)} /><div style={gris("90%", 30, 40)} /><div style={gris(260, 76, 40)} />
          </> : <>
            <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1.05, color: p.texto, letterSpacing: "-0.02em", opacity: ap(s, tListo), transform: `translateY(${(1 - ap(s, tListo)) * 30}px)` }}>{titulo}</div>
            <div style={{ fontSize: 30, color: p.suave, marginTop: 22, opacity: ap(s, tListo + 0.1) }}>{sub}</div>
            <div style={{ display: "inline-block", marginTop: 40, background: tema.acento, color: sobreAcento(tema), fontWeight: 800, fontSize: 32, padding: "22px 36px",
              borderRadius: 18, opacity: ap(s, tListo + 0.2), transform: `scale(${0.8 + 0.2 * ap(s, tListo + 0.2)})` }}>{boton}</div>
            <div style={{ display: "flex", gap: 20, marginTop: 60 }}>
              {["Responde", "Cotiza", "Da seguimiento"].map((t, i) => (
                <div key={t} style={{ flex: 1, height: 220, borderRadius: 20, background: p.panel, border: `1px solid ${p.linea}`, padding: 22,
                  opacity: ap(s, tListo + 0.3 + i * 0.1), transform: `translateY(${(1 - ap(s, tListo + 0.3 + i * 0.1)) * 40}px)` }}>
                  <div style={{ width: 54, height: 54, borderRadius: 14, background: `${tema.acento}26`, color: tema.acento, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{["💬", "🧾", "🔁"][i]}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: p.texto, marginTop: 20 }}>{t}</div>
                  <div style={{ ...gris("80%", 14, 14), background: p.linea }} /><div style={{ ...gris("60%", 14, 10), background: p.linea }} />
                </div>))}
            </div>
          </>}
        </div>
      </Ventana>
    );
  };

export type Nodo = { ic: string; t: string; sub?: string };
/** Flujo de automatización a pantalla completa: un pulso viaja y enciende cada paso. linea (en fila) · ramas (uno se divide en tres). */
export const Flujo: React.FC<{ tema: Tema; nodos: Nodo[]; variante?: "linea" | "ramas"; t0?: number; paso?: number; top?: number }> =
  ({ tema, nodos, variante = "linea", t0 = 0.3, paso = 0.55, top = 260 }) => {
    const { s } = useT(); const p = piel(tema);
    type Pos = { x: number; y: number; w: number; h: number; ta: number };
    let pos: Pos[]; let lazos: [number, number][];
    if (variante === "linea") {
      const sep = Math.min(250, 1150 / Math.max(1, nodos.length - 1));
      pos = nodos.map((_, i) => ({ x: 540, y: top + 70 + i * sep, w: 800, h: 150, ta: t0 + i * paso }));
      lazos = nodos.slice(1).map((_, i) => [i, i + 1]);
    } else {
      pos = [{ x: 540, y: top + 80, w: 760, h: 150, ta: t0 }, { x: 540, y: top + 420, w: 760, h: 150, ta: t0 + paso }];
      const resto = nodos.slice(2);
      resto.forEach((_, i) => pos.push({ x: 190 + i * 350, y: top + 860, w: 320, h: 250, ta: t0 + paso * 2 + i * 0.12 }));
      lazos = [[0, 1], ...resto.map((_, i) => [1, i + 2] as [number, number])];
    }
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {lazos.map(([a, b], k) => {
            const A = pos[a], B = pos[b]; const x1 = A.x, y1 = A.y + A.h / 2, x2 = B.x, y2 = B.y - B.h / 2; const my = (y1 + y2) / 2;
            const d = `M${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
            const pr = interpolate(s, [A.ta + 0.05, B.ta], [0, 1], cl);
            const L = Math.hypot(x2 - x1, y2 - y1) * 1.25;
            // pulso: punto sobre la curva (bezier cúbica)
            const u = pr, bx = (1 - u) ** 3 * x1 + 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u ** 2 * x2 + u ** 3 * x2,
              by = (1 - u) ** 3 * y1 + 3 * (1 - u) ** 2 * u * my + 3 * (1 - u) * u ** 2 * my + u ** 3 * y2;
            return <g key={k}>
              <path d={d} stroke={p.linea} strokeWidth={6} fill="none" strokeDasharray="4 14" strokeLinecap="round" />
              <path d={d} stroke={tema.acento} strokeWidth={6} fill="none" strokeDasharray={`${L * pr} ${L}`} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${tema.acento})` }} />
              {pr > 0 && pr < 1 && <circle cx={bx} cy={by} r={14} fill={tema.acento} style={{ filter: `drop-shadow(0 0 14px ${tema.acento})` }} />}
            </g>;
          })}
        </svg>
        {nodos.map((n, i) => {
          const P = pos[i]; const on = ap(s, P.ta, 0.25); const vis = ap(s, t0 - 0.3 + i * 0.06, 0.3); const chico = P.w < 400;
          return (
            <div key={i} style={{ position: "absolute", left: P.x - P.w / 2, top: P.y - P.h / 2, width: P.w, height: P.h, borderRadius: 28, boxSizing: "border-box",
              background: tema.claro ? "#fff" : p.panel, border: `2px solid ${on > 0.5 ? tema.acento : p.linea}`, opacity: 0.35 + 0.65 * vis,
              boxShadow: on > 0 ? `0 0 ${50 * on}px ${tema.acento}55, 0 20px 50px rgba(0,0,0,${tema.claro ? 0.12 : 0.5})` : `0 20px 50px rgba(0,0,0,${tema.claro ? 0.1 : 0.4})`,
              transform: `scale(${1 + 0.05 * Math.sin(Math.min(1, on) * Math.PI)})`, display: "flex", flexDirection: chico ? "column" : "row",
              alignItems: "center", justifyContent: chico ? "center" : "flex-start", gap: chico ? 14 : 26, padding: chico ? 16 : "0 32px", fontFamily: SANS, textAlign: chico ? "center" : "left" }}>
              <div style={{ width: 86, height: 86, flexShrink: 0, borderRadius: 22, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center",
                background: on > 0.5 ? tema.acento : `${tema.acento}1F`, color: on > 0.5 ? sobreAcento(tema) : tema.acento }}>{n.ic}</div>
              <div style={{ flex: chico ? undefined : 1 }}>
                <div style={{ fontSize: chico ? 30 : 38, fontWeight: 800, color: p.texto, lineHeight: 1.1 }}>{n.t}</div>
                {n.sub && <div style={{ fontSize: 24, color: p.suave, marginTop: 6 }}>{n.sub}</div>}
              </div>
              {!chico && <div style={{ fontSize: 40, color: tema.acento, opacity: on, transform: `scale(${on})` }}>✓</div>}
            </div>
          );
        })}
      </AbsoluteFill>
    );
  };

export type LineaCod = { txt: string; tipo?: "+" | "-" };
const pinta = (txt: string, t: Tema, p: ReturnType<typeof piel>) => {
  if (txt.trim().startsWith("//")) return <span style={{ color: p.suave, fontStyle: "italic" }}>{txt}</span>;
  return txt.split(/("[^"]*"?|\b(?:const|function|return|await|async|if|import|from|export|new)\b)/g).map((tok, i) =>
    tok.startsWith("\"") ? <span key={i} style={{ color: t.acento2 }}>{tok}</span>
      : /^(const|function|return|await|async|if|import|from|export|new)$/.test(tok) ? <span key={i} style={{ color: t.acento, fontWeight: 700 }}>{tok}</span>
        : <span key={i}>{tok}</span>);
};
/** Editor de código: líneas viejas (−) se marcan y se van; las nuevas (+) se escriben solas. */
export const AppCodigo: React.FC<{ tema: Tema; lineas: LineaCod[]; archivo?: string; t0?: number; cps?: number; tam?: number }> =
  ({ tema, lineas, archivo = "cotizar.js", t0 = 0.6, cps = 55, tam = 27 }) => {
    const { s } = useT(); const p = piel(tema);
    let t = t0 + 0.7; const inicio: number[] = [];
    lineas.forEach((l, i) => { if (l.tipo === "+") { inicio[i] = t; t += l.txt.length / cps + 0.08; } });
    let num = 0;
    return (
      <div style={{ position: "absolute", inset: 0, background: p.term, fontFamily: MONO, fontSize: tam, color: p.texto }}>
        <div style={{ display: "flex", height: 54, borderBottom: `1px solid ${p.linea}`, background: p.barra }}>
          <div style={{ padding: "0 26px", display: "flex", alignItems: "center", gap: 10, background: p.term, borderTop: `3px solid ${tema.acento}`, fontSize: 22, color: p.texto }}>
            <span style={{ color: tema.acento }}>◆</span>{archivo}</div>
        </div>
        <div style={{ padding: "20px 0" }}>
          {lineas.map((l, i) => {
            let h = 1, bg = "transparent", txt: React.ReactNode = pinta(l.txt, tema, p), deco = "none", marca = " ";
            if (l.tipo === "-") { const r = ap(s, t0, 0.2); bg = `rgba(255,74,94,${0.22 * r})`; deco = r > 0.5 ? "line-through" : "none"; marca = r > 0.5 ? "−" : " ";
              h = 1 - interpolate(s, [t0 + 0.45, t0 + 0.7], [0, 1], cl); }
            if (l.tipo === "+") { if (s < inicio[i]) return null; const v = escribe(l.txt, s, inicio[i], cps); txt = pinta(v, tema, p);
              bg = `${tema.acento}1C`; marca = "+"; }
            if (h <= 0.01) return null; num++;
            return (
              <div key={i} style={{ display: "flex", height: 46 * h, lineHeight: "46px", overflow: "hidden", background: bg, opacity: h }}>
                <div style={{ width: 66, textAlign: "right", paddingRight: 14, color: p.suave, fontSize: tam * 0.8 }}>{num}</div>
                <div style={{ width: 30, color: l.tipo === "+" ? tema.acento : tema.alerta, fontWeight: 700 }}>{marca}</div>
                <div style={{ whiteSpace: "pre", textDecoration: deco }}>{txt}{l.tipo === "+" && s >= inicio[i] && s < inicio[i] + l.txt.length / cps && <Caret color={tema.acento} />}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

/** Formulario que se llena solo (campo por campo, con foco) y botón que se presiona → ✓. Devuelve los tiempos con `tiemposFormulario`. */
export const tiemposFormulario = (campos: [string, string][], t0 = 0.3, cps = 30) => {
  let t = t0; const ini: number[] = [];
  campos.forEach(([, v]) => { ini.push(t); t += v.length / cps + 0.2; });
  return { ini, boton: t + 0.1 };
};
export const AppFormulario: React.FC<{ tema: Tema; titulo?: string; campos: [string, string][]; boton?: string; t0?: number; cps?: number }> =
  ({ tema, titulo = "Nueva cotización", campos, boton = "Enviar cotización", t0 = 0.3, cps = 30 }) => {
    const { s } = useT(); const p = piel(tema); const { ini, boton: tb } = tiemposFormulario(campos, t0, cps);
    const presion = interpolate(s, [tb, tb + 0.08, tb + 0.2], [1, 0.94, 1], cl); const hecho = s >= tb + 0.12;
    return (
      <div style={{ position: "absolute", inset: 0, padding: "46px 56px", fontFamily: SANS, background: p.fondo }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: p.texto, marginBottom: 34 }}>{titulo}</div>
        {campos.map(([lab, val], i) => {
          const foco = s >= ini[i] && (i === campos.length - 1 ? s < tb : s < ini[i + 1]);
          return (
            <div key={i} style={{ marginBottom: 26 }}>
              <div style={{ fontSize: 24, fontWeight: 600, color: p.suave, marginBottom: 10 }}>{lab}</div>
              <div style={{ height: 78, borderRadius: 16, border: `2px solid ${foco ? tema.acento : p.linea}`, background: p.panel, display: "flex", alignItems: "center",
                padding: "0 22px", fontSize: 30, color: p.texto, boxShadow: foco ? `0 0 0 6px ${tema.acento}2A` : "none" }}>
                {escribe(val, s, ini[i], cps)}{foco && <Caret color={tema.acento} />}</div>
            </div>
          );
        })}
        <div style={{ marginTop: 16, height: 92, borderRadius: 20, background: hecho ? (tema.claro ? "#1DB954" : tema.acento) : tema.acento, color: hecho && tema.claro ? "#fff" : sobreAcento(tema),
          display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 34, transform: `scale(${presion})` }}>{hecho ? "✓ Enviada" : boton}</div>
      </div>
    );
  };

export type TarjetaCRM = { n: string; m: string; ruta: { t: number; col: number; fila: number }[] };
/** Tablero tipo CRM: tarjetas que avanzan solas de columna (consulta → cotizado → ganado). */
export const AppCRM: React.FC<{ tema: Tema; columnas: string[]; tarjetas: TarjetaCRM[] }> = ({ tema, columnas, tarjetas }) => {
  const { s } = useT(); const p = piel(tema);
  const nC = columnas.length, pad = 22, gap = 16, ancho = (980 - pad * 2 - gap * (nC - 1)) / nC, tc = 158, top = 96;
  const lugar = (c: number, f: number) => ({ x: pad + c * (ancho + gap) + 10, y: top + f * (tc + 14) });
  const actual = (t: TarjetaCRM) => t.ruta.filter((r) => s >= r.t).slice(-1)[0] ?? t.ruta[0];
  return (
    <div style={{ position: "absolute", inset: 0, background: p.fondo, fontFamily: SANS }}>
      {columnas.map((c, i) => {
        const n = tarjetas.filter((t) => actual(t).col === i).length; const ultima = i === nC - 1;
        return <div key={i} style={{ position: "absolute", left: pad + i * (ancho + gap), top: 20, width: ancho, bottom: 20, borderRadius: 22, background: p.panel }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 18px", fontWeight: 800, fontSize: 26, color: ultima ? tema.acento : p.texto }}>
            {c}<span style={{ fontFamily: MONO, fontSize: 22, background: ultima ? tema.acento : p.linea, color: ultima ? sobreAcento(tema) : p.suave, padding: "4px 12px", borderRadius: 99 }}>{n}</span></div>
        </div>;
      })}
      {tarjetas.map((t, i) => {
        const k = t.ruta.map((r) => ({ t: r.t, ...lugar(r.col, r.fila) })); const k2: Clave[] = [];
        k.forEach((c, j) => { if (j > 0) k2.push({ t: c.t, x: k[j - 1].x, y: k[j - 1].y }); k2.push({ t: c.t + 0.45, x: c.x, y: c.y }); });
        const { x, y } = enClaves(s, k2.length ? k2 : [{ t: 0, x: k[0].x, y: k[0].y }]);
        const moviendo = k2.some((c, j) => j % 2 === 0 && s > c.t && s < c.t + 0.45) && t.ruta.length > 1;
        const gana = actual(t).col === nC - 1 && s >= (t.ruta[t.ruta.length - 1].t + 0.45);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: ancho - 20, height: tc, borderRadius: 18, boxSizing: "border-box", padding: "16px 18px",
          background: tema.claro ? "#fff" : "#18212C", border: `2px solid ${gana ? tema.acento : p.linea}`, zIndex: moviendo ? 5 : 1,
          boxShadow: moviendo ? `0 30px 60px rgba(0,0,0,0.45)` : gana ? `0 0 30px ${tema.acento}44` : "0 6px 16px rgba(0,0,0,0.15)", transform: `rotate(${moviendo ? 3 : 0}deg) scale(${moviendo ? 1.06 : 1})` }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: p.texto, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.n}</div>
          <div style={{ fontFamily: MONO, fontSize: 26, color: gana ? tema.acento : p.suave, marginTop: 12 }}>{t.m}</div>
          {gana && <div style={{ position: "absolute", right: 14, top: 14, fontSize: 28, color: tema.acento }}>✓</div>}
        </div>;
      })}
    </div>
  );
};

export type Mensaje = { t: number; de: "cliente" | "bot"; txt?: string; voz?: string; etiqueta?: string };
/** Chat de mensajería (genérico, sin logos): mensajes del cliente, nota de voz, "escribiendo…" y respuesta automática. */
export const AppMensajes: React.FC<{ tema: Tema; contacto: string; mensajes: Mensaje[]; tam?: number }> = ({ tema, contacto, mensajes, tam = 31 }) => {
  const { s, fr } = useT(); const p = piel(tema);
  const escribiendo = mensajes.some((m) => m.de === "bot" && s >= m.t - 0.7 && s < m.t);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", fontFamily: SANS, background: tema.claro ? "#EFEAE2" : "#0A0F14" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 26px", background: p.barra, borderBottom: `1px solid ${p.linea}` }}>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: `${tema.acento}33`, color: tema.acento, fontWeight: 900, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {contacto.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>
        <div><div style={{ fontWeight: 800, fontSize: 28, color: p.texto }}>{contacto}</div>
          <div style={{ fontSize: 22, color: escribiendo ? tema.acento : p.suave }}>{escribiendo ? "escribiendo…" : "en línea"}</div></div>
      </div>
      <div style={{ flex: 1, padding: "26px 26px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 16 }}>
        {mensajes.filter((m) => s >= m.t).map((m, i) => {
          const yo = m.de === "bot"; const o = ap(s, m.t, 0.2);
          return <div key={i} style={{ alignSelf: yo ? "flex-end" : "flex-start", maxWidth: "80%", opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.94 + 0.06 * o})`,
            transformOrigin: yo ? "100% 100%" : "0 100%" }}>
            <div style={{ background: yo ? tema.acento : (tema.claro ? "#fff" : "#1A232E"), color: yo ? sobreAcento(tema) : p.texto, fontSize: tam, lineHeight: 1.35,
              padding: "16px 22px", borderRadius: yo ? "24px 24px 6px 24px" : "24px 24px 24px 6px", boxShadow: "0 2px 6px rgba(0,0,0,0.12)" }}>
              {m.voz ? <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 50, height: 50, borderRadius: 25, background: yo ? sobreAcento(tema) : tema.acento, color: yo ? tema.acento : sobreAcento(tema),
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>▶</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, height: 50 }}>
                  {Array.from({ length: 26 }, (_, k) => { const act = (s - m.t) * 9 > k; return <div key={k} style={{ width: 6, borderRadius: 3,
                    height: 10 + 30 * Math.abs(Math.sin(k * 1.7 + 0.5) * Math.cos(k * 0.6)), background: act ? tema.acento : p.suave, opacity: act ? 1 : 0.6 }} />; })}
                </div>
                <div style={{ fontSize: 22, color: p.suave, marginLeft: 6 }}>{m.voz}</div>
              </div> : m.txt}
            </div>
            {m.etiqueta && <div style={{ textAlign: "right", fontSize: 20, color: p.suave, marginTop: 6 }}>⚡ {m.etiqueta}</div>}
          </div>;
        })}
        {escribiendo && <div style={{ alignSelf: "flex-end", background: `${tema.acento}33`, padding: "18px 24px", borderRadius: 22, display: "flex", gap: 8 }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ width: 14, height: 14, borderRadius: 7, background: tema.acento, transform: `translateY(${-6 * Math.max(0, Math.sin(fr * 0.35 - k * 0.9))}px)` }} />)}
        </div>}
      </div>
    </div>
  );
};

/** Cuadrícula de botones/apps grandes para demos de clic (el cursor llega y se encienden). */
export const posBoton = (i: number) => ({ x: 70 + (i % 2) * 450 + 195, y: 60 + Math.floor(i / 2) * 330 + 140 }); // centro, relativo al contenido de la ventana
export const AppBotones: React.FC<{ tema: Tema; botones: [string, string][]; activos: { i: number; t: number }[] }> = ({ tema, botones, activos }) => {
  const { s } = useT(); const p = piel(tema);
  return (
    <div style={{ position: "absolute", inset: 0, background: p.fondo, fontFamily: SANS }}>
      {botones.map(([ic, t], i) => {
        const a = activos.find((x) => x.i === i); const on = a ? ap(s, a.t, 0.2) : 0; const c = posBoton(i);
        return <div key={i} style={{ position: "absolute", left: c.x - 195, top: c.y - 140, width: 390, height: 280, borderRadius: 30, boxSizing: "border-box",
          background: on > 0.5 ? tema.acento : p.panel, border: `2px solid ${on > 0.5 ? tema.acento : p.linea}`, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 16, boxShadow: on ? `0 0 ${60 * on}px ${tema.acento}66` : "none" }}>
          <div style={{ fontSize: 76 }}>{ic}</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: on > 0.5 ? sobreAcento(tema) : p.texto }}>{t}</div>
        </div>;
      })}
    </div>
  );
};

/* ============================== efectos sobre cualquier pantalla ============================== */
/** Cursor grande con brillo y onda en cada clic. flecha (clásico) · foco (círculo de luz, estilo presentación). Coordenadas de su contenedor. */
export const Cursor: React.FC<{ tema: Tema; claves: Clave[]; clics?: number[]; variante?: "flecha" | "foco"; tam?: number; aparece?: number }> =
  ({ tema, claves, clics = [], variante = "flecha", tam = 1.7, aparece = 0 }) => {
    const { s } = useT(); const { x, y } = enClaves(s, claves);
    const presion = clics.reduce((a, c) => Math.min(a, interpolate(s, [c - 0.06, c, c + 0.16], [1, 0.8, 1], cl)), 1);
    const o = ap(s, aparece, 0.2);
    return (
      <div style={{ position: "absolute", left: x, top: y, zIndex: 50, opacity: o, pointerEvents: "none" }}>
        {clics.map((c, i) => { const d = s - c; if (d < 0 || d > 0.55) return null; const u = d / 0.55;
          return <div key={i} style={{ position: "absolute", left: -90 * tam / 1.7 * (0.3 + u), top: -90 * tam / 1.7 * (0.3 + u), width: 180 * tam / 1.7 * (0.3 + u), height: 180 * tam / 1.7 * (0.3 + u),
            borderRadius: "50%", border: `${6 * (1 - u) + 1}px solid ${tema.acento}`, opacity: 1 - u, boxShadow: `0 0 30px ${tema.acento}` }} />; })}
        {variante === "foco"
          ? <div style={{ position: "absolute", left: -55 * tam / 1.7, top: -55 * tam / 1.7, width: 110 * tam / 1.7, height: 110 * tam / 1.7, borderRadius: "50%",
              background: `${tema.acento}40`, border: `3px solid ${tema.acento}`, transform: `scale(${presion})`, boxShadow: `0 0 40px ${tema.acento}77` }} />
          : <svg width={30 * tam} height={44 * tam} viewBox="-2 -2 32 46" style={{ position: "absolute", left: -2, top: -2, transform: `scale(${presion})`, transformOrigin: "0 0",
              filter: `drop-shadow(0 6px 10px rgba(0,0,0,0.5)) drop-shadow(0 0 10px ${tema.acento}88)` }}>
              <path d="M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z" fill="#fff" stroke="#000" strokeWidth={2.2} strokeLinejoin="round" />
            </svg>}
      </div>
    );
  };

/** Cámara que sigue: acerca y se mueve sobre un contenido grande (pantalla simulada o grabación real de 1920×1080).
    z=1 = el contenido ajustado al ancho de la vista; z=2 = el doble. Nunca enseña bordes vacíos. */
export const ZoomSigue: React.FC<{ ancho: number; alto: number; claves: Clave[]; vw?: number; vh?: number; children: React.ReactNode; style?: React.CSSProperties; desenfoque?: boolean }> =
  ({ ancho, alto, claves, vw = 1080, vh = 1920, children, style, desenfoque = true }) => {
    const { s } = useT(); const fit = vw / ancho; const { x, y, z } = enClaves(s, claves); const k = z * fit;
    const ant = enClaves(s - 1 / 30, claves); const vel = Math.hypot(x - ant.x, y - ant.y) + Math.abs(z - ant.z) * 400;
    let tx = vw / 2 - x * k, ty = vh / 2 - y * k;
    tx = k * ancho >= vw ? Math.min(0, Math.max(vw - k * ancho, tx)) : (vw - k * ancho) / 2;
    ty = k * alto >= vh ? Math.min(0, Math.max(vh - k * alto, ty)) : (vh - k * alto) / 2;
    return (
      <div style={{ position: "absolute", width: vw, height: vh, overflow: "hidden", ...style }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: ancho, height: alto, transformOrigin: "0 0", transform: `translate(${tx}px,${ty}px) scale(${k})`,
          filter: desenfoque && vel > 6 ? `blur(${Math.min(3, (vel - 6) / 8)}px)` : undefined }}>{children}</div>
      </div>
    );
  };

/** Foco sobre una zona: oscurecer (todo lo demás se apaga) · recuadro (se dibuja un marco con flecha y nota). */
export const Foco: React.FC<{ tema: Tema; x: number; y: number; w: number; h: number; t0?: number; t1?: number; nota?: string; variante?: "oscurecer" | "recuadro"; radio?: number; notaAbajo?: boolean }> =
  ({ tema, x, y, w, h, t0 = 0.8, t1 = 99, nota, variante = "oscurecer", radio = 20, notaAbajo = false }) => {
    const { s } = useT(); const e = ap(s, t0, 0.35) * (1 - ap(s, t1, 0.3)); if (e <= 0) return null;
    const notaArriba = y > 260 && !notaAbajo;
    const Nota = nota ? <div style={{ position: "absolute", left: Math.max(30, Math.min(1080 - 30 - 560, x + w / 2 - 280)), width: 560, textAlign: "center",
      top: notaArriba ? y - 150 : y + h + 70, opacity: ap(s, t0 + 0.3, 0.25), transform: `translateY(${(1 - ap(s, t0 + 0.3, 0.3)) * 20}px)` }}>
      <span style={{ display: "inline-block", fontFamily: SANS, fontWeight: 900, fontSize: 40, color: sobreAcento(tema), background: tema.acento, padding: "14px 26px",
        borderRadius: 18, boxShadow: `0 10px 40px ${tema.acento}55` }}>{nota}</span></div> : null;
    if (variante === "oscurecer") {
      const sc = 1.12 - 0.12 * ap(s, t0, 0.4);
      return <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
        <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: radio, transform: `scale(${sc})`,
          boxShadow: `0 0 0 4000px rgba(0,0,0,${0.66 * e}), 0 0 40px ${tema.acento}`, border: `4px solid ${tema.acento}`, opacity: e }} />
        {Nota}
      </AbsoluteFill>;
    }
    const per = 2 * (w + h) + 40; const dib = ap(s, t0, 0.5);
    const ax = x + w / 2, ay = notaArriba ? y - 60 : y + h + 60;
    return <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={radio + 8} fill="none" stroke={tema.acento} strokeWidth={7} strokeLinecap="round"
          strokeDasharray={`${per * dib} ${per}`} style={{ filter: `drop-shadow(0 0 10px ${tema.acento})` }} transform={`rotate(-0.8 ${x + w / 2} ${y + h / 2})`} />
        {nota && <path d={notaArriba ? `M${ax + 40} ${ay - 30} Q ${ax + 70} ${ay}, ${ax + 10} ${y - 22}` : `M${ax + 40} ${ay + 30} Q ${ax + 70} ${ay}, ${ax + 10} ${y + h + 22}`}
          stroke={tema.acento} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${200 * ap(s, t0 + 0.4, 0.3)} 200`} />}
      </svg>
      {Nota}
    </AbsoluteFill>;
  };

/** Presentación 3D de ventanas: inclinada (flota en perspectiva) · pila (se van rotando al frente) · despiece (las capas se separan). */
export const Presentacion3D: React.FC<{ tema: Tema; variante?: "inclinada" | "pila" | "despiece"; capas: React.ReactNode[]; ancho?: number; alto?: number; top?: number }> =
  ({ tema, variante = "inclinada", capas, ancho = 940, alto = 1160, top = 300 }) => {
    const { s } = useT(); const left = (1080 - ancho) / 2;
    const ent = suave(s * 30, 0, 18);
    if (variante === "inclinada") {
      const ry = -18 + 7 * Math.sin(s * 0.9), rx = 10 + 3 * Math.cos(s * 0.7);
      return <AbsoluteFill style={{ perspective: 2200 }}>
        <div style={{ position: "absolute", left: 140, right: 140, top: top + alto - 40, height: 200, borderRadius: "50%", background: `radial-gradient(ellipse, ${tema.acento}40, transparent 70%)`, filter: "blur(30px)", opacity: ent }} />
        <div style={{ position: "absolute", left, top, width: ancho, height: alto, transformStyle: "preserve-3d",
          transform: `translateY(${(1 - ent) * 300}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(2deg)`, opacity: ent }}>{capas[0]}</div>
      </AbsoluteFill>;
    }
    if (variante === "pila") {
      const n = capas.length, ciclo = 1.25; const c = Math.floor(s / ciclo); const f = Easing.inOut(Easing.cubic)(Math.min(1, (s % ciclo) / 0.55)); const paso = c + f;
      return <AbsoluteFill style={{ perspective: 2400 }}>
        {capas.map((el, i) => {
          const q = (((i - paso) % n) + n) % n; // 0 = al frente
          let y = -80 * q, sc = 1 - 0.07 * q, o = 1 - 0.18 * q, z = 10 - q, extra = 0;
          if (q > n - 1) { const u = n - q; z = 20; if (u < 0.5) { extra = u * 2 * 700; o = 1 - u * 2; y = 0; sc = 1; } else { y = -80 * (n - 1); sc = 1 - 0.07 * (n - 1); o = (u - 0.5) * 2 * (1 - 0.18 * (n - 1)); z = 0; } }
          return <div key={i} style={{ position: "absolute", left, top: top + 120, width: ancho, height: alto - 160, zIndex: Math.round(z * 10), opacity: o * ent,
            transform: `translateY(${y + extra}px) scale(${sc}) rotateX(6deg)`, filter: `brightness(${1 - 0.25 * Math.min(q, n - 1)})` }}>{el}</div>;
        })}
      </AbsoluteFill>;
    }
    const ex = suave(s * 30, 18, 54);
    return <AbsoluteFill style={{ perspective: 2600 }}>
      <div style={{ position: "absolute", left, top: top + 40, width: ancho, height: alto - 120, transformStyle: "preserve-3d",
        transform: `rotateX(${36 * ex}deg) rotateZ(${-14 * ex}deg) scale(${1 - 0.18 * ex})` }}>
        {capas.map((el, i) => <div key={i} style={{ position: "absolute", inset: 0, transform: `translateZ(${i * 140 * ex}px)`, transformStyle: "preserve-3d",
          opacity: i === 0 ? 1 : ent, filter: i < capas.length - 1 && ex > 0.5 ? `drop-shadow(0 0 30px ${tema.acento}55)` : undefined }}>{el}</div>)}
      </div>
    </AbsoluteFill>;
  };

/** Tú + la pantalla: burbuja (cámara redonda en la esquina) · dividida (pantalla arriba, tú abajo) · delante (tú recortado frente a la pantalla). */
export const CamaraYPantalla: React.FC<{ tema: Tema; pantalla: React.ReactNode; variante?: "burbuja" | "dividida" | "delante"; m?: Medios; desde?: number; caraY?: number }> =
  ({ tema, pantalla, variante = "burbuja", m, desde = 0, caraY = 760 }) => {
    const { s } = useT(); const e = ap(s, 0.1, 0.4);
    if (variante === "dividida") {
      return <AbsoluteFill style={{ background: "#000" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1060, overflow: "hidden" }}>{pantalla}</div>
        <div style={{ position: "absolute", left: 0, top: 1060, width: 1080, height: 860, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -(caraY - 380), width: 1080, height: 1920 }}><Toma m={m} desde={desde} /></div></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1057, height: 6, background: tema.acento, boxShadow: `0 0 24px ${tema.acento}`, transform: `scaleX(${e})` }} />
      </AbsoluteFill>;
    }
    if (variante === "delante") {
      return <AbsoluteFill>
        {pantalla}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 55%, rgba(0,0,0,0.55))" }} />
        <div style={{ position: "absolute", left: 0, top: 560 + (1 - e) * 300, width: 1080, height: 1920, filter: `drop-shadow(0 0 30px ${tema.acento}66)` }}><Persona m={m} desde={desde} /></div>
      </AbsoluteFill>;
    }
    const D = 380, sc = 0.62;
    return <AbsoluteFill>
      {pantalla}
      <div style={{ position: "absolute", left: 50, top: 1130, width: D, height: D, borderRadius: "50%", overflow: "hidden", transform: `scale(${e})`,
        border: `6px solid ${tema.acento}`, boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${tema.acento}66` }}>
        <div style={{ position: "absolute", left: D / 2 - 540 * sc, top: D / 2 - caraY * sc, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: "0 0" }}><Toma m={m} desde={desde} /></div>
      </div>
    </AbsoluteFill>;
  };

/** Atajo de teclado gigante: teclas 3D que se presionan (Ctrl + Enter). */
export const Atajo: React.FC<{ tema: Tema; teclas: string[]; t0?: number; y?: number }> = ({ tema, teclas, t0 = 0.6, y = 1240 }) => {
  const { s } = useT(); const p = piel(tema);
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, zIndex: 45 }}>
    {teclas.map((k, i) => {
      const t = t0 + i * 0.22; const o = sal(s * 30, t * 30, t * 30 + 8, 2); const pr = interpolate(s, [t0 + teclas.length * 0.22 + 0.1, t0 + teclas.length * 0.22 + 0.2, t0 + teclas.length * 0.22 + 0.45], [0, 1, 0], cl);
      return <React.Fragment key={i}>
        {i > 0 && <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 64, color: tema.claro ? p.texto : "#fff", opacity: o }}>+</div>}
        <div style={{ minWidth: 150, height: 150, padding: "0 34px", boxSizing: "border-box", borderRadius: 30, background: tema.claro ? "#fff" : "#1B2430",
          border: `2px solid ${pr > 0.3 ? tema.acento : p.linea}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 54,
          color: pr > 0.3 ? tema.acento : p.texto, opacity: o, transform: `scale(${0.5 + 0.5 * o}) translateY(${pr * 14}px)`,
          boxShadow: `0 ${18 - pr * 14}px 0 ${tema.claro ? "#C9CDD6" : "#0A0F15"}, 0 ${30 - pr * 20}px 50px rgba(0,0,0,0.4)${pr > 0.3 ? `, 0 0 50px ${tema.acento}88` : ""}` }}>{k}</div>
      </React.Fragment>;
    })}
  </div>;
};

/** Barra de pasos arriba: "PASO 2 DE 4 · Conecta tu chat", con puntos que se van llenando. */
export const BarraPasos: React.FC<{ tema: Tema; pasos: string[]; actual: number; t0?: number; y?: number }> = ({ tema, pasos, actual, t0 = 0.2, y = 110 }) => {
  const { s } = useT(); const p = piel(tema); const e = ap(s, t0, 0.35); const avance = ap(s, t0 + 0.4, 0.6);
  return <div style={{ position: "absolute", left: 60, right: 60, top: y, zIndex: 45, opacity: e, transform: `translateY(${(1 - e) * -30}px)`, fontFamily: SANS }}>
    <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
      {pasos.map((_, i) => {
        const lleno = i < actual || (i === actual && avance > 0.5);
        return <React.Fragment key={i}>
          {i > 0 && <div style={{ flex: 1, height: 8, background: p.linea, borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", background: tema.acento, width: `${i < actual ? 100 : i === actual ? avance * 100 : 0}%` }} /></div>}
          <div style={{ width: 54, height: 54, borderRadius: 27, flexShrink: 0, background: lleno ? tema.acento : (tema.claro ? "#fff" : "#141B24"), border: `3px solid ${lleno ? tema.acento : p.linea}`,
            color: lleno ? sobreAcento(tema) : p.suave, fontWeight: 900, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: i === actual ? `0 0 ${30 * avance}px ${tema.acento}` : "none" }}>{i < actual ? "✓" : i + 1}</div>
        </React.Fragment>;
      })}
    </div>
    <div style={{ marginTop: 26, display: "flex", alignItems: "baseline", gap: 18 }}>
      <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: tema.acento, letterSpacing: "0.1em" }}>PASO {actual + 1} DE {pasos.length}</span>
      <span style={{ fontWeight: 900, fontSize: 46, color: tema.claro ? p.texto : "#fff" }}>{pasos[actual]}</span>
    </div>
  </div>;
};

/** Antes / después: a mano (lento, reloj corriendo) contra con IA (listo en segundos). */
export const AManoVsIA: React.FC<{ tema: Tema; tarea?: string; antes?: string; despues?: string }> =
  ({ tema, tarea = "Estimado cliente, le envío la cotización solicitada de", antes = "A MANO", despues = "CON IA" }) => {
    const { s } = useT(); const p = piel(tema);
    const reloj = (seg: number) => { const h = Math.floor(seg / 3600), mi = Math.floor((seg % 3600) / 60), se = Math.floor(seg % 60); return `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}:${String(se).padStart(2, "0")}`; };
    const listo = 1.5;
    const Panel: React.FC<{ y: number; ia: boolean }> = ({ y, ia }) => {
      const o = ap(s, ia ? 0.25 : 0.05, 0.3);
      const seg = ia ? Math.min(s, listo) * 2.7 : 760 + s * 420;
      return <div style={{ position: "absolute", left: 50, width: 980, top: y, height: 720, borderRadius: 30, background: p.fondo, overflow: "hidden", opacity: o,
        border: `2px solid ${ia ? tema.acento : tema.alerta}66`, boxShadow: ia && s > listo ? `0 0 60px ${tema.acento}44` : "0 20px 60px rgba(0,0,0,0.4)", fontFamily: SANS }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 30px", borderBottom: `1px solid ${p.linea}` }}>
          <span style={{ fontWeight: 900, fontSize: 34, color: ia ? sobreAcento(tema) : "#fff", background: ia ? tema.acento : tema.alerta, padding: "8px 18px", borderRadius: 12 }}>{ia ? despues : antes}</span>
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 48, color: ia ? tema.acento : tema.alerta }}>{reloj(seg)}</span>
        </div>
        <div style={{ padding: "30px 34px", fontSize: 32, lineHeight: 1.5, color: p.texto }}>
          {ia ? <>
            {["Cliente: Ferretería López", "500 etiquetas 5×5 cm · $1,850", "PDF listo · enviado por chat"].map((t, i) => (
              <div key={i} style={{ opacity: ap(s, 0.5 + i * 0.3, 0.2), display: "flex", gap: 14 }}><span style={{ color: tema.acento }}>✓</span>{t}</div>))}
            {s > listo && <div style={{ marginTop: 26, fontSize: 64, fontWeight: 900, color: tema.acento, transform: `scale(${sal(s * 30, listo * 30, listo * 30 + 10, 2)})`, transformOrigin: "0 50%" }}>Listo.</div>}
          </> : <>
            <span style={{ color: p.suave }}>{escribe(tarea, s, 0.3, 7)}</span><Caret color={tema.alerta} />
            <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
              {["precios.xlsx", "correo", "WhatsApp", "calculadora"].map((t, i) => <span key={t} style={{ fontSize: 24, color: p.suave, border: `1px solid ${p.linea}`, padding: "8px 14px",
                borderRadius: 10, transform: `rotate(${Math.sin(s * 3 + i) * 2}deg)` }}>{t}</span>)}
            </div>
          </>}
        </div>
      </div>;
    };
    return <AbsoluteFill><Panel y={190} ia={false} /><Panel y={960} ia /></AbsoluteFill>;
  };

/** Tiempo ahorrado: el tiempo de antes se tacha y aparece el nuevo, con barras y porcentaje. */
export const TiempoAhorrado: React.FC<{ tema: Tema; antes?: string; ahora?: string; por?: string; pct?: string; ratio?: number }> =
  ({ tema, antes = "2 h 15 min", ahora = "4 min", por = "por cada cotización", pct = "−97 %", ratio = 0.03 }) => {
    const { s } = useT(); const p = piel(tema); const blanco = tema.claro ? p.texto : "#fff";
    const tacha = ap(s, 0.8, 0.3), nuevo = sal(s * 30, 33, 45, 1.8), barras = ap(s, 1.6, 0.6), insignia = sal(s * 30, 75, 85, 2.2);
    return <AbsoluteFill style={{ fontFamily: SANS, alignItems: "center" }}>
      <div style={{ marginTop: 330, fontSize: 34, fontWeight: 700, color: p.suave, letterSpacing: "0.14em", opacity: ap(s, 0.1) }}>ANTES</div>
      <div style={{ position: "relative", fontSize: 150, fontWeight: 900, color: blanco, opacity: 0.4 + 0.6 * (1 - tacha * 0.6), letterSpacing: "-0.03em", transform: `scale(${0.9 + 0.1 * ap(s, 0.1, 0.3)})` }}>
        {antes}<div style={{ position: "absolute", left: -20, top: "52%", height: 16, borderRadius: 8, background: tema.alerta, width: `${tacha * 110}%`, transform: "rotate(-4deg)" }} /></div>
      <div style={{ marginTop: 50, fontSize: 34, fontWeight: 700, color: tema.acento, letterSpacing: "0.14em", opacity: nuevo }}>AHORA</div>
      <div style={{ fontSize: 230, fontWeight: 900, color: tema.acento, letterSpacing: "-0.04em", lineHeight: 1, transform: `scale(${nuevo})`, textShadow: `0 0 60px ${tema.acento}66` }}>{ahora}</div>
      <div style={{ fontSize: 38, color: p.suave, marginTop: 14, opacity: nuevo }}>{por}</div>
      <div style={{ width: 900, marginTop: 70 }}>
        {[[1, tema.alerta, antes], [ratio, tema.acento, ahora]].map(([r, c, t], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 22 }}>
            <div style={{ height: 56, flexShrink: 0, borderRadius: 14, background: c as string, width: `${Math.max(3, (r as number) * 66 * barras)}%`, boxShadow: `0 0 24px ${c as string}55` }} />
            <span style={{ fontFamily: MONO, fontSize: 30, color: p.suave, opacity: barras, whiteSpace: "nowrap" }}>{t as string}</span>
          </div>))}
      </div>
      <div style={{ position: "absolute", right: 90, top: 1330, fontWeight: 900, fontSize: 64, color: sobreAcento(tema), background: tema.acento, padding: "16px 28px", borderRadius: 24,
        transform: `rotate(-8deg) scale(${insignia})`, boxShadow: `0 20px 50px ${tema.acento}55` }}>{pct}</div>
    </AbsoluteFill>;
  };
