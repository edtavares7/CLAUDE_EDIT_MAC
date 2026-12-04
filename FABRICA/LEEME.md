# FÁBRICA CREATIVA DE VIDEO — arquitectura

Un solo "cerebro de edición" que sirve a cualquier proyecto. Lo reutilizable vive en el ESTUDIO.
La identidad y la memoria de cada marca viven en su PROYECTO. Cada video es una PIEZA que se describe con datos (`pieza.json`) y se puede rehacer cuando se quiera.

```
ESTUDIO  (CLAUDE_EDIT_MAC · reutilizable, sin marca)
│  herramientas/   motores: transcribir · tomas · editar · vertical · recortar · seguir (MediaPipe) · momentos · fabrica · nivel2 · sfx · musica · aprendizaje · catalogo_arsenal · nuevo_proyecto
│  motion/remotion/src/Arsenal/   131 efectos neutros + plantilla universal "Pieza" (formatos vertical · mitad · pantalla_y_cara · horizontal)
│  ARSENAL/        catálogo, índice rápido, recetas, guía de motion, ranking GLOBAL
│  FABRICA/        esta guía, predeterminados.json, criterios de momentos, plantilla_proyecto/
│  inspiracion/    videos de referencia + fichas de estilo (técnica en neutro)
│
PROYECTO  (una carpeta por marca: identidad + memoria)
│  marca/estilo.json          colores, letras, subtítulos, cortes y "fabrica" (duraciones, formatos, CTA, ganchos propios)
│  marca/GUIA_DE_ESTILO.md    lo aprobado ✅ / en prueba 🧪 / descartado ❌, con historial
│  marca/correcciones.json    palabras que se transcriben mal
│  ARSENAL_<PROYECTO>.md      qué efecto cuenta cada idea del negocio + receta por tipo de pieza + reglas de marca
│  estructuras/*.json         recetas del proyecto en datos (momento → efecto)
│  aprendizaje/               registro de cada pieza, opinión, métricas → RANKING.md y LECCIONES.md
│  CLAUDE.md + .claude/skills/   cómo se trabaja ese proyecto (editar-con-mi-estilo, fabrica-de-clips)
│  00_ENTRADA/ · 10_TRABAJO/<lote o pieza>/ · 20_ENTREGA/
│
PIEZA  (10_TRABAJO/<pieza>/ · una instancia, iterable)
   crudo / corte.mp4 · corte.words.json · pieza.json (formato + efectos + subtítulos + sonido + música) · nivel2.mp4 · revision.png
```

## Los tres caminos
| Camino | Para qué | Cómo |
|---|---|---|
| **A. Editar una grabación** | un reel, un anuncio, un VSL | `editar.py VIDEO --pieza X` → `nivel2.py preparar` → efectos → `nivel2.py render` |
| **B. Fábrica de clips** | video largo → muchos cortos y medianos | `fabrica.py analizar VIDEO --lote L` → `elegir` → `producir --borrador` → `hoja` → ajustes → `producir` → `entregar` |
| **C. Crear desde escenas o guion** | anuncios y contenido con tomas sueltas, IA o voz | hoy: componentes del arsenal + composiciones de Remotion a la medida. Pendiente: biblioteca de escenas indexada (ver HOJA_DE_RUTA) |

## Formatos (layout de `pieza.json → formato`)
| Layout | Salida | Qué hace | Ideal para |
|---|---|---|---|
| `vertical` | 1080×1920 | la toma llena el cuadro; todos los efectos | reels, anuncios, historias |
| `mitad` | 1080×1920 | cuando hay un motion graphic (pantalla/app), la toma baja a la mitad inferior centrada en la cara y el gráfico ocupa la mitad de arriba; si no, toma completa | explicar con apoyos sin perder la cara |
| `pantalla_y_cara` | 1080×1920 | desde una grabación HORIZONTAL de pantalla con cámara: arriba la pantalla (`pantalla` [x,y,w,h]), abajo la cara (detectada sola) | tutoriales, demos (PREP01) |
| `4x5` · `1x1` | 1080×1350 · 1080×1080 | recorte del vertical centrado en la cara; pantallas a cuadro completo; rótulos y subtítulos reacomodados (`render --tambien 4x5,1x1`) | feed de Instagram y Facebook |
| `horizontal` | 1920×1080 | la toma llena; los motion graphics entran en un panel lateral y la toma se corre | VSL, YouTube, medianos y largos |

En `pantalla_y_cara` y `horizontal` solo entran los efectos de pantalla, app y "encima" (rótulos, garabatos…). Los efectos de persona están diseñados para la toma vertical.

## Niveles de creatividad (de lo mínimo a lo increíble)
| Nivel | Qué lleva | Quién lo decide |
|---|---|---|
| 0 · Limpio | mejores tomas, cortes, subtítulos de marca, −14 LUFS | automático (`editar.py`) |
| 1 · Base | + rótulos automáticos: gancho, números, preguntas, CTA | automático (`fabrica.py` efectos base) |
| 2 · Receta | + efectos del arsenal elegidos por momento según `estructuras/` y `ARSENAL_<PROYECTO>.md` | Claude, revisado con la hoja |
| 3 · Firma | + silueta, rayos X, foco de confesión, mitad motion, tarjetas en la mano… | Claude + aprobación |
| 4 · A medida | un componente nuevo hecho para esa pieza → si funciona, entra al arsenal (catálogo + receta) | Claude, a pedido |

## Subtítulos, looks y acabado
15 estilos de subtítulos, 25 fuentes, 10 looks de color y acabado de cámara: `FABRICA/SUBTITULOS_Y_ACABADO.md`.

## Iterar
- **Un efecto, un texto, un tiempo:** editar `pieza.json` y `nivel2.py render --pieza X --borrador --desde S --hasta S`.
- **Un gusto para siempre:** letra, color, posición de subtítulos o pausa de corte → `marca/estilo.json` (+ nota en la guía).
- **Qué momentos elige la fábrica:** `estilo.json → fabrica` (duraciones, cantidad, `ganchos_extra`) y `CRITERIOS_MOMENTOS.md`.
- **Aprender:** al entregar se registra (`fabrica.py entregar` lo hace solo); opinión y métricas con `aprendizaje.py`. El ranking guía la siguiente tanda.

## Proyecto nuevo en 1 comando
`herramientas/nuevo_proyecto.py "RUTA" --nombre "Mi marca" --corto MM --primario "#FF5A1F" --fondo "#0B0B0F"`
Crea todas las carpetas y archivos de la plantilla, ya con la marca, y lo registra en el aprendizaje global.
