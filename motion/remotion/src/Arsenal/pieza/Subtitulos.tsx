/* SUBTÍTULOS DE MARCA — 15 estilos (+ 2 modificadores) para cualquier proyecto.
   cfg.estilo: karaoke · golpe · caja · iconos · volumen · gigante · editorial · mano · decodificar · tachar · contador · 3d · bilingue
   modificadores: cfg.esquivar_cara (usa el seguimiento de cara para no tapar boca y ojos) · cfg.ocultar_en_pausas (desaparecen en silencios)
   Cada palabra puede traer (lo pone nivel2.py, Claude lo ajusta): e=1 énfasis · v=0–1 volumen de la voz · ic=ícono · tachar=true
   Ver catálogo en video: inspiracion\SUBTITULOS_catalogo_9x16_v1.mp4 (composición SUB-Catalogo). */
import React from "react";
import { Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import * as Ic from "lucide-react";
import type { Palabra, SubsCfg } from "./tipos";
import { fuente } from "../fuentes";
import { useTrack } from "../firma";
import type { Tema } from "../base";

type Linea = { palabras: Palabra[]; ini: number; fin: number };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const armarLineas = (pal: Palabra[], n: number, pausa?: number): Linea[] => {
  const out: Linea[] = []; let cur: Palabra[] = [];
  pal.forEach((w, i) => {
    cur.push(w);
    const sig = pal[i + 1];
    const corta = /[.?!,;:]$/.test(w.word.trim()) || !sig || sig.start - w.end > 0.45 || cur.length >= n;
    if (corta) { out.push({ palabras: cur, ini: cur[0].start, fin: w.end }); cur = []; }
  });
  out.forEach((l, i) => { const s = out[i + 1]; const extra = pausa !== undefined ? 0.08 : 0.4; l.fin = s ? Math.min(s.ini, l.fin + extra) : l.fin + extra; });
  return out;
};

const ESTILO_FUENTE: Record<string, string> = { gigante: "anton", editorial: "fraunces", mano: "marker", decodificar: "plexmono", "3d": "bigshoulders", contador: "anton" };
const MAYUS_NO = new Set(["editorial", "mano"]);
const RAND = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@";

const Icono: React.FC<{ n: string; color: string; tam: number }> = ({ n, color, tam }) => {
  const C = (Ic as unknown as Record<string, React.FC<{ size?: number; color?: string; strokeWidth?: number }>>)[n] ?? Ic.Sparkles;
  return <C size={tam} color={color} strokeWidth={2.4} />;
};

/** número que cuenta hasta su valor conservando el formato ($1,850 · 30 % · 12) */
const contar = (txt: string, p: number) => txt.replace(/\d[\d,.]*/g, (m) => {
  const n = parseFloat(m.replace(/,/g, "")); if (isNaN(n)) return m;
  const v = Math.round(n * p); return m.includes(",") ? v.toLocaleString("en-US") : String(v);
});

export const Subtitulos: React.FC<{ cfg: SubsCfg; lineas: Linea[]; ocultar: (s: number) => boolean; tema?: Tema; esquivar?: boolean; desplazaY?: number; limiteAbajo?: number; subir?: boolean }> = ({ cfg, lineas, ocultar, tema, esquivar = true, desplazaY = 0, limiteAbajo = 0.8, subir = true }) => {
  const fr = useCurrentFrame(); const { fps, height: H, width: W } = useVideoConfig(); const s = fr / fps;
  const track = useTrack(cfg.esquivar_cara && esquivar ? cfg.track : undefined);
  if (ocultar(s)) return null;
  const l = lineas.find((x) => s >= x.ini - 0.05 && s < x.fin);
  if (!l) return null;
  const est = cfg.estilo ?? "karaoke";
  const [fam, peso] = fuente(cfg.fuente_estilo ?? ESTILO_FUENTE[est] ?? cfg.fuente);
  const enf = cfg.color_enfasis ?? cfg.resaltado; const alerta = tema?.alerta ?? "#FF4A5E";
  const k = Math.min(W, H) / 1080; const tam = cfg.tamano * k * (est === "gigante" ? 1.9 : est === "editorial" ? 0.9 : 1);
  const mayus = cfg.mayusculas && !MAYUS_NO.has(est);
  const borde = est === "editorial" ? "0px transparent" : `${cfg.grosor_borde * 2 * k}px ${cfg.borde}`;
  const sombra = est === "3d" ? Array.from({ length: 10 }, (_, i) => `${i + 1}px ${i + 1}px 0 ${cfg.borde}`).join(",")
    : est === "editorial" ? "0 4px 24px rgba(0,0,0,0.75)" : cfg.sombra ? `0 ${cfg.sombra * 2}px ${cfg.sombra * 4}px rgba(0,0,0,0.6)` : "none";
  const pop = cfg.pop === false ? 1 : interpolate(s, [l.ini - 0.05, l.ini + 0.1], [0.82, 1], { ...cl, easing: Easing.out(Easing.back(2)) });

  // posición: esquivar la cara (si hay seguimiento) bajando o subiendo la línea
  let y = cfg.posicion_vertical * H;
  if (track) {
    const c = track.cara[Math.min(fr, track.n - 1)];
    if (c) {
      const esc = desplazaY ? 1920 / track.h : H / track.h; const top = (c[1] - c[3] * 0.62) * esc - desplazaY, bot = (c[1] + c[3] * 0.58) * esc - desplazaY; const media = tam * 1.25;
      if (y + media > top && y - media < bot) y = bot + media + 30 * k <= H * limiteAbajo ? bot + media + 30 * k : subir ? Math.max(H * 0.12, top - media - 30 * k) : H * limiteAbajo - media;
    }
  }
  const palabras = est === "gigante" ? l.palabras.filter((w, i) => s >= w.start - 0.03 && s < (l.palabras[i + 1]?.start ?? l.fin)).slice(0, 1) : l.palabras;
  const iconoLinea = est === "iconos" ? l.palabras.find((w) => w.ic) : undefined;
  const segunda = est === "bilingue" ? cfg.segunda?.find((x) => s >= x.ini - 0.05 && s < x.fin) : undefined;
  const rot = est === "3d" ? "perspective(900px) rotateX(16deg) rotateY(-14deg)" : "";

  return (
    <div style={{ position: "absolute", left: 50 * k, right: 50 * k, top: y, transform: `translateY(-50%) ${rot} scale(${pop})`, textAlign: "center", zIndex: 90,
      fontFamily: fam, fontWeight: peso, fontSize: tam, lineHeight: 1.12, letterSpacing: est === "gigante" || est === "3d" ? "0.01em" : undefined }}>
      {iconoLinea && <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 * k,
        transform: `scale(${interpolate(s, [iconoLinea.start - 0.05, iconoLinea.start + 0.15], [0, 1], { ...cl, easing: Easing.out(Easing.back(2.2)) })})` }}>
        <div style={{ background: cfg.resaltado, borderRadius: 26 * k, padding: 14 * k, boxShadow: `0 10px 30px ${cfg.resaltado}66` }}><Icono n={iconoLinea.ic!} color="#05070A" tam={tam * 0.9} /></div>
      </div>}
      {palabras.map((w, i) => {
        const sig = l.palabras[l.palabras.indexOf(w) + 1];
        const activa = s >= w.start - 0.03 && s < (sig?.start ?? l.fin);
        const dicha = s >= w.start - 0.03;
        let txt = w.word.trim(); if (mayus) txt = txt.toUpperCase(); if (est === "editorial") txt = txt.toLowerCase();
        const esEnf = !!w.e;
        let color = esEnf ? enf : activa ? cfg.resaltado : cfg.color;
        if (est === "editorial") color = esEnf ? cfg.resaltado : "#fff";
        let escala = activa ? 1.06 : 1; let op = 1; let extra: React.CSSProperties = {};
        if (est === "golpe") { op = dicha ? 1 : 0; escala = dicha ? interpolate(s, [w.start - 0.03, w.start + 0.12], [1.5, esEnf ? 1.15 : 1], { ...cl, easing: Easing.out(Easing.back(2.5)) }) : 0.5; }
        if (est === "volumen") { escala = 1; extra = { fontSize: `${(0.72 + 0.6 * (w.v ?? 0.5)) * (activa ? 1.08 : 1)}em` }; }
        if (est === "decodificar" && s < w.start + 0.28) {
          const p = interpolate(s, [w.start - 0.05, w.start + 0.28], [0, 1], cl); const fijas = Math.floor(txt.length * p);
          txt = txt.split("").map((ch, j) => (j < fijas || ch === " " ? ch : RAND[Math.floor(random(`${w.start}-${j}-${fr}`) * RAND.length)])).join("");
          if (!dicha) op = 0.25;
        }
        if (est === "contador" && /\d/.test(txt)) txt = contar(txt, interpolate(s, [w.start - 0.05, w.end + 0.35], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }));
        const caja = est === "caja" && esEnf;
        const pCaja = caja ? interpolate(s, [w.start - 0.08, w.start + 0.12], [0, 1], cl) : 0;
        if (caja) { color = pCaja > 0.5 ? "#05070A" : cfg.color; extra = { backgroundImage: `linear-gradient(${cfg.resaltado}, ${cfg.resaltado})`, backgroundRepeat: "no-repeat",
          backgroundSize: `${pCaja * 100}% 100%`, padding: `0 ${0.18 * tam}px`, borderRadius: 0.16 * tam, WebkitTextStroke: "0px transparent" }; }
        const tach = est === "tachar" && w.tachar; const pT = tach ? interpolate(s, [w.end, w.end + 0.25], [0, 1], cl) : 0;
        const subr = est === "mano" && esEnf; const pS = subr ? interpolate(s, [w.start, w.start + 0.35], [0, 1], cl) : 0;
        return <span key={i} style={{ position: "relative", display: "inline-block", marginRight: "0.24em", color, opacity: op, transform: `scale(${escala})`,
          WebkitTextStroke: borde, paintOrder: "stroke fill", textShadow: sombra, fontStyle: est === "editorial" && esEnf ? "italic" : undefined, ...extra }}>
          {txt}
          {tach && <span style={{ position: "absolute", left: "-4%", top: "48%", height: Math.max(6, tam * 0.09), width: `${108 * pT}%`, background: alerta, borderRadius: 4, transform: "rotate(-4deg)" }} />}
          {subr && <svg viewBox="0 0 100 12" preserveAspectRatio="none" style={{ position: "absolute", left: 0, bottom: -tam * 0.12, width: "100%", height: tam * 0.22, overflow: "visible" }}>
            <path d="M2 8 C 25 2, 55 12, 98 4" fill="none" stroke={cfg.resaltado} strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * pS} 100`} vectorEffect="non-scaling-stroke" /></svg>}
        </span>;
      })}
      {segunda && <div style={{ fontFamily: fuente("inter")[0], fontWeight: 600, fontSize: tam * 0.42, color: "#e6e6e6", marginTop: 10 * k, textShadow: "0 2px 10px rgba(0,0,0,0.8)",
        WebkitTextStroke: "0px transparent", fontStyle: "italic", letterSpacing: 0 }}>{segunda.txt}</div>}
    </div>
  );
};
