# ARSENAL — efectos neutros (sin marca) para cualquier proyecto · 2026-12-01

Código: `src/Arsenal/` (`base.tsx`, `persona.tsx`, `interfaz.tsx`, `layouts.tsx`) · catálogo: composición `ARS-Catalogo`
(video: `CLAUDE_EDIT_MAC/inspiracion/ARSENAL_catalogo_9x16_v2.mp4`) · revisar rápido: `ARS-Hoja` (12 demos por imagen, prop `desde`) · uno solo: `ARS-Uno` (prop `n`).
30 fps, 1080×1920. Inspirado en las técnicas de `inspiracion/fichas/01–05` (equipodeia) + variantes propias.

## Cómo se usa en un video real
1. Cortar el video (`editar.py`) y recortar a la persona: `herramientas/recortar.py corte.mp4 --out <carpeta>` → `_persona.webm`.
2. Copiar `corte.mp4` y `corte_persona.webm` a `public/<proyecto>/` y pasar `m={{ toma: "<proyecto>/corte.mp4", persona: "<proyecto>/corte_persona.webm", clips: [...] }}`.
3. Cada efecto recibe `tema` (`TEMAS.cian` = oscuro tecnológico, `apple`, `editorial`, `calido`; o uno propio con los colores de la marca) y `desde` (segundo del video donde empieza).
4. Toma y persona se mantienen sincronizadas si llevan el mismo `desde`.

## Efectos (componente · variantes)
| Grupo | Componente | Variantes |
|---|---|---|
| Persona | `TextoDetras` (titular detrás de la cabeza) | bloque · revista · contorno · apilado |
| Persona | `RompeMarco` (la cabeza se sale del cuadro) | tarjeta · telefono · polaroid |
| Persona | `Orbita` (objetos que giran y pasan por detrás) | fichas · anillo · palabras |
| Persona | `MuroDetras` (muro de videos detrás) | oleada · filas · inclinado |
| Persona | `TarjetasDetras` (tarjetas 3D flotando detrás) | flotando · abanico · cascada |
| Persona | `FondoNuevo` (pantalla verde sin pantalla verde) | estudio · retrato (fondo desenfocado) · cuadricula · degradado · video |
| Persona | `RecortePapel` | sticker · stopmotion · collage |
| Persona | `Holograma` | proyector · glitch |
| Persona | `ContornoNeon` | neon · eco (estela) · doble (clones) |
| Persona | `LluviaDetras` (íconos que caen detrás) | — |
| Interfaz | `TelefonoFlotante` | solo · mano (tu video adentro) · trio |
| Interfaz | `MundoInterfaz` (tarjetas de app: aviso, chat, gráfica, dato, botón, interruptor) | flotando · alrededor · pila |
| Texto | `MuroTitulares` | noticias · notas · comentarios |
| Texto | `Garabato` (círculo, subrayado, flecha, tache, check, estrellas, corchete, resaltador) · demo `DemoGarabatos` | marcador · tiza · pizarra |
| Texto | `LetrasVidrio` | gigante · pastilla · teclas |
| Cámara | `ZoomDigital` | mira (recuadro + acercamiento) · lupa |
| Cámara | `CambioEscena` + `Destello` + `EtiquetaIA` ("SIMULACIÓN CON IA") | — |
| Datos | `Checklist`, `GraficaCrece` | barras · linea |
| Layout | `EscenaApple` (+ `PastillaPaso`, `BarraChat`, `TarjetaArchivo`, `MuroIconos`, `PersonaTarjeta`) | gancho · chat · archivo (tema claro u oscuro) |
| Layout | `Sandwich` (franja de video al centro) | titulo · numero (número gigante) · antes (crudo) |
| Layout | `ListaContador` | columnas · ruleta |
| Layout | `CarruselMuestras` (showreel) | filas · telefono |
| Layout | `AlejarRevelar` (de cara completa a tarjeta) | tarjeta · monitor |

Cobertura de los 17 efectos de su lista: órbita ✓, muro de videos ✓, mundo interfaz ✓, rompe el marco ✓, zoom digital ✓, teléfono flotante ✓, checklist ✓,
muro de titulares ✓, corte con zoom (editar.py `zoom_en_cortes` + kitFX) ✓, gráfica que crece ✓, alejar y revelar ✓, pantalla verde (FondoNuevo) ✓,
recorte de papel ✓, garabato vivo ✓, holograma ✓, portada de revista (TextoDetras revista) ✓, letras de vidrio ✓.
Extras que él no muestra: contorno neón, eco, clones, lluvia detrás, modo retrato, lupa, ruleta, carrusel en teléfono, palabras apiladas, contorno que se llena, muro inclinado, collage.

## Reglas
- Sin marca adentro: los colores salen del `tema`. Nunca meter aquí colores ni logos de una marca concreta.
- Los clips de prueba (`public/arsenal/`) los genera `herramientas/preparar_demo.py` a partir de un video tuyo; solo sirven para los catálogos.
- Efectos con persona necesitan el `_persona.webm` del MISMO corte (si no, la silueta no coincide).

---

# ARSENAL · PANTALLA Y DEMO (2026-12-01)
Código: `src/Arsenal/pantalla.tsx` · demos: `demosPantalla.tsx` · catálogo `PAN-Catalogo` (27 demos × 4 s; video `CLAUDE_EDIT_MAC/inspiracion/PANTALLA_catalogo_9x16_v2.mp4`) · revisar: `PAN-Hoja` (prop `desde`), `PAN-Uno` (prop `n`).
Para enseñar software sin que se vea aburrido. Todo recibe `tema`; tiempos en segundos desde el inicio de la secuencia.

## Pantallas simuladas (no hace falta grabar la pantalla)
| Componente | Qué hace |
|---|---|
| `Ventana` | Marco de app/navegador (título o barra de dirección) |
| `AppTerminal` | Comandos que se teclean, "pensando…", ✓ resultados (`lineas: {t, tipo: cmd/out/ok/spin/ia, txt}`) |
| `AppChat` (+ `TarjetaCotizacion`) | Pregunta que se escribe y envía, la IA responde palabra por palabra; `extra` = tarjeta de resultado |
| `AppHoja` | Hoja que se llena sola, estado ✓, total que sube |
| `Navegador` | Escribe la dirección, barra de carga, esqueleto, página |
| `Flujo` | Automatización: pulso que enciende cada paso · `linea` · `ramas` |
| `AppCodigo` | Líneas viejas (−) se tachan y se van, nuevas (+) se escriben |
| `AppFormulario` (+ `tiemposFormulario`) | Campos que se llenan solos y botón → ✓ Enviada |
| `AppCRM` | Tarjetas que avanzan de columna (consulta → cotizado → ganado) |
| `AppMensajes` | Chat de mensajería genérico: nota de voz, "escribiendo…", respuesta automática |
| `AppBotones` (+ `posBoton`) | Cuadrícula de botones grandes para demos de clic |

## Efectos (sirven sobre pantallas simuladas o sobre una GRABACIÓN REAL)
| Componente | Variantes |
|---|---|
| `Cursor` (onda en cada clic) | flecha · foco |
| `ZoomSigue` (cámara que acerca y sigue; con desenfoque de movimiento) | claves `{t, x, y, z}`; z=1 ajustado al ancho |
| `Foco` | oscurecer · recuadro (con flecha y nota; `notaAbajo`) |
| `Presentacion3D` | inclinada · pila · despiece |
| `CamaraYPantalla` (tú + la pantalla) | burbuja · dividida · delante (usa `_persona.webm`) |
| `Atajo` (teclas 3D), `BarraPasos`, `AManoVsIA`, `TiempoAhorrado` | — |

## Con una grabación de pantalla real
1. Grabar con la Herramienta Recortes de Windows (Win+Shift+R) u OBS, en 1920×1080.
2. Copiar a `public/<proyecto>/pantalla.mp4` y meterla en `<ZoomSigue ancho={1920} alto={1080} claves=[...]>` con un `<OffthreadVideo>` de 1920×1080 adentro.
3. Las coordenadas de `claves`, `Cursor` y `Foco` son las de la grabación (píxeles de 1920×1080). Para saber dónde pasa cada clic: sacar fotogramas con ffmpeg y leerlos.

---

# ARSENAL · PRUEBA Y DINERO (2026-12-01)
Código: `src/Arsenal/prueba.tsx` · demos: `demosPrueba.tsx` · catálogo `PRU-Catalogo` (24 demos × 3.6 s; video `CLAUDE_EDIT_MAC/inspiracion/PRUEBA_catalogo_9x16_v2.mp4`) · revisar: `PRU-Hoja`, `PRU-Uno`.
Vender con evidencia. Los datos de los demos son INVENTADOS: en un video real van los datos verdaderos del cliente o del negocio (nunca presentar números inventados como reales).

| Componente | Variantes |
|---|---|
| `Comprobante` (conceptos `[desc, cant, precio]`) | ticket (sale de impresora + sello) · factura (hoja + total con marcatextos + sello) · recibo (pago digital ✓) |
| `Ventas` | tablero (gráfica + KPIs) · contador (odómetro) · meta (barra a la meta + confeti) |
| `PagosRecibidos` (pagos `{de, monto}`) | notificaciones (celular bloqueado) · monedas (lluvia que se apila) |
| `Resenas` (`{n, txt, cuando, est}`) | tarjetas · muro · calificacion (número gigante + barras) |
| `Testimonio` (`antes`, `clave` marcada, `despues`, nombre, negocio) | cita · chat (captura con zoom y marcatextos) · correo (marcatextos + círculo) |
| `Comparar` | columnas (métricas antes → después, ×N o −%) · deslizador · embudo (`etapas`) |
| `Calculadora` | roi (datos → resultado) · fuga (dinero que se escapa) |
| `Sello` | golpe (PAGADO/VENDIDO… con sacudida) · insignia (garantía que gira) |
| `Clientes` | avatares (rejilla + contador) · billetes (fajo que crece) |
| Piezas sueltas | `Odometro`, `Confeti`, `Marcador`, `SelloTinta`, `Estrellas` |

---

# ARSENAL · SONIDO (2026-12-02)
64 sonidos 100 % sintetizados aquí (sin licencias de nadie): `herramientas/sfx_arsenal.py` → `public/sfx/*.wav` + `manifest.json` (categoría, para qué sirve, duración).
Catálogo para escucharlos: `SND-Catalogo` → `CLAUDE_EDIT_MAC/inspiracion/SONIDOS_catalogo_9x16_v2.mp4` (al final, demo de ducking). Los catálogos `*_v2` de los otros arsenales ya llevan sonido.

## Uso en Remotion (`sonido.tsx`)
- `<Sonidos lista={[[0, "whoosh_corto", 0.4], [0.8, "clic_mouse", 0.7], [2, "exito"]]} />` · cada golpe: `[segundo, nombre, volumen, velocidad, duración máx]`.
- Atajos: `pista.escribir(t0, caracteres, cps)` (teclado mientras se escribe) · `pista.estrellas(t0)` · `pista.pops(t0, n, paso)`.
- `<MusicaConDucking src="musica.wav" palabras={corte.words.json} base={0.28} bajo={0.08} />` → la música baja sola cuando hablas y sube en los silencios (tramos de voz unidos para que no "bombee").
- Qué sonido va con cada efecto de los arsenales: `sfxDemos.ts` (por demo y por categoría). Úsalo como receta.

## Categorías
GOLPES (golpe suave/seco/grave/título, sello, bajo808, boom, braam, subdrop, clack) · WHOOSH (corto, largo, doble, reverso, aire, swipe) ·
INTERFAZ (clic mouse/suave, tecla, teclado, tap, toggle, pop, notificación, mensaje enviado/recibido, éxito, error, carga, subida, burbuja, vibra, timbre) ·
TEXTO (máquina de escribir, marcador, lápiz, papel) · DINERO (moneda, monedas, billete, impresora de tickets, kaching) ·
TENSIÓN (riser 2 s/4 s, bajada, tic-tac, pulso, latido, platillo en reversa, Shepard 8 s) · TRANSICIÓN (glitch, tartamudeo, destello, rebobinar, estática, zoom in/out, obturador, tapestop, scratch) ·
CELEBRACIÓN (brillo, confeti, estrella, contador).

## Reglas de mezcla
- Efectos entre 0.25 y 0.6 de volumen bajo la voz; golpes y sellos hasta 0.9. Menos es más: un sonido por acción importante, no por cada cosa que se mueve.
- Al final siempre `loudnorm=I=-14:TP=-1.5:LRA=11`.

---

# ARSENAL · FIRMA (2026-12-02) — efectos propios con tu silueta y seguimiento
Código: `src/Arsenal/firma.tsx` · demos `demosFirma.tsx` · catálogo `FIR-Catalogo` (17 demos × 3.6 s; video `CLAUDE_EDIT_MAC/inspiracion/FIRMA_catalogo_9x16_v1.mp4`).
Necesitan `m.persona` (recortar.py) y algunos `m.track` (seguir.py, MediaPipe). En una pieza, `nivel2.py` prepara ambos solo por tramo.

| Componente | Variantes | Necesita |
|---|---|---|
| `RayosX` (franja de escáner que revela otra capa dentro de tu silueta) | escaner · sistema (código) | persona |
| `SiluetaVentana` (doble exposición) | clip · color (+ `texto`) | persona (+ clip) |
| `PersonaASCII` (la IA te lee) | ascii · puntos | persona |
| `MiniTu` (tú pequeño sobre una pantalla) | tablero · terminal · `contenido` propio | persona + track |
| `SalirCelular` | — | persona |
| `Pensamientos` (salen de detrás de tu cabeza) | burbujas · iconos | persona + track |
| `FocoConfesion` | persona · cara | persona + track |
| `CongeladoJugada` (freeze + anotaciones en cabeza o mano) | — | track |
| `EtiquetaSigue` (etiqueta pegada a la cabeza) | — | track |
| `TarjetaEnMano` | cotizacion · notificacion · dato | track |

Técnica: `Lienzo` lee los cuadros de los videos (`onVideoFrame` de OffthreadVideo) y dibuja en canvas; así la silueta sirve de máscara (`source-atop`, `destination-in`).
Hooks: `useTrack`, `useCara`, `useMano` (cara y mano del cuadro actual, con respaldo si no hay seguimiento).
