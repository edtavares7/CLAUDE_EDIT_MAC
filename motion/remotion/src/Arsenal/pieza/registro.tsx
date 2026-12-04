/* REGISTRO DE EFECTOS para la plantilla universal: id del catálogo → cómo se dibuja dentro de una pieza.
   tipo:
   - toma     : el componente dibuja la toma él mismo (efectos del arsenal de persona/interfaz). Se le pasa la toma y el segundo `desde`.
   - persona  : igual que toma, pero además necesita el recorte de la persona del MISMO tramo (nivel2.py lo prepara en `tramo`).
   - pantalla : pantalla completa con fondo de cuadrícula (pantallas, prueba y dinero, flujos).
   - app      : pantalla dentro de una Ventana (terminal, chat, hoja, formulario…).
   - encima   : se dibuja ENCIMA de la toma sin taparla (rótulos, garabatos, teclas, barra de pasos, foco).
   Agregar aquí cada componente nuevo del arsenal (y describirlo en ARSENAL/catalogo.json). */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from "remotion";
import { Cuadricula, Medios, SANS, Tema, Vineta, cl, useT } from "../base";
import { ContornoNeon, FondoNuevo, Holograma, LluviaDetras, MuroDetras, Orbita, RecortePapel, RompeMarco, TarjetasDetras, TextoDetras } from "../persona";
import { CambioEscena, Checklist, DemoGarabatos, Garabato, GraficaCrece, LetrasVidrio, MundoInterfaz, MuroTitulares, TelefonoFlotante, ZoomDigital } from "../interfaz";
import { AlejarRevelar, CarruselMuestras, EscenaApple, ListaContador, Sandwich } from "../layouts";
import {
  AManoVsIA, AppBotones, AppCRM, AppChat, AppCodigo, AppFormulario, AppHoja, AppMensajes, AppTerminal, Atajo, BarraPasos, CamaraYPantalla,
  Flujo, Foco, Navegador, Presentacion3D, TarjetaCotizacion, TiempoAhorrado, Ventana, sobreAcento,
} from "../pantalla";
import { Calculadora, Clientes, Comparar, Comprobante, PagosRecibidos, Resenas, Sello, Testimonio, Ventas } from "../prueba";
import { CongeladoJugada, EtiquetaSigue, FocoConfesion, MiniTu, Pensamientos, PersonaASCII, RayosX, SalirCelular, SiluetaVentana, TarjetaEnMano } from "../firma";
import type { EfectoSpec } from "./tipos";

type Tipo = "toma" | "persona" | "pantalla" | "app" | "encima";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Comp = React.FC<any>;

/* ---------------- rótulos sencillos sobre la toma (los más usados en cualquier video) ---------------- */
/** Rótulo sobre la toma: pastilla (etiqueta arriba) · titular (frase grande) · tercio (nombre y cargo abajo) · numero (cifra gigante). */
export const Rotulo: React.FC<{ tema: Tema; texto: string; sub?: string; variante?: "pastilla" | "titular" | "tercio" | "numero"; y?: number; resaltar?: string }> =
  ({ tema, texto, sub, variante = "pastilla", y, resaltar }) => {
    const { s, dur, fps } = useT(); const { height: HH } = useVideoConfig(); const e = interpolate(s, [0, 0.25], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.6)) });
    const sal = interpolate(s, [dur / fps - 0.18, dur / fps], [1, 0], cl); const o = Math.min(e, sal);
    const partes = resaltar ? texto.split(resaltar) : [texto];
    const conResalte = resaltar ? <>{partes[0]}<span style={{ color: tema.acento }}>{resaltar}</span>{partes.slice(1).join(resaltar)}</> : texto;
    if (variante === "tercio") return <div style={{ position: "absolute", left: 60, top: y ?? HH * 0.5, opacity: o, transform: `translateX(${(1 - e) * -60}px)`, fontFamily: SANS }}>
      <div style={{ display: "inline-block", background: tema.acento, color: sobreAcento(tema), fontWeight: 900, fontSize: 52, padding: "10px 22px", borderRadius: 12 }}>{texto}</div>
      {sub && <div style={{ marginTop: 10, display: "inline-block", background: "rgba(5,7,10,0.85)", color: "#fff", fontWeight: 600, fontSize: 34, padding: "8px 18px", borderRadius: 10 }}>{sub}</div>}
    </div>;
    if (variante === "numero") return <div style={{ position: "absolute", left: 0, right: 0, top: y ?? HH * 0.135, textAlign: "center", opacity: o, transform: `scale(${0.6 + 0.4 * e})`, fontFamily: SANS }}>
      <div style={{ fontWeight: 900, fontSize: 230, color: tema.acento, lineHeight: 1, letterSpacing: "-0.04em", textShadow: `0 8px 40px rgba(0,0,0,0.7), 0 0 50px ${tema.acento}55` }}>{texto}</div>
      {sub && <div style={{ fontWeight: 800, fontSize: 52, color: "#fff", textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>{sub}</div>}
    </div>;
    if (variante === "titular") return <div style={{ position: "absolute", left: 60, right: 60, top: y ?? HH * 0.115, textAlign: "center", opacity: o, transform: `translateY(${(1 - e) * -30}px)`, fontFamily: SANS }}>
      <span style={{ display: "inline", fontWeight: 900, fontSize: 76, lineHeight: 1.18, color: "#fff", background: "rgba(5,7,10,0.82)", padding: "6px 18px", borderRadius: 14,
        boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{conResalte}</span>
    </div>;
    return <div style={{ position: "absolute", left: 0, right: 0, top: y ?? HH * 0.09, textAlign: "center", opacity: o, transform: `translateY(${(1 - e) * -30}px)` }}>
      <span style={{ display: "inline-block", fontFamily: SANS, fontWeight: 800, fontSize: 44, color: sobreAcento(tema), background: tema.acento, padding: "12px 28px", borderRadius: 99,
        boxShadow: `0 10px 40px ${tema.acento}55` }}>{texto}</span>
    </div>;
  };

/** Garabato encima de la toma (círculo, flecha, subrayado…) con el color de la marca. */
const GarabatoEncima: Comp = ({ tema, tipo = "circulo", x = 340, y = 380, w = 400, h = 160, color, grosor, trazo }) =>
  <Garabato tipo={tipo} x={x} y={y} w={w} h={h} color={color ?? tema.acento} grosor={grosor} trazo={trazo} inicio={2} />;

/** Pantalla que va dentro de CamaraYPantalla: se describe como otro efecto { efecto, variante, props }. */
const CamaraYPantallaR: Comp = ({ tema, m, desde, pantalla, variante, caraY }) =>
  <CamaraYPantalla tema={tema} m={m} desde={desde} variante={variante} caraY={caraY} pantalla={pantalla ? dibujar(pantalla as EfectoSpec, tema, m ?? {}, desde ?? 0) : null} />;

const ChatR: Comp = ({ tema, cotizacion, ...p }) =>
  <AppChat tema={tema} {...p} extra={cotizacion ? <TarjetaCotizacion tema={tema} {...(cotizacion as { concepto: string; total: string })} /> : p.extra} />;

export const REGISTRO: Record<string, { tipo: Tipo; C: Comp; subs?: boolean }> = {
  // persona (necesitan recorte)
  TextoDetras: { tipo: "persona", C: TextoDetras }, RompeMarco: { tipo: "persona", C: RompeMarco }, Orbita: { tipo: "persona", C: Orbita },
  MuroDetras: { tipo: "persona", C: MuroDetras }, TarjetasDetras: { tipo: "persona", C: TarjetasDetras }, FondoNuevo: { tipo: "persona", C: FondoNuevo },
  RecortePapel: { tipo: "persona", C: RecortePapel }, Holograma: { tipo: "persona", C: Holograma }, ContornoNeon: { tipo: "persona", C: ContornoNeon },
  LluviaDetras: { tipo: "persona", C: LluviaDetras },
  // firma (recorte + seguimiento de cara/manos)
  RayosX: { tipo: "persona", C: RayosX }, SiluetaVentana: { tipo: "persona", C: SiluetaVentana }, PersonaASCII: { tipo: "persona", C: PersonaASCII },
  MiniTu: { tipo: "persona", C: MiniTu, subs: false }, SalirCelular: { tipo: "persona", C: SalirCelular }, Pensamientos: { tipo: "persona", C: Pensamientos },
  FocoConfesion: { tipo: "persona", C: FocoConfesion }, CongeladoJugada: { tipo: "toma", C: CongeladoJugada }, EtiquetaSigue: { tipo: "toma", C: EtiquetaSigue },
  TarjetaEnMano: { tipo: "toma", C: TarjetaEnMano },
  // dibujan la toma
  TelefonoFlotante: { tipo: "toma", C: TelefonoFlotante, subs: false }, MundoInterfaz: { tipo: "toma", C: MundoInterfaz }, MuroTitulares: { tipo: "toma", C: MuroTitulares },
  Garabatos: { tipo: "toma", C: DemoGarabatos }, LetrasVidrio: { tipo: "toma", C: LetrasVidrio }, ZoomDigital: { tipo: "toma", C: ZoomDigital },
  CambioEscena: { tipo: "toma", C: CambioEscena }, EscenaApple: { tipo: "toma", C: EscenaApple, subs: false }, Sandwich: { tipo: "toma", C: Sandwich, subs: false },
  ListaContador: { tipo: "toma", C: ListaContador }, CarruselMuestras: { tipo: "toma", C: CarruselMuestras }, AlejarRevelar: { tipo: "toma", C: AlejarRevelar },
  CamaraYPantalla: { tipo: "toma", C: CamaraYPantallaR, subs: false },
  // pantallas completas
  Checklist: { tipo: "pantalla", C: Checklist }, GraficaCrece: { tipo: "pantalla", C: GraficaCrece },
  Flujo: { tipo: "pantalla", C: Flujo }, Navegador: { tipo: "pantalla", C: (p) => <Navegador {...p} style={{ left: 50, top: 250, width: 980, height: 1200, ...(p.style ?? {}) }} /> },
  Presentacion3D: { tipo: "pantalla", C: Presentacion3D }, AManoVsIA: { tipo: "pantalla", C: AManoVsIA }, TiempoAhorrado: { tipo: "pantalla", C: TiempoAhorrado },
  Comprobante: { tipo: "pantalla", C: Comprobante }, Ventas: { tipo: "pantalla", C: Ventas }, PagosRecibidos: { tipo: "pantalla", C: PagosRecibidos },
  Resenas: { tipo: "pantalla", C: Resenas }, Testimonio: { tipo: "pantalla", C: Testimonio }, Comparar: { tipo: "pantalla", C: Comparar },
  Calculadora: { tipo: "pantalla", C: Calculadora }, Sello: { tipo: "pantalla", C: Sello }, Clientes: { tipo: "pantalla", C: Clientes },
  // pantallas dentro de ventana
  AppTerminal: { tipo: "app", C: AppTerminal }, AppChat: { tipo: "app", C: ChatR }, AppHoja: { tipo: "app", C: AppHoja }, AppCodigo: { tipo: "app", C: AppCodigo },
  AppFormulario: { tipo: "app", C: AppFormulario }, AppCRM: { tipo: "app", C: AppCRM }, AppMensajes: { tipo: "app", C: AppMensajes }, AppBotones: { tipo: "app", C: AppBotones },
  // encima de la toma
  Rotulo: { tipo: "encima", C: Rotulo }, Garabato: { tipo: "encima", C: GarabatoEncima }, Atajo: { tipo: "encima", C: Atajo },
  BarraPasos: { tipo: "encima", C: BarraPasos }, Foco: { tipo: "encima", C: Foco },
};

/** Dibuja un efecto. m = medios (toma y persona) y desde = segundo de la toma donde empieza. */
export function dibujar(e: EfectoSpec, tema: Tema, m: Medios, desde: number): React.ReactNode {
  const r = REGISTRO[e.efecto];
  if (!r) throw new Error(`Efecto desconocido en pieza.json: "${e.efecto}". Agrégalo a src/Arsenal/pieza/registro.tsx`);
  const p = { tema, variante: e.variante, ...(e.props ?? {}) };
  if (r.tipo === "persona" || r.tipo === "toma") {
    if (r.tipo === "persona" && !m.persona) throw new Error(`"${e.efecto}" (${e.desde}s) necesita el recorte de la persona: corre nivel2.py preparar.`);
    return <r.C {...p} m={m} desde={desde} />;
  }
  if (r.tipo === "pantalla") return <AbsoluteFill><Cuadricula tema={tema} /><Vineta fuerza={tema.claro ? 0.1 : 0.5} /><r.C {...p} /></AbsoluteFill>;
  if (r.tipo === "app") return <AbsoluteFill><Cuadricula tema={tema} /><Vineta fuerza={tema.claro ? 0.1 : 0.5} />
    <Ventana tema={tema} titulo={(e.props?.titulo_ventana as string) ?? ""} style={{ left: 50, top: 250, width: 980, height: 1200 }}><r.C {...p} /></Ventana></AbsoluteFill>;
  return <r.C {...p} />;
}

export const subsPorDefecto = (e: EfectoSpec) => e.subs ?? (REGISTRO[e.efecto]?.subs ?? ["toma", "persona", "encima"].includes(REGISTRO[e.efecto]?.tipo ?? ""));
