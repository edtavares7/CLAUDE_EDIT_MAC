# PLANTILLA UNIVERSAL DE PIEZA (nivel 2 automático)

Un video terminado se describe con **un archivo `pieza.json`**:
- la toma cortada (con su audio);
- los efectos del arsenal, cada uno en su segundo;
- subtítulos y colores de la marca;
- sonidos y música.

La composición `Pieza` de Remotion lo dibuja todo. Editar un video = escribir o ajustar ese archivo.

## Flujo (desde la carpeta del PROYECTO)
1. `editar.py VIDEO --pieza X` → `10_TRABAJO/X/corte.mp4` + `corte.words.json` (nivel 1).
2. `nivel2.py preparar --pieza X` → `10_TRABAJO/X/pieza.json` y `frases.txt`.
   - Toma enlazada en Remotion, palabras, colores y subtítulos tomados de `marca/estilo.json`.
3. **Claude elige los efectos.** Lee `frases.txt`, `ARSENAL_<PROYECTO>.md`, el ranking y `RECETAS.md`, y llena `"efectos"`.
   - Cada efecto lleva su `nota` (por qué está ahí) para revisarlo con el usuario.
4. `nivel2.py render --pieza X --borrador [--desde S --hasta S]` → borrador rápido a media resolución.
   - Antes de renderizar:
     - recorta la persona SOLO en los tramos que lo necesitan;
     - pone la receta de sonido de cada efecto;
     - valida los tiempos.
   - Saca `revision_borrador.png` + `.txt` con un fotograma a la mitad de cada efecto.
5. Revisar (mirar la hoja), ajustar `pieza.json` y repetir.
6. `nivel2.py render --pieza X` → `nivel2.mp4` final (1080×1920, −14 LUFS) y luego `20_ENTREGA`.
7. `aprendizaje.py registrar …` con los efectos usados.

## Un efecto en `pieza.json`
```json
{"desde": 2.95, "hasta": 5.1, "efecto": "TextoDetras", "variante": "bloque",
 "props": {"texto": "ESCALA"}, "nota": "gancho: palabra clave"}
```
Campos opcionales:
- `"subs": false` quita los subtítulos durante el efecto.
- `"entrada": "corte" | "fundido" | "destello" | "zoom"`.
- `"sonido": false` quita la receta de sonido.

`tramo` y `sonidos_demo` los pone `nivel2.py`; no hay que escribirlos.
Sonidos extra con tiempo absoluto: `"sonidos": [[12.3, "kaching", 0.5]]`.
Música: `"musica": {"src": "piezas/…/musica.wav", "base": 0.28, "bajo": 0.07}`. Baja sola cuando se habla.

## Efectos disponibles (`src/Arsenal/pieza/registro.tsx`)
| Tipo | Efectos | Qué pasa con la toma |
|---|---|---|
| **persona** (recorte automático del tramo) | TextoDetras, RompeMarco, Orbita, MuroDetras, TarjetasDetras, FondoNuevo, RecortePapel, Holograma, ContornoNeon, LluviaDetras | la persona queda delante del efecto |
| **firma** (recorte y/o seguimiento automático del tramo) | RayosX, SiluetaVentana (`props.clip`), PersonaASCII, MiniTu, SalirCelular, Pensamientos (`props.items`), FocoConfesion, CongeladoJugada (`props.anotaciones`), EtiquetaSigue, TarjetaEnMano | efectos propios pegados a tu cuerpo |
| **toma** | TelefonoFlotante, MundoInterfaz, MuroTitulares, Garabatos, LetrasVidrio, ZoomDigital, CambioEscena, EscenaApple, Sandwich, ListaContador, CarruselMuestras, AlejarRevelar, CamaraYPantalla (`props.pantalla` = otro efecto) | el componente reacomoda la toma |
| **pantalla** (fondo de la marca) | Checklist, GraficaCrece, Flujo, Navegador, Presentacion3D, AManoVsIA, TiempoAhorrado, Comprobante, Ventas, PagosRecibidos, Resenas, Testimonio, Comparar, Calculadora, Sello, Clientes | se ve la pantalla; tu voz sigue |
| **app** (dentro de una ventana; `props.titulo_ventana`) | AppTerminal, AppChat (`props.cotizacion` → tarjeta), AppHoja, AppCodigo, AppFormulario, AppCRM, AppMensajes, AppBotones | igual que pantalla |
| **encima** (sobre la toma) | **Rotulo** (pastilla · titular con `resaltar` · tercio con `sub` · numero), Garabato (`tipo`, x, y, w, h), Atajo, BarraPasos, Foco | se sigue viendo la toma |

Props de cada uno: `ARSENAL/CATALOGO.md`. Los tiempos internos (p. ej. `t` de las líneas de terminal) cuentan desde el inicio del efecto.

## Reglas
- Los subtítulos se ocultan solos durante pantallas y apps, y se mantienen en efectos sobre la toma.
- Para efectos con persona, elegir tramos de 2–8 s con la cabeza estable. El recorte cuesta unas 3.7 veces la duración del tramo en GPU.
- Probar primero con `--borrador --desde --hasta` en el tramo nuevo; el render completo, al final.
- Si un efecto no existe en el registro, el render se detiene y dice cuál.

## Subtítulos, acabado y más formatos (2026-12-02)
- `pieza.json → subs.estilo` (15 estilos), `subs.fuente`, `subs.esquivar_cara`, `subs.ocultar_en_pausas`, `subs.segunda` (bilingüe).
- `pieza.json → palabras[i].e / v / ic / tachar`: énfasis, volumen, ícono, tachado (las pone nivel2.py; se corrigen a mano).
- `pieza.json → acabado`: look de color (LUT solo a la toma), grano, viñeta, halación, aberración, temblor, destellos en cortes.
- Formatos `4x5` y `1x1` además de vertical/mitad/pantalla_y_cara/horizontal; `render --tambien 4x5,1x1` saca todos.
- Detalle: `FABRICA/SUBTITULOS_Y_ACABADO.md`.
