/* FUENTES del estudio (Google Fonts, libres) para títulos y subtítulos. Se usan por nombre corto en estilo.json / pieza.json:
   "subtitulos": { "fuente": "anton" }  ·  Rotulo props.fuente  ·  Los .ttf para FFmpeg están en marca\fuentes (herramientas\fuentes.py). */
import { loadFont as anton } from "@remotion/google-fonts/Anton";
import { loadFont as bebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as archivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as barlow } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as bigsh } from "@remotion/google-fonts/BigShoulders";
import { loadFont as sora } from "@remotion/google-fonts/Sora";
import { loadFont as manrope } from "@remotion/google-fonts/Manrope";
import { loadFont as jakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as spaceg } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as unbounded } from "@remotion/google-fonts/Unbounded";
import { loadFont as syne } from "@remotion/google-fonts/Syne";
import { loadFont as fraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as dmserif } from "@remotion/google-fonts/DMSerifDisplay";
import { loadFont as caveat } from "@remotion/google-fonts/Caveat";
import { loadFont as marker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as kalam } from "@remotion/google-fonts/Kalam";
import { loadFont as plexmono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as spacemono } from "@remotion/google-fonts/SpaceMono";
import { loadFont as bungee } from "@remotion/google-fonts/Bungee";
import { loadFont as lilita } from "@remotion/google-fonts/LilitaOne";
import { loadFont as chango } from "@remotion/google-fonts/Chango";
import { loadFont as titan } from "@remotion/google-fonts/TitanOne";
import { loadFont as montserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as instrument } from "@remotion/google-fonts/InstrumentSerif";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
/** nombre corto → [familia CSS, peso recomendado, papel] */
export const FUENTES: Record<string, [string, number, string]> = {
  montserrat: [montserrat("normal", { weights: ["800", "900"], ...L }).fontFamily, 800, "impacto (subtítulos de marca)"],
  inter: [inter("normal", { weights: ["800", "900"], ...L }).fontFamily, 800, "moderna neutra"],
  anton: [anton("normal", { weights: ["400"], ...L }).fontFamily, 400, "impacto condensada"],
  bebas: [bebas("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] }).fontFamily, 400, "impacto alta"],
  archivo: [archivo("normal", { weights: ["400"], ...L }).fontFamily, 400, "impacto gruesa"],
  barlow: [barlow("normal", { weights: ["800"], ...L }).fontFamily, 800, "condensada técnica"],
  bigshoulders: [bigsh("normal", { weights: ["900"], ...L }).fontFamily, 900, "condensada de cartel"],
  sora: [sora("normal", { weights: ["800"], ...L }).fontFamily, 800, "moderna redonda"],
  manrope: [manrope("normal", { weights: ["800"], ...L }).fontFamily, 800, "moderna limpia"],
  jakarta: [jakarta("normal", { weights: ["800"], ...L }).fontFamily, 800, "moderna amable"],
  spacegrotesk: [spaceg("normal", { weights: ["700"], ...L }).fontFamily, 700, "tech"],
  unbounded: [unbounded("normal", { weights: ["900"], ...L }).fontFamily, 900, "ancha llamativa"],
  syne: [syne("normal", { weights: ["800"], ...L }).fontFamily, 800, "creativa"],
  fraunces: [fraunces("normal", { weights: ["600", "900"], ...L }).fontFamily, 600, "editorial serif"],
  dmserif: [dmserif("normal", { weights: ["400"], ...L }).fontFamily, 400, "editorial elegante"],
  instrument: [instrument("normal", { weights: ["400"], ...L }).fontFamily, 400, "editorial fina"],
  caveat: [caveat("normal", { weights: ["700"], ...L }).fontFamily, 700, "a mano"],
  marker: [marker("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily, 400, "marcador"],
  kalam: [kalam("normal", { weights: ["700"], ...L }).fontFamily, 700, "a mano suave"],
  plexmono: [plexmono("normal", { weights: ["700"], ...L }).fontFamily, 700, "datos / código"],
  spacemono: [spacemono("normal", { weights: ["700"], ...L }).fontFamily, 700, "datos retro"],
  bungee: [bungee("normal", { weights: ["400"], ...L }).fontFamily, 400, "rótulo popular"],
  lilita: [lilita("normal", { weights: ["400"], ...L }).fontFamily, 400, "rótulo amable"],
  chango: [chango("normal", { weights: ["400"], ...L }).fontFamily, 400, "rótulo grueso"],
  titan: [titan("normal", { weights: ["400"], ...L }).fontFamily, 400, "rótulo redondo"],
};
export const fuente = (n?: string, def = "montserrat") => FUENTES[(n ?? def).toLowerCase().replace(/[\s_-]/g, "").replace("extrabold", "")] ?? FUENTES[def];
