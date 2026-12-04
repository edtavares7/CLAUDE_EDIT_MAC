/* ARSENAL · layouts completos: estilo Apple (tutorial por pasos), sándwich con número gigante,
   lista con contador, carrusel de muestras, alejar y revelar, persona en tarjeta. */
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Clip, Cuadricula, MONO, Medios, SANS, SERIF, Tema, Toma, cl, rnd, sal, suave, useT } from "./base";
import { Garabato } from "./interfaz";

type P = { tema: Tema; m?: Medios; desde?: number };

/* ---------- piezas del estilo Apple ---------- */
export const PastillaPaso: React.FC<{ n: number; de: number; tema: Tema }> = ({ n, de, tema }) => (
  <span style={{ background: tema.acento, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: "0.08em",
    padding: "8px 18px", borderRadius: 99 }}>PASO {n} DE {de}</span>
);
export const BarraChat: React.FC<{ texto: string; tema: Tema; inicio?: number; cps?: number }> = ({ texto, tema, inicio = 0, cps = 1.2 }) => {
  const { fr } = useT();
  const n = Math.max(0, Math.floor((fr - inicio) * cps));
  const cursor = Math.floor(fr / 8) % 2 === 0;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, background: tema.claro ? "#fff" : "#161a20", borderRadius: 40, padding: "18px 20px 18px 26px",
      boxShadow: `0 16px 40px rgba(0,0,0,${tema.claro ? 0.08 : 0.4})`, border: `1px solid ${tema.borde}`, width: 860 }}>
      <div style={{ width: 52, height: 52, borderRadius: 99, background: tema.claro ? "#E5E5EA" : "#2a2f37" }} />
      <div style={{ flex: 1, fontFamily: SANS, fontSize: 34, color: tema.texto, whiteSpace: "nowrap", overflow: "hidden" }}>
        {texto.slice(0, n)}<span style={{ opacity: cursor ? 1 : 0, color: tema.acento }}>|</span></div>
      <div style={{ width: 62, height: 62, borderRadius: 99, background: tema.acento, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 34, fontWeight: 900 }}>↑</div>
    </div>
  );
};
export const TarjetaArchivo: React.FC<{ nombre: string; filas: { k: string; v: React.ReactNode }[]; tema: Tema; inicio?: number }> = ({ nombre, filas, tema, inicio = 0 }) => {
  const { fr } = useT();
  return (
    <div style={{ background: tema.claro ? "#fff" : "#12161c", borderRadius: 34, padding: "30px 34px", width: 860, border: `1px solid ${tema.borde}`,
      boxShadow: `0 24px 60px rgba(0,0,0,${tema.claro ? 0.1 : 0.5})`, fontFamily: SANS, color: tema.texto }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 66, borderRadius: 10, background: tema.acento, color: "#fff", fontFamily: MONO, fontSize: 18, display: "flex", alignItems: "flex-end",
          justifyContent: "center", paddingBottom: 6 }}>.md</div>
        <div><div style={{ fontWeight: 800, fontSize: 34 }}>{nombre}</div><div style={{ fontSize: 22, color: tema.suave }}>tu estilo, escrito en un archivo</div></div>
      </div>
      {filas.map((f, i) => {
        const e = suave(fr, inicio + i * 12, inicio + i * 12 + 10);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", borderTop: `1px solid ${tema.borde}`, marginTop: 22, paddingTop: 22, minHeight: 70 }}>
            <div style={{ width: 230, fontSize: 28, color: tema.suave }}>{f.k}</div>
            <div style={{ flex: 1, opacity: e, transform: `translateX(${(1 - e) * 30}px)` }}>{f.v}</div>
          </div>
        );
      })}
    </div>
  );
};
export const MuroIconos: React.FC<{ tema: Tema; datos?: string[] }> = ({ tema, datos = ["12.480", "+38 %", "✓", "3", "LIVE", "$250", "24/7", "IA", "⚡", "5 min", "98 %", "+1"] }) => {
  const { fr } = useT();
  return (
    <div style={{ position: "absolute", left: -120, top: -60, width: 1320, height: 900, transform: "perspective(1400px) rotateX(28deg) rotateZ(-10deg)",
      display: "flex", flexWrap: "wrap", gap: 26, filter: "blur(0.6px)" }}>
      {Array.from({ length: 30 }).map((_, i) => {
        const e = sal(fr, (i % 10) * 1.5, (i % 10) * 1.5 + 12, 1.6);
        return (
          <div key={i} style={{ width: 190, height: 190, borderRadius: 46, background: tema.claro ? "#fff" : "#151a21", transform: `scale(${e})`,
            boxShadow: `0 18px 30px rgba(0,0,0,${tema.claro ? 0.08 : 0.4})`, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: SANS, fontWeight: 900, fontSize: 44, color: i % 4 === 0 ? tema.acento : tema.texto }}>{datos[i % datos.length]}</div>
        );
      })}
    </div>
  );
};
export const PersonaTarjeta: React.FC<P & { x?: number; y?: number; w?: number; h?: number; radio?: number; entra?: number }> = ({
  tema, m, desde = 0, x = 230, y = 1000, w = 620, h = 820, radio = 48, entra = 0,
}) => {
  const { fr } = useT();
  const e = sal(fr, entra, entra + 14, 1.2);
  return (
    <div style={{ position: "absolute", left: x, top: y + (1 - e) * 200, width: w, height: h, borderRadius: radio, overflow: "hidden", opacity: e,
      boxShadow: `0 30px 70px rgba(0,0,0,${tema.claro ? 0.18 : 0.6})`, border: tema.claro ? "none" : `2px solid ${tema.borde}` }}>
      <Toma m={m} desde={desde} />
    </div>
  );
};

/* ============ ESTILO APPLE · tutorial por pasos (claro u oscuro) ============ */
export const EscenaApple: React.FC<P & { variante?: "gancho" | "chat" | "archivo"; titulo?: string; resaltar?: string }> = ({
  tema, m, desde = 0, variante = "gancho", titulo = "copia cualquier estilo", resaltar = "con IA",
}) => {
  const { fr } = useT();
  const e = sal(fr, 0, 12);
  let arriba: React.ReactNode;
  if (variante === "gancho") {
    arriba = (
      <>
        <div style={{ position: "absolute", left: 0, right: 0, top: -260 }}><MuroIconos tema={tema} /></div>
        <AbsoluteFill style={{ background: `linear-gradient(${tema.fondo}00 12%, ${tema.fondo}ee 30%, ${tema.fondo} 40%)` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 84, color: tema.texto,
          lineHeight: 1.05, transform: `scale(${0.9 + 0.1 * e})`, opacity: e }}>
          {titulo}<br /><span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: tema.acento, fontSize: 96 }}>{resaltar}</span></div>
        <Garabato tipo="circulo" x={390} y={640} w={300} h={130} color={tema.alerta} grosor={9} inicio={10} />
      </>
    );
  } else if (variante === "chat") {
    arriba = (
      <div style={{ position: "absolute", left: 0, right: 0, top: 180, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, opacity: e }}>
        <PastillaPaso n={1} de={4} tema={tema} />
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, color: tema.texto, textAlign: "center" }}>Busca videos que te gusten</div>
        <BarraChat texto="edita este video con mi estilo" tema={tema} inicio={8} />
      </div>
    );
  } else {
    const puntos = ["#0A84FF", "#111114", "#FF6B2C", "#34C759", "#AF52DE"];
    arriba = (
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: e }}>
        <PastillaPaso n={2} de={4} tema={tema} />
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 62, color: tema.texto }}>Que saque el estilo</div>
        <TarjetaArchivo nombre="mi-estilo.md" tema={tema} inicio={6} filas={[
          { k: "Colores", v: <div style={{ display: "flex", gap: 14 }}>{puntos.map((c, i) => <div key={i} style={{ width: 44, height: 44, borderRadius: 99, background: c,
            transform: `scale(${sal(fr, 8 + i * 3, 16 + i * 3, 2)})` }} />)}</div> },
          { k: "Letra", v: <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 60 }}>Aa</span> },
          { k: "Movimiento", v: <div style={{ height: 10, width: `${suave(fr, 30, 60) * 100}%`, borderRadius: 99, background: tema.acento }} /> },
        ]} />
      </div>
    );
  }
  return (
    <AbsoluteFill>
      <Cuadricula tema={tema} />
      {arriba}
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 40, color: tema.texto }}>
        {variante === "gancho" ? "en 4 simples pasos" : variante === "chat" ? "uno" : "qué colores usan"}</div>
      <PersonaTarjeta tema={tema} m={m} desde={desde} y={1030} h={800} x={240} w={600} entra={4} />
    </AbsoluteFill>
  );
};

/* ============ SÁNDWICH (franja de video al centro) + NÚMERO GIGANTE ============ */
export const Sandwich: React.FC<P & { titulo?: string; resaltar?: string; numero?: string; palabra?: string; variante?: "titulo" | "numero" | "antes" }> = ({
  tema, m, desde = 0, titulo = "esto es un gancho visual", resaltar = "con IA", numero = "0", palabra = "editores", variante = "titulo",
}) => {
  const { fr } = useT();
  const e = sal(fr, 0, 12, 1.6);
  const fy = 560, fh = 800;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${tema.fondo} 0%, ${tema.fondo2} 55%, ${tema.fondo} 100%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: fy, height: fh, overflow: "hidden", boxShadow: "0 0 60px rgba(0,0,0,0.5)" }}>
        <Toma m={m} desde={desde} style={{ objectPosition: "50% 35%", filter: variante === "antes" ? "saturate(0.6) brightness(0.9)" : undefined }} />
        <div style={{ position: "absolute", left: 22, top: 22, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#fff", background: "rgba(0,0,0,0.6)",
          padding: "6px 14px", borderRadius: 8 }}>{variante === "antes" ? "● CRUDO" : "● EDITADO"}</div>
      </div>
      {variante === "numero" ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontFamily: SANS, transform: `scale(${e})` }}>
          <span style={{ fontWeight: 900, fontSize: 330, color: tema.acento, lineHeight: 1 }}>{numero}</span>
          <span style={{ fontWeight: 700, fontSize: 70, color: tema.texto, marginLeft: 20 }}>{palabra}</span>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 60, right: 60, top: 250, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 70, color: tema.texto,
          lineHeight: 1.1, opacity: e }}>{titulo} <span style={{ color: tema.acento }}>{resaltar}</span></div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: fy + fh + 150, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 56, color: tema.texto }}>
        {variante === "numero" ? <><span style={{ color: tema.acento, fontSize: 90, fontWeight: 900 }}>0</span> horas editando</> : variante === "antes" ? "me grabé solo hablando" : "y esto también"}</div>
    </AbsoluteFill>
  );
};

/* ============ LISTA CON CONTADOR (catálogo narrado) ============ */
export const ListaContador: React.FC<P & { items?: string[]; variante?: "columnas" | "ruleta" }> = ({
  tema, m, desde = 0, variante = "columnas",
  items = ["Órbita", "Muro de videos", "Mundo interfaz", "Rompe el marco", "Zoom digital", "Teléfono flotante", "Checklist", "Muro de titulares",
    "Corte con zoom", "Gráfica que crece", "Alejar y revelar", "Fondo nuevo", "Recorte de papel", "Garabato vivo", "Holograma", "Portada de revista", "Letras de vidrio"],
}) => {
  const { fr } = useT();
  const activo = Math.min(items.length - 1, Math.floor(fr / 7));
  const tarjeta = (
    <div style={{ position: "absolute", right: 50, top: 1020, width: 430, height: 620, borderRadius: 34, overflow: "hidden", background: "#fff",
      boxShadow: "0 30px 60px rgba(0,0,0,0.5)", transform: `scale(${0.9 + 0.1 * sal(fr % 7, 0, 5)})` }}>
      <Clip m={m} i={activo} />
      <div style={{ position: "absolute", left: 18, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 28, background: "#111", color: "#fff", padding: "6px 14px", borderRadius: 10 }}>
        {String(activo + 1).padStart(2, "0")}/{items.length}</div>
    </div>
  );
  if (variante === "ruleta") {
    return (
      <AbsoluteFill>
        <Toma m={m} desde={desde} style={{ filter: "brightness(0.7)" }} />
        {items.map((it, i) => {
          const d = i - fr / 7;
          if (Math.abs(d) > 3.5) return null;
          return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 560 + d * 110, textAlign: "center", fontFamily: SANS, fontWeight: 900,
            fontSize: 84 - Math.abs(d) * 14, color: Math.abs(d) < 0.5 ? tema.acento : "#fff", opacity: 1 - Math.abs(d) / 3.5 }}>{it}</div>;
        })}
        {tarjeta}
      </AbsoluteFill>
    );
  }
  const mitad = Math.ceil(items.length / 2);
  return (
    <AbsoluteFill>
      <Toma m={m} desde={desde} />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,0.55), transparent 45%)" }} />
      {items.map((it, i) => {
        const col = i < mitad ? 0 : 1, fila = i % mitad;
        const color = i === activo ? "#FFD400" : i < activo ? "#fff" : "rgba(255,255,255,0.45)";
        return <div key={i} style={{ position: "absolute", left: 60 + col * 470, top: 110 + fila * 52, fontFamily: SANS, fontWeight: i === activo ? 800 : 600,
          fontSize: 36, color, transform: i === activo ? "translateX(10px)" : undefined }}>{String(i + 1).padStart(2, "0")} {it}</div>;
      })}
      {tarjeta}
    </AbsoluteFill>
  );
};

/* ============ CARRUSEL DE MUESTRAS (showreel: filas de videos que se deslizan) ============ */
export const CarruselMuestras: React.FC<P & { variante?: "filas" | "telefono" }> = ({ tema, m, variante = "filas" }) => {
  const { fr } = useT();
  const filas = (
    <AbsoluteFill style={{ transform: "perspective(1600px) rotateY(-16deg) rotateX(6deg) scale(1.15)" }}>
      {[0, 1, 2, 3].map((f) => (
        <div key={f} style={{ position: "absolute", top: 120 + f * 430, left: (f % 2 ? -1 : 1) * fr * 3 - 500 - f * 90, display: "flex", gap: 18 }}>
          {Array.from({ length: 9 }).map((_, k) => (
            <div key={k} style={{ width: 230, height: 400, borderRadius: 26, overflow: "hidden", flexShrink: 0, boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}>
              <Clip m={m} i={(f * 5 + k) % 18} /></div>))}
        </div>
      ))}
    </AbsoluteFill>
  );
  if (variante === "telefono") {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${tema.acento}22, ${tema.fondo} 70%)` }}>
        <div style={{ position: "absolute", left: 150, top: 230, width: 780, height: 1460, borderRadius: 110, background: "#0b0d10", padding: 26,
          boxShadow: `0 60px 120px rgba(0,0,0,0.6), 0 0 0 2px #2a2f36` }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 88, overflow: "hidden", position: "relative", background: tema.fondo2 }}>
            <div style={{ position: "absolute", inset: 0, transform: "scale(0.62)", transformOrigin: "50% 30%" }}>{filas}</div>
            <div style={{ position: "absolute", left: 40, right: 40, bottom: 60, height: 520, borderRadius: 40, overflow: "hidden", border: `3px solid ${tema.acento}` }}>
              <Toma m={m} /></div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ background: tema.fondo }}>{filas}<AbsoluteFill style={{ background: `radial-gradient(ellipse, transparent 40%, ${tema.fondo} 95%)` }} /></AbsoluteFill>;
};

/* ============ ALEJAR Y REVELAR (de cara completa a tarjeta dentro de una interfaz) ============ */
export const AlejarRevelar: React.FC<P & { variante?: "tarjeta" | "monitor" }> = ({ tema, m, desde = 0, variante = "tarjeta" }) => {
  const { fr } = useT();
  const p = interpolate(fr, [12, 40], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const w = interpolate(p, [0, 1], [1080, variante === "monitor" ? 860 : 640]);
  const h = interpolate(p, [0, 1], [1920, variante === "monitor" ? 520 : 900]);
  const x = (1080 - w) / 2, y = interpolate(p, [0, 1], [0, variante === "monitor" ? 600 : 700]);
  return (
    <AbsoluteFill>
      <Cuadricula tema={tema} />
      <div style={{ position: "absolute", left: 80, top: 230, fontFamily: SANS, fontWeight: 900, fontSize: 86, color: tema.texto, opacity: p, lineHeight: 1.05 }}>
        mientras yo grabo,<br /><span style={{ color: tema.acento }}>el sistema edita</span></div>
      {variante === "monitor" && <div style={{ position: "absolute", left: x - 30, top: y - 30, width: w + 60, height: h + 110, borderRadius: 36, background: "#0e1116",
        opacity: p, boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }} />}
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 50 * p, overflow: "hidden" }}>
        <Toma m={m} desde={desde} style={{ transform: `scale(${1.5 - 0.5 * p})` }} />
      </div>
      {[0, 1, 2].map((k) => {
        const e = sal(fr, 40 + k * 6, 52 + k * 6);
        return <div key={k} style={{ position: "absolute", left: [70, 760, 120][k], top: [1650, 1600, 560][k] + (variante === "monitor" ? 0 : -20),
          background: tema.tarjeta, border: `1.5px solid ${tema.borde}`, borderRadius: 24, padding: "16px 22px", fontFamily: MONO, fontSize: 26,
          color: tema.acento, transform: `scale(${e})` }}>{["✂ cortes", "Aa subtítulos", "✦ gráficos"][k]}</div>;
      })}
    </AbsoluteFill>
  );
};

export const _usarL = { rnd };
