# 07 · "Luz" — explicador claro con IA (alternar estudio oscuro ↔ gráficos blancos)
Fuente: `videos/07_instagram-luz-explicador-ia/fuente.txt` (reel de Instagram, 2:25, vertical) · Analizado: 2026-12-04
El usuario quiere aprender este estilo desde primeros principios, poder grabarlo y usarlo en cualquier proyecto.
**Límite del análisis:** se vio cuadro por cuadro en el navegador, sin descargar y sin audio. Ritmo, letra, color y movimiento están verificados; la música y los efectos de sonido no.

---

## 1 · Primeros principios: por qué funciona
1. **Una idea = una imagen.** Cada frase tiene su propio gráfico; nunca hay texto "de relleno". El ojo siempre tiene algo nuevo que leer, cada 1.5–3 s.
2. **Contraste de mundos.**
   - **Mundo oscuro** = la persona, que da confianza y emoción.
   - **Mundo blanco** = la idea, que da claridad y lógica.
   - Saltar de uno a otro reinicia la atención sin efectos baratos.
3. **Silencio visual.**
   - Fondo casi vacío, una sola mancha de color (el brillo lavanda) y tipografía grande.
   - Lo "premium" sale de lo que NO se pone.
4. **La palabra que importa brilla.** Solo 1 palabra por frase lleva el degradado, y es la que la persona recordaría si solo leyera esa.
5. **Todo entra igual.**
   - Una sola gramática de movimiento: sube y se desenfoca al entrar, se desenfoca al salir.
   - Esa consistencia es lo que lo hace sentir "de marca" (estilo Apple).
6. **Prueba visual de cada promesa.**
   - Si dice "rápido", aparece un contador.
   - Si dice "ventas", aparecen notificaciones de venta.
   - Si dice "audiencia", aparece una gráfica de seguidores.
   - Decir → mostrar → seguir.

## 2 · Sensación (feeling)
Tecnológico pero cálido, optimista, inteligente y caro sin ser frío. Se siente como un keynote de Apple contado por un amigo en su estudio.

## 3 · Estructura (2:25, venta de un curso)
| Tramo | Qué pasa | Mundo |
|---|---|---|
| 0–17 s | Gancho con garantía ("GUARANTEED" rojo con palomita) y pantalla de la app arriba + cara abajo (mitad/mitad) | oscuro, pantalla partida |
| 17–20 s | Revelación: "This video was edited **by AI.**" con **marco de luz** en degradado alrededor de toda la pantalla | oscuro |
| 20–50 s | Demostración del proceso: línea de tiempo 3D (bruto → corte → ordenar → color → gráficos), prompt que se escribe, chips de herramientas, orbe "AI", "30 minutos" de partículas | blanco |
| 51–62 s | Usos: YouTube / redes / cursos (tarjetas con la toma dentro) | blanco |
| 63–75 s | Beneficios: audiencia (959K), dinero (tarjetas de ingresos), "Better. Faster. Easier." con líneas de velocidad | blanco |
| 78–88 s | Clones de IA (él en otros lugares y otra ropa), flujo Trigger → AI agent → Plan/Script/Create | mezcla |
| 94–103 s | "El mundo está cambiando": tabla de ranking donde "@you" sube al #1; comentarios de objeción ("You can always tell it's AI") | blanco + oscuro |
| 108–122 s | Autoridad: "multimillion-dollar company", "Millions of views", "Thousands of sales" (notificaciones apiladas) | blanco |
| 124–143 s | Oferta: "Black Friday", precio en degradado gigante, insignia "30 días" que gira, botón "Enroll today →", logo | blanco → oscuro |

## 4 · Ritmo y cortes
- **Cambio visual cada 1.5–3 s.** Las tomas a cámara duran 2–6 s; los gráficos, 1.5–4 s.
- Más o menos **50 % de toma a cámara y 50 % de gráficos blancos**.
- **Tipos de corte:**
  - corte seco entre tomas (además cambia de ropa o de lugar con clones de IA);
  - **disolución con desenfoque** entre escenas blancas;
  - la tarjeta con la toma vive dentro del gráfico y luego **corte a pantalla completa** de esa toma;
  - **zoom con líneas de velocidad** para ideas de rapidez.
- **Dentro de las escenas blancas casi no hay cortes:** los elementos entran y salen sobre el mismo fondo, como diapositivas vivas.

## 5 · Tipografía
- **Letra de sistema tipo SF Pro Display:** grotesca neutra, peso 600–800, **interletrado apretado (−0.03 a −0.05 em)**, sin mayúsculas forzadas.
  - Nuestra equivalente: **Inter Tight** (`LETRA` en `luz.tsx`).
- **Jerarquía de dos niveles:**
  - frase de entrada pequeña y gris ("Se llama la", "Behind the scenes look at a real");
  - palabra o frase grande negra con la clave en degradado.
- **Apilado de líneas:** "Plan. / Script. / Create." Cada línea nueva llega sin borrar las anteriores, y las viejas pueden pasar a gris.
- **Subtítulos sobre la toma:**
  - blancos, peso 600, chicos (~5 % del alto);
  - centrados a ~80 % de altura;
  - frase de 2–5 palabras que se va armando palabra por palabra, y la palabra clave en degradado.

## 6 · Color
- **Blanco roto** `#F3F3F6`, **tinta** `#1D1D1F` y **gris** `#8A8A93`.
- **Degradado de firma:** azul `#4F8BFF` → violeta `#8B5CF6` → rosa `#EC4899` → naranja `#FB923C`.
- **Brillo lavanda** difuso debajo de cada elemento: es la "luz" del estilo.
- **Estudio oscuro:** azul marino, una luz azul detrás y la cara cálida. Look de cine, con contraste medio.

## 7 · Motion graphics del estilo (y lo que ya tenemos)
| Efecto | En la referencia | Nuestro equivalente |
|---|---|---|
| Titular que sube con desenfoque + palabra en degradado | todo el video | **NUEVO** `Titular` + `Grad` (`Arsenal/luz.tsx`) |
| Transición con desenfoque entre escenas | todo el video | **NUEVO** `Escena` |
| Brillo lavanda de fondo | todo el video | **NUEVO** `FondoLuz` |
| Marco de luz en degradado que gira | "edited by AI" | **NUEVO** `MarcoLuz` |
| Número hecho de partículas | "30 minutes" | **NUEVO** `NumeroParticulas` |
| Líneas de velocidad radiales | "Better. Faster. Easier." | **NUEVO** `LineasVelocidad` |
| Orbe "AI" con aro en degradado | proceso | **NUEVO** `Orbe` |
| Insignia con texto circular que gira | "30-day refund" | **NUEVO** `Insignia` |
| Botón tipo pastilla con flecha | "Enroll today →" | **NUEVO** `BotonLuz` |
| Tarjetas de vidrio (datos, notificaciones) | 959K, ventas | **NUEVO** `Tarjeta` + `Cuenta`; ya existían `Ventas`, `PagosRecibidos`, `Clientes` (Prueba) |
| Prompt que se escribe + chips de herramientas | "Edit my new video" | `AppChat`, `Atajo`, `BarraPasos` (Pantalla) |
| Flujo de nodos Trigger → agente | automatización | `Flujo` (Pantalla) |
| Tabla de ranking que sube | "Those who leverage…" | parcial: `ListaContador`; falta la tabla con fila que sube |
| Comentarios de objeción apilados | "All AI content is…" | `Resenas`, `AppMensajes` |
| Línea de tiempo 3D inclinada con ondas | proceso de edición | **falta** (siguiente a construir) |
| Muro 3D de miniaturas | "Millions of views" | `MuroDetras`, `MuroTitulares` (Arsenal) |
| Toma dentro de tarjeta con borde en degradado | usos / "every single graphic" | `Presentacion3D`, `CamaraYPantalla`; falta el borde en degradado |
| Pantalla partida app arriba + cara abajo | gancho | formato `mitad` de la plantilla Pieza |
| Clones de IA en otros lugares | 78 s | **requiere fal.ai** (ver `FABRICA/COSTOS_FAL.md`) |

## 8 · Cómo GRABARLO (la toma a cámara)
- **Fondo oscuro con profundidad:**
  - pared o cortina oscura a 1.5–3 m detrás de ti;
  - **una luz azul o turquesa** apuntando a la pared, o un foco práctico con LED de color;
  - nada blanco detrás.
- **Luz de cara:** una luz suave grande a 45° de un lado y un poco arriba (softbox o ventana con cortina). El otro lado queda en sombra suave. Nada de luz de techo.
- **Encuadre:**
  - plano medio, de la cintura o la mesa hacia arriba;
  - ojos al tercio superior;
  - tú centrado, con una mesa de madera delante y las manos visibles. El gesto de manos es parte del estilo.
- **Cámara:** a la altura de los ojos.
  - Grabar en 4K horizontal si se va a recortar a 9:16, o en vertical directo.
  - 24 o 30 fps y exposición fija.
- **Ropa:** lisa y de color medio (gris, negro, azul). Gorra opcional como sello personal.
- **Actuación:**
  - frases cortas, una idea por frase, ritmo rápido;
  - mirar a la lente;
  - hacer una pausa de medio segundo entre ideas: ahí entra el gráfico blanco.
- **Guion con marcas:** escribir el guion indicando, en cada frase, `[CÁMARA]` o `[GRÁFICO: qué se ve]`. Así la edición sale sola: las frases `[GRÁFICO]` se tapan con escenas blancas y tu voz sigue debajo.

## 9 · Cómo replicarlo con nuestro sistema
- **Kit:** `motion/remotion/src/Arsenal/luz.tsx`.
  - `TEMA_LUZ` se cambia por los colores de la marca de cada proyecto, por ejemplo el degradado con el acento de la marca.
  - Todo va con tiempos globales en segundos.
- **Ejemplo completo:** composición `LUZ-Restricciones` (`src/Luz/Restricciones.tsx`), "La Teoría de las Restricciones", 69 s.
  - Video: `inspiracion/LUZ_ejemplo_restricciones_9x16_v1.mp4`.
  - Voz de prueba con `voz_lineas.py`.
  - Las escenas oscuras son el lugar de tu toma a cámara: al grabarte, se pone la toma debajo de esos textos, que pasan a subtítulos chicos.
- **Flujo:**
  1. guion con marcas;
  2. `voz_lineas.py`, o tu grabación transcrita con `transcribir.py`;
  3. tiempos con `hacerReloj(lineas)` → `w(id, "palabra")`;
  4. escenas con `Escena` + `FondoLuz` / `FondoEstudio`;
  5. `Sonidos` + `MusicaConDucking`.

## Probado en
- Ejemplo "Teoría de las Restricciones" (2026-12-04), solo gráficos + voz de prueba. Falta probarlo con toma real.

## 10 · Temas (mismo estilo, otros colores y efectos) — 2026-12-04
El estilo **no depende de los colores**: se conservan el movimiento, la tipografía y el ritmo, y se cambian la paleta y los efectos con un tema.
`<ConTema tema="cian_neon">…</ConTema>` · lista en `TEMAS` dentro de `Arsenal/luz.tsx`.

| Tema | Modo | Degradado | Efectos | Ejemplo |
|---|---|---|---|---|
| `luz` | claro | azul → violeta → rosa → naranja (original) | neón solo en las palabras marcadas | `LUZ_ejemplo_restricciones_9x16_v1.mp4` |
| `luz_noche` | oscuro | el mismo multicolor | **neón en todas las palabras clave** (halo + parpadeo al encender) | `…_noche_9x16_v1.mp4` |
| `cian_claro` | claro | cian → azul → índigo (cian de marca + complementarios fríos) | **rojo de marca solo en palabras de dolor** | (render propio: `LUZ-Restricciones-Cian`) |
| `cian_neon` | oscuro (negro de marca) | cian neón → azul → índigo | neón en las palabras clave + cuadrícula tecnológica + rojo para el dolor | (render propio: `LUZ-Restricciones-Cian-Neon`) |

**Controles por palabra** (en `Titular`):
- `grad: true` → la palabra va en degradado.
- `neon: true` → se enciende como letrero, aunque el tema no sea neón. Úsalo para lo MÁS importante.
- `dolor: true` → usa el degradado de dolor del tema. En los temas cian es el rojo `#FF4A5E`: solo para problemas, nunca para la oferta.

**Crear un tema nuevo** (otra marca u otro look):
1. Copia uno de `TEMAS` y cambia `colores` (3–4 paradas del degradado), `fondo`, `tinta`, `gris` y `brillo`.
2. Elige `modo` claro u oscuro y activa o no `neon`, `cuadricula` y `dolor`.
3. Registra la composición con `defaultProps={{ tema: "nombre" }}`.
