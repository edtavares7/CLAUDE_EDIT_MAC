# Subtítulos, fuentes, looks de color, acabado y formatos (bloques A y B · 2026-12-02)

Todo se controla por marca (`marca/estilo.json`) y por pieza (`pieza.json`). Lo de la pieza manda sobre lo de la marca.

## 1. Subtítulos — 15 estilos
Catálogo en video: `inspiracion/SUBTITULOS_catalogo_9x16_v1.mp4` (composición `SUB-Catalogo`). Código: `motion/remotion/src/Arsenal/pieza/Subtitulos.tsx`.

| Estilo (`subtitulos.estilo`) | Qué hace | Para qué |
|---|---|---|
| `karaoke` | la palabra que dices se ilumina (por defecto) | todo uso |
| `golpe` | cada palabra entra de golpe al decirla; la clave, más grande | reels rápidos, Hormozi |
| `caja` | la palabra clave dentro de una caja de color que se dibuja | énfasis de marca |
| `iconos` | ícono animado (Lucide) arriba cuando sale una palabra clave | explicar, listas |
| `volumen` | la letra crece cuando subes la voz | historias con emoción |
| `gigante` | una palabra a la vez, enorme | ganchos, ritmo alto |
| `editorial` | serif elegante en minúsculas, sin borde | autoridad, marca premium |
| `mano` | marcador con subrayado vivo en la clave | cercano, tutoriales |
| `decodificar` | las letras se descifran como código | tech / IA |
| `tachar` | palabras marcadas `tachar` se tachan al decirlas | "~~caro~~ → inversión" |
| `contador` | los números giran hasta su valor | resultados, precios |
| `3d` | inclinado con sombra larga | cine, anuncios |
| `bilingue` | segunda línea con traducción (`subs.segunda`) | alcance internacional |
| **modificador** `esquivar_cara` | con el seguimiento de cara, nunca tapa boca ni ojos (por defecto: sí) | todo vertical |
| **modificador** `ocultar_en_pausas` | en un silencio la pantalla queda limpia | pausas dramáticas |

**Palabras con intención** (las marca `herramientas/palabras.py` al preparar; Claude o el usuario las corrigen en `pieza.json → palabras`):
- `"e": 1` → énfasis (números, dinero, palabras del proyecto, la palabra más fuerte de cada frase; máx. 2 por frase).
- `"v": 0.0–1.0` → volumen de la voz (estilo `volumen`).
- `"ic": "DollarSign"` → ícono (estilo `iconos`; nombres de lucide.dev).
- `"tachar": true` → se tacha (estilo `tachar`).

Palabras propias de la marca que siempre van con énfasis: `estilo.json → subtitulos.palabras_clave` y `fabrica.ganchos_extra`.

## 2. Fuentes (todas libres)
En Remotion se usan por nombre corto (`subtitulos.fuente` o `fuente_estilo`). Los `.ttf` están en `marca/fuentes` (los baja `herramientas/fuentes.py`).

| Papel | Nombres cortos |
|---|---|
| Impacto | `montserrat` · `anton` · `bebas` · `archivo` · `barlow` · `bigshoulders` |
| Modernas | `inter` · `sora` · `manrope` · `jakarta` · `spacegrotesk` · `unbounded` · `syne` |
| Editorial | `fraunces` · `dmserif` · `instrument` |
| A mano | `caveat` · `marker` · `kalam` |
| Datos | `plexmono` · `spacemono` |
| Rótulo popular | `bungee` · `lilita` · `chango` · `titan` |

Regla: 2 familias por marca como máximo. Pendiente: las de Fontshare (Clash Display, Satoshi, General Sans) no están instaladas.

## 3. Looks de color (LUT) — solo a la toma
`herramientas/looks.py` genera `FABRICA/luts/*.cube`. Muestra: `looks.py --muestra VIDEO` la genera en `FABRICA/luts/muestra_looks.png`. Un proyecto puede poner LUTs propios en `marca/luts/`, por ejemplo hechos en DaVinci Resolve.
Looks disponibles: `natural`, `calido`, `frio`, `teal_naranja`, `cine_suave`, `noche`, `vivo`, `documental`, `dorado`, `blanco_negro`.
El color se aplica a la toma ANTES de los gráficos, así los colores de la marca no cambian.

## 4. Acabado tipo cámara
`estilo.json → acabado` (marca) o `pieza.json → acabado` (pieza):
```json
"acabado": {"lut": "calido", "lut_fuerza": 0.8, "grano": 0.2, "vineta": 0.3, "halacion": 0.15, "aberracion": 0, "temblor": 0, "destellos": "no"}
```

| Parámetro | Qué hace | Dónde |
|---|---|---|
| `grano` 0–1 | grano de película | FFmpeg, todo el cuadro |
| `vineta` 0–1 | bordes más oscuros | FFmpeg |
| `halacion` 0–1 | brillo cálido alrededor de las luces (look cine) | FFmpeg |
| `aberracion` 0–1 | separación de color en bordes (lente) | FFmpeg |
| `temblor` 0–1 | cámara en mano sutil | Remotion |
| `destellos: "cortes"` | destello de luz en cada corte (los cortes salen de `plan.json`) | Remotion |

## 5. Formatos nuevos: 4:5 y 1:1
- `nivel2.py preparar --layout 4x5` o `1x1`.
- Mejor aún: `nivel2.py render --pieza X --tambien 4x5,1x1` → `nivel2_4x5.mp4` y `nivel2_1x1.mp4` del mismo clip.

Cómo se reacomoda cada formato:
- Encuadre centrado en la cara.
- Las pantallas ocupan el cuadro completo.
- Los rótulos y subtítulos se reacomodan.
- En 4:5 y 1:1 los subtítulos solo bajan (nunca suben a chocar con los rótulos).
- Fábrica: `estilo.json → fabrica.formatos_extra: ["4x5"]` hace que cada clip salga también en 4:5, y `entregar` los copia todos.
