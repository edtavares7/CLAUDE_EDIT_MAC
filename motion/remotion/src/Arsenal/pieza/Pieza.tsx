/* PLANTILLA UNIVERSAL DE PIEZA (composición "Pieza").
   Se renderiza con:  npx remotion render Pieza salida.mp4 --props=pieza.json   (lo hace herramientas/nivel2.py o fabrica.py)
   Capas: toma (según el formato: vertical, mitad, pantalla_y_cara, horizontal) → efectos del arsenal en su tiempo y en su zona →
   subtítulos de marca → sonidos → música con ducking. */
import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { MusicaConDucking, Sonidos } from "../sonido";
import { SFX_POR_DEMO } from "../sfxDemos";
import { REGISTRO, dibujar, subsPorDefecto } from "./registro";
import { Subtitulos, armarLineas } from "./Subtitulos";
import type { EfectoSpec, Formato, PiezaProps, Rect } from "./tipos";
import { Tema, useT } from "../base";

const src = (p: string) => (p.startsWith("http") ? p : staticFile(p));

const SFX_TIPO: Record<string, [number, string, number][]> = {
  persona: [[0, "whoosh_corto", 0.35], [0.3, "golpe_suave", 0.4]],
  toma: [[0, "whoosh_corto", 0.3]],
  pantalla: [[0, "swipe", 0.35]],
  app: [[0, "swipe", 0.35]],
  encima: [[0, "pop_ui", 0.35]],
};

/* ---------------- piezas de composición ---------------- */
type Caja = { x: number; y: number; w: number; h: number };

/** Muestra el rectángulo `rect` del video fuente llenando la caja `dest` (como object-fit: cover de solo esa zona). */
export const Recorte: React.FC<{ video: string; fuente: { w: number; h: number }; rect?: Rect; dest: Caja; muted?: boolean; radio?: number }> =
  ({ video, fuente, rect, dest, muted = true, radio = 0 }) => {
    const [rx, ry, rw, rh] = rect ?? [0, 0, fuente.w, fuente.h];
    const k = Math.max(dest.w / rw, dest.h / rh);
    const left = -rx * k + (dest.w - rw * k) / 2, top = -ry * k + (dest.h - rh * k) / 2;
    return <div style={{ position: "absolute", left: dest.x, top: dest.y, width: dest.w, height: dest.h, overflow: "hidden", borderRadius: radio }}>
      <OffthreadVideo src={src(video)} muted={muted} style={{ position: "absolute", left, top, width: fuente.w * k, height: fuente.h * k, maxWidth: "none" }} />
    </div>;
  };

/** Escenario vertical virtual (1080×1920, como se diseñó el arsenal) metido en una zona: muestra su "zona útil" (y 250–1450). */
const Escenario: React.FC<{ zona: Caja; tema: Tema; children: React.ReactNode }> = ({ zona, tema, children }) => {
  const k = Math.min(zona.w / 1080, zona.h / 1200);
  const ox = (zona.w - 1080 * k) / 2, oy = (zona.h - 1200 * k) / 2 - 250 * k;
  return <div style={{ position: "absolute", left: zona.x, top: zona.y, width: zona.w, height: zona.h, overflow: "hidden", background: tema.fondo }}>
    <div style={{ position: "absolute", left: ox, top: oy, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>
  </div>;
};

/** Entrada y salida del efecto (para que no "salte"). */
const Envoltura: React.FC<{ e: EfectoSpec; children: React.ReactNode }> = ({ e, children }) => {
  const { s, dur, fps } = useT(); const total = dur / fps; const tipo = REGISTRO[e.efecto]?.tipo;
  const modo = e.entrada ?? (tipo === "encima" ? "corte" : "fundido");
  if (tipo === "encima" || modo === "corte") return <AbsoluteFill>{children}</AbsoluteFill>;
  const ent = interpolate(s, [0, 0.16], [0, 1], { extrapolateRight: "clamp" }); const sal = interpolate(s, [total - 0.12, total], [1, 0], { extrapolateLeft: "clamp" });
  const o = Math.min(ent, sal);
  const escala = modo === "zoom" ? interpolate(s, [0, 0.25], [1.12, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${escala})` }}>
    {children}
    {modo === "destello" && <AbsoluteFill style={{ background: "#fff", opacity: interpolate(s, [0, 0.05, 0.25], [0.9, 0.9, 0], { extrapolateRight: "clamp" }) }} />}
  </AbsoluteFill>;
};

const esPanel = (e: EfectoSpec) => ["pantalla", "app"].includes(REGISTRO[e.efecto]?.tipo ?? "");

/** 0 → 1: cuánto está "abierto" el panel en este segundo (con transición suave al entrar y salir de cada efecto de panel). */
const aperturaPanel = (s: number, efectos: EfectoSpec[]) => {
  let v = 0;
  for (const e of efectos) if (esPanel(e)) {
    v = Math.max(v, Math.min(interpolate(s, [e.desde - 0.05, e.desde + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }),
      interpolate(s, [e.hasta - 0.3, e.hasta + 0.05], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) })));
  }
  return v;
};

/* ---------------- capa de la toma según el formato ---------------- */
const Base: React.FC<{ p: PiezaProps; f: Formato }> = ({ p, f }) => {
  const fr = useCurrentFrame(); const { fps, width: W, height: H } = useVideoConfig(); const s = fr / fps;
  const fuente = f.fuente ?? { w: W, h: H };
  const ab = aperturaPanel(s, p.efectos);
  const prop = f.proporcion ?? (f.layout === "pantalla_y_cara" ? 0.58 : 0.5);
  if (f.layout === "pantalla_y_cara") {
    const yCorte = H * prop;
    const cara = f.cara ?? [fuente.w * 0.72, fuente.h * 0.6, fuente.w * 0.28, fuente.h * 0.4];
    return <AbsoluteFill style={{ background: p.tema.fondo }}>
      <Recorte video={p.base} fuente={fuente} rect={f.pantalla} dest={{ x: 0, y: 0, w: W, h: yCorte }} muted={false} />
      <Recorte video={p.base} fuente={fuente} rect={f.cara ? expandir(f.cara, fuente, (H - yCorte) / W) : cara} dest={{ x: 0, y: yCorte, w: W, h: H - yCorte }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: yCorte - 3, height: 6, background: p.tema.acento, boxShadow: `0 0 24px ${p.tema.acento}` }} />
    </AbsoluteFill>;
  }
  if (f.layout === "mitad") {
    // la toma ocupa todo; al abrirse el panel, se encoge a la mitad inferior centrada en la cara
    const top = H * prop * ab;
    const cara = f.cara;
    return <AbsoluteFill style={{ background: p.tema.fondo }}>
      <Recorte video={p.base} fuente={fuente} rect={ab > 0.01 && cara ? mezclarRect([0, 0, fuente.w, fuente.h], expandir(cara, fuente, (H - top) / W), ab) : undefined}
        dest={{ x: 0, y: top, w: W, h: H - top }} muted={false} />
      {ab > 0.01 && <div style={{ position: "absolute", left: 0, right: 0, top: top - 3, height: 6, background: p.tema.acento, opacity: ab, boxShadow: `0 0 24px ${p.tema.acento}` }} />}
    </AbsoluteFill>;
  }
  if (f.layout === "horizontal") {
    const anchoPanel = W * 0.46 * ab; const izq = f.panel === "izquierda";
    return <AbsoluteFill style={{ background: p.tema.fondo }}>
      <Recorte video={p.base} fuente={fuente} rect={undefined} dest={{ x: izq ? anchoPanel : 0, y: 0, w: W - anchoPanel, h: H }} muted={false} />
    </AbsoluteFill>;
  }
  return <OffthreadVideo src={src(p.base)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
};
/** agranda el rect de la cara para que tenga la proporción del destino (alto/ancho = r) y quepa en la fuente */
const expandir = (c: Rect, fuente: { w: number; h: number }, r: number): Rect => {
  const cx = c[0] + c[2] / 2, cy = c[1] + c[3] / 2;
  let w = Math.max(c[2] * 2.2, c[3] * 2.2 / r), h = w * r;
  if (h > fuente.h) { h = fuente.h; w = h / r; } if (w > fuente.w) { w = fuente.w; h = w * r; }
  const x = Math.min(Math.max(0, cx - w / 2), fuente.w - w), y = Math.min(Math.max(0, cy - h * 0.42), fuente.h - h);
  return [x, y, w, h];
};
const mezclarRect = (a: Rect, b: Rect, t: number): Rect => [0, 1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * t) as Rect;

/** Zona donde se dibuja un efecto de panel según el formato (null = pantalla completa). */
const zonaPanel = (f: Formato, W: number, H: number): Caja | null => {
  if (f.layout === "mitad") return { x: 0, y: 0, w: W, h: H * (f.proporcion ?? 0.5) };
  if (f.layout === "pantalla_y_cara") return { x: 0, y: 0, w: W, h: H * (f.proporcion ?? 0.58) };
  if (f.layout === "horizontal") { const w = W * 0.46; return { x: f.panel === "izquierda" ? 0 : W - w, y: 0, w, h: H }; }
  return null;
};
/** ¿Este efecto se puede dibujar en este formato? (los de persona/toma están diseñados para 9:16 con la toma vertical) */
const cabe = (e: EfectoSpec, f: Formato) => {
  const t = REGISTRO[e.efecto]?.tipo;
  if (["vertical", "mitad", "4x5", "1x1"].includes(f.layout)) return true;
  return t === "pantalla" || t === "app" || t === "encima";
};

/* ---------------- acabado tipo cámara (dentro de Remotion; color, grano, viñeta, aberración y halación van en FFmpeg) ---------------- */
/** cámara en mano sutil: deriva lenta + micro-temblor, con un poco de zoom para no ver bordes */
const Temblor: React.FC<{ fuerza: number; children: React.ReactNode }> = ({ fuerza, children }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig(); const t = fr / fps;
  if (!fuerza) return <>{children}</>;
  const dx = (noise2D("x", t * 0.35, 0) * 14 + noise2D("x2", t * 2.2, 1) * 2.5) * fuerza;
  const dy = (noise2D("y", t * 0.3, 0) * 12 + noise2D("y2", t * 2.4, 1) * 2.5) * fuerza;
  const r = noise2D("r", t * 0.25, 0) * 0.45 * fuerza;
  return <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) rotate(${r}deg) scale(${1 + 0.035 * fuerza})` }}>{children}</AbsoluteFill>;
};
/** destello de luz cálido/de marca que barre el cuadro en cada corte */
const Destellos: React.FC<{ cortes: number[]; color: string }> = ({ cortes, color }) => {
  const fr = useCurrentFrame(); const { fps, width: W, height: H } = useVideoConfig(); const s = fr / fps;
  const c = cortes.find((x) => s >= x - 0.08 && s < x + 0.4); if (c === undefined) return null;
  const p = interpolate(s, [c - 0.08, c + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const o = Math.sin(p * Math.PI) * 0.75; const lado = Math.round(c * 10) % 2 ? 1 : -1;
  return <AbsoluteFill style={{ mixBlendMode: "screen", opacity: o, pointerEvents: "none", zIndex: 80,
    background: `radial-gradient(ellipse ${W * 0.9}px ${H * 0.7}px at ${50 + lado * (60 - p * 90)}% 35%, #ffd9a8 0%, ${color}88 35%, transparent 70%)` }} />;
};

export const Pieza: React.FC<PiezaProps> = (p) => {
  const { fps, width: W, height: H } = useVideoConfig();
  const f: Formato = p.formato ?? { layout: "vertical" };
  const ac = p.acabado ?? {};
  const lineas = React.useMemo(() => armarLineas(p.palabras, p.subs.palabras_por_linea, p.subs.ocultar_en_pausas ? 0.08 : undefined),
    [p.palabras, p.subs.palabras_por_linea, p.subs.ocultar_en_pausas]);
  const efectos = p.efectos.filter((e) => cabe(e, f));
  const recorte = f.layout === "4x5" || f.layout === "1x1";
  // 4:5 y 1:1: el cuadro es una ventana sobre el escenario vertical, centrada en la cara
  const fuente = f.fuente ?? { w: 1080, h: 1920 };
  const caraY = f.cara ? (f.cara[1] + f.cara[3] / 2) * (1920 / fuente.h) : 800;
  const oy = recorte ? Math.min(Math.max(0, caraY - H * 0.42), 1920 - H) : 0;
  const zona = recorte ? { x: 0, y: 0, w: W, h: H } : zonaPanel(f, W, H);
  const esEncima = (e: EfectoSpec) => REGISTRO[e.efecto]?.tipo === "encima";
  const sinSubs = efectos.filter((e) => !subsPorDefecto(e) && !(zona && esPanel(e)));
  const ocultar = (s: number) => sinSubs.some((e) => s >= e.desde && s < e.hasta);
  const vol = p.volumen_sfx ?? 1;
  // subtítulos según el formato
  const subs = f.layout === "horizontal" ? { ...p.subs, tamano: Math.round(p.subs.tamano * 0.72), posicion_vertical: 0.86, palabras_por_linea: Math.max(p.subs.palabras_por_linea, 5) }
    : f.layout === "pantalla_y_cara" ? { ...p.subs, posicion_vertical: (f.proporcion ?? 0.58) + 0.02, tamano: Math.round(p.subs.tamano * 0.85) }
      : f.layout === "mitad" ? { ...p.subs, posicion_vertical: 0.72 }
        : recorte ? { ...p.subs, posicion_vertical: f.layout === "1x1" ? 0.78 : 0.74, tamano: Math.round(p.subs.tamano * (f.layout === "1x1" ? 0.82 : 0.9)) } : p.subs;
  const capa = (e: EfectoSpec, i: number, enZona: boolean) => {
    const tramo = e.tramo;
    const m = tramo ? { toma: tramo.toma, persona: tramo.persona, track: tramo.track } : { toma: p.base };
    const desde = tramo ? 0 : e.desde;
    const tipo = REGISTRO[e.efecto]?.tipo ?? "toma";
    const sfx = e.sonido === false ? [] : e.sonidos_demo && SFX_POR_DEMO[e.sonidos_demo] ? SFX_POR_DEMO[e.sonidos_demo] : SFX_TIPO[tipo];
    const dibujo = dibujar(e, p.tema, m, desde);
    return <Sequence key={i} from={Math.round(e.desde * fps)} durationInFrames={Math.max(1, Math.round((e.hasta - e.desde) * fps))} name={`${e.efecto}${e.variante ? ":" + e.variante : ""}`}>
      {enZona && zona ? <Escenario zona={zona} tema={p.tema}><Envoltura e={e}>{dibujo}</Envoltura></Escenario> : <Envoltura e={e}>{dibujo}</Envoltura>}
      <Sonidos lista={sfx.filter(([t]) => t < e.hasta - e.desde)} global={vol} />
    </Sequence>;
  };
  // en 4:5/1:1 la toma y los efectos de persona/toma viven en el escenario vertical recortado; pantallas y rótulos van al cuadro
  const enEscenario = efectos.filter((e) => !(zona && esPanel(e)) && !(recorte && esEncima(e)));
  const fuera = efectos.filter((e) => (zona && esPanel(e)) || (recorte && esEncima(e)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Temblor fuerza={ac.temblor ?? 0}>
        {recorte
          ? <div style={{ position: "absolute", left: 0, top: -oy, width: 1080, height: 1920 }}>
              <Base p={p} f={{ ...f, layout: "vertical" }} />
              {enEscenario.map((e, i) => capa(e, i, false))}
            </div>
          : <><Base p={p} f={f} />{enEscenario.map((e, i) => capa(e, i, false))}</>}
        {fuera.map((e, i) => capa(e, 1000 + i, esPanel(e)))}
      </Temblor>
      {ac.destellos === "cortes" && ac.cortes?.length ? <Destellos cortes={ac.cortes} color={p.tema.acento} /> : null}
      {p.subs.activo && <Subtitulos cfg={subs} lineas={lineas} ocultar={ocultar} tema={p.tema}
        esquivar={["vertical", "4x5", "1x1"].includes(f.layout)} desplazaY={recorte ? oy : 0} limiteAbajo={recorte ? 0.95 : 0.8} subir={!recorte} />}
      <Sonidos lista={p.sonidos ?? []} global={vol} />
      {p.musica && <MusicaConDucking src={p.musica.src} palabras={p.palabras} base={p.musica.base} bajo={p.musica.bajo} />}
    </AbsoluteFill>
  );
};

export const metadatosPieza: CalculateMetadataFunction<PiezaProps> = ({ props }) => ({
  durationInFrames: Math.max(1, Math.round(props.dur * props.fps)), fps: props.fps, width: props.ancho, height: props.alto,
});

export const PIEZA_VACIA: PiezaProps = {
  proyecto: "demo", pieza: "demo", fps: 30, ancho: 1080, alto: 1920, dur: 6, base: "arsenal/voz_demo.mp4",
  tema: { nombre: "cian", fondo: "#05070A", fondo2: "#0A0E14", acento: "#00E5FF", acento2: "#7FEFFF", alerta: "#FF4A5E", texto: "#FFFFFF", suave: "#8A94A6",
    tarjeta: "rgba(14,20,28,0.92)", borde: "rgba(0,229,255,0.45)", claro: false },
  subs: { activo: true, tamano: 90, color: "#FFFFFF", resaltado: "#00E5FF", borde: "#000000", grosor_borde: 6, sombra: 2, mayusculas: true, posicion_vertical: 0.7, palabras_por_linea: 3, pop: true },
  palabras: [], efectos: [{ desde: 1, hasta: 4, efecto: "Rotulo", props: { texto: "PLANTILLA UNIVERSAL" } }],
};
