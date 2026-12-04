/* Demos del arsenal PRUEBA Y DINERO (catálogo PRU-Catalogo). Datos de muestra inventados: en un video real van los datos verdaderos. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cuadricula, TEMAS, Tema, Vineta } from "./base";
import type { Demo } from "./demos";
import { Calculadora, Clientes, Comparar, Comprobante, Concepto, PagosRecibidos, Resena, Resenas, Sello, Testimonio, Ventas } from "./prueba";

const C = TEMAS.cian, E = TEMAS.editorial, A = TEMAS.apple, K = TEMAS.calido;
const Fondo: React.FC<{ tema: Tema; children?: React.ReactNode }> = ({ tema, children }) => (
  <AbsoluteFill><Cuadricula tema={tema} /><Vineta fuerza={tema.claro ? 0.1 : 0.5} />{children}</AbsoluteFill>
);

const CONCEPTOS: Concepto[] = [["Etiqueta 5×5 cm", 500, 3.2], ["Rollo térmico 10×15", 4, 216], ["Diseño de etiqueta", 1, 450]];
const PAGOS = [{ de: "Ferretería López", monto: 1850 }, { de: "Panadería Sol", monto: 8640 }, { de: "Café Altura", monto: 2300 }, { de: "Dulces Mary", monto: 1200 },
  { de: "Miel del Valle", monto: 3150 }, { de: "Salsas Doña Rosa", monto: 5400 }, { de: "Tortillería La Güera", monto: 980 }];
const RESENAS: Resena[] = [
  { n: "Mariana Ruiz", txt: "Me contestan a los clientes aunque yo esté dormida. Ya no pierdo pedidos.", cuando: "hace 2 días" },
  { n: "Jorge Salinas", txt: "Pasé de cotizar en 2 horas a hacerlo en minutos. Lo recomiendo.", cuando: "hace 1 semana" },
  { n: "Paty Hernández", txt: "Súper claro y práctico. Lo apliqué el mismo día.", cuando: "hace 3 días" },
  { n: "Luis Ortega", txt: "Mis clientes sienten que los atiendo al instante.", cuando: "hace 5 días" },
  { n: "Caro Méndez", txt: "Lo mejor que hice este año por mi negocio.", cuando: "hace 2 semanas" },
  { n: "Toño Ramírez", txt: "Recuperé la inversión con la primera venta.", cuando: "hace 4 días" },
];
const horas = (v: number) => (v >= 60 ? `${Math.round(v / 60)} h` : `${Math.max(1, Math.round(v))} min`);
const miles = (v: number) => `$${Math.round(v)}k`;

export const DEMOS_PRUEBA: Demo[] = [
  { cat: "COMPROBANTE", nombre: "Ticket que se imprime + PAGADO", tema: "calido", el: <Fondo tema={K}><Comprobante tema={K} negocio="ETIQUETAS DEL NORTE" conceptos={CONCEPTOS} /></Fondo> },
  { cat: "COMPROBANTE", nombre: "Factura que llega + sello", tema: "apple", el: <Fondo tema={A}><Comprobante tema={A} variante="factura" negocio="Tu Negocio S.A. de C.V." conceptos={CONCEPTOS} /></Fondo> },
  { cat: "COMPROBANTE", nombre: "Pago recibido (recibo digital)", el: <Fondo tema={C}><Comprobante tema={C} variante="recibo" conceptos={[["Cotización", 1, 1850]]} /></Fondo> },
  { cat: "VENTAS", nombre: "Tablero de ventas", el: <Fondo tema={C}><Ventas tema={C} /></Fondo> },
  { cat: "VENTAS", nombre: "Contador odómetro", el: <Fondo tema={C}><Ventas tema={C} variante="contador" /></Fondo> },
  { cat: "VENTAS", nombre: "Meta superada + confeti", tema: "calido", el: <Fondo tema={K}><Ventas tema={K} variante="meta" /></Fondo> },
  { cat: "PAGOS", nombre: "Pagos llegando al celular", el: <Fondo tema={C}><PagosRecibidos tema={C} pagos={PAGOS} /></Fondo> },
  { cat: "PAGOS", nombre: "Lluvia de monedas", tema: "calido", el: <Fondo tema={K}><PagosRecibidos tema={K} variante="monedas" pagos={PAGOS} /></Fondo> },
  { cat: "PAGOS", nombre: "Billetes que se apilan", el: <Fondo tema={C}><Clientes tema={C} variante="billetes" /></Fondo> },
  { cat: "RESEÑAS", nombre: "Reseñas que llegan", tema: "apple", el: <Fondo tema={A}><Resenas tema={A} resenas={RESENAS} /></Fondo> },
  { cat: "RESEÑAS", nombre: "Muro de reseñas", el: <Fondo tema={C}><Resenas tema={C} variante="muro" resenas={RESENAS} /></Fondo> },
  { cat: "RESEÑAS", nombre: "Calificación gigante", tema: "calido", el: <Fondo tema={K}><Resenas tema={K} variante="calificacion" resenas={RESENAS} /></Fondo> },
  { cat: "TESTIMONIO", nombre: "Cita con marcatextos", tema: "editorial", el: <Fondo tema={E}><Testimonio tema={E} /></Fondo> },
  { cat: "TESTIMONIO", nombre: "Captura de chat resaltada", el: <Fondo tema={C}><Testimonio tema={C} variante="chat" /></Fondo> },
  { cat: "TESTIMONIO", nombre: "Correo con círculo y marcatextos", tema: "apple", el: <Fondo tema={A}><Testimonio tema={A} variante="correo" /></Fondo> },
  { cat: "NÚMEROS", nombre: "Antes → después (métricas)", el: (
    <Fondo tema={C}><Comparar tema={C} metricas={[
      { n: "Tiempo de respuesta", antes: 360, despues: 2, fmt: horas, menosEsMejor: true },
      { n: "Cotizaciones por semana", antes: 8, despues: 35 },
      { n: "Ventas del mes", antes: 42, despues: 118, fmt: miles },
      { n: "Clientes sin respuesta", antes: 23, despues: 0, menosEsMejor: true },
    ]} /></Fondo>) },
  { cat: "NÚMEROS", nombre: "Deslizador antes / después", tema: "editorial", el: <Fondo tema={E}><Comparar tema={E} variante="deslizador" /></Fondo> },
  { cat: "NÚMEROS", nombre: "Embudo de ventas", el: (
    <Fondo tema={C}><Comparar tema={C} variante="embudo" etapas={[["visitas", 1000], ["consultas", 120], ["cotizaciones", 45], ["ventas", 18]]} /></Fondo>) },
  { cat: "NÚMEROS", nombre: "Calculadora de resultados", el: <Fondo tema={C}><Calculadora tema={C} /></Fondo> },
  { cat: "NÚMEROS", nombre: "Dinero que se escapa", el: <Fondo tema={C}><Calculadora tema={C} variante="fuga" resultado={38400} /></Fondo> },
  { cat: "SELLO", nombre: "Sello PAGADO de golpe", tema: "calido", el: <Fondo tema={K}><Sello tema={K} /></Fondo> },
  { cat: "SELLO", nombre: "Sello VENDIDO", el: <Fondo tema={C}><Sello tema={C} texto="VENDIDO" color={C.acento} /></Fondo> },
  { cat: "SELLO", nombre: "Insignia de garantía", tema: "apple", el: <Fondo tema={A}><Sello tema={A} variante="insignia" texto="GARANTÍA" /></Fondo> },
  { cat: "CLIENTES", nombre: "Contador de clientes", el: <Fondo tema={C}><Clientes tema={C} /></Fondo> },
];
