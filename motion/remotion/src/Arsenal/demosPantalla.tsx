/* Demos del arsenal PANTALLA Y DEMO (catálogo PAN-Catalogo). Agregar aquí cada efecto nuevo. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cuadricula, TEMAS, Tema, Vineta } from "./base";
import type { Demo } from "./demos";
import {
  AManoVsIA, AppBotones, AppCRM, AppChat, AppCodigo, AppFormulario, AppHoja, AppMensajes, AppTerminal, Atajo, BarraPasos, CamaraYPantalla,
  Cursor, Flujo, Foco, LineaTerm, Navegador, Presentacion3D, TarjetaCotizacion, TiempoAhorrado, Ventana, ZoomSigue, posBoton, tiemposFormulario,
} from "./pantalla";

const C = TEMAS.cian, E = TEMAS.editorial, A = TEMAS.apple, K = TEMAS.calido;

/** Fondo + ventana estándar en vertical (980×1200, arriba de la zona de subtítulos). Contenido empieza en (50, 314). */
const Fondo: React.FC<{ tema: Tema; children?: React.ReactNode }> = ({ tema, children }) => (
  <AbsoluteFill><Cuadricula tema={tema} /><Vineta fuerza={tema.claro ? 0.1 : 0.5} />{children}</AbsoluteFill>
);
const VEN = { left: 50, top: 250, width: 980, height: 1200 };
const EnVentana: React.FC<{ tema: Tema; titulo?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ tema, titulo, children, style }) => (
  <Fondo tema={tema}><Ventana tema={tema} titulo={titulo} style={{ ...VEN, ...style }}>{children}</Ventana></Fondo>
);

const TERM: LineaTerm[] = [
  { t: 0.2, tipo: "cmd", txt: "ia \"cotiza 40 rollos de 10×15\"" },
  { t: 1.6, tipo: "spin", txt: "Leyendo el pedido y la lista de precios…" },
  { t: 2.2, tipo: "ok", txt: "Precio calculado: $8,640 MXN" },
  { t: 2.5, tipo: "ok", txt: "PDF creado: cotizacion-0142.pdf" },
  { t: 2.8, tipo: "ok", txt: "Enviado al cliente por chat" },
  { t: 3.2, tipo: "cmd", txt: "" },
];
const FILAS = [
  { c: "Ferretería López", p: "Etiqueta 5×5", m: 1850 }, { c: "Panadería Sol", p: "Rollo 10×15", m: 8640 },
  { c: "Café Altura", p: "Etiqueta kraft", m: 2300 }, { c: "Dulces Mary", p: "Sticker redondo", m: 1200 },
  { c: "Miel del Valle", p: "Etiqueta frasco", m: 3150 }, { c: "Salsas Doña Rosa", p: "Rollo 8×12", m: 5400 },
];
const CHAT_Q = "Avísale a Juan que su pedido sale el lunes";
const CHAT_R = "¡Hola, Juan! Tu pedido de 40 rollos ya está listo y sale el lunes temprano. Te mando la guía en cuanto se envíe.";
const BOTONES: [string, string][] = [["📥", "Leads"], ["🧾", "Cotizar"], ["💬", "Responder"], ["📅", "Agendar"], ["📊", "Reporte"], ["⚙️", "Ajustes"]];
const CAMPOS: [string, string][] = [["Cliente", "Ferretería López"], ["Producto", "500 etiquetas 5×5 cm"], ["Total", "$1,850 MXN"]];
const MENSAJES = [
  { t: 0.2, de: "cliente" as const, txt: "Buenas, ¿cuánto me salen 500 etiquetas?" },
  { t: 0.9, de: "cliente" as const, voz: "0:07" },
  { t: 2.0, de: "bot" as const, txt: "¡Hola! 500 etiquetas de 5×5 cm: $1,850. ¿Te la mando en PDF? 📄", etiqueta: "respuesta automática · 4 s" },
  { t: 3.3, de: "cliente" as const, txt: "Sí, porfa 🙌" },
];

/* --- zoom que sigue: escritorio 1600×1000 con un formulario --- */
const tf = tiemposFormulario(CAMPOS, 0.4);
const Escritorio: React.FC<{ tema: Tema; cursor?: boolean }> = ({ tema, cursor = true }) => (
  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 30% 20%, ${tema.acento2}55, ${tema.fondo2} 60%)` }}>
    <Ventana tema={tema} titulo="Cotizador" style={{ left: 100, top: 60, width: 1400, height: 880 }}><AppFormulario tema={tema} campos={CAMPOS} t0={0.4} /></Ventana>
    {cursor && <Cursor tema={tema} tam={1} clics={[...tf.ini.map((t) => t - 0.05), tf.boton]}
      claves={[{ t: 0, x: 1300, y: 900 }, { t: tf.ini[0] - 0.3, x: 420, y: 345 }, { t: tf.ini[1] - 0.3, x: 420, y: 488 }, { t: tf.ini[2] - 0.3, x: 420, y: 631 },
        { t: tf.boton - 0.25, x: 800, y: 760 }]} />}
  </div>
);
const ZOOM_CLAVES = [{ t: 0, x: 800, y: 500, z: 1 }, { t: 0.45, x: 600, y: 345, z: 2.2 }, { t: tf.ini[1], x: 600, y: 488, z: 2.2 }, { t: tf.ini[2], x: 600, y: 631, z: 2.2 },
  { t: tf.boton, x: 800, y: 740, z: 1.7 }, { t: tf.boton + 0.9, x: 800, y: 500, z: 1.05 }];

const CursorBotones: React.FC<{ tema: Tema; variante: "flecha" | "foco" }> = ({ tema, variante }) => {
  const P = (i: number) => ({ x: posBoton(i).x + 50 + 40, y: posBoton(i).y + 314 + 30 });
  const clics = [1.0, 1.75, 2.5, 3.25];
  const orden = [1, 2, 4, 5];
  const claves = [{ t: 0, x: 980, y: 1600 }, ...orden.flatMap((b, k) => [{ t: clics[k] - 0.45, ...P(b) }, { t: clics[k] + 0.1, ...P(b) }])];
  return <EnVentana tema={tema} titulo="Mi negocio">
    <AppBotones tema={tema} botones={BOTONES} activos={orden.map((i, k) => ({ i, t: clics[k] }))} />
    <div style={{ position: "absolute", left: -50, top: -314, width: 1080, height: 1920 }}>
      <Cursor tema={tema} variante={variante} claves={claves} clics={clics} tam={variante === "foco" ? 2.2 : 1.9} />
    </div>
  </EnVentana>;
};

export const DEMOS_PANTALLA: Demo[] = [
  // ---- pantallas simuladas
  { cat: "PANTALLA", nombre: "Terminal que se escribe sola", el: <EnVentana tema={C} titulo="Terminal"><AppTerminal tema={C} lineas={TERM} /></EnVentana> },
  { cat: "PANTALLA", nombre: "Terminal · zoom a lo importante", tema: "apple", el: (
    <ZoomSigue ancho={1080} alto={1920} claves={[{ t: 0, x: 540, y: 960, z: 1 }, { t: 1.7, x: 540, y: 960, z: 1 }, { t: 2.3, x: 390, y: 560, z: 1.65 }, { t: 3.6, x: 390, y: 610, z: 1.65 }]}>
      <EnVentana tema={A} titulo="Terminal"><AppTerminal tema={A} lineas={TERM} /></EnVentana></ZoomSigue>) },
  { cat: "PANTALLA", nombre: "Chat con IA · respuesta en vivo", el: <EnVentana tema={C}><AppChat tema={C} pregunta={CHAT_Q} respuesta={CHAT_R} /></EnVentana> },
  { cat: "PANTALLA", nombre: "Chat con IA · entrega una cotización", tema: "apple", el: (
    <EnVentana tema={A}><AppChat tema={A} pregunta="Cotiza 500 etiquetas de 5×5" respuesta="Listo, aquí está:" extra={<TarjetaCotizacion tema={A} concepto="500 etiquetas 5×5 cm" total="$1,850" />} /></EnVentana>) },
  { cat: "PANTALLA", nombre: "Hoja que se llena sola", tema: "apple", el: <EnVentana tema={A} titulo="Cotizaciones del día"><AppHoja tema={A} filas={FILAS} /></EnVentana> },
  { cat: "PANTALLA", nombre: "Navegador · escribe y carga", el: <Fondo tema={C}><Navegador tema={C} url="tunegocio.com/cotiza" titulo="Cotiza en 30 segundos" style={VEN} /></Fondo> },
  { cat: "PANTALLA", nombre: "Flujo de automatización", el: (
    <Fondo tema={C}><Flujo tema={C} nodos={[{ ic: "✉", t: "Llega un mensaje", sub: "chat, correo o formulario" }, { ic: "✦", t: "La IA lo entiende" },
      { ic: "$", t: "Arma la cotización" }, { ic: "➤", t: "La envía al cliente" }, { ic: "✓", t: "Queda en tu CRM" }]} /></Fondo>) },
  { cat: "PANTALLA", nombre: "Flujo · se divide en ramas", tema: "calido", el: (
    <Fondo tema={K}><Flujo tema={K} variante="ramas" nodos={[{ ic: "👤", t: "Nuevo contacto", sub: "a las 11:48 p.m." }, { ic: "✦", t: "La IA lo clasifica" },
      { ic: "🧾", t: "Cotiza" }, { ic: "📅", t: "Agenda" }, { ic: "🔁", t: "Da seguimiento" }]} /></Fondo>) },
  { cat: "PANTALLA", nombre: "Código que se corrige solo", tema: "editorial", el: (
    <EnVentana tema={E} titulo="Editor"><AppCodigo tema={E} lineas={[
      { txt: "// precio por etiqueta" }, { txt: "const precio = 3.5;", tipo: "-" }, { txt: "const precio = tabla[tamaño];", tipo: "+" },
      { txt: "" }, { txt: "function cotizar(cliente, piezas) {" }, { txt: "  return precio * piezas;", tipo: "-" },
      { txt: "  const total = precio * piezas;", tipo: "+" }, { txt: "  enviarPDF(cliente, total);", tipo: "+" }, { txt: "  return total;", tipo: "+" }, { txt: "}" },
    ]} /></EnVentana>) },
  { cat: "PANTALLA", nombre: "Formulario que se llena solo", tema: "apple", el: <EnVentana tema={A} titulo="Cotizador"><AppFormulario tema={A} campos={CAMPOS} /></EnVentana> },
  { cat: "PANTALLA", nombre: "CRM · de consulta a cotización", el: (
    <EnVentana tema={C} titulo="Clientes"><AppCRM tema={C} columnas={["Consulta", "Cotizado", "Ganado"]} tarjetas={[
      { n: "Ferretería López", m: "$1,850", ruta: [{ t: 0, col: 0, fila: 0 }, { t: 0.8, col: 1, fila: 0 }, { t: 2.2, col: 2, fila: 0 }] },
      { n: "Panadería Sol", m: "$8,640", ruta: [{ t: 0, col: 0, fila: 1 }, { t: 1.4, col: 1, fila: 1 }, { t: 2.9, col: 2, fila: 1 }] },
      { n: "Café Altura", m: "$2,300", ruta: [{ t: 0, col: 0, fila: 2 }, { t: 2.0, col: 1, fila: 0 }] },
      { n: "Dulces Mary", m: "$1,200", ruta: [{ t: 0, col: 1, fila: 2 }] },
      { n: "Miel del Valle", m: "$3,150", ruta: [{ t: 0, col: 0, fila: 3 }] },
    ]} /></EnVentana>) },
  { cat: "PANTALLA", nombre: "Mensajes · respuesta automática", tema: "calido", el: <EnVentana tema={K}><AppMensajes tema={K} contacto="Ferretería López" mensajes={MENSAJES} /></EnVentana> },
  // ---- efectos sobre la pantalla (sirven también con grabación real)
  { cat: "CURSOR", nombre: "Cursor gigante con clics", el: <CursorBotones tema={C} variante="flecha" /> },
  { cat: "CURSOR", nombre: "Cursor · foco de presentación", tema: "apple", el: <CursorBotones tema={A} variante="foco" /> },
  { cat: "CÁMARA", nombre: "Zoom que sigue al cursor", el: (
    <Fondo tema={C}><ZoomSigue ancho={1600} alto={1000} vh={1150} claves={ZOOM_CLAVES} style={{ top: 280 }}><Escritorio tema={C} /></ZoomSigue></Fondo>) },
  { cat: "FOCO", nombre: "Foco · se apaga todo lo demás", el: (
    <Fondo tema={C}><Ventana tema={C} titulo="Cotizaciones del día" style={VEN}><AppHoja tema={C} filas={FILAS} /></Ventana>
      <Foco tema={C} x={62} y={862} w={956} h={92} t0={2.5} nota="Se suma solo" /></Fondo>) },
  { cat: "FOCO", nombre: "Foco · recuadro con nota", tema: "apple", el: (
    <Fondo tema={A}><Navegador tema={A} url="tunegocio.com/cotiza" titulo="Cotiza en 30 segundos" style={VEN} />
      <Foco tema={A} variante="recuadro" x={106} y={558} w={306} h={84} t0={2.1} nota="Aquí das clic" notaAbajo /></Fondo>) },
  { cat: "3D", nombre: "Ventana inclinada 3D", el: (
    <Fondo tema={C}><Presentacion3D tema={C} capas={[<Ventana key={0} tema={C} style={{ inset: 0 }}><AppChat tema={C} pregunta={CHAT_Q} respuesta={CHAT_R} /></Ventana>]} /></Fondo>) },
  { cat: "3D", nombre: "Pila de ventanas", tema: "editorial", el: (
    <Fondo tema={E}><Presentacion3D tema={E} variante="pila" capas={[
      <Ventana key={0} tema={E} titulo="Terminal" style={{ inset: 0 }}><AppTerminal tema={E} lineas={TERM.map((l) => ({ ...l, t: 0 }))} /></Ventana>,
      <Ventana key={1} tema={E} titulo="Cotizaciones" style={{ inset: 0 }}><AppHoja tema={E} filas={FILAS} t0={0} paso={0} /></Ventana>,
      <Ventana key={2} tema={E} titulo="Clientes" style={{ inset: 0 }}><AppMensajes tema={E} contacto="Café Altura" mensajes={MENSAJES.map((m) => ({ ...m, t: 0 }))} /></Ventana>,
    ]} /></Fondo>) },
  { cat: "3D", nombre: "Despiece en capas", el: (
    <Fondo tema={C}><Presentacion3D tema={C} variante="despiece" capas={[
      <Ventana key={0} tema={C} titulo="Cotizaciones" style={{ inset: 0 }}><AppHoja tema={C} filas={FILAS} t0={0} paso={0} /></Ventana>,
      <div key={1} style={{ position: "absolute", left: 120, top: 300 }}><TarjetaCotizacion tema={C} concepto="500 etiquetas 5×5 cm" total="$1,850" /></div>,
      <div key={2} style={{ position: "absolute", left: 470, top: 180, background: C.acento, color: "#05070A", fontFamily: "Inter", fontWeight: 900, fontSize: 44,
        padding: "18px 30px", borderRadius: 20 }}>✓ Enviada</div>,
    ]} /></Fondo>) },
  // ---- tú + la pantalla
  { cat: "CÁMARA", nombre: "Cámara burbuja sobre la pantalla", el: (
    <CamaraYPantalla tema={C} desde={2} pantalla={<Fondo tema={C}><Navegador tema={C} url="tunegocio.com/cotiza" titulo="Cotiza en 30 segundos" style={VEN} /></Fondo>} />) },
  { cat: "CÁMARA", nombre: "Pantalla dividida (tú abajo)", el: (
    <CamaraYPantalla tema={C} variante="dividida" desde={4} pantalla={<Fondo tema={C}><Ventana tema={C} style={{ left: 40, top: 60, width: 1000, height: 960 }}>
      <AppChat tema={C} pregunta={CHAT_Q} respuesta={CHAT_R} tam={32} /></Ventana></Fondo>} />) },
  { cat: "CÁMARA", nombre: "Tú delante de la pantalla", el: (
    <CamaraYPantalla tema={C} variante="delante" desde={6} pantalla={<Fondo tema={C}><Ventana tema={C} titulo="Cotizaciones del día" style={{ left: 50, top: 150, width: 980, height: 900 }}>
      <AppHoja tema={C} filas={FILAS} /></Ventana></Fondo>} />) },
  // ---- apoyos para enseñar
  { cat: "DEMO", nombre: "A mano vs. con IA", el: <Fondo tema={C}><AManoVsIA tema={C} /></Fondo> },
  { cat: "DEMO", nombre: "Atajo de teclado", tema: "apple", el: (
    <Fondo tema={A}><Ventana tema={A} titulo="Editor" style={VEN}><AppCodigo tema={A} lineas={[{ txt: "// pídele a la IA:" }, { txt: "cotiza 500 etiquetas de 5×5", tipo: "+" }]} t0={0} /></Ventana>
      <AbsoluteFill style={{ background: "rgba(240,242,247,0.55)" }} /><Atajo tema={A} teclas={["Ctrl", "Enter"]} t0={0.9} y={820} /></Fondo>) },
  { cat: "DEMO", nombre: "Barra de pasos", el: (
    <Fondo tema={C}><BarraPasos tema={C} pasos={["Crea tu cuenta", "Conecta tu chat", "Sube tus precios", "Actívalo"]} actual={1} />
      <Ventana tema={C} style={{ ...VEN, top: 330, height: 1120 }}><AppMensajes tema={C} contacto="Panadería Sol" mensajes={MENSAJES} /></Ventana></Fondo>) },
  { cat: "DEMO", nombre: "Tiempo ahorrado", el: <Fondo tema={C}><TiempoAhorrado tema={C} /></Fondo> },
];
