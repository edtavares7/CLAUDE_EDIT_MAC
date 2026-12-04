/* Lista de demos del catálogo: efecto + variante + tema. Agregar aquí cada efecto nuevo. */
import React from "react";
import { TEMAS } from "./base";
import { ContornoNeon, FondoNuevo, Holograma, LluviaDetras, MuroDetras, Orbita, RecortePapel, RompeMarco, TarjetasDetras, TextoDetras } from "./persona";
import { CambioEscena, Checklist, DemoGarabatos, GraficaCrece, LetrasVidrio, MundoInterfaz, MuroTitulares, TelefonoFlotante, ZoomDigital } from "./interfaz";
import { AlejarRevelar, CarruselMuestras, EscenaApple, ListaContador, Sandwich } from "./layouts";

const C = TEMAS.cian, E = TEMAS.editorial, A = TEMAS.apple, K = TEMAS.calido;
export type Demo = { cat: string; nombre: string; tema?: keyof typeof TEMAS; el: React.ReactNode };

export const DEMOS: Demo[] = [
  // ---- persona recortada
  { cat: "PERSONA", nombre: "Texto detrás · bloque", el: <TextoDetras tema={C} texto="IA" desde={0} /> },
  { cat: "PERSONA", nombre: "Texto detrás · portada de revista", tema: "editorial", el: <TextoDetras tema={E} texto="YO NO EDITÉ" variante="revista" desde={2} /> },
  { cat: "PERSONA", nombre: "Texto detrás · contorno que se llena", el: <TextoDetras tema={C} texto="VENDE" variante="contorno" desde={4} /> },
  { cat: "PERSONA", nombre: "Texto detrás · palabras apiladas", tema: "calido", el: <TextoDetras tema={K} texto="TU NEGOCIO" variante="apilado" desde={6} /> },
  { cat: "PERSONA", nombre: "Rompe el marco · tarjeta", el: <RompeMarco tema={C} etiqueta="● EN VIVO" desde={1} /> },
  { cat: "PERSONA", nombre: "Rompe el marco · teléfono", el: <RompeMarco tema={C} variante="telefono" desde={3} /> },
  { cat: "PERSONA", nombre: "Rompe el marco · polaroid", tema: "apple", el: <RompeMarco tema={A} variante="polaroid" etiqueta="primer cliente" desde={5} /> },
  { cat: "PERSONA", nombre: "Órbita · fichas", el: <Orbita tema={C} desde={0} /> },
  { cat: "PERSONA", nombre: "Órbita · anillo de luz", el: <Orbita tema={C} variante="anillo" items={["✓", "IA", "$", "⚡"]} desde={3} /> },
  { cat: "PERSONA", nombre: "Órbita · palabras", tema: "calido", el: <Orbita tema={K} variante="palabras" items={["LEADS", "VENTAS", "IA", "TIEMPO"]} desde={6} /> },
  { cat: "PERSONA", nombre: "Muro de videos · oleada", el: <MuroDetras tema={C} desde={1} /> },
  { cat: "PERSONA", nombre: "Muro de videos · filas que corren", el: <MuroDetras tema={C} variante="filas" desde={4} /> },
  { cat: "PERSONA", nombre: "Muro de videos · inclinado", tema: "editorial", el: <MuroDetras tema={E} variante="inclinado" desde={7} /> },
  { cat: "PERSONA", nombre: "Tarjetas flotantes detrás", el: <TarjetasDetras tema={C} desde={2} /> },
  { cat: "PERSONA", nombre: "Tarjetas · abanico", el: <TarjetasDetras tema={C} variante="abanico" desde={5} /> },
  { cat: "PERSONA", nombre: "Tarjetas · cascada", el: <TarjetasDetras tema={C} variante="cascada" desde={8} /> },
  { cat: "PERSONA", nombre: "Fondo nuevo · estudio", el: <FondoNuevo tema={C} desde={0} /> },
  { cat: "PERSONA", nombre: "Fondo nuevo · modo retrato", el: <FondoNuevo tema={C} variante="retrato" desde={3} /> },
  { cat: "PERSONA", nombre: "Fondo nuevo · cuadrícula clara", tema: "apple", el: <FondoNuevo tema={A} variante="cuadricula" desde={6} /> },
  { cat: "PERSONA", nombre: "Fondo nuevo · degradado vivo", el: <FondoNuevo tema={C} variante="degradado" desde={8} /> },
  { cat: "PERSONA", nombre: "Recorte de papel · sticker", tema: "calido", el: <RecortePapel tema={K} desde={1} /> },
  { cat: "PERSONA", nombre: "Recorte de papel · stop-motion", tema: "calido", el: <RecortePapel tema={K} variante="stopmotion" titulo="paso a paso" desde={4} /> },
  { cat: "PERSONA", nombre: "Recorte de papel · collage", tema: "calido", el: <RecortePapel tema={K} variante="collage" titulo="mi semana" desde={7} /> },
  { cat: "PERSONA", nombre: "Holograma · proyector", el: <Holograma tema={C} desde={2} /> },
  { cat: "PERSONA", nombre: "Holograma · con glitch", el: <Holograma tema={C} variante="glitch" desde={5} /> },
  { cat: "PERSONA", nombre: "Contorno neón", el: <ContornoNeon tema={C} desde={1} /> },
  { cat: "PERSONA", nombre: "Eco (estela de copias)", el: <ContornoNeon tema={C} variante="eco" desde={4} /> },
  { cat: "PERSONA", nombre: "Clones", el: <ContornoNeon tema={C} variante="doble" desde={2} /> },
  { cat: "PERSONA", nombre: "Lluvia detrás", el: <LluviaDetras tema={C} desde={6} /> },
  // ---- interfaz, texto y garabatos
  { cat: "INTERFAZ", nombre: "Teléfono flotante", el: <TelefonoFlotante tema={C} /> },
  { cat: "INTERFAZ", nombre: "Teléfono flotante · tu video adentro", el: <TelefonoFlotante tema={C} variante="mano" desde={2} /> },
  { cat: "INTERFAZ", nombre: "Teléfonos · trío", tema: "apple", el: <TelefonoFlotante tema={A} variante="trio" /> },
  { cat: "INTERFAZ", nombre: "Mundo interfaz · flotando", el: <MundoInterfaz tema={C} desde={1} /> },
  { cat: "INTERFAZ", nombre: "Mundo interfaz · alrededor", el: <MundoInterfaz tema={C} variante="alrededor" desde={5} /> },
  { cat: "INTERFAZ", nombre: "Mundo interfaz · pila", tema: "apple", el: <MundoInterfaz tema={A} variante="pila" /> },
  { cat: "TEXTO", nombre: "Muro de titulares · noticias", el: <MuroTitulares tema={C} desde={3} /> },
  { cat: "TEXTO", nombre: "Muro de titulares · notas", el: <MuroTitulares tema={C} variante="notas" desde={6} /> },
  { cat: "TEXTO", nombre: "Muro de titulares · comentarios", el: <MuroTitulares tema={C} variante="comentarios" desde={8} /> },
  { cat: "TEXTO", nombre: "Garabato vivo · marcador", el: <DemoGarabatos tema={C} desde={1} /> },
  { cat: "TEXTO", nombre: "Garabato vivo · tiza", el: <DemoGarabatos tema={C} variante="tiza" desde={4} /> },
  { cat: "TEXTO", nombre: "Garabato vivo · pizarrón", el: <DemoGarabatos tema={C} variante="pizarra" /> },
  { cat: "TEXTO", nombre: "Letras de vidrio · gigante", el: <LetrasVidrio tema={C} texto="CLARO" desde={2} /> },
  { cat: "TEXTO", nombre: "Letras de vidrio · pastilla", el: <LetrasVidrio tema={C} texto="sin editor" variante="pastilla" desde={5} /> },
  { cat: "TEXTO", nombre: "Letras de vidrio · teclas", el: <LetrasVidrio tema={C} texto="LEADS" variante="teclas" desde={8} /> },
  { cat: "CÁMARA", nombre: "Zoom digital · mira", el: <ZoomDigital tema={C} desde={1} /> },
  { cat: "CÁMARA", nombre: "Zoom digital · lupa", el: <ZoomDigital tema={C} variante="lupa" desde={4} /> },
  { cat: "CÁMARA", nombre: "Cambio con destello + etiqueta IA", el: <CambioEscena tema={C} desde={6} /> },
  { cat: "DATOS", nombre: "Checklist", el: <Checklist tema={C} /> },
  { cat: "DATOS", nombre: "Gráfica que crece · barras", el: <GraficaCrece tema={C} /> },
  { cat: "DATOS", nombre: "Gráfica que crece · línea", tema: "apple", el: <GraficaCrece tema={A} variante="linea" /> },
  // ---- layouts completos
  { cat: "LAYOUT", nombre: "Estilo Apple · gancho", tema: "apple", el: <EscenaApple tema={A} desde={1} /> },
  { cat: "LAYOUT", nombre: "Estilo Apple · chat que escribe", tema: "apple", el: <EscenaApple tema={A} variante="chat" desde={3} /> },
  { cat: "LAYOUT", nombre: "Estilo Apple · archivo de estilo", tema: "apple", el: <EscenaApple tema={A} variante="archivo" desde={5} /> },
  { cat: "LAYOUT", nombre: "Estilo Apple · versión oscura", el: <EscenaApple tema={C} desde={7} /> },
  { cat: "LAYOUT", nombre: "Sándwich · título", tema: "editorial", el: <Sandwich tema={E} desde={1} /> },
  { cat: "LAYOUT", nombre: "Sándwich · número gigante", tema: "editorial", el: <Sandwich tema={E} variante="numero" desde={4} /> },
  { cat: "LAYOUT", nombre: "Sándwich · crudo", el: <Sandwich tema={C} variante="antes" desde={7} /> },
  { cat: "LAYOUT", nombre: "Lista con contador", el: <ListaContador tema={C} desde={1} /> },
  { cat: "LAYOUT", nombre: "Lista · ruleta", el: <ListaContador tema={C} variante="ruleta" desde={4} /> },
  { cat: "LAYOUT", nombre: "Carrusel de muestras", el: <CarruselMuestras tema={C} /> },
  { cat: "LAYOUT", nombre: "Carrusel en teléfono", el: <CarruselMuestras tema={C} variante="telefono" /> },
  { cat: "LAYOUT", nombre: "Alejar y revelar · tarjeta", el: <AlejarRevelar tema={C} desde={2} /> },
  { cat: "LAYOUT", nombre: "Alejar y revelar · monitor", tema: "apple", el: <AlejarRevelar tema={A} variante="monitor" desde={6} /> },
];
