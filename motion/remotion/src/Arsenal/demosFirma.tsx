/* Demos del arsenal FIRMA (catálogo FIR-Catalogo). Usan la toma de prueba, su recorte y su seguimiento (toma.track.json). */
import { TEMAS } from "./base";
import type { Demo } from "./demos";
import { CongeladoJugada, EtiquetaSigue, FocoConfesion, MiniTu, Pensamientos, PersonaASCII, RayosX, SalirCelular, SiluetaVentana, TarjetaEnMano } from "./firma";

const C = TEMAS.cian, A = TEMAS.apple, K = TEMAS.calido, E = TEMAS.editorial;

export const DEMOS_FIRMA: Demo[] = [
  { cat: "FIRMA", nombre: "Rayos X · escáner", el: <RayosX tema={C} desde={1} /> },
  { cat: "FIRMA", nombre: "Rayos X · el sistema dentro de ti", el: <RayosX tema={C} variante="sistema" desde={4} /> },
  { cat: "FIRMA", nombre: "Silueta-ventana · otro video dentro de ti", el: <SiluetaVentana tema={C} clip="arsenal/clips/c12.mp4" desde={2} /> },
  { cat: "FIRMA", nombre: "Silueta-ventana · color de marca", tema: "editorial", el: <SiluetaVentana tema={E} variante="color" texto="TU NEGOCIO" desde={6} /> },
  { cat: "FIRMA", nombre: "Tú en ASCII (la IA te lee)", el: <PersonaASCII tema={C} desde={3} /> },
  { cat: "FIRMA", nombre: "Tú en puntos", tema: "calido", el: <PersonaASCII tema={K} variante="puntos" celda={18} desde={7} /> },
  { cat: "FIRMA", nombre: "Mini tú sobre el tablero", el: <MiniTu tema={C} desde={2} /> },
  { cat: "FIRMA", nombre: "Mini tú en la terminal", el: <MiniTu tema={C} variante="terminal" desde={5} escala={0.38} x={760} /> },
  { cat: "FIRMA", nombre: "Salir del celular", el: <SalirCelular tema={C} texto="Esto ya no es un post" desde={4} /> },
  { cat: "FIRMA", nombre: "Pensamientos · burbujas", el: <Pensamientos tema={C} desde={1} /> },
  { cat: "FIRMA", nombre: "Pensamientos · íconos", tema: "calido", el: <Pensamientos tema={K} variante="iconos" desde={6} /> },
  { cat: "FIRMA", nombre: "Foco de confesión", el: <FocoConfesion tema={C} texto="LO QUE NADIE TE DICE" desde={3} /> },
  { cat: "FIRMA", nombre: "Foco de confesión · solo la cara", el: <FocoConfesion tema={C} variante="cara" desde={8} /> },
  { cat: "FIRMA", nombre: "Congelado con jugada", el: <CongeladoJugada tema={C} desde={5} /> },
  { cat: "SEGUIMIENTO", nombre: "Etiqueta que sigue tu cabeza", el: <EtiquetaSigue tema={C} desde={2} /> },
  { cat: "SEGUIMIENTO", nombre: "Tarjeta en tu mano · cotización", el: <TarjetaEnMano tema={C} desde={0} /> },
  { cat: "SEGUIMIENTO", nombre: "Tarjeta en tu mano · mensaje", tema: "apple", el: <TarjetaEnMano tema={A} variante="notificacion" desde={6} /> },
];
