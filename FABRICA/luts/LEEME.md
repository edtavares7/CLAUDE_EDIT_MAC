# Looks de color (LUT)

Se aplican SOLO a la toma, antes de los gráficos, para que la marca no cambie de color.

| Look | Para qué |
|---|---|
| `natural` | limpio: un poco más de contraste y color |
| `calido` | piel cálida, negros suaves (tomas a cámara) |
| `frio` | tech/limpio: sombras frías, luces neutras |
| `teal_naranja` | comercial de cine: sombras verde-azul, piel naranja |
| `cine_suave` | fílmico: negros levantados, luces suaves, menos saturación |
| `noche` | nocturno azulado y contrastado |
| `vivo` | redes: color y contraste con punch |
| `documental` | sobrio: poco color, contraste suave, leve verde |
| `dorado` | atardecer: todo con luz dorada |
| `blanco_negro` | blanco y negro con contraste |

Uso: `marca/estilo.json → acabado.lut` o `pieza.json → acabado.lut`. Muestra: `looks.py --muestra VIDEO` → `muestra_looks.png`.
