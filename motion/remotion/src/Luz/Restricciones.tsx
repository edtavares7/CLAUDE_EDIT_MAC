/* EJEMPLO DEL ESTILO LUZ — "La Teoría de las Restricciones" (69 s, 9:16, 30 fps).
   Voz: public/luz/restricciones_voz.wav (voz_lineas.py) · tiempos: ./restricciones.json
   Las escenas OSCURAS son donde va la toma a cámara cuando se grabe (ver ficha 07). */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, Easing } from "remotion";
import { Bookmark, RefreshCw } from "lucide-react";
import datos from "./restricciones.json";
import { BotonLuz, Cuenta, Escena, Espejismo, FondoEstudio, FondoLuz, Grad, Insignia, LETRA, LineasVelocidad, MarcoLuz, NumeroParticulas, ConTema, useTema, conAlfa, degradado, acento, vidrio,
  Tarjeta, Titular, clamp, hacerReloj, useT, LineaVoz } from "../Arsenal/luz";
import { Sonidos, MusicaConDucking, Golpe } from "../Arsenal/sonido";

const R = hacerReloj(datos.lineas as LineaVoz[]);
const { w, ini, fin } = R;
export const DUR_RESTRICCIONES = datos.total;

/* límites de escena */
const E = {
  s1: [0, fin("l02") + 0.25], s2: [fin("l02") + 0.25, ini("l05") - 0.15], s3: [ini("l05") - 0.15, ini("l07") - 0.2],
  s4: [ini("l07") - 0.2, ini("l10") - 0.2], s5: [ini("l10") - 0.2, ini("l12") - 0.2], s6: [ini("l12") - 0.2, ini("l15") - 0.2],
  s7: [ini("l15") - 0.2, ini("l21") - 0.2], s8: [ini("l21") - 0.2, ini("l22") - 0.2], s9: [ini("l22") - 0.2, datos.total],
} as const;

/* ───────── Libro (tarjeta 3D) ───────── */
const Libro: React.FC = () => {
  const t = useT(); const T = useTema();
  const t0 = ini("l04");
  const giro = interpolate(t, [t0, fin("l04") + 0.4], [-24, -8], clamp);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", perspective: 1400 }}>
    <div style={{ transform: `rotateY(${giro}deg) rotateX(4deg)`, transformStyle: "preserve-3d" }}>
      <Tarjeta t0={t0} x={0} y={0} w={460} h={640} style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 26, background: "linear-gradient(90deg, rgba(0,0,0,0.12), rgba(0,0,0,0))" }} />
        <div style={{ position: "absolute", left: 60, right: 40, top: 70, fontWeight: 500, fontSize: 30, color: T.gris, opacity: interpolate(t, [w("l04", "goldratt"), w("l04", "goldratt") + 0.3], [0, 1], clamp) }}>Eliyahu M. Goldratt</div>
        <div style={{ position: "absolute", left: 60, right: 40, top: 230, fontWeight: 800, fontSize: 118, letterSpacing: "-0.05em", color: T.tinta, lineHeight: 0.95,
          opacity: interpolate(t, [w("l04", "libro") - 0.1, w("l04", "libro") + 0.25], [0, 1], clamp) }}>La<br /><Grad>Meta.</Grad></div>
        <div style={{ position: "absolute", left: 60, top: 520, height: 6, width: interpolate(t, [w("l04", "meta"), w("l04", "meta") + 0.4], [0, 200], clamp), borderRadius: 3, backgroundImage: degradado(T.colores) }} />
      </Tarjeta>
      <Tarjeta t0={w("l04", "1984")} x={330} y={-40} w={210} borde style={{ padding: "16px 0", textAlign: "center", fontWeight: 700, fontSize: 52, color: T.tinta }}>1984</Tarjeta>
    </div>
  </div>;
};

/* ───────── Cadena de eslabones ───────── */
const Cadena: React.FC = () => {
  const t = useT(); const T = useTema();
  const t0 = w("l05", "cadena"), td = w("l06", "debil");
  const debil = 2;
  const sacude = t > td ? Math.sin(t * 70) * interpolate(t, [td, td + 0.5], [10, 0], clamp) : 0;
  return <svg width={1080} height={400} style={{ position: "absolute", left: 0, top: 900 }}>
    <defs><linearGradient id="gcad" x1="0" x2="1">{(T.dolor ?? T.colores).map((c, k, arr) => <stop key={k} offset={k / (arr.length - 1)} stopColor={c} />)}</linearGradient>
      <filter id="glowc"><feGaussianBlur stdDeviation="10" /></filter></defs>
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 95 + i * 165, lleno = i % 2 === 0;
      const h = lleno ? 130 : 46, y = 200 - h / 2, wd = 230;
      const L = 2 * (wd + h);
      const p = interpolate(t, [t0 + i * 0.1, t0 + i * 0.1 + 0.45], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      const esD = i === debil && t > td;
      const rot = esD ? interpolate(t, [td, td + 0.4], [0, -9], clamp) : 0;
      const gris = t > td && !esD;
      return <g key={i} transform={`translate(${esD ? sacude : 0} 0) rotate(${rot} ${x + wd / 2} 200)`}>
        {esD ? <rect x={x} y={y} width={wd} height={h} rx={h / 2} fill="none" stroke="url(#gcad)" strokeWidth={22} filter="url(#glowc)" opacity={0.8} /> : null}
        <rect x={x} y={y} width={wd} height={h} rx={h / 2} fill="none" stroke={esD ? "url(#gcad)" : gris ? conAlfa(T.gris, 0.45) : T.tinta} strokeWidth={lleno ? 16 : 13}
          strokeDasharray={esD ? `${L * 0.42} 34 ${L}` : L} strokeDashoffset={esD ? 0 : L * (1 - p)} strokeLinecap="round" />
      </g>;
    })}
  </svg>;
};

/* ───────── Tubería del negocio (cuello de botella) ───────── */
const ETAPAS = [
  { n: "Marketing", cap: 100, t: () => w("l07", "100"), lab: () => w("l07", "marketing") },
  { n: "Ventas", cap: 60, t: () => w("l08", "60"), lab: () => w("l08", "ventas") },
  { n: "Producción", cap: 40, t: () => w("l08", "40"), lab: () => w("l08", "produccion") },
  { n: "Cotizar", cap: 15, t: () => w("l09", "15"), lab: () => w("l09", "cotizar") },
];
const Tuberia: React.FC = () => {
  const t = useT(); const T = useTema();
  return <>{ETAPAS.map((e, i) => {
    const y = 560 + i * 235, cuello = i === 3;
    const ancho = (e.cap / 100) * 780;
    const vis = interpolate(t, [e.t() - 0.1, e.t() + 0.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const nPunt = Math.max(3, Math.round(e.cap / 8));
    const tu = w("l09", "tu");
    const fila = cuello ? Math.min(18, Math.max(0, Math.floor((t - e.t()) * 6))) : 0;
    return <Tarjeta key={i} t0={e.lab() - 0.15} x={90} y={y} w={900} h={200} borde={cuello && t > e.t()}>
      <div style={{ position: "absolute", left: 50, top: 34, fontWeight: 700, fontSize: 48, letterSpacing: "-0.03em", color: T.tinta, display: "flex", alignItems: "center", gap: 18 }}>
        {e.n}
        {cuello && t > tu ? <span style={{ fontSize: 26, fontWeight: 700, color: "#fff", backgroundImage: degradado(T.colores), padding: "6px 18px", borderRadius: 999,
          transform: `scale(${interpolate(t, [tu, tu + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) })})` }}>TÚ</span> : null}
      </div>
      <div style={{ position: "absolute", right: 50, top: 18, fontWeight: 800, fontSize: 86, letterSpacing: "-0.04em", color: T.tinta, opacity: vis }}>
        {cuello ? <Grad><Cuenta t0={e.t()} a={e.cap} /></Grad> : <Cuenta t0={e.t()} a={e.cap} />}
      </div>
      {/* tubo con flujo */}
      <div style={{ position: "absolute", left: 50, top: 140, width: 800, height: 26, borderRadius: 13, background: T.modo === "oscuro" ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)" }}>
        <div style={{ position: "absolute", left: cuello ? 800 - ancho : 0, top: 0, height: 26, width: ancho * vis, borderRadius: 13, overflow: "hidden",
          background: cuello ? undefined : conAlfa(T.colores[0], 0.16), backgroundImage: cuello ? degradado(T.colores) : undefined, boxShadow: cuello ? `0 0 24px ${conAlfa(T.colores[T.colores.length - 1], 0.6)}` : undefined }}>
          {Array.from({ length: nPunt }, (_, k) => {
            const vel = e.cap / 100;
            const fx = (((t * vel * 0.9 + k / nPunt) % 1) + 1) % 1;
            return <div key={k} style={{ position: "absolute", left: fx * ancho - 7, top: 6, width: 14, height: 14, borderRadius: 7, background: cuello ? "#fff" : T.colores[0], opacity: 0.85 }} />;
          })}
        </div>
        {cuello ? Array.from({ length: fila }, (_, k) => <div key={k} style={{ position: "absolute", left: 800 - ancho - 30 - (k % 9) * 26, top: k < 9 ? -2 : -30, width: 18, height: 18, borderRadius: 9, background: conAlfa(T.gris, 0.6) }} />) : null}
      </div>
    </Tarjeta>;
  })}</>;
};

/* ───────── Contador atorado en 15 ───────── */
const Atorado: React.FC = () => {
  const t = useT(); const T = useTema();
  const g1 = w("l12", "15"), g2 = w("l13", "15");
  const bump = (g: number) => interpolate(t, [g - 0.55, g - 0.2, g], [0, 3, 0], clamp);
  const n = 15 + Math.round(bump(g1) + bump(g2));
  const sac = (g: number) => (t > g && t < g + 0.45 ? Math.sin(t * 80) * interpolate(t, [g, g + 0.45], [12, 0], clamp) : 0);
  const sale = ini("l14") - 0.15;
  const chip = (txt: string, t0: number, desdeX: number, hasta: number) => {
    if (t < t0 || t > hasta + 0.2) return null;
    const p = interpolate(t, [t0, hasta], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const o = interpolate(t, [hasta - 0.05, hasta + 0.2], [1, 0], clamp);
    return <div style={{ position: "absolute", left: interpolate(p, [0, 1], [desdeX, 400]), top: interpolate(p, [0, 1], [640, 900]), opacity: o, transform: `scale(${1 - 0.5 * p})`,
      padding: "18px 34px", borderRadius: 999, ...vidrio(T), fontFamily: LETRA, fontWeight: 700, fontSize: 44, color: T.tinta, whiteSpace: "nowrap" }}>{txt}</div>;
  };
  return <>
    <Tarjeta t0={w("l12", "metes") - 0.2} x={240} y={760} w={600} h={430} sale={sale} borde>
      <div style={{ textAlign: "center", marginTop: 52, fontWeight: 600, fontSize: 30, letterSpacing: "0.2em", color: T.gris }}>VENTAS / SEMANA</div>
      <div style={{ textAlign: "center", fontWeight: 800, fontSize: 250, letterSpacing: "-0.05em", lineHeight: 1.05, transform: `translateX(${sac(g1) + sac(g2)}px)` }}><Grad>{n}</Grad></div>
    </Tarjeta>
    {chip("+ $ Anuncios", w("l12", "metes"), 60, g1 - 0.25)}
    {chip("+ Gente", w("l13", "contratas") - 0.1, 600, g2 - 0.25)}
    {t > g1 && t < sale + 0.25 ? <div style={{ position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", fontFamily: LETRA, fontWeight: 500, fontSize: 46, color: T.gris,
      opacity: interpolate(t, [g1, g1 + 0.3, sale, sale + 0.25], [0, 1, 1, 0], clamp) }}>{t > g2 ? "Sigue en 15." : "Nada cambia."}</div> : null}
  </>;
};

/* ───────── Cinco pasos ───────── */
const PASOS = [
  { p: "Identifica", s: "la restricción", t: () => w("l16", "identifica") },
  { p: "Exprímela", s: "ni un minuto perdido", t: () => w("l17", "exprim") },
  { p: "Subordina", s: "todo lo demás, a su ritmo", t: () => w("l18", "pon") },
  { p: "Amplíala", s: "dale más capacidad", t: () => w("l19", "ampl") },
  { p: "Repite", s: "el cuello de botella se mueve", t: () => w("l20", "vuelve") },
];
const Pasos: React.FC = () => {
  const t = useT(); const T = useTema();
  const activo = PASOS.reduce((a, p, i) => (t >= p.t() ? i : a), -1);
  return <>{PASOS.map((p, i) => {
    const t0 = p.t();
    if (t < t0 - 0.05) return null;
    const a = interpolate(t, [t0 - 0.05, t0 + 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const act = i === activo;
    const y = 560 + i * 222;
    const giro = i === 4 ? (t - t0) * 160 : 0;
    return <div key={i} style={{ position: "absolute", left: 110, top: y, display: "flex", alignItems: "center", gap: 34, fontFamily: LETRA, opacity: a,
      transform: `translateY(${(1 - a) * 40}px)`, filter: `blur(${(1 - a) * 10}px)` }}>
      <div style={{ width: 104, height: 104, borderRadius: 52, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 52,
        color: act ? "#fff" : T.tinta, background: act ? undefined : T.modo === "oscuro" ? T.fondo2 : "#fff", backgroundImage: act ? degradado(T.colores) : undefined,
        boxShadow: act ? `0 10px 40px ${conAlfa(acento(T), 0.55)}` : "0 8px 24px rgba(0,0,0,0.08)" }}>{i + 1}</div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 96, letterSpacing: "-0.045em", lineHeight: 1, color: act ? undefined : i < activo ? T.tinta : T.gris, display: "flex", alignItems: "center", whiteSpace: "nowrap" }}>
          {act ? <Grad>{p.p}.</Grad> : `${p.p}.`}
          {i === 4 && act ? <RefreshCw size={64} strokeWidth={3} color={acento(T)} style={{ marginLeft: 22, verticalAlign: "middle", transform: `rotate(${giro}deg)` }} /> : null}
        </div>
        <div style={{ fontWeight: 500, fontSize: 36, color: T.gris, marginTop: 6 }}>{p.s}</div>
      </div>
    </div>;
  })}</>;
};

/* ───────── Tachados del "No cien. No cuarenta." ───────── */
const Tachado: React.FC<{ t0: number; txt: string; x: number }> = ({ t0, txt, x }) => {
  const t = useT(); const T = useTema();
  if (t < t0 - 0.05) return null;
  const a = interpolate(t, [t0 - 0.05, t0 + 0.25], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const l = interpolate(t, [t0 + 0.2, t0 + 0.45], [0, 1], clamp);
  return <div style={{ position: "absolute", left: x, top: 1500, fontFamily: LETRA, fontWeight: 700, fontSize: 84, letterSpacing: "-0.04em", color: "rgba(255,255,255,0.55)", opacity: a, filter: `blur(${(1 - a) * 10}px)` }}>
    {txt}<div style={{ position: "absolute", left: -8, top: "52%", height: 8, width: `calc(${l * 100}% + 16px)`, borderRadius: 4, backgroundImage: degradado(T.colores) }} />
  </div>;
};

const Pulso: React.FC<{ t0: number; children: React.ReactNode }> = ({ t0, children }) => {
  const t = useT();
  const k = interpolate(t, [t0, t0 + 0.12, t0 + 0.4], [1, 1.08, 1], clamp);
  return <AbsoluteFill style={{ transform: `scale(${k})` }}>{children}</AbsoluteFill>;
};

const SONIDOS: Golpe[] = [
  [w("l02", "fisica"), "golpe_titulo", 0.5], [w("l02", "fisica"), "destello", 0.3],
  [E.s2[0], "whoosh_corto", 0.3], [ini("l04"), "pop_ui", 0.4], [w("l04", "meta"), "tap", 0.35], [w("l04", "1984"), "pop_ui", 0.35, 1.15],
  [E.s3[0], "whoosh_corto", 0.3], [w("l05", "cadena"), "lapiz", 0.3, 1.2, 0.8], [w("l06", "debil"), "glitch_corto", 0.3], [w("l06", "debil") + 0.02, "golpe_suave", 0.45],
  [E.s4[0], "whoosh_corto", 0.3],
  ...ETAPAS.flatMap((e, i): Golpe[] => [[e.lab() - 0.15, "pop_ui", 0.32, 1 + i * 0.05], [e.t(), "contador", 0.22, 1.1, 0.5]]),
  [w("l09", "15") + 0.05, "golpe_seco", 0.4], [w("l09", "tu"), "pop_ui", 0.35, 1.3],
  [E.s5[0], "whoosh_corto", 0.3], [w("l10", "15") - 1.5, "riser_2s", 0.3, 1, 1.6], [w("l10", "15") + 0.55, "golpe_titulo", 0.55], [w("l10", "15") + 0.5, "brillo", 0.3],
  [w("l11", "100") + 0.2, "marcador", 0.35, 1.2, 0.4], [w("l11", "40") + 0.2, "marcador", 0.35, 1.3, 0.4], [w("l11", "15"), "golpe_grave", 0.5],
  [E.s6[0], "whoosh_corto", 0.3], [w("l12", "trampa"), "golpe_suave", 0.4],
  [w("l12", "metes"), "swipe", 0.35], [w("l12", "15"), "error", 0.28], [w("l13", "contratas"), "swipe", 0.35], [w("l13", "15"), "error", 0.28],
  [ini("l14") - 0.1, "whoosh_reverso", 0.3], [w("l14", "espejismo"), "aire", 0.35],
  [E.s7[0], "whoosh_corto", 0.3], ...PASOS.map((p, i): Golpe => [p.t(), "pop_ui", 0.35, 1 + i * 0.06]), [w("l20", "mover"), "rebobinar", 0.25, 1.3, 0.6],
  [E.s8[0], "whoosh_largo", 0.3], [w("l21", "botella") - 1.6, "riser_2s", 0.25, 1, 1.7], [w("l21", "botella"), "golpe_grave", 0.5],
  [E.s9[0], "whoosh_corto", 0.3], [ini("l22") + 0.05, "brillo", 0.35], [w("l22", "guardalo") + 0.3, "clic_mouse", 0.5], [w("l22", "guardalo") + 0.35, "exito", 0.35],
];

const Cuerpo: React.FC = () => {
  const T = useTema();
  const palabras = (datos.lineas as LineaVoz[]).flatMap((l) => l.words);
  return <AbsoluteFill style={{ background: T.fondo, fontFamily: LETRA }}>
    {/* 1 · gancho (oscuro: aquí va tu toma a cámara) */}
    <Escena desde={E.s1[0]} hasta={E.s1[1]} entrada={0.01}>
      <FondoEstudio />
      <Titular claro y={620} size={124} sale={ini("l02") - 0.05} lineas={[
        { p: [{ w: "Si", t: w("l01", "si") }, { w: "tu", t: w("l01", "tu") }, { w: "negocio", t: w("l01", "negocio") }] },
        { p: [{ w: "no", t: w("l01", "no") }, { w: "crece,", t: w("l01", "crece"), grad: true }] },
        { p: [{ w: "aunque", t: w("l01", "aunque") }, { w: "trabajes", t: w("l01", "trabajes") }] },
        { p: [{ w: "más", t: w("l01", "mas") }, { w: "horas…", t: w("l01", "horas") }] },
      ]} />
      <Titular claro y={700} size={110} lineas={[
        { p: [{ w: "No", t: w("l02", "no") }, { w: "es", t: w("l02", "es") }, { w: "tu", t: w("l02", "tu") }, { w: "culpa.", t: w("l02", "culpa") }] },
        { s: 220, p: [{ w: "Es", t: w("l02", "es", 1) }, { w: "física.", t: w("l02", "fisica"), grad: true, neon: true }] },
      ]} />
      <MarcoLuz t0={w("l02", "fisica")} t1={E.s1[1]} />
    </Escena>

    {/* 2 · qué es */}
    <Escena desde={E.s2[0]} hasta={E.s2[1]}>
      <FondoLuz brillo={{ y: 1080 }} />
      <Titular y={250} size={118} lineas={[
        { s: 60, gris: true, p: [{ w: "Se", t: w("l03", "se") }, { w: "llama", t: w("l03", "llama") }, { w: "la", t: w("l03", "la") }] },
        { p: [{ w: "Teoría", t: w("l03", "teoria") }, { w: "de", t: w("l03", "de") }, { w: "las", t: w("l03", "las") }] },
        { s: 132, p: [{ w: "Restricciones.", t: w("l03", "restricciones"), grad: true }] },
      ]} />
      <Libro />
    </Escena>

    {/* 3 · la cadena */}
    <Escena desde={E.s3[0]} hasta={E.s3[1]}>
      <FondoLuz brillo={{ y: 1100 }} />
      <Titular y={330} size={96} lineas={[
        { s: 58, gris: true, p: [{ w: "La", t: w("l05", "la") }, { w: "idea", t: w("l05", "idea") }, { w: "es", t: w("l05", "es") }, { w: "simple:", t: w("l05", "simple") }] },
        { p: [{ w: "Todo", t: w("l05", "todo") }, { w: "negocio", t: w("l05", "negocio") }, { w: "es", t: w("l05", "es", 1) }, { w: "una", t: w("l05", "una") }] },
        { s: 170, p: [{ w: "cadena.", t: w("l05", "cadena"), grad: true }] },
      ]} />
      <Cadena />
      <Titular y={1360} size={66} lineas={[
        { gris: true, p: [{ w: "Tan", t: w("l06", "tan") }, { w: "fuerte", t: w("l06", "fuerte") }, { w: "como", t: w("l06", "como") }, { w: "su", t: w("l06", "su") }] },
        { s: 84, p: [{ w: "eslabón", t: w("l06", "eslabon") }, { w: "más", t: w("l06", "mas") }, { w: "débil.", t: w("l06", "debil"), grad: true, dolor: true }] },
      ]} />
    </Escena>

    {/* 4 · la tubería */}
    <Escena desde={E.s4[0]} hasta={E.s4[1]}>
      <FondoLuz brillo={{ y: 1200, h: 800 }} />
      <Titular y={260} size={100} lineas={[
        { s: 56, gris: true, p: [{ w: "Tu", t: ini("l07") }, { w: "negocio,", t: ini("l07") + 0.08 }] },
        { p: [{ w: "por", t: w("l07", "marketing") }, { w: "semana.", t: w("l07", "marketing") + 0.1 }] },
      ]} />
      <Tuberia />
      <Titular y={1520} size={50} lineas={[{ gris: true, p: [{ w: "Todo", t: w("l09", "15") + 0.5 }, { w: "lo", t: w("l09", "15") + 0.55 }, { w: "demás", t: w("l09", "15") + 0.6 }, { w: "espera.", t: w("l09", "15") + 0.68 }] }]} />
    </Escena>

    {/* 5 · quince (oscuro) */}
    <Escena desde={E.s5[0]} hasta={E.s5[1]}>
      <FondoEstudio />
      <Titular claro y={330} size={112} lineas={[
        { p: [{ w: "¿Cuánto", t: w("l10", "cuanto") }, { w: "vende", t: w("l10", "vende") }] },
        { p: [{ w: "tu", t: w("l10", "tu") }, { w: "negocio?", t: w("l10", "negocio") }] },
      ]} />
      <Pulso t0={w("l11", "15")}><NumeroParticulas t0={w("l10", "15") - 0.2} texto="15" y={1010} size={640} paso={10} /></Pulso>
      <Tachado t0={w("l11", "100")} txt="No 100." x={150} />
      <Tachado t0={w("l11", "40")} txt="No 40." x={600} />
      <MarcoLuz t0={w("l11", "15")} t1={E.s5[1]} grosor={10} />
    </Escena>

    {/* 6 · la trampa + espejismo */}
    <Escena desde={E.s6[0]} hasta={E.s6[1]}>
      <FondoLuz brillo={{ y: 960 }} />
      <Titular y={330} size={150} sale={ini("l14") - 0.15} lineas={[
        { s: 72, gris: true, p: [{ w: "Y", t: w("l12", "y") }, { w: "aquí", t: w("l12", "aqui") }, { w: "está", t: w("l12", "esta") }, { w: "la", t: w("l12", "la") }] },
        { p: [{ w: "trampa.", t: w("l12", "trampa"), grad: true, dolor: true }] },
      ]} />
      <Atorado />
      <LineasVelocidad t0={w("l14", "espejismo") - 0.3} t1={E.s6[1]}  />
      <Espejismo t0={w("l14", "espejismo")} t1={E.s6[1]}>
        <Titular y={640} size={104} lineas={[
          { p: [{ w: "Una", t: w("l14", "una") }, { w: "hora", t: w("l14", "hora") }, { w: "ganada", t: w("l14", "ganada") }] },
          { p: [{ w: "fuera", t: w("l14", "fuera") }, { w: "del", t: w("l14", "del") }, { w: "cuello", t: w("l14", "cuello") }] },
          { p: [{ w: "de", t: w("l14", "de") }, { w: "botella", t: w("l14", "botella") }] },
          { s: 128, p: [{ w: "es", t: w("l14", "es") }, { w: "un", t: w("l14", "un") }, { w: "espejismo.", t: w("l14", "espejismo"), grad: true, dolor: true }] },
        ]} />
      </Espejismo>
    </Escena>

    {/* 7 · cinco pasos */}
    <Escena desde={E.s7[0]} hasta={E.s7[1]}>
      <FondoLuz brillo={{ x: 380, y: 1000, w: 700, h: 1100 }} />
      <Titular y={250} size={120} alinear="left" lineas={[
        { s: 52, gris: true, p: [{ w: "Goldratt", t: w("l15", "trat") }, { w: "lo", t: w("l15", "lo") }, { w: "resolvía", t: w("l15", "resolvia") }, { w: "en", t: w("l15", "en") }] },
        { p: [{ w: "cinco", t: w("l15", "cinco"), grad: true }, { w: "pasos.", t: w("l15", "pasos") }] },
      ]} />
      <Pasos />
    </Escena>

    {/* 8 · la pregunta (oscuro) */}
    <Escena desde={E.s8[0]} hasta={E.s8[1]}>
      <FondoEstudio />
      <LineasVelocidad t0={E.s8[0] + 0.2} t1={E.s8[1]}  />
      <Titular claro y={560} size={128} lineas={[
        { s: 58, p: [{ w: "Antes", t: w("l21", "antes"), gris: true }, { w: "de", t: w("l21", "de"), gris: true }, { w: "trabajar", t: w("l21", "trabajar"), gris: true }, { w: "más,", t: w("l21", "mas"), gris: true }] },
        { s: 58, p: [{ w: "pregúntate:", t: w("l21", "preguntate"), gris: true }] },
        { p: [{ w: "¿Dónde", t: w("l21", "donde") }, { w: "está", t: w("l21", "esta") }] },
        { p: [{ w: "mi", t: w("l21", "mi") }, { w: "cuello", t: w("l21", "cuello") }] },
        { s: 150, p: [{ w: "de", t: w("l21", "de", 1) }, { w: "botella?", t: w("l21", "botella"), grad: true, neon: true }] },
      ]} />
      <MarcoLuz t0={w("l21", "botella")} t1={E.s8[1]} />
    </Escena>

    {/* 9 · cierre */}
    <Escena desde={E.s9[0]} hasta={E.s9[1] + 1}>
      <FondoLuz brillo={{ y: 820, w: 1000, h: 900 }} />
      <Insignia t0={ini("l22")} x={540} y={760} size={540} texto="TEORÍA DE LAS RESTRICCIONES · GOLDRATT · 5 PASOS · ">
        <div style={{ fontWeight: 800, fontSize: 150, letterSpacing: "-0.05em", lineHeight: 1 }}><Grad>TOC</Grad></div>
        <div style={{ fontWeight: 600, fontSize: 28, color: T.gris, marginTop: 6 }}>cuello de botella</div>
      </Insignia>
      <BotonLuz t0={w("l22", "guardalo") - 0.1} texto="Guárdalo" y={1220} clic={w("l22", "guardalo") + 0.3}
        icono={<Bookmark size={52} strokeWidth={2.6} fill={acento(T)} color={acento(T)} />} />
      <Titular y={1440} size={54} lineas={[{ gris: true, p: [{ w: "Lo", t: w("l22", "lo") }, { w: "vas", t: w("l22", "vas") }, { w: "a", t: w("l22", "a") }, { w: "necesitar.", t: w("l22", "necesitar") }] }]} />
    </Escena>

    <Audio src={staticFile("luz/restricciones_voz.wav")} />
    <Sonidos lista={SONIDOS} global={0.9} />
    <MusicaConDucking src="luz/restricciones_musica.wav" palabras={palabras} base={0.26} bajo={0.085} entrada={0.6} salida={1.6} />
  </AbsoluteFill>;
};

export const Restricciones: React.FC<{ tema?: string }> = ({ tema = "luz" }) => <ConTema tema={tema}><Cuerpo /></ConTema>;
