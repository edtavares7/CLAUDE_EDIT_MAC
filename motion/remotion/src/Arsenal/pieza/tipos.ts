/* PLANTILLA UNIVERSAL DE PIEZA — formato de pieza.json (lo escribe herramientas/nivel2.py y lo completa Claude).
   Un video = la toma cortada (con su audio) + una lista de efectos del arsenal en el tiempo + subtítulos de marca + sonidos + música. */
import type { Tema } from "../base";
import type { Golpe } from "../sonido";

/** e=1 palabra enfatizada · v=volumen de la voz 0–1 · ic=ícono (lucide) · tachar=se tacha después de decirla */
export type Palabra = { word: string; start: number; end: number; e?: number; v?: number; ic?: string; tachar?: boolean };

export type SubsCfg = {
  activo: boolean; fuente?: string; tamano: number; color: string; resaltado: string; borde: string; grosor_borde: number;
  sombra?: number; mayusculas: boolean; posicion_vertical: number; palabras_por_linea: number; pop?: boolean;
  estilo?: "karaoke" | "golpe" | "caja" | "iconos" | "volumen" | "gigante" | "editorial" | "mano" | "decodificar" | "tachar" | "contador" | "3d" | "bilingue";
  fuente_estilo?: string;                   // fuerza una fuente (nombre corto de fuentes.ts) aunque el estilo traiga otra
  color_enfasis?: string;                   // color de las palabras enfatizadas (por defecto el resaltado)
  esquivar_cara?: boolean; track?: string;  // no tapar la cara (seguimiento de la toma base)
  ocultar_en_pausas?: boolean;              // en un silencio la pantalla se queda limpia
  segunda?: { ini: number; fin: number; txt: string }[]; // estilo bilingue: segunda línea (traducción)
};

/** Acabado tipo cámara. LUT de color se aplica solo a la toma (antes de los gráficos); lo demás va sobre todo el cuadro. */
export type Acabado = {
  lut?: string; lut_fuerza?: number;        // marca\luts\<lut>.cube (ver herramientas\looks.py)
  grano?: number; vineta?: number; aberracion?: number; halacion?: number;   // 0–1 (post en FFmpeg)
  temblor?: number;                         // 0–1 cámara en mano sutil (Remotion)
  destellos?: "cortes" | "no";              // destellos de luz en los cortes
  cortes?: number[];                        // segundos de cada corte (los pone nivel2.py desde plan.json)
};

export type EfectoSpec = {
  desde: number; hasta: number;            // segundos del video final
  efecto: string;                           // id del catálogo (TextoDetras, AppChat, Comprobante, Rotulo…)
  variante?: string;
  props?: Record<string, unknown>;          // textos, números, etc. del componente
  subs?: boolean;                           // ¿subtítulos encima durante el efecto? (por defecto: sí en efectos sobre la toma, no en pantallas)
  entrada?: "corte" | "fundido" | "destello" | "zoom";
  sonido?: boolean;                         // usar la receta de sonido del catálogo (sonidos_demo) o la del tipo
  sonidos_demo?: string;                    // nombre del demo en sfxDemos.ts (lo pone nivel2.py)
  tramo?: { toma: string; persona?: string; track?: string }; // recorte de este tramo (lo prepara nivel2.py para efectos con persona)
  nota?: string;                            // por qué está aquí (para revisar con el usuario)
};

/** Rectángulo en píxeles del video FUENTE: [x, y, ancho, alto]. */
export type Rect = [number, number, number, number];

/** Cómo se acomoda la toma y dónde caen los motion graphics.
    vertical        9:16, la toma llena el cuadro (por defecto).
    mitad           9:16; cuando hay un efecto de pantalla/app, la toma baja a la mitad inferior y el motion graphic ocupa la mitad superior.
    pantalla_y_cara 9:16 desde una grabación HORIZONTAL de pantalla con cámara: arriba la pantalla (rect `pantalla`), abajo tu cara (rect `cara`).
    horizontal      16:9; la toma llena; los efectos de pantalla/app aparecen en un panel lateral y la toma se corre a un lado.
    4x5 · 1x1       recorte del vertical centrado en la cara (feed de Instagram/Facebook); rótulos, subtítulos y pantallas se reacomodan al cuadro. */
export type Formato = {
  layout: "vertical" | "mitad" | "pantalla_y_cara" | "horizontal" | "4x5" | "1x1";
  fuente?: { w: number; h: number };        // tamaño del video base (lo pone nivel2.py)
  cara?: Rect;                              // zona de la cara en la fuente (seguir.py la calcula)
  pantalla?: Rect;                          // zona de la pantalla en la fuente
  proporcion?: number;                      // parte de arriba (0–1) en mitad / pantalla_y_cara
  panel?: "derecha" | "izquierda";          // horizontal
};

export type PiezaProps = {
  proyecto: string; pieza: string;
  fps: number; ancho: number; alto: number; dur: number;
  formato?: Formato;
  acabado?: Acabado;
  base: string;                             // ruta en public/ de la toma cortada con audio (corte.mp4)
  tema: Tema;
  subs: SubsCfg;
  palabras: Palabra[];
  efectos: EfectoSpec[];
  sonidos?: Golpe[];
  musica?: { src: string; base?: number; bajo?: number } | null;
  volumen_sfx?: number;
};
