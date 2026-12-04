# HOJA DE RUTA DEL ARSENAL — análisis, ampliación y lo que falta (2026-12-02)

## 1. Diagnóstico del arsenal actual

**Qué hay:**
- 51 componentes con 114 variantes:
  - Persona e interfaz: 63
  - Pantalla y demo: 27
  - Prueba y dinero: 24
- 64 sonidos y ducking automático.
- Todo sin marca, con `tema`.
- Catálogo en video para cada arsenal.
- Documentación generada y validada.
- Registro de aprendizaje por proyecto.

**Cobertura por momento del video** (componentes que sirven para cada momento):
| Momento | Componentes | Lectura |
|---|---|---|
| Prueba | 18 | ✅ fuerte |
| Demo / tutorial | 17 | ✅ fuerte |
| Explicar | 12 | ✅ bien |
| Gancho (0–3 s) | 9 | 🟡 suficiente, pero el gancho es lo que más pesa en retención: merece su propio arsenal |
| Transición / giro | 8 | 🟡 casi todo es "destello"; faltan transiciones de creador |
| Contexto / dolor | 7 | 🟡 |
| Énfasis | 6 | 🟡 falta tipografía cinética de verdad |
| Cierre | 5 | 🔴 pobre |
| Oferta | 4 | 🔴 pobre (precio, bonos, comparativa de planes, garantía) |
| CTA | 4 | 🔴 pobre (tarjeta de CTA, QR, "link en bio", pantalla final) |
| Todo el video (retención continua) | 3 | 🔴 pobre (barra de progreso, ganchos abiertos, interrupciones de patrón) |

**Fortalezas:**
- Profundidad con la persona: texto detrás, órbita, rompe el marco.
- Pantallas simuladas: enseñar software sin grabar nada.
- Prueba visual de dinero, reseñas y números.
- Sonido propio sin licencias.

**Límites estructurales:**
1. **Todo está diseñado para 9:16** (coordenadas fijas en 1080×1920). El VSL y YouTube en 16:9, el feed en 4:5 y los carruseles quedan fuera.
2. **El nivel 2 todavía es artesanal.** Cada video se arma a mano en código. Falta una **plantilla universal de pieza** alimentada por un JSON (línea de tiempo de efectos).
3. **Los colores del proyecto se escriben a mano** (`TEMAS.cian`). Deberían salir solos de `marca/estilo.json`.
4. **Iconos con emojis.** Dependen de la fuente del sistema; un set SVG propio (Lucide/Tabler, licencia MIT) se vería más pro y consistente.
5. **Probado con una sola toma** (AN02, cámara fija). Falta probar el recorte con otras tomas, con manos en movimiento y con otra luz.
6. **Sonidos sin escuchar por un humano** y sin variaciones (cada sonido existe una sola vez; repetido se nota artificial).
7. **Sin b-roll.** No hay biblioteca ni generación de tomas de apoyo, que es lo que más usan los creadores grandes.

---

## 2. Cómo ampliarlo para que sea más versátil y poderoso

### A. Multiplicadores del sistema (cambian TODO; prioridad alta)
1. **Plantilla universal de pieza (`Pieza.tsx` + `pieza.json`).**
   - Una composición lee:
     - la toma;
     - `corte.words.json`;
     - una lista de efectos `[{desde, hasta, id, variante, props}]`;
     - sonidos y música con ducking;
     - subtítulos de la marca.
   - Editar un video pasa a ser escribir o ajustar ese JSON. Claude lo propone desde la transcripción (beats → `RECETAS.md` → `RANKING`), el usuario lo aprueba y se renderiza.
   - Es el "nivel 2 automático" (`editar.py --nivel2`).
2. **Formatos adaptables:** que cada componente lea `useVideoConfig()` y tenga diseño para **16:9, 4:5 y 1:1**, más catálogos por formato. Es indispensable para VSL01.
3. **Tema desde la marca:** `temaDesdeMarca(estilo.json)`, sin escribir colores a mano. Un proyecto nuevo hereda el arsenal con su look en cero minutos.
4. **Props editables en Remotion Studio** (esquemas zod): el usuario cambia textos y números con formularios, sin código.
5. **Control de calidad automático:** un script revisa fotogramas y avisa si hay:
   - texto en el 20 % inferior;
   - contraste bajo;
   - texto menor a 26 px;
   - efectos que se cruzan con los subtítulos.
6. **Métricas que entran solas:** importar el CSV de Meta Ads / IG / TikTok a `aprendizaje.py` (hoy se escriben a mano).
7. **Variaciones de sonido:** 3–5 tomas de cada sonido, con tono y tiempo al azar, para que no se repitan idénticos. También mezcla por capas (whoosh + golpe + cola).

### B. Arsenales nuevos (en orden sugerido)
| # | Arsenal | Qué trae | Por qué |
|---|---|---|---|
| 1 | **Retención** | barra de progreso del video, "espera al final" (gancho abierto), pregunta en pantalla, contador regresivo, interrupciones de patrón (zoom/flash/sonido cada 6–8 s), "parte 2", recordatorio de guardar | cubre el hueco "todo el video" y es lo que más mueve el alcance |
| 2 | **Ganchos (0–3 s)** | 20 plantillas de primer segundo: dato imposible, pregunta, "deja de…", antes/después instantáneo, objeto a cámara, texto que interrumpe, pantalla de error, mensaje entrante | el gancho decide el 70 % de la retención |
| 3 | **Oferta y CTA** | tarjeta de precio (con tachado), bonos que se apilan, comparativa de planes, "qué incluye" en caja, contador de lugares, QR animado, botón "link en bio", pantalla final, tarjeta de agenda | cierra los huecos 🔴 de oferta/CTA/cierre |
| 4 | **Tipografía cinética** | palabras que llenan la pantalla al ritmo de la voz, texto con video dentro (máscara), texto 3D, separación por letras, subrayados que siguen la voz, 5 estilos de subtítulo de autor | énfasis y estilo de creador |
| 5 | **Transiciones de creador** | barrido de forma, máscara con círculo o persona, zoom a través, giro de página, desenfoque direccional, luma, "corte en el aplauso"; guía para grabar transiciones físicas (mano a la lente, giro de cámara) | hoy casi todo es destello |
| 6 | **Documental** | mapa con ruta (skill `remotion-maps`), línea de tiempo, fotos con movimiento lento, archivo/expediente, recortes de prensa genéricos, "año en pantalla" | historias y casos de clientes |
| 7 | **Mexicano / LatAm** | estilo **carta de lotería** para listas (diseño propio, no copias de cartas reales), letras de rótulo popular, ticket de tiendita, papel picado sutil, calculadora de mostrador, nota de voz, "¿cuánto me sale?", modismos en tarjetas | tropicalizar: que se sienta de aquí |
| 8 | **Social nativo** | respuesta a comentario ("respondiendo a @…"), encuesta, sticker de pregunta, dueto/pantalla dividida, reacción, "punto de vista:", meme del gancho | formatos que el algoritmo ya premia |
| 9 | **3D y partículas** | `@remotion/three` (instalado): logo 3D, objetos del negocio, partículas, dispositivos 3D reales | look premium sin Blender |
| 10 | **Carruseles y miniaturas** | los mismos componentes renderizados como imágenes (slides 4:5) y generador de miniaturas (cara recortada + texto detrás) | el contenido se reutiliza en más formatos |

### C. Estilos de creadores para convertir en fichas y recetas (solo la técnica)
- Hormozi: subtítulos grandes, b-roll cada 2 s, sonido en cada corte.
- Ali Abdaal: tarjetas de notas, tono cálido.
- Johnny Harris / Vox: documental de mapas y papel.
- Dan Koe: mentor oscuro, tipografía lenta.
- MrBeast: solo el gancho y los números.
- Apple keynote: ya está la base.
- Netflix true crime: misterio, expediente, voz grave.
- Nike: ritmo épico.

Cada uno → ficha en `inspiracion/fichas/` + receta en `RECETAS.md` + los componentes que le falten.

---

## 3. Lo que falta por generar (resumen priorizado)
| Prioridad | Qué falta | Impacto | Esfuerzo estimado |
|---|---|---|---|
| ✅ 1 | ~~Plantilla universal de pieza + nivel 2 automático~~ (hecha 2026-12-02; y fábrica de clips + formatos mitad/pantalla_y_cara/horizontal: ver FABRICA/LEEME.md) | enorme: cada video sale en minutos | 1–2 sesiones |
| 🟠 2 | 16:9 ya existe como formato con panel lateral; falta 4:5 y adaptar a horizontal los efectos de persona | necesario para VSL01 | 1–2 sesiones |
| 🔴 3 | Arsenal de Oferta y CTA (precio, bonos, planes, lugares, QR, pantalla final) | cierra ventas | 1 sesión |
| 🟠 4 | Arsenal de Retención y de Ganchos | alcance | 1–2 sesiones |
| 🟠 5 | Tema automático desde `estilo.json` + set de iconos SVG propio | consistencia y look pro | ½ sesión |
| 🟠 6 | Control de calidad automático de fotogramas | menos errores | ½ sesión |
| 🟡 7 | Tipografía cinética y transiciones de creador | estilo | 1–2 sesiones |
| 🟡 8 | b-roll: buscador y descarga de bancos libres (Pexels/Pixabay, con licencia anotada) + tomas generadas con IA (Flow/Higgsfield) etiquetadas | variedad visual | 1 sesión + cuentas |
| 🟡 9 | Documental, Mexicano/LatAm, Social nativo | tropicalización y formatos | 1 sesión c/u |
| 🟢 10 | 3D/partículas, carruseles y miniaturas, variaciones de sonido, métricas automáticas | extra | ½–1 sesión c/u |

## 4. Lo que necesital usuario (no se puede generar sin él)
- **Escuchar el catálogo de sonidos** y decir cuáles se quedan y cuáles se rehacen.
- **Aprobar o descartar efectos** en la primera pieza real. Así empieza el ranking.
- **Material real:**
  - grabación de pantalla de la demo;
  - capturas o testimonios con permiso;
- **Métricas** de cada pieza publicada (o el CSV exportado de Meta/IG/TikTok).
- **Videos de referencia** de los creadores que más le gusten, en `inspiracion/videos/`, para hacer sus fichas.
