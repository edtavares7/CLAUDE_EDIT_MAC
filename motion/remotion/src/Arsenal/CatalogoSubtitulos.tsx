/* CATÁLOGO DE SUBTÍTULOS (SUB-Catalogo): los 15 estilos + modificadores sobre la misma toma, 4 s cada uno. */
import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { MONO, SANS, TEMAS } from "./base";
import { Subtitulos, armarLineas } from "./pieza/Subtitulos";
import type { Palabra, SubsCfg } from "./pieza/tipos";
import ricas from "./voz_demo.ricas.json";

const FPS = 30, SEG = 4;
const BASE: SubsCfg = { activo: true, tamano: 90, color: "#FFFFFF", resaltado: "#00E5FF", borde: "#000000", grosor_borde: 6, sombra: 2, mayusculas: true,
  posicion_vertical: 0.7, palabras_por_linea: 3, pop: true };
const TRAD = ["If your business already makes money but everything still depends on you,", "you need to hear this.", "To grow, you need more clients.",
  "And a marketing agency costs a fortune.", "I'm Alex,"];

type Item = { n: string; d: string; cfg: Partial<SubsCfg>; pal?: (p: Palabra[]) => Palabra[] };
const ITEMS: Item[] = [
  { n: "karaoke", d: "la palabra que dices se ilumina", cfg: { estilo: "karaoke" } },
  { n: "golpe", d: "cada palabra entra de golpe al decirla", cfg: { estilo: "golpe" } },
  { n: "caja", d: "la palabra clave dentro de una caja de color", cfg: { estilo: "caja" } },
  { n: "iconos", d: "ícono animado para las palabras clave", cfg: { estilo: "iconos" } },
  { n: "volumen", d: "la letra crece cuando subes la voz", cfg: { estilo: "volumen" } },
  { n: "gigante", d: "una palabra a la vez, enorme", cfg: { estilo: "gigante" } },
  { n: "editorial", d: "serif elegante en minúsculas (autoridad)", cfg: { estilo: "editorial", palabras_por_linea: 5 } },
  { n: "mano", d: "marcador con subrayado vivo", cfg: { estilo: "mano" } },
  { n: "decodificar", d: "las letras se descifran (tech / IA)", cfg: { estilo: "decodificar" } },
  { n: "tachar", d: "lo dicho se tacha (\"caro\" → corrección)", cfg: { estilo: "tachar" }, pal: (p) => p.map((w) => /fortuna/i.test(w.word) ? { ...w, tachar: true } : w) },
  { n: "contador", d: "los números giran hasta su valor", cfg: { estilo: "contador" },
    pal: () => [["EN", 0.2, 0.5], ["30", 0.5, 0.95], ["DÍAS:", 0.95, 1.4], ["$185,000", 1.5, 2.6], ["VENDIDOS", 2.6, 3.6]].map(([word, start, end], i) => ({ word: word as string, start: start as number, end: end as number, e: i === 3 || i === 1 ? 1 : 0 })) },
  { n: "3d", d: "inclinado con sombra larga (cine)", cfg: { estilo: "3d" } },
  { n: "bilingue", d: "español + traducción para alcance internacional", cfg: { estilo: "bilingue", palabras_por_linea: 4 } },
  { n: "esquiva la cara", d: "aunque se pida a la altura de la cara, se mueve para no taparla", cfg: { estilo: "karaoke", posicion_vertical: 0.4, esquivar_cara: true, track: "arsenal/voz_demo.track.json" } },
  { n: "pausa limpia", d: "en los silencios la pantalla queda limpia", cfg: { estilo: "golpe", ocultar_en_pausas: true } },
];
export const DUR_SUB = ITEMS.length * SEG;

/** traducción por frase (bilingüe): una línea por oración, con sus tiempos */
const segunda = (pal: Palabra[]) => {
  const out: { ini: number; fin: number; txt: string }[] = []; let ini = pal[0]?.start ?? 0; let k = 0;
  pal.forEach((w, i) => { if (/[.?!,]$/.test(w.word.trim()) && (/[.?!]$/.test(w.word.trim()) || i === 10) || i === pal.length - 1) { out.push({ ini, fin: w.end + 0.3, txt: TRAD[k++] ?? "" }); ini = pal[i + 1]?.start ?? w.end; } });
  return out;
};

const Muestra: React.FC<{ it: Item; i: number }> = ({ it, i }) => {
  const off = (i % 3) * SEG;
  const todas = ricas as Palabra[];
  const pal = it.pal ? it.pal(todas) : todas;
  const enTramo = it.n === "contador" ? pal : pal.filter((w) => w.end > off - 0.2 && w.start < off + SEG).map((w) => ({ ...w, start: w.start - off, end: w.end - off }));
  const cfg: SubsCfg = { ...BASE, ...it.cfg, ...(it.n === "bilingue" ? { segunda: segunda(todas).map((x) => ({ ...x, ini: x.ini - off, fin: x.fin - off })) } : {}) };
  const lineas = armarLineas(enTramo, cfg.palabras_por_linea, cfg.ocultar_en_pausas ? 0.08 : undefined);
  return <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("arsenal/voz_demo.mp4")} trimBefore={Math.round(off * FPS)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <Subtitulos cfg={cfg} lineas={lineas} ocultar={() => false} tema={TEMAS.cian} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 70, zIndex: 100 }}>
      <div style={{ display: "inline-block", background: "rgba(5,7,10,0.85)", borderRadius: 18, padding: "14px 20px" }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: "#05070A", background: "#00E5FF", display: "inline-block", padding: "4px 12px", borderRadius: 8 }}>
          {String(i + 1).padStart(2, "0")}/{ITEMS.length} · SUBTÍTULOS</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 50, color: "#fff", marginTop: 6 }}>{it.n}</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "#B8C2D3" }}>{it.d}</div>
      </div>
    </div>
  </AbsoluteFill>;
};

export const CatalogoSubtitulos: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {ITEMS.map((it, i) => <Sequence key={i} from={i * SEG * FPS} durationInFrames={SEG * FPS}><Muestra it={it} i={i} /></Sequence>)}
  </AbsoluteFill>
);
export const ESTILOS_SUB = ITEMS.map((x) => ({ n: x.n, d: x.d }));
