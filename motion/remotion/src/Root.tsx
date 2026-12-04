import "./index.css";
import { Composition, Folder } from "remotion";
import { PIEZA_VACIA, Pieza, metadatosPieza } from "./Arsenal/pieza/Pieza";
import { CatalogoSubtitulos, DUR_SUB } from "./Arsenal/CatalogoSubtitulos";
import { CatalogoSonidos, DUR_SND, DuckingDemo } from "./Arsenal/CatalogoSonidos";
import {
  CatalogoArsenal, CatalogoPantalla, DUR_ARS, DUR_PAN, FPS_ARS, HojaArsenal, HojaPantalla, UnoArsenal, UnoPantalla,
  CatalogoPrueba, HojaPrueba, UnoPrueba, DUR_PRU, CatalogoFirma, HojaFirma, UnoFirma, DUR_FIR,
} from "./Arsenal/Catalogo";
import { Restricciones, DUR_RESTRICCIONES } from "./Luz/Restricciones";

/* Composiciones del estudio.
   - Pieza: la plantilla universal (la llena herramientas/nivel2.py con pieza.json).
   - Catálogos y hojas del arsenal: necesitan los demos de herramientas/preparar_demo.py (tu toma, tu voz).
     Pantalla y Prueba no usan toma: se ven desde el primer día.
   - LUZ-Restricciones: ejemplo del estilo "Luz" en sus 4 temas (ver inspiracion/fichas/07_luz-explicador-ia.md). */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Pieza" component={Pieza} calculateMetadata={metadatosPieza} durationInFrames={180} fps={30} width={1080} height={1920} defaultProps={PIEZA_VACIA} />
      <Folder name="Arsenal">
        <Composition id="ARS-Catalogo" component={CatalogoArsenal} durationInFrames={Math.round(DUR_ARS * FPS_ARS)} fps={FPS_ARS} width={1080} height={1920} />
        <Composition id="ARS-Hoja" component={HojaArsenal} durationInFrames={96} fps={FPS_ARS} width={2160} height={2880} defaultProps={{ desde: 0 }} />
        <Composition id="ARS-Uno" component={UnoArsenal} durationInFrames={96} fps={FPS_ARS} width={1080} height={1920} defaultProps={{ n: 0 }} />
        <Composition id="PAN-Catalogo" component={CatalogoPantalla} durationInFrames={Math.round(DUR_PAN * FPS_ARS)} fps={FPS_ARS} width={1080} height={1920} />
        <Composition id="PAN-Hoja" component={HojaPantalla} durationInFrames={120} fps={FPS_ARS} width={2160} height={2880} defaultProps={{ desde: 0 }} />
        <Composition id="PAN-Uno" component={UnoPantalla} durationInFrames={120} fps={FPS_ARS} width={1080} height={1920} defaultProps={{ n: 0 }} />
        <Composition id="PRU-Catalogo" component={CatalogoPrueba} durationInFrames={Math.round(DUR_PRU * FPS_ARS)} fps={FPS_ARS} width={1080} height={1920} />
        <Composition id="PRU-Hoja" component={HojaPrueba} durationInFrames={108} fps={FPS_ARS} width={2160} height={2880} defaultProps={{ desde: 0 }} />
        <Composition id="PRU-Uno" component={UnoPrueba} durationInFrames={108} fps={FPS_ARS} width={1080} height={1920} defaultProps={{ n: 0 }} />
        <Composition id="FIR-Catalogo" component={CatalogoFirma} durationInFrames={Math.round(DUR_FIR * FPS_ARS)} fps={FPS_ARS} width={1080} height={1920} />
        <Composition id="FIR-Hoja" component={HojaFirma} durationInFrames={108} fps={FPS_ARS} width={2160} height={2880} defaultProps={{ desde: 0 }} />
        <Composition id="FIR-Uno" component={UnoFirma} durationInFrames={108} fps={FPS_ARS} width={1080} height={1920} defaultProps={{ n: 0 }} />
        <Composition id="SND-Catalogo" component={CatalogoSonidos} durationInFrames={Math.round(DUR_SND * FPS_ARS)} fps={FPS_ARS} width={1080} height={1920} />
        <Composition id="SND-Ducking" component={DuckingDemo} durationInFrames={13 * FPS_ARS} fps={FPS_ARS} width={1080} height={1920} />
        <Composition id="SUB-Catalogo" component={CatalogoSubtitulos} durationInFrames={DUR_SUB * 30} fps={30} width={1080} height={1920} />
      </Folder>
      <Folder name="Luz">
        <Composition id="LUZ-Restricciones" component={Restricciones} defaultProps={{ tema: "luz" }} durationInFrames={Math.round(DUR_RESTRICCIONES * 30)} fps={30} width={1080} height={1920} />
        <Composition id="LUZ-Restricciones-Noche" component={Restricciones} defaultProps={{ tema: "luz_noche" }} durationInFrames={Math.round(DUR_RESTRICCIONES * 30)} fps={30} width={1080} height={1920} />
        <Composition id="LUZ-Restricciones-Cian" component={Restricciones} defaultProps={{ tema: "cian_claro" }} durationInFrames={Math.round(DUR_RESTRICCIONES * 30)} fps={30} width={1080} height={1920} />
        <Composition id="LUZ-Restricciones-Cian-Neon" component={Restricciones} defaultProps={{ tema: "cian_neon" }} durationInFrames={Math.round(DUR_RESTRICCIONES * 30)} fps={30} width={1080} height={1920} />
      </Folder>
    </>
  );
};
