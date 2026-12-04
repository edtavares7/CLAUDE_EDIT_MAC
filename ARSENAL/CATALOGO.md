# CATÁLOGO DEL ARSENAL (generado — no editar a mano)

Generado por `herramientas/catalogo_arsenal.py` desde `ARSENAL/catalogo.json`. 61 componentes · 131 efectos/variantes · 64 sonidos.

Cada efecto indica dónde verlo: número y minuto en su video catálogo de `CLAUDE_EDIT_MAC/inspiracion/`. Para buscar por momento del video, tipo de movimiento o requisito usa `INDICE_RAPIDO.md`.

## Resumen

| Arsenal | Componentes | Efectos | Catálogo en video | Composición Remotion |
|---|---|---|---|---|
| Persona e interfaz | 24 | 63 | `inspiracion/ARSENAL_catalogo_9x16_v2.mp4` | `ARS-Catalogo` (revisar: `ARS-Hoja`) |
| Pantalla y demo | 18 | 27 | `inspiracion/PANTALLA_catalogo_9x16_v2.mp4` | `PAN-Catalogo` (revisar: `PAN-Hoja`) |
| Prueba y dinero | 9 | 24 | `inspiracion/PRUEBA_catalogo_9x16_v2.mp4` | `PRU-Catalogo` (revisar: `PRU-Hoja`) |
| Firma (silueta y seguimiento) | 10 | 17 | `inspiracion/FIRMA_catalogo_9x16_v1.mp4` | `FIR-Catalogo` (revisar: `FIR-Hoja`) |
| Sonido | — | 64 sonidos | `inspiracion/SONIDOS_catalogo_9x16_v2.mp4` | `SND-Catalogo` |

---

# PERSONA E INTERFAZ

## Profundidad con la persona

### `TextoDetras` — Un titular gigante que queda DETRÁS de tu cabeza: tú tapas parte de las letras, como portada de revista.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** texto, sub, variante, desde, tema · **duración típica:** 2–4 s
- **Motion:** oclusion, revelar, pop, flotar
- **Momento del video:** CIERRE · GANCHO (0–3 s) · ÉNFASIS  ·  **Emoción:** autoridad, impacto, premium
- **Necesita:** persona_webm
- **Sonido sugerido:** whoosh_corto al entrar + golpe_suave/golpe_seco al asentarse
- **Usos:** Gancho de los primeros 2 s con la idea central en 1–2 palabras · Título de capítulo en un video largo · Palabra clave cuando la dices ("IA", "VENDE")
- **Usos ampliados:** Portada del reel (miniatura) con el mismo encuadre · Nombre del invitado en entrevistas · Cifra grande detrás ("$897", "24/7") · Serie: misma plantilla, otra palabra cada episodio
- **Evitar:** Frases largas (más de 2 palabras pierde fuerza); fondos muy movidos detrás.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **bloque** | Una palabra enorme en bloque sólido de color de acento detrás de la cabeza. | palabra única de alto impacto | #1 · 0:00 | 2 video(s) · 0👍 |
| **revista** | Titular serif elegante tipo portada de revista con subtítulo, tú encima. | tono editorial, autoridad, historias | #2 · 0:03 | — |
| **contorno** | Letras solo de contorno que se van rellenando de color. | construir expectativa, revelar la palabra | #3 · 0:06 | 1 video(s) · 0👍 |
| **apilado** | Varias palabras apiladas una sobre otra que entran por turnos. | frases de 2–3 palabras, listas cortas | #4 · 0:10 | — |

### `RompeMarco` — Tu video vive dentro de un marco (tarjeta, teléfono, polaroid) pero tu cabeza se sale por arriba del marco.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante, etiqueta, desde · **duración típica:** 2–5 s
- **Motion:** oclusion, rompe_marco, pop, flotar
- **Momento del video:** GANCHO (0–3 s) · TRANSICIÓN / GIRO  ·  **Emoción:** sorpresa, cercania, dinamismo
- **Necesita:** persona_webm
- **Sonido sugerido:** pop_ui o swipe al aparecer el marco
- **Usos:** Presentarte al inicio ("soy [tu nombre] y…") · Momento de energía alta en medio del video
- **Usos ampliados:** Simular que sales de una publicación de redes · Polaroid para contar una anécdota o recuerdo · Etiqueta "EN VIVO" para anunciar una sesión · Teléfono para hablar de redes sociales o WhatsApp
- **Evitar:** Si mueves mucho la cabeza fuera del área, el efecto se rompe; elegir tramos con cabeza estable.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **tarjeta** | Tarjeta redondeada con etiqueta (● EN VIVO), la cabeza sobresale. | presentación, anuncio | #5 · 0:13 | 1 video(s) · 0👍 |
| **telefono** | Marco de celular, sales de la pantalla del teléfono. | temas de redes, chat, apps | #6 · 0:16 | — |
| **polaroid** | Foto instantánea con texto escrito a mano abajo. | historias personales, recuerdos, "primer cliente" | #7 · 0:19 | — |

### `Orbita` — Objetos que giran alrededor de tu cabeza, pasando por delante y por detrás de ti (3D real con oclusión).

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** items (textos/emojis), variante, cx, cy, desde · **duración típica:** 3–6 s
- **Motion:** orbita_3d, oclusion, loop, brillo
- **Momento del video:** EXPLICAR · GANCHO (0–3 s)  ·  **Emoción:** tecnologia, abundancia, magia
- **Necesita:** persona_webm
- **Sonido sugerido:** aire en loop suave + pop_ui cuando aparece cada elemento
- **Usos:** Enumerar beneficios o herramientas mientras hablas · Mostrar que algo trae muchas cosas (leads, ventas, tiempo)
- **Usos ampliados:** Logos de herramientas que conectas (con permiso) · Ideas que te dan vueltas ("tengo 100 pendientes") · Anillo de luz como firma visual de la marca · Intro de serie con tu cara y el tema orbitando
- **Evitar:** Más de 6 elementos se vuelve ruido; textos largos no se leen girando.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **fichas** | Fichas/tarjetitas con íconos girando alrededor. | herramientas, servicios | #8 · 0:22 | — |
| **anillo** | Anillo luminoso con símbolos (✓ IA $ ⚡) girando. | look tech, firma visual | #9 · 0:26 | — |
| **palabras** | Palabras en mayúsculas girando (LEADS, VENTAS…). | conceptos, beneficios | #10 · 0:29 | 1 video(s) · 0👍 |

### `MuroDetras` — Detrás de ti aparece un muro de muchos videos/clips en mosaico.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante, desde, m.clips · **duración típica:** 3–6 s
- **Motion:** oclusion, stagger, scroll_infinito, parallax
- **Momento del video:** GANCHO (0–3 s) · PRUEBA  ·  **Emoción:** abundancia, credibilidad, energia
- **Necesita:** persona_webm, clips
- **Sonido sugerido:** whoosh_largo + aire
- **Usos:** "He hecho 200 videos" con el muro de tus videos detrás · Hook de autoridad: volumen de trabajo
- **Usos ampliados:** Muro de testimonios en video de clientes · Muro de resultados (capturas) · Muro de "contenido que no funciona" (con filtro gris) vs. el tuyo · Muro de alumnos de la cohorte
- **Evitar:** Clips con mucho texto propio compiten con el tuyo; usar clips de terceros sin permiso.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **oleada** | Los videos aparecen en ola desde el centro. | revelación de volumen | #11 · 0:32 | — |
| **filas** | Filas que se desplazan en direcciones opuestas sin fin. | fondo continuo mientras hablas | #12 · 0:35 | — |
| **inclinado** | Muro en perspectiva inclinada, look editorial. | estética premium | #13 · 0:38 | — |

### `TarjetasDetras` — Tarjetas 3D de interfaz (avisos, datos) flotando detrás de ti.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante, desde · **duración típica:** 3–5 s
- **Motion:** oclusion, flotar, stagger, parallax
- **Momento del video:** CONTEXTO / DOLOR · EXPLICAR  ·  **Emoción:** orden, tecnologia, claridad
- **Necesita:** persona_webm
- **Sonido sugerido:** pop_ui escalonado
- **Usos:** Mostrar los elementos de un sistema mientras lo explicas · Contexto visual sin cortar tu toma
- **Usos ampliados:** Tarjetas con preguntas frecuentes detrás · Tarjetas de pasos de un proceso · Notificaciones reales (anonimizadas) de clientes
- **Evitar:** Tarjetas con texto pequeño: deben leerse en el celular.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **flotando** | Tarjetas sueltas flotando a distintas profundidades. | ambiente tech | #14 · 0:42 | — |
| **abanico** | Tarjetas abiertas en abanico como cartas. | opciones, planes, paquetes | #15 · 0:45 | — |
| **cascada** | Tarjetas cayendo en cascada escalonada. | muchas cosas que llegan | #16 · 0:48 | — |

### `FondoNuevo` — Pantalla verde sin pantalla verde: cambia el fondo de tu toma por otro.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante (estudio, retrato, cuadricula, degradado, video), desde · **duración típica:** toda la toma o tramos
- **Motion:** sustitucion_fondo, parallax, loop
- **Momento del video:** TODO EL VIDEO · TRANSICIÓN / GIRO  ·  **Emoción:** profesional, limpio, premium
- **Necesita:** persona_webm
- **Sonido sugerido:** ninguno (o whoosh en el cambio)
- **Usos:** Ocultar un fondo desordenado (oficina, cuarto) · Dar look de estudio a una grabación casera
- **Usos ampliados:** Cambiar de fondo en cada sección del video (marca el capítulo) · Fondo con tu producto o fábrica de video · Fondo de cuadrícula clara estilo Apple para tutoriales · Fondo de video (b-roll) detrás para contexto
- **Evitar:** Cabello muy fino o movimientos rápidos de manos pueden dejar halos; revisar fotogramas.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **estudio** | Fondo oscuro de estudio con luz de acento. | look premium general | #17 · 0:51 | — |
| **retrato** | Tu propio fondo pero desenfocado como cámara cara. | mantener el lugar real, verse profesional | #18 · 0:54 | — |
| **cuadricula** | Fondo claro con cuadrícula suave. | tutoriales, estilo Apple | #19 · 0:58 | — |
| **degradado** | Degradado de colores que se mueve lento. | reels inspiracionales | #20 · 1:01 | — |

### `RecortePapel` — Tú recortado como sticker de papel con borde blanco, sobre fondo de papel.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante, titulo, desde · **duración típica:** 2–4 s
- **Motion:** textura_papel, stop_motion, pop
- **Momento del video:** EXPLICAR · TRANSICIÓN / GIRO  ·  **Emoción:** artesanal, humano, divertido
- **Necesita:** persona_webm
- **Sonido sugerido:** papel + clack
- **Usos:** Contar una historia con tono cercano · Intro de un formato "paso a paso"
- **Usos ampliados:** Diario de la semana (collage) · Antes/después de tu vida o negocio en recortes · Explicar con look de cuaderno para un público no técnico
- **Evitar:** Usarlo en anuncios serios de precio alto (se ve casual).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **sticker** | Sticker con borde blanco y sombra. | acento divertido | #21 · 1:04 | — |
| **stopmotion** | Movimiento a saltos tipo animación cuadro a cuadro. | tutorial manual, paso a paso | #22 · 1:07 | — |
| **collage** | Varios recortes y título tipo collage. | resumen de semana, historias | #23 · 1:10 | — |

### `Holograma` — Tú como holograma azulado proyectado, con líneas de escaneo.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante, desde · **duración típica:** 2–4 s
- **Motion:** textura_holograma, glitch, loop
- **Momento del video:** CONTEXTO / DOLOR · TRANSICIÓN / GIRO  ·  **Emoción:** futurista, tecnologia, misterio
- **Necesita:** persona_webm
- **Sonido sugerido:** estatica + glitch_corto
- **Usos:** Hablar del futuro o de la IA · "Tu asistente que trabaja 24/7"
- **Usos ampliados:** Representar a tu clon de IA o agente · Mensaje desde el futuro ("en 2027…") · Llamada/reunión simulada
- **Evitar:** Tramos largos: cansa la vista.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **proyector** | Proyección desde abajo con haz de luz. | futuro, IA | #24 · 1:14 | — |
| **glitch** | Holograma con fallas digitales. | error, IA que falla, tensión | #25 · 1:17 | — |

### `ContornoNeon` — Efectos sobre tu silueta: contorno de neón, estela de copias o clones.

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** variante, desde · **duración típica:** 1–3 s
- **Motion:** brillo, eco, clones
- **Momento del video:** CIERRE · TRANSICIÓN / GIRO · ÉNFASIS  ·  **Emoción:** energia, estilo, diversion
- **Necesita:** persona_webm
- **Sonido sugerido:** whoosh_doble (eco) · brillo (neón)
- **Usos:** Remarcar un momento fuerte (golpe de energía) · Transición entre secciones
- **Usos ampliados:** Clones para "yo hago 3 trabajos a la vez" · Eco para mostrar velocidad ("en 5 minutos") · Neón como firma de fin de video
- **Evitar:** Usarlo seguido: pierde impacto.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **neon** | Borde luminoso de color alrededor de ti. | remate, cierre | #26 · 1:20 | — |
| **eco** | Copias con retraso que dejan estela. | velocidad, movimiento | #27 · 1:23 | — |
| **doble** | Dos o más copias de ti a los lados. | "hago todo yo", multitarea | #28 · 1:26 | 1 video(s) · 0👍 |

### `LluviaDetras` — Íconos que caen detrás de ti (dinero, mensajes, notificaciones).

- **Archivo:** `src/Arsenal/persona.tsx` · **props:** items, desde · **duración típica:** 2–4 s
- **Motion:** caer, oclusion, loop
- **Momento del video:** PRUEBA  ·  **Emoción:** exito, abundancia
- **Necesita:** persona_webm
- **Sonido sugerido:** monedas / notificacion
- **Usos:** "Y empezaron a llegar mensajes" · Resultado de una campaña
- **Usos ampliados:** Lluvia de leads, pedidos o reseñas · Lluvia de problemas (❌) para el dolor
- **Evitar:** Promesas de dinero fácil (cuidado con políticas de anuncios).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Íconos cayendo detrás de la persona. | resultados | #29 · 1:30 | — |

## Interfaz

### `TelefonoFlotante` — Uno o varios teléfonos 3D flotando con contenido o con tu propio video adentro.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** variante (solo, mano, trio), desde · **duración típica:** 2–5 s
- **Motion:** flotar, parallax, 3d_tilt
- **Momento del video:** DEMO / TUTORIAL  ·  **Emoción:** moderno, producto
- **Necesita:** nada extra
- **Sonido sugerido:** aire + swipe
- **Usos:** Mostrar un reel, app o chat como producto · Hablar de redes sociales
- **Usos ampliados:** Mostrar el resultado final ("así queda tu anuncio") · Comparar 3 versiones de un anuncio (trío) · Mockup de landing en celular
- **Evitar:** Contenido diminuto dentro del teléfono.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **solo** | Un teléfono flotando con interfaz. | producto | #30 · 1:33 | — |
| **mano** | Teléfono con tu video reproduciéndose dentro. | "así se ve en redes" | #31 · 1:36 | — |
| **trio** | Tres teléfonos en abanico. | variantes, portafolio | #32 · 1:39 | — |

### `MundoInterfaz` — Tarjetas de app (aviso, chat, gráfica, dato, botón, interruptor) flotando en el espacio.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** tarjetas, variante, desde · **duración típica:** 2–4 s
- **Motion:** flotar, stagger, pop
- **Momento del video:** EXPLICAR  ·  **Emoción:** tecnologia, orden
- **Necesita:** nada extra
- **Sonido sugerido:** swipe + pops
- **Usos:** Explicar las piezas de un sistema automático · Ambiente tech sin mostrar una app real
- **Usos ampliados:** Dashboard ficticio del alumno al terminar la cohorte · Lista de funciones de un producto
- **Evitar:** Saturar con muchas tarjetas.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **flotando** | Tarjetas flotando libres. | ambiente | #33 · 1:42 | — |
| **alrededor** | Tarjetas alrededor de la persona. | tú como centro del sistema | #34 · 1:46 | — |
| **pila** | Tarjetas apiladas ordenadas. | orden, lista | #35 · 1:49 | — |

## Texto

### `MuroTitulares` — Muro de titulares de noticias, notas o comentarios que llenan la pantalla.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** titulares, variante, desde · **duración típica:** 2–4 s
- **Motion:** stagger, scroll_infinito, parallax
- **Momento del video:** CONTEXTO / DOLOR · PRUEBA  ·  **Emoción:** urgencia, relevancia
- **Necesita:** nada extra
- **Sonido sugerido:** pops escalonados / maquina_escribir
- **Usos:** "Todo el mundo habla de IA" (contexto) · Comentarios de gente con el mismo problema
- **Usos ampliados:** Objeciones típicas en forma de comentarios · Preguntas reales de alumnos · Notas de prensa sobre tu industria (citar fuente)
- **Evitar:** Inventar titulares de medios reales con su marca (no imitar medios).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **noticias** | Recortes de titulares tipo periódico genérico. | contexto, tendencia | #36 · 1:52 | — |
| **notas** | Notas adhesivas con frases. | ideas, pendientes, dolor | #37 · 1:55 | — |
| **comentarios** | Comentarios de redes genéricos. | objeciones, prueba social | #38 · 1:58 | — |

### `Garabato` — Trazos a mano que se dibujan y 'tiemblan' vivos: círculo, subrayado, flecha, tache, check, estrellas, corchete, resaltador.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** tipo, x, y, w, h, color, grosor (Garabato) · variante (DemoGarabatos) · **duración típica:** 0.5–2 s
- **Motion:** dibujar, boiling
- **Momento del video:** EXPLICAR · ÉNFASIS  ·  **Emoción:** humano, claridad
- **Necesita:** nada extra
- **Sonido sugerido:** marcador · lapiz
- **Usos:** Circular un número o palabra importante · Tachar lo que no hay que hacer
- **Usos ampliados:** Encima de una captura de pantalla real · Flecha hacia el botón del CTA · Corregir un error en pantalla ("no así → así")
- **Evitar:** Más de 2 garabatos simultáneos.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **marcador** | Trazos de marcador de color. | énfasis general | #39 · 2:02 | — |
| **tiza** | Trazos con textura de gis. | explicación tipo clase | #40 · 2:05 | — |
| **pizarra** | Fondo de pizarrón con trazos. | minilección | #41 · 2:08 | — |

### `LetrasVidrio` — Texto con efecto de vidrio esmerilado (glassmorphism) sobre el video.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** texto, variante, desde · **duración típica:** 1–3 s
- **Motion:** pop, brillo, presionar
- **Momento del video:** GANCHO (0–3 s) · ÉNFASIS  ·  **Emoción:** premium, moderno
- **Necesita:** nada extra
- **Sonido sugerido:** pop_ui · tecla (teclas)
- **Usos:** Palabra clave elegante sobre tu toma · Título de sección
- **Usos ampliados:** Teclas para atajos o pasos ("L-E-A-D-S") · Pastilla como etiqueta de tema arriba del video
- **Evitar:** Fondos claros (pierde el efecto vidrio).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **gigante** | Palabra enorme de vidrio. | palabra clave | #42 · 2:11 | — |
| **pastilla** | Pastilla de vidrio con texto corto. | etiqueta, tema | #43 · 2:14 | — |
| **teclas** | Cada letra en una tecla de vidrio que se presiona. | acrónimos, pasos | #44 · 2:18 | — |

## Cámara

### `ZoomDigital` — Acercamiento digital a una zona del video con recuadro o con lupa.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** x, y, w, h, etiqueta, variante, desde · **duración típica:** 1–3 s
- **Motion:** push_in, recuadro, lupa
- **Momento del video:** DEMO / TUTORIAL · PRUEBA · ÉNFASIS  ·  **Emoción:** revelacion, atencion
- **Necesita:** nada extra
- **Sonido sugerido:** zoomin + obturador
- **Usos:** Señalar un detalle (producto, pantalla, gesto) · "Mira esto"
- **Usos ampliados:** Lupa sobre letra pequeña de un contrato o factura · Zoom al número en una captura de resultados
- **Evitar:** Zoom a video de baja resolución (se pixelea).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **mira** | Recuadro tipo visor que se acerca. | detalle técnico | #45 · 2:21 | — |
| **lupa** | Lupa circular que amplía una zona. | letra pequeña, detalle | #46 · 2:24 | — |

### `CambioEscena` — Cambio de escena con destello blanco y etiqueta "SIMULACIÓN CON IA" (para escenas generadas con IA).

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** texto, desde · piezas sueltas: Destello, EtiquetaIA · **duración típica:** 0.5–1 s
- **Motion:** destello, corte
- **Momento del video:** TRANSICIÓN / GIRO  ·  **Emoción:** sorpresa, transparencia
- **Necesita:** nada extra
- **Sonido sugerido:** destello
- **Usos:** Entrar a una escena simulada con IA (avisando que es simulación)
- **Usos ampliados:** Antes/después mágico · Cambio a otro nicho ("si fueras abogado…")
- **Evitar:** Presentar escenas de IA como reales: siempre etiqueta.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Flash blanco y etiqueta de simulación. | escenas IA | #47 · 2:27 | — |

## Datos

### `Checklist` — Lista que se va palomeando ✓ elemento por elemento.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** items, titulo · **duración típica:** 2–4 s
- **Motion:** stagger, dibujar, pop
- **Momento del video:** EXPLICAR · OFERTA  ·  **Emoción:** orden, confianza
- **Necesita:** nada extra
- **Sonido sugerido:** pops con subida_ui + exito
- **Usos:** Lo que incluye la oferta · Resumen final del video
- **Usos ampliados:** Requisitos para entrar a la cohorte · Checklist descargable (lead magnet) mostrado en video
- **Evitar:** Más de 5 elementos en un solo cuadro.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Lista con palomitas que aparecen. | oferta, resumen | #48 · 2:30 | 1 video(s) · 0👍 |

### `GraficaCrece` — Gráfica de barras o línea que crece.

- **Archivo:** `src/Arsenal/interfaz.tsx` · **props:** datos, etiqueta, variante · **duración típica:** 2–3 s
- **Motion:** crecer, dibujar
- **Momento del video:** PRUEBA  ·  **Emoción:** exito, progreso
- **Necesita:** datos_reales
- **Sonido sugerido:** subida_ui escalonada
- **Usos:** Resultado de un cliente · Tendencia del mercado
- **Usos ampliados:** Progreso del alumno semana a semana · Comparar con/sin sistema
- **Evitar:** Datos inventados en videos publicados.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **barras** | Barras que suben una a una. | comparar periodos | #49 · 2:34 | — |
| **linea** | Línea que se dibuja hacia arriba. | tendencia | #50 · 2:37 | — |

## Layouts completos

### `EscenaApple` — Escena tipo keynote de Apple: fondo limpio, pastilla de paso, título grande, apoyos mínimos.

- **Archivo:** `src/Arsenal/layouts.tsx` · **props:** variante (gancho, chat, archivo), titulo, resaltar · piezas: PastillaPaso, BarraChat, TarjetaArchivo, MuroIconos, PersonaTarjeta · **duración típica:** 3–6 s por escena
- **Motion:** pop, escribir, stagger, dibujar
- **Momento del video:** DEMO / TUTORIAL · EXPLICAR · GANCHO (0–3 s)  ·  **Emoción:** claridad, premium, confianza
- **Necesita:** nada extra
- **Sonido sugerido:** whoosh_largo + golpe_suave + pops
- **Usos:** Tutorial paso a paso (Paso 1 de 3) · Gancho limpio con muro de íconos
- **Usos ampliados:** Formato fijo de la cohorte (cada lección = misma estética) · Mostrar un prompt escribiéndose (chat) · Mostrar el 'archivo de estilo' o configuración
- **Evitar:** Meter demasiados elementos: el estilo vive del espacio vacío.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **gancho** | Muro de íconos arriba, título grande con palabra circulada. | primer segundo | #51 · 2:40 | — |
| **chat** | Barra de chat que escribe un prompt. | mostrar cómo pedirle a la IA | #52 · 2:43 | — |
| **archivo** | Tarjeta de archivo con filas de configuración. | mostrar configuración/resultado | #53 · 2:46 | — |
| **gancho oscuro** | Misma escena con tema oscuro (cian). | marcas de tecnología (oscuro + cian) | #54 · 2:50 | — |

### `Sandwich` — Tu video en una franja al centro con texto arriba y abajo (formato sándwich).

- **Archivo:** `src/Arsenal/layouts.tsx` · **props:** titulo, resaltar, numero, palabra, variante · **duración típica:** todo un reel o tramos
- **Motion:** revelar, pop, contar
- **Momento del video:** GANCHO (0–3 s) · TODO EL VIDEO  ·  **Emoción:** claridad, retencion
- **Necesita:** nada extra
- **Sonido sugerido:** golpe_seco al número
- **Usos:** Reel con el gancho escrito siempre visible · Número gigante como promesa ("3 errores")
- **Usos ampliados:** Clip de podcast/entrevista con título fijo · Mostrar el crudo vs editado (antes)
- **Evitar:** Franja de video muy delgada en tomas con mucho movimiento.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **titulo** | Título arriba, video al centro, remate abajo. | reels educativos | #55 · 2:53 | — |
| **numero** | Número enorme junto a la franja. | listas, promesas numéricas | #56 · 2:56 | — |
| **antes** | La toma cruda sin editar como 'antes'. | antes/después de edición | #57 · 2:59 | — |

### `ListaContador` — Lista numerada que avanza mientras hablas (columnas o ruleta).

- **Archivo:** `src/Arsenal/layouts.tsx` · **props:** items, variante · **duración típica:** todo el tramo de la lista
- **Motion:** stagger, ruleta, contar
- **Momento del video:** EXPLICAR  ·  **Emoción:** orden, progreso
- **Necesita:** nada extra
- **Sonido sugerido:** tic por elemento
- **Usos:** "3 errores que…" con el número actual resaltado · Top 5
- **Usos ampliados:** Agenda de la cohorte por semanas · Ruleta para "¿qué herramienta usar?"
- **Evitar:** Listas de más de 7.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **columnas** | Lista con el elemento actual resaltado. | tops, listas | #58 · 3:02 | — |
| **ruleta** | Lista que gira como ruleta vertical. | sorpresa, selección | #59 · 3:06 | — |

### `CarruselMuestras` — Showreel: muchas muestras en filas que corren o dentro de un teléfono.

- **Archivo:** `src/Arsenal/layouts.tsx` · **props:** variante, m.clips · **duración típica:** 2–4 s
- **Motion:** scroll_infinito, parallax
- **Momento del video:** PRUEBA  ·  **Emoción:** abundancia, credibilidad
- **Necesita:** clips
- **Sonido sugerido:** whoosh_largo
- **Usos:** Mostrar ejemplos de lo que se puede crear · Portafolio
- **Usos ampliados:** Resultados de alumnos · Plantillas incluidas en la oferta
- **Evitar:** Clips de terceros sin permiso.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **filas** | Filas de muestras desplazándose. | portafolio | #60 · 3:09 | — |
| **telefono** | Muestras pasando dentro de un teléfono. | reels/redes | #61 · 3:12 | — |

### `AlejarRevelar` — Empieza a pantalla completa y se aleja para revelar que tu video estaba dentro de una tarjeta o monitor.

- **Archivo:** `src/Arsenal/layouts.tsx` · **props:** variante, desde · **duración típica:** 1.5–3 s
- **Motion:** pull_out, revelar, 3d_tilt
- **Momento del video:** CIERRE · TRANSICIÓN / GIRO  ·  **Emoción:** sorpresa, meta
- **Necesita:** nada extra
- **Sonido sugerido:** zoomout + golpe_suave
- **Usos:** Giro: "todo esto lo hizo la IA" · Cerrar mostrando el producto
- **Usos ampliados:** Revelar que estás en una sesión en vivo de la cohorte · Transición a la pantalla del curso
- **Evitar:** Usarlo al inicio (necesita contexto previo).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **tarjeta** | Se aleja hasta quedar en una tarjeta. | giro | #62 · 3:15 | — |
| **monitor** | Se aleja hasta un monitor sobre escritorio. | "así se ve en la computadora" | #63 · 3:18 | — |

---

# PANTALLA Y DEMO

## Pantallas simuladas

### `AppTerminal` — Terminal que se escribe sola: comando, 'pensando…', resultados con ✓.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** lineas [{t, tipo: cmd|out|ok|spin|ia, txt}], tam, max · **duración típica:** 3–6 s
- **Motion:** escribir, stagger, spinner
- **Momento del video:** DEMO / TUTORIAL · EXPLICAR  ·  **Emoción:** tecnico, magia, rapidez
- **Necesita:** nada extra
- **Sonido sugerido:** teclado + tecla (Enter) + carga + subida_ui + exito
- **Usos:** Mostrar a Claude Code o a un script haciendo una tarea · "Con un comando…"
- **Usos ampliados:** Simular el proceso real sin exponer datos de clientes · Bitácora de lo que hizo el agente en la noche
- **Evitar:** Comandos que no existen presentados como reales en un tutorial.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **normal** | Ventana de terminal oscura escribiendo y marcando ✓. | demos técnicas | #1 · 0:00 | — |
| **con zoom** | La cámara se acerca a las líneas de resultado. | legibilidad en celular | #2 · 0:04 | — |

### `AppChat` — Chat con IA: se escribe la pregunta, se envía, 'pensando' y la respuesta llega palabra por palabra; puede terminar en una tarjeta (cotización).

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** pregunta, respuesta, t0, extra (ReactNode), nombre · TarjetaCotizacion · **duración típica:** 3–5 s
- **Motion:** escribir, streaming, pop
- **Momento del video:** DEMO / TUTORIAL · PRUEBA  ·  **Emoción:** facilidad, magia
- **Necesita:** nada extra
- **Sonido sugerido:** teclado + mensaje_enviado + mensaje_recibido
- **Usos:** Mostrar el prompt exacto que enseñas · "Le pido esto y me da esto"
- **Usos ampliados:** Pregunta típica de un cliente y la respuesta del asistente · Biblioteca de prompts del curso, uno por reel
- **Evitar:** Respuestas largas (no se leen): máximo ~25 palabras.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **respuesta** | Chat oscuro con respuesta que se escribe. | prompts | #3 · 0:08 | — |
| **con tarjeta** | La IA responde con una tarjeta de cotización y botón. | consulta → cotización | #4 · 0:12 | — |

### `AppHoja` — Hoja de cálculo que se llena sola con destello por fila, estado ✓ y total que sube.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** filas [{c, p, m}], t0, paso, estado · **duración típica:** 2.5–4 s
- **Motion:** stagger, contar, flash
- **Momento del video:** DEMO / TUTORIAL · PRUEBA  ·  **Emoción:** orden, control
- **Necesita:** nada extra
- **Sonido sugerido:** pops + exito
- **Usos:** Registro automático de leads o cotizaciones · "Todo queda anotado solo"
- **Usos ampliados:** Reporte semanal automático · Inventario, pedidos, citas
- **Evitar:** Datos reales de clientes sin anonimizar.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Tabla con filas que entran y total. | registro, CRM simple | #5 · 0:16 | — |

### `Navegador` — Navegador: se escribe la dirección, barra de carga, esqueleto y aparece la página.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** url, titulo, sub, boton, t0, style · **duración típica:** 3–4 s
- **Motion:** escribir, cargar, stagger
- **Momento del video:** CTA · DEMO / TUTORIAL  ·  **Emoción:** facilidad, accion
- **Necesita:** nada extra
- **Sonido sugerido:** teclado + tecla + carga + whoosh + pops
- **Usos:** Mostrar la página del formulario (CTA) · "Entra a…"
- **Usos ampliados:** Landing de la cohorte · Antes/después de una página de cliente
- **Evitar:** Dominios reales que no son tuyos.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Página que carga con título, botón y tarjetas. | CTA, landing | #6 · 0:20 | 1 video(s) · 0👍 |

### `Flujo` — Diagrama de automatización a pantalla completa: un pulso de luz viaja y enciende cada paso.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** nodos [{ic, t, sub}], variante (linea, ramas), t0, paso · **duración típica:** 3–4 s
- **Motion:** dibujar, pulso, stagger
- **Momento del video:** EXPLICAR  ·  **Emoción:** claridad, inteligencia
- **Necesita:** nada extra
- **Sonido sugerido:** subida_ui por nodo + exito
- **Usos:** Explicar el sistema consulta → cotización · Mostrar qué pasa cuando llega un cliente
- **Usos ampliados:** Mapa del curso (módulo → resultado) · Embudo de la oferta paso a paso
- **Evitar:** Más de 5 nodos en línea.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **linea** | 5 pasos en fila vertical conectados. | proceso lineal | #7 · 0:24 | — |
| **ramas** | Un paso que se divide en tres caminos. | clasificación, decisiones | #8 · 0:28 | — |

### `AppCodigo` — Editor de código: líneas viejas se tachan y se van, nuevas se escriben (diff).

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** lineas [{txt, tipo: +|-}], archivo, t0, cps · **duración típica:** 3–4 s
- **Motion:** escribir, colapsar, flash
- **Momento del video:** DEMO / TUTORIAL  ·  **Emoción:** tecnico, mejora
- **Necesita:** nada extra
- **Sonido sugerido:** error + whoosh + teclado + exito
- **Usos:** Mostrar cómo la IA corrige algo · Antes/después técnico
- **Usos ampliados:** Cambiar un prompt o una regla de configuración · Editar texto de un mensaje automático
- **Evitar:** Público no técnico: preferir chat o formulario.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Archivo con líneas rojas que se van y verdes que se escriben. | correcciones | #9 · 0:32 | — |

### `AppFormulario` — Formulario que se llena solo campo por campo y botón que se presiona → ✓ Enviada.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** campos [[etiqueta, valor]], titulo, boton, t0 · tiemposFormulario() · **duración típica:** 2.5–3.5 s
- **Motion:** escribir, foco, presionar
- **Momento del video:** CTA · DEMO / TUTORIAL  ·  **Emoción:** facilidad
- **Necesita:** nada extra
- **Sonido sugerido:** teclado por campo + clic_mouse + exito
- **Usos:** Mostrar lo fácil que es llenar el formulario (CTA) · Cotizador automático
- **Usos ampliados:** Registro a la cohorte · Alta de cliente en el CRM
- **Evitar:** Datos personales reales.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Formulario claro llenándose. | CTA | #10 · 0:36 | — |

### `AppCRM` — Tablero tipo CRM: tarjetas de clientes que avanzan solas de columna (consulta → cotizado → ganado).

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** columnas, tarjetas [{n, m, ruta:[{t, col, fila}]}] · **duración típica:** 3–4 s
- **Motion:** mover, levantar, contar
- **Momento del video:** EXPLICAR · PRUEBA  ·  **Emoción:** progreso, control
- **Necesita:** nada extra
- **Sonido sugerido:** swipe por movimiento + kaching/moneda al ganar
- **Usos:** "De consulta a cotización" visual · Seguimiento automático
- **Usos ampliados:** Pipeline de ventas de un cliente real (anonimizado) · Progreso de alumnos
- **Evitar:** Nombres reales de clientes sin permiso.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | 3 columnas con tarjetas que se mueven a Ganado. | pipeline | #11 · 0:40 | — |

### `AppMensajes` — Chat de mensajería genérico (sin logos): mensajes del cliente, nota de voz, 'escribiendo…' y respuesta automática.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** contacto, mensajes [{t, de, txt|voz, etiqueta}] · **duración típica:** 3–4 s
- **Motion:** pop, typing_dots, onda_voz
- **Momento del video:** CONTEXTO / DOLOR · DEMO / TUTORIAL · PRUEBA  ·  **Emoción:** cercania, rapidez
- **Necesita:** nada extra
- **Sonido sugerido:** mensaje_recibido/enviado
- **Usos:** Respuesta automática en segundos · El cliente que pregunta precio
- **Usos ampliados:** Mensaje a las 11 p.m. que nadie contesta (dolor) · Seguimiento al día siguiente
- **Evitar:** Copiar la interfaz exacta de WhatsApp (marca).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Chat con nota de voz y respuesta automática. | atención automática | #12 · 0:44 | — |

## Efectos de pantalla

### `Cursor` — Cursor gigante con brillo que se mueve por claves y hace onda en cada clic (flecha o foco de presentación).

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** claves [{t, x, y}], clics [s], variante, tam · **duración típica:** lo que dure la demo
- **Motion:** seguir, presionar, onda
- **Momento del video:** DEMO / TUTORIAL  ·  **Emoción:** claridad
- **Necesita:** nada extra
- **Sonido sugerido:** clic_mouse / clic_suave + tap
- **Usos:** Guiar la vista en una grabación de pantalla real · Tutorial de dónde dar clic
- **Usos ampliados:** Sobre capturas estáticas para que parezcan demo · Foco de presentación en slides
- **Evitar:** Movimientos rápidos sin pausa antes del clic.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **flecha** | Flecha blanca grande con onda de color al clic. | tutoriales | #13 · 0:48 | — |
| **foco** | Círculo de luz que sigue y pulsa. | presentaciones, VSL | #14 · 0:52 | — |

### `ZoomSigue` — Cámara que acerca y sigue la acción sobre una pantalla grande (simulada o grabación real 1920×1080), con desenfoque de movimiento y sin bordes vacíos.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** ancho, alto, claves [{t, x, y, z}], vw, vh · **duración típica:** toda la demo
- **Motion:** push_in, seguir, pull_out, motion_blur
- **Momento del video:** DEMO / TUTORIAL  ·  **Emoción:** claridad, profesional
- **Necesita:** grabacion_pantalla (opcional)
- **Sonido sugerido:** zoomin / zoomout + clics
- **Usos:** Hacer legible en celular una grabación horizontal · Seguir clics de un tutorial
- **Usos ampliados:** Convertir PREP01 (demo de fábrica) en reels verticales · Recorrer una landing o un documento largo
- **Evitar:** Acercar a más de 2.5× (se pixelea).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Escritorio que se acerca a cada campo del formulario. | tutoriales verticales | #15 · 0:56 | — |

### `Foco` — Resaltar una zona: oscurecer todo lo demás, o dibujar un recuadro con flecha y nota.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** x, y, w, h, t0, t1, nota, variante, notaAbajo · **duración típica:** 1–2 s
- **Motion:** spotlight, dibujar, pop
- **Momento del video:** DEMO / TUTORIAL · ÉNFASIS  ·  **Emoción:** atencion
- **Necesita:** nada extra
- **Sonido sugerido:** golpe_seco / marcador
- **Usos:** "Aquí das clic" · Señalar el total o el dato clave
- **Usos ampliados:** Sobre capturas de resultados reales · Sobre contratos/facturas
- **Evitar:** Varios focos a la vez.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **oscurecer** | Todo se oscurece menos la zona con borde de luz. | dato clave | #16 · 1:00 | — |
| **recuadro** | Recuadro dibujado a mano con flecha y nota. | tutorial | #17 · 1:04 | — |

### `Presentacion3D` — Presentar ventanas en 3D: inclinada flotando, pila que rota, o despiece en capas.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** variante, capas [ReactNode], ancho, alto, top · **duración típica:** 2–4 s
- **Motion:** 3d_tilt, flotar, pila, despiece
- **Momento del video:** DEMO / TUTORIAL · OFERTA · TRANSICIÓN / GIRO  ·  **Emoción:** premium, producto
- **Necesita:** nada extra
- **Sonido sugerido:** aire + swipe / whoosh_largo
- **Usos:** Presentar una herramienta como producto · Mostrar 3 pantallas del sistema
- **Usos ampliados:** Despiece para explicar 'qué hay dentro' · Pila para recorrer módulos del curso
- **Evitar:** Texto que debe leerse en detalle (el 3D lo distorsiona).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **inclinada** | Ventana flotando en perspectiva con brillo abajo. | producto | #18 · 1:08 | — |
| **pila** | Tres ventanas apiladas que rotan al frente. | varias herramientas | #19 · 1:12 | — |
| **despiece** | Las capas se separan en isométrico. | qué hay dentro | #20 · 1:16 | — |

## Tú + la pantalla

### `CamaraYPantalla` — Tú junto a la pantalla: cámara burbuja, pantalla dividida, o tú recortado delante.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** pantalla (ReactNode), variante, desde, caraY · **duración típica:** toda la demo
- **Motion:** pop, composicion, oclusion
- **Momento del video:** DEMO / TUTORIAL  ·  **Emoción:** cercania, confianza
- **Necesita:** toma, persona_webm (delante)
- **Sonido sugerido:** pop_ui / whoosh_corto
- **Usos:** Tutorial donde se te ve la cara · VSL mostrando la prueba
- **Usos ampliados:** Reacción a un resultado · Revisión en vivo de la página de un alumno
- **Evitar:** Burbuja tapando información de la pantalla.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **burbuja** | Círculo con tu cara abajo a la izquierda. | tutoriales | #21 · 1:20 | — |
| **dividida** | Pantalla arriba, tú abajo con línea de luz. | reels verticales de demo | #22 · 1:24 | — |
| **delante** | Tú recortado delante de la pantalla, estilo presentador. | VSL, autoridad | #23 · 1:28 | — |

## Apoyos para enseñar

### `AManoVsIA` — Dos paneles: a mano (lento, reloj corriendo) contra con IA (listo en segundos).

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** tarea, antes, despues · **duración típica:** 2.5–4 s
- **Motion:** comparar, contar, escribir
- **Momento del video:** CONTEXTO / DOLOR · GANCHO (0–3 s)  ·  **Emoción:** contraste, alivio
- **Necesita:** nada extra
- **Sonido sugerido:** tic_tac + subida_ui + exito
- **Usos:** Mostrar el antes/después del proceso · Gancho de contraste
- **Usos ampliados:** Cualquier tarea: responder, cotizar, dar seguimiento, reportar
- **Evitar:** Exagerar tiempos que no son reales.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Panel rojo lento arriba, panel cian 'Listo.' abajo. | contraste | #24 · 1:32 | — |

### `Atajo` — Teclas 3D gigantes que aparecen y se presionan (Ctrl + Enter).

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** teclas, t0, y · **duración típica:** 1–2 s
- **Motion:** pop, presionar
- **Momento del video:** DEMO / TUTORIAL  ·  **Emoción:** claridad
- **Necesita:** nada extra
- **Sonido sugerido:** pop por tecla + tecla al presionar
- **Usos:** Enseñar un atajo de teclado
- **Usos ampliados:** Acciones clave ("Enter y listo") · Gamificar pasos
- **Evitar:** Más de 3 teclas.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Teclas blancas Ctrl + Enter sobre un editor. | tutoriales | #25 · 1:36 | — |

### `BarraPasos` — Barra de pasos arriba: puntos que se llenan y 'PASO 2 DE 4 · …'.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** pasos, actual, t0, y · **duración típica:** todo el paso
- **Motion:** llenar, pop
- **Momento del video:** DEMO / TUTORIAL · TODO EL VIDEO  ·  **Emoción:** progreso, orden
- **Necesita:** nada extra
- **Sonido sugerido:** whoosh_corto + subida_ui
- **Usos:** Ubicar al espectador en un tutorial largo
- **Usos ampliados:** Barra de progreso de un VSL (retención) · Módulos del curso
- **Evitar:** Tapar la zona superior si hay texto importante.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Stepper de 4 pasos sobre una ventana de chat. | tutoriales | #26 · 1:40 | — |

### `TiempoAhorrado` — El tiempo de antes se tacha y aparece el nuevo, con barras y porcentaje.

- **Archivo:** `src/Arsenal/pantalla.tsx` · **props:** antes, ahora, por, pct, ratio · **duración típica:** 2.5–3.5 s
- **Motion:** tachar, pop, crecer
- **Momento del video:** EXPLICAR · PRUEBA  ·  **Emoción:** alivio, impacto
- **Necesita:** datos_reales
- **Sonido sugerido:** lapiz + golpe_grave + subida_ui + sello
- **Usos:** Beneficio en tiempo de forma visual
- **Usos ampliados:** Dinero, clientes, horas de sueño, tiempo de respuesta
- **Evitar:** Porcentajes no comprobados.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | 2 h 15 min tachado → 4 min gigante, barras y −97 %. | beneficio | #27 · 1:44 | — |

---

# PRUEBA Y DINERO

## Comprobantes

### `Comprobante` — Comprobantes de dinero: ticket que se imprime, factura que llega, recibo digital de pago.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, negocio, cliente, conceptos [[desc, cant, precio]], folio, sello · **duración típica:** 2.5–3.5 s
- **Motion:** imprimir, deslizar, sello, dibujar_check, contar
- **Momento del video:** CTA · PRUEBA  ·  **Emoción:** credibilidad, exito
- **Necesita:** datos_reales
- **Sonido sugerido:** impresora_ticket + sello · contador + marcador · exito + kaching
- **Usos:** Mostrar una venta real (anonimizada) · "Así se ve la cotización que manda el sistema"
- **Usos ampliados:** Ticket de lo que cuesta NO tener el sistema · Factura de la cohorte (qué incluye) · Recibo de pago al inscribirse
- **Evitar:** Facturas con datos fiscales reales; imitar a un banco o al SAT.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **ticket** | Ticket térmico sale de una ranura y recibe sello. | ventas pequeñas, tono cercano | #1 · 0:00 | — |
| **factura** | Hoja de factura, total resaltado, sello PAGADA. | B2B, montos altos | #2 · 0:04 | — |
| **recibo** | Tarjeta con check animado y monto que cuenta. | pagos digitales | #3 · 0:07 | — |

## Ventas

### `Ventas` — Ventas que suben: tablero con gráfica y KPIs, odómetro gigante, o barra a la meta con confeti.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, monto, meta, etiqueta, crecimiento, serie · **duración típica:** 2.5–3.5 s
- **Motion:** contar, dibujar, odometro, confeti, sacudida
- **Momento del video:** GANCHO (0–3 s) · PRUEBA  ·  **Emoción:** exito, ambicion
- **Necesita:** datos_reales
- **Sonido sugerido:** contador + subida_ui · riser + confeti
- **Usos:** Resultado de un cliente o tuyo · Gancho con un número grande
- **Usos ampliados:** Meta de inscripciones de la cohorte (10 lugares) · Contador de leads del mes
- **Evitar:** Promesas de ingresos (políticas de anuncios) y números no comprobables.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **tablero** | Dashboard con monto, curva y 3 KPIs. | resultados completos | #4 · 0:11 | — |
| **contador** | Monto gigante con dígitos girando y +38 %. | gancho numérico | #5 · 0:14 | — |
| **meta** | Barra que pasa la meta y explota en confeti. | celebración, logros | #6 · 0:18 | — |

## Pagos

### `PagosRecibidos` — Pagos llegando: notificaciones en un celular bloqueado sumando el total, o lluvia de monedas que se apila.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, pagos [{de, monto}], paso · **duración típica:** 3–3.5 s
- **Motion:** stagger, caer, rebote, contar
- **Momento del video:** CONTEXTO / DOLOR · PRUEBA  ·  **Emoción:** deseo, exito
- **Necesita:** datos_reales
- **Sonido sugerido:** notificacion + moneda · monedas + kaching
- **Usos:** Mostrar que el sistema genera ventas
- **Usos ampliados:** Notificaciones de leads (no de dinero) para anuncios más seguros · Pedidos de una tienda
- **Evitar:** Montos inventados; imitar notificaciones de un banco real.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **notificaciones** | Celular con hora y pagos apilándose. | deseo, resultado | #7 · 0:22 | — |
| **monedas** | Monedas doradas cayendo y apilándose con total. | tono divertido | #8 · 0:25 | — |

## Reseñas

### `Resenas` — Reseñas: tarjetas que llegan con estrellas, muro de reseñas con el promedio, o calificación gigante con barras.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, resenas [{n, txt, cuando, est}], promedio, total · **duración típica:** 3–3.5 s
- **Motion:** deslizar, llenar_estrellas, scroll_infinito, contar
- **Momento del video:** CIERRE · PRUEBA  ·  **Emoción:** confianza
- **Necesita:** datos_reales
- **Sonido sugerido:** whoosh + estrellas · golpe_seco + estrellas
- **Usos:** Prueba social antes del CTA
- **Usos ampliados:** Reseñas de Google del negocio del alumno · Comentarios de la primera cohorte
- **Evitar:** Reseñas inventadas en videos publicados (ilegal/engañoso).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **tarjetas** | 4 tarjetas que entran alternadas. | testimonios cortos | #10 · 0:32 | — |
| **muro** | Columnas de reseñas subiendo con 4.9 al centro. | volumen de clientes | #11 · 0:36 | — |
| **calificacion** | 4.9 enorme, estrellas y barras por estrella. | promedio | #12 · 0:40 | — |

## Testimonios

### `Testimonio` — Testimonio con la frase clave marcada: cita tipográfica, captura de chat con zoom, o correo con círculo.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, antes, clave, despues, nombre, negocio · **duración típica:** 3–3.5 s
- **Motion:** escribir_palabras, marcatextos, push_in, dibujar
- **Momento del video:** PRUEBA  ·  **Emoción:** confianza, empatia
- **Necesita:** datos_reales
- **Sonido sugerido:** marcador · mensaje_recibido + zoomin · lapiz
- **Usos:** Mensaje real de un cliente con la frase importante resaltada
- **Usos ampliados:** Responder una objeción con un testimonio · Serie 'lo que me escribieron esta semana'
- **Evitar:** Inventar testimonios; mostrar datos personales sin permiso.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **cita** | Comillas grandes y frase serif con marcatextos. | elegante | #13 · 0:43 | — |
| **chat** | Chat del cliente, zoom y frase marcada. | auténtico | #14 · 0:47 | — |
| **correo** | Correo con frase resaltada y círculo rojo. | B2B | #15 · 0:50 | — |

## Números

### `Comparar` — Comparar números: métricas antes → después, deslizador que revela la gráfica nueva, o embudo de ventas.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, metricas [{n, antes, despues, fmt, menosEsMejor}], etapas, serieAntes, serieDespues · **duración típica:** 3–3.5 s
- **Motion:** contar, tachar, revelar, embudo
- **Momento del video:** PRUEBA  ·  **Emoción:** claridad, impacto
- **Necesita:** datos_reales
- **Sonido sugerido:** whoosh + lapiz + subida_ui · swipe · golpe_suave + kaching
- **Usos:** Caso de éxito en números · Diagnóstico del embudo de un negocio
- **Usos ampliados:** Dónde se pierden los clientes (embudo) · Comparar 2 meses
- **Evitar:** Escalas engañosas.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **columnas** | 4 filas, número viejo tachado, nuevo cuenta (×N, −%). | caso de éxito | #16 · 0:54 | — |
| **deslizador** | Barra que barre revelando barras más altas. | comparación visual | #17 · 0:58 | — |
| **embudo** | Embudo visitas → consultas → cotizaciones → ventas con %. | diagnóstico | #18 · 1:01 | — |

### `Calculadora` — Calculadora de resultados (datos → total) o 'dinero que se te escapa' con contador rojo.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, datos [[k, v]], resultado, titulo, pie · **duración típica:** 3–3.5 s
- **Motion:** contar, stagger, caer
- **Momento del video:** CONTEXTO / DOLOR · OFERTA  ·  **Emoción:** urgencia, logica
- **Necesita:** datos_reales o 'ejemplo'
- **Sonido sugerido:** tecla + contador + kaching · tic_tac + pulso_tension
- **Usos:** Justificar el precio (ROI) · Costo de no responder a tiempo
- **Usos ampliados:** Calculadora interactiva en landing (misma lógica) · Escenarios pesimista/optimista
- **Evitar:** Presentar como garantía de resultados.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **roi** | Datos que entran y resultado gigante. | lógica de compra | #19 · 1:05 | — |
| **fuga** | Contador rojo subiendo con $ cayendo. | dolor, urgencia | #20 · 1:08 | — |

## Sellos

### `Sello` — Sello de tinta que cae de golpe (PAGADO, VENDIDO…) o insignia circular de garantía que gira.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, texto, centro, sub, color, fondo · SelloTinta suelto · **duración típica:** 1.5–2.5 s
- **Motion:** sello, sacudida, girar
- **Momento del video:** CIERRE · CTA · OFERTA  ·  **Emoción:** seguridad, cierre
- **Necesita:** nada extra
- **Sonido sugerido:** whoosh_reverso + sello + golpe_grave
- **Usos:** Remate de una venta · Mostrar garantía
- **Usos ampliados:** AGOTADO / ÚLTIMOS LUGARES (escasez real) · APROBADO, VERIFICADO
- **Evitar:** Escasez falsa.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **PAGADO** | Pedido sobre papel, sello rojo con sacudida. | venta | #21 · 1:12 | — |
| **VENDIDO** | Igual en color de acento. | cierre | #22 · 1:16 | — |
| **insignia** | Sello circular girando '30 DÍAS'. | garantía | #23 · 1:19 | — |

## Clientes

### `Clientes` — Volumen: rejilla de clientes que se llena con contador, o fajo de billetes que crece.

- **Archivo:** `src/Arsenal/prueba.tsx` · **props:** variante, total, texto, monto · **duración típica:** 2.5–3.5 s
- **Motion:** stagger, contar, caer
- **Momento del video:** PRUEBA  ·  **Emoción:** pertenencia, abundancia
- **Necesita:** datos_reales
- **Sonido sugerido:** contador + burbujas + exito · billete
- **Usos:** "+127 negocios ya lo usan" · Ganancias del mes
- **Usos ampliados:** Lugares ocupados de la cohorte (7/10) · Comunidad de alumnos
- **Evitar:** Cifras infladas.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **avatares** | Rejilla de avatares con +127. | comunidad | #24 · 1:23 | — |
| **billetes** | Billetes genéricos cayendo y monto. | ganancias | #9 · 0:29 | — |

---

# FIRMA (SILUETA Y SEGUIMIENTO)

## Firma (tu silueta)

### `RayosX` — Una franja de escáner recorre tu cuerpo y por dentro se ve 'el sistema' (rayos X en color de marca, cuadrícula o código).

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** variante, textos, desde · **duración típica:** 2–3.5 s
- **Motion:** escaner, mascara_silueta, loop
- **Momento del video:** CONTEXTO / DOLOR · EXPLICAR · GANCHO (0–3 s)  ·  **Emoción:** tecnologia, sorpresa
- **Necesita:** persona_webm
- **Sonido sugerido:** estatica + riser corto + golpe_suave
- **Usos:** "Te voy a mostrar lo que hay detrás" · Hablar de IA o de automatización
- **Usos ampliados:** Escanear tu negocio ("diagnóstico") · Revelar el 'código' de un método · Gancho visual tech
- **Evitar:** Tramos con mucho movimiento de manos (el escáner se vuelve ruido).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **escaner** | Tu cuerpo en negativo cian con cuadrícula dentro de la franja. | IA, diagnóstico | #1 · 0:00 | — |
| **sistema** | Dentro de tu silueta corren líneas de código del sistema. | "así funciona por dentro" | #2 · 0:04 | — |

### `SiluetaVentana` — Doble exposición: tu silueta se vuelve una ventana a otro video o a un degradado de marca, sobre fondo oscuro.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** variante (clip|color), clip, texto · **duración típica:** 2.5–4 s
- **Motion:** mascara_silueta, revelar
- **Momento del video:** EXPLICAR · GANCHO (0–3 s) · TRANSICIÓN / GIRO  ·  **Emoción:** premium, emocion
- **Necesita:** persona_webm, clips
- **Sonido sugerido:** whoosh_reverso + brillo
- **Usos:** Mostrar tu fábrica o tu trabajo DENTRO de ti · Apertura de marca personal
- **Usos ampliados:** "Esto llevo dentro": tus clientes, tu ciudad · Transición poética entre capítulos · Portada de serie
- **Evitar:** Clips con mucho texto propio (no se lee dentro de la silueta).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **clip** | Tu silueta deja ver otro video dentro. | historia | #3 · 0:07 | — |
| **color** | Tu silueta en degradado de marca con título. | portadas | #4 · 0:11 | — |

### `PersonaASCII` — "La IA te está leyendo": te conviertes en letras (o en trama de puntos) con un barrido y luego vuelves.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** variante (ascii|puntos), celda · **duración típica:** 2–3.5 s
- **Motion:** ascii, mascara_silueta, glitch
- **Momento del video:** CONTEXTO / DOLOR · GANCHO (0–3 s) · TRANSICIÓN / GIRO  ·  **Emoción:** tecnologia, misterio
- **Necesita:** persona_webm
- **Sonido sugerido:** glitch_corto + teclado
- **Usos:** Hablar de cómo la IA 'entiende' a tus clientes · Transición a una parte técnica
- **Usos ampliados:** Representar a tu clon de IA o agente · Glitch de marca al inicio de cada video
- **Evitar:** Usarlo más de una vez por video.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **ascii** | Tu imagen hecha de caracteres cian, con 0 y 1 que titilan. | IA | #5 · 0:14 | — |
| **puntos** | Tu imagen como trama de puntos de color. | estético, retro | #6 · 0:18 | — |

### `MiniTu` — Una versión pequeña de ti parada sobre una pantalla (tablero de ventas, terminal o cualquier contenido), presentándola.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** variante (tablero|terminal), contenido, escala, x · **duración típica:** 3–5 s
- **Motion:** miniatura, pop, flotar, seguimiento
- **Momento del video:** DEMO / TUTORIAL · PRUEBA  ·  **Emoción:** cercania, diversion
- **Necesita:** persona_webm, track
- **Sonido sugerido:** burbuja + golpe_suave
- **Usos:** Explicar un tablero o una pantalla sin perder tu cara · Presentar resultados
- **Usos ampliados:** Tú caminando entre los pasos de un flujo · Mini tú sobre el producto o la factura
- **Evitar:** Escala muy pequeña (<0.3): no se reconoce la cara.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **tablero** | Tú pequeño frente al tablero de ventas. | resultados | #7 · 0:22 | — |
| **terminal** | Tú pequeño junto a una terminal que trabaja. | demos | #8 · 0:25 | — |

### `SalirCelular` — Empiezas dentro de un celular y 'brincas' afuera a tamaño completo.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** texto · **duración típica:** 2–2.5 s
- **Motion:** salir_del_marco, pop, pull_out
- **Momento del video:** DEMO / TUTORIAL · GANCHO (0–3 s) · TRANSICIÓN / GIRO  ·  **Emoción:** sorpresa, energia
- **Necesita:** persona_webm
- **Sonido sugerido:** pop_ui + whoosh_reverso + golpe_grave
- **Usos:** Gancho: "esto no es otro post" · Pasar de 'contenido' a 'conversación'
- **Usos ampliados:** Inicio de serie · Responder a un comentario saliendo del teléfono
- **Evitar:** Tomas donde la cabeza está muy arriba del cuadro.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Teléfono con tu video, sales de la pantalla. | ganchos | #9 · 0:29 | — |

### `Pensamientos` — Burbujas o íconos que nacen detrás de tu cabeza y suben (pendientes, miedos, ideas).

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** items, variante (burbujas|iconos) · **duración típica:** 2.5–4 s
- **Motion:** oclusion, stagger, seguimiento
- **Momento del video:** CONTEXTO / DOLOR · EXPLICAR  ·  **Emoción:** empatia, humor
- **Necesita:** persona_webm, track
- **Sonido sugerido:** burbuja escalonada
- **Usos:** El dueño saturado: "¿ya contestaron?, cotizar, facturas…" · Lo que piensa tu cliente
- **Usos ampliados:** Ideas que llegan (versión positiva) · Objeciones del comprador
- **Evitar:** Textos largos en las burbujas (máx. 3 palabras).

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **burbujas** | Burbujas de texto que suben desde detrás de tu cabeza. | dolor | #10 · 0:32 | — |
| **iconos** | Íconos (correo, factura, reloj…) que suben. | pendientes | #11 · 0:36 | — |

### `FocoConfesion` — Todo se oscurece y desatura menos tú (o tu cara), con un acercamiento lento: el momento importante.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** variante (persona|cara), texto · **duración típica:** 2–4 s
- **Motion:** spotlight, push_in, seguimiento
- **Momento del video:** CIERRE · CONTEXTO / DOLOR · ÉNFASIS  ·  **Emoción:** intimidad, seriedad
- **Necesita:** persona_webm, track
- **Sonido sugerido:** subdrop + latido o pulso
- **Usos:** "Lo que nadie te dice…" · La frase más importante del video
- **Usos ampliados:** Contar un error personal · Antes del precio o la oferta
- **Evitar:** Usarlo en frases que no lo merecen.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **persona** | Fondo apagado, tú iluminado con borde de luz. | frases clave | #12 · 0:40 | — |
| **cara** | Viñeta que deja solo tu cara iluminada. | intimidad | #13 · 0:43 | — |

### `CongeladoJugada` — Se congela la imagen y se dibujan flechas y círculos sobre ti, como análisis deportivo.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** anotaciones [{tipo, texto, en: cabeza|mano|[x,y]}], titulo, cuadro · **duración típica:** 2–3.5 s
- **Motion:** congelar, dibujar, seguimiento
- **Momento del video:** EXPLICAR · ÉNFASIS  ·  **Emoción:** humor, claridad
- **Necesita:** track
- **Sonido sugerido:** tapestop + obturador + marcador
- **Usos:** "Este soy yo haciendo TODO" · Señalar un error común
- **Usos ampliados:** Analizar el video de un cliente o competidor (con permiso) · Explicar postura o lenguaje corporal en ventas
- **Evitar:** Más de 3 anotaciones.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Imagen congelada, 'PAUSA.', círculo en la cara y flecha a la mano. | humor y énfasis | #14 · 0:47 | — |

## Seguimiento (cara y manos)

### `EtiquetaSigue` — Etiqueta con línea guía pegada a tu cabeza: se mueve contigo.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** texto, sub, lado · **duración típica:** 2–4 s
- **Motion:** seguimiento, dibujar, pop
- **Momento del video:** GANCHO (0–3 s) · ÉNFASIS  ·  **Emoción:** profesional, claridad
- **Necesita:** track
- **Sonido sugerido:** pop_ui + whoosh
- **Usos:** Nombre y cargo que siguen tu cabeza · Etiquetar a un invitado
- **Usos ampliados:** Etiquetar objetos o personas en tomas de fábrica · Datos de un cliente en testimonios
- **Evitar:** Mucho texto en la etiqueta.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **-** | Etiqueta oscura con borde cian unida a tu cabeza. | presentaciones | #15 · 0:50 | — |

### `TarjetaEnMano` — Una tarjeta (cotización, mensaje, dato) aparece flotando sobre tu mano y la sigue.

- **Archivo:** `src/Arsenal/firma.tsx` · **props:** variante (cotizacion|notificacion|dato), titulo, valor · **duración típica:** 1.5–3 s
- **Motion:** seguimiento, pop, flotar
- **Momento del video:** DEMO / TUTORIAL · PRUEBA  ·  **Emoción:** magia, claridad
- **Necesita:** track
- **Sonido sugerido:** brillo + pop_ui (+ kaching)
- **Usos:** "Aquí está la cotización" con la mano abierta · Mostrar un mensaje de cliente
- **Usos ampliados:** Gesto de mano para hacer aparecer el precio · Tu producto 'en tu mano'
- **Evitar:** Si no hay mano visible, aparece abajo al centro.

| Variante | Qué se ve | Mejor para | Ver en catálogo | Uso real |
|---|---|---|---|---|
| **cotizacion** | Tarjeta de cotización flotando sobre tu mano. | consulta → cotización | #16 · 0:54 | — |
| **notificacion** | Mensaje de cliente sobre tu mano. | mensajes | #17 · 0:58 | — |

---

# SONIDO

Archivos en `motion/remotion/public/sfx/` (Remotion: `<Sonidos lista={[[seg, "nombre", vol]]} />`). Escúchalos en `inspiracion/SONIDOS_catalogo_9x16_v2.mp4` (mismo orden).

| # | Categoría | Sonido | Para qué | Duración |
|---|---|---|---|---|
| 1 | GOLPES | `bajo808` | drop, revelación con bajo | 1.4 s |
| 2 | GOLPES | `boom` | boom de cine largo | 3.0 s |
| 3 | GOLPES | `braam` | BRAAAM de tráiler | 3.2 s |
| 4 | GOLPES | `clack` | ficha de madera | 0.35 s |
| 5 | GOLPES | `golpe_grave` | revelación, número grande, corte fuerte | 2.3 s |
| 6 | GOLPES | `golpe_seco` | texto que entra de golpe, palabra clave | 0.3 s |
| 7 | GOLPES | `golpe_suave` | tarjeta o elemento que aterriza | 0.35 s |
| 8 | GOLPES | `golpe_titulo` | título de cine, apertura | 4.5 s |
| 9 | GOLPES | `sello` | sello PAGADO/VENDIDO, aprobado | 0.25 s |
| 10 | GOLPES | `subdrop` | caída de sub-bajo, corte a negro | 1.6 s |
| 11 | WHOOSH | `aire` | algo que flota, 3D suave | 1.2 s |
| 12 | WHOOSH | `swipe` | deslizar tarjeta o pantalla | 0.28 s |
| 13 | WHOOSH | `whoosh_corto` | entrada rápida, cambio de tarjeta | 0.35 s |
| 14 | WHOOSH | `whoosh_doble` | dos elementos que pasan | 0.48 s |
| 15 | WHOOSH | `whoosh_largo` | transición entre escenas | 0.9 s |
| 16 | WHOOSH | `whoosh_reverso` | sube hacia un golpe o revelación | 1.0 s |
| 17 | INTERFAZ | `burbuja` | pop de burbuja | 0.12 s |
| 18 | INTERFAZ | `carga` | cargando, procesando | 0.8 s |
| 19 | INTERFAZ | `clic_mouse` | clic del cursor en demos de pantalla | 0.08 s |
| 20 | INTERFAZ | `clic_suave` | botón discreto, foco | 0.01 s |
| 21 | INTERFAZ | `error` | error, ✗, lo que hacías mal | 0.3 s |
| 22 | INTERFAZ | `exito` | listo, tarea completada, ✓ | 2.32 s |
| 23 | INTERFAZ | `mensaje_enviado` | mensaje que sale | 0.19 s |
| 24 | INTERFAZ | `mensaje_recibido` | mensaje que llega | 0.59 s |
| 25 | INTERFAZ | `notificacion` | notificación, aviso | 0.92 s |
| 26 | INTERFAZ | `pop_ui` | aparece un elemento o burbuja | 0.08 s |
| 27 | INTERFAZ | `subida_ui` | algo que sube o mejora | 0.18 s |
| 28 | INTERFAZ | `tap` | toque en el celular | 0.07 s |
| 29 | INTERFAZ | `tecla` | una tecla, Enter | 0.05 s |
| 30 | INTERFAZ | `teclado` | escribir en terminal, chat o formulario | 1.7 s |
| 31 | INTERFAZ | `timbre` | llamada entrante | 2.0 s |
| 32 | INTERFAZ | `toggle` | interruptor, activar algo | 0.09 s |
| 33 | INTERFAZ | `vibra` | celular vibrando | 1.4 s |
| 34 | TEXTO | `lapiz` | garabato, dibujo a mano | 0.7 s |
| 35 | TEXTO | `maquina_escribir` | texto que se escribe, titular | 1.78 s |
| 36 | TEXTO | `marcador` | marcatextos, subrayado, círculo | 0.68 s |
| 37 | TEXTO | `papel` | papel, etiqueta que se despega | 0.5 s |
| 38 | DINERO | `billete` | billete que cae, fajo | 0.19 s |
| 39 | DINERO | `impresora_ticket` | ticket o factura saliendo | 1.74 s |
| 40 | DINERO | `kaching` | caja registradora, venta | 1.3 s |
| 41 | DINERO | `moneda` | una moneda, un pago chico | 0.7 s |
| 42 | DINERO | `monedas` | lluvia de monedas, dinero acumulándose | 1.73 s |
| 43 | TENSIÓN | `bajada` | caída, salida, final de tensión | 1.5 s |
| 44 | TENSIÓN | `latido` | latido de corazón | 0.6 s |
| 45 | TENSIÓN | `platillo_rev` | platillo en reversa hacia un golpe | 1.5 s |
| 46 | TENSIÓN | `pulso_tension` | latido grave, suspenso | 1.9 s |
| 47 | TENSIÓN | `riser_2s` | subida corta antes de revelar | 2.0 s |
| 48 | TENSIÓN | `riser_4s` | subida larga, gancho | 4.0 s |
| 49 | TENSIÓN | `shepard` | tensión que sube sin fin (8 s) | 8.0 s |
| 50 | TENSIÓN | `tic_tac` | tiempo que corre, urgencia | 1.54 s |
| 51 | TRANSICIÓN | `destello` | flash, cambio mágico, antes→después | 2.42 s |
| 52 | TRANSICIÓN | `estatica` | señal, holograma, TV | 0.6 s |
| 53 | TRANSICIÓN | `glitch_corto` | falla, cambio brusco, IA | 0.27 s |
| 54 | TRANSICIÓN | `obturador` | foto, congelar imagen | 0.32 s |
| 55 | TRANSICIÓN | `rebobinar` | volver atrás en la historia | 0.9 s |
| 56 | TRANSICIÓN | `scratch` | "un momento…" | 0.55 s |
| 57 | TRANSICIÓN | `tapestop` | frenar la historia | 0.9 s |
| 58 | TRANSICIÓN | `tartamudeo` | glitch tartamudo | 0.6 s |
| 59 | TRANSICIÓN | `zoomin` | acercamiento rápido | 0.75 s |
| 60 | TRANSICIÓN | `zoomout` | alejamiento | 0.75 s |
| 61 | CELEBRACIÓN | `brillo` | algo especial, magia, nuevo | 1.9 s |
| 62 | CELEBRACIÓN | `confeti` | meta lograda, celebración | 1.92 s |
| 63 | CELEBRACIÓN | `contador` | número que sube (odómetro) + ding | 2.72 s |
| 64 | CELEBRACIÓN | `estrella` | estrellas de reseña (una por estrella) | 0.5 s |

# PIEZAS SUELTAS (para armar escenas nuevas)

- `Rotulo` (pieza/registro.tsx): rótulo sobre la toma: pastilla (etiqueta), titular (frase con palabra resaltada), tercio (nombre y cargo), numero (cifra gigante). El más usado en piezas reales.
- `Pieza (plantilla universal)` (pieza/Pieza.tsx): video completo desde pieza.json: toma + efectos en el tiempo + subtítulos de marca + sonidos + música con ducking. Ver ARSENAL/PLANTILLA_PIEZA.md
- `Odometro` (prueba.tsx): cualquier número que gira hasta su valor
- `Confeti` (prueba.tsx): celebración en cualquier escena (t0, x, y)
- `Marcador` (prueba.tsx): marcatextos sobre cualquier texto
- `SelloTinta` (prueba.tsx): sello con textura de tinta en cualquier lugar
- `Estrellas` (prueba.tsx): calificación con relleno parcial
- `Ventana` (pantalla.tsx): marco de app/navegador para cualquier contenido
- `TarjetaCotizacion` (pantalla.tsx): tarjeta de resultado con total y botón
- `Garabato` (interfaz.tsx): trazo a mano en cualquier posición
- `Destello / EtiquetaIA` (interfaz.tsx): flash y etiqueta de simulación
- `PastillaPaso, BarraChat, TarjetaArchivo, MuroIconos, PersonaTarjeta` (layouts.tsx): piezas del estilo Apple
- `Sonidos, pista, MusicaConDucking` (sonido.tsx): efectos de sonido y música que baja al hablar
- `Subtitulos (15 estilos)` (pieza/Subtitulos.tsx): karaoke, golpe, caja, iconos, volumen, gigante, editorial, mano, decodificar, tachar, contador, 3d, bilingue + esquivar_cara y ocultar_en_pausas; catálogo SUB-Catalogo
- `Acabado (Temblor, Destellos) + looks LUT` (pieza/Pieza.tsx + herramientas/looks.py): cámara en mano, destellos en cortes; color, grano, viñeta, halación y aberración en FFmpeg
- `Fuentes` (fuentes.ts): 25 fuentes libres por nombre corto (fuente('anton'))
