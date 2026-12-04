# GUÍA DE MOTION — cómo mover las cosas para que se vean pro y retengan

Vale para cualquier proyecto. Los nombres de movimiento son los de `taxonomia.json`.

## 1. Principios
1. **El movimiento explica, no decora.** Cada efecto responde a algo que se DICE en ese momento (palabra, número, paso). Si no puedes decir "esto aparece porque dice ___", sobra.
2. **Un foco a la vez.** El ojo sigue lo que se mueve: nunca dos animaciones importantes simultáneas. Lo secundario, quieto o en loop suave.
3. **Ritmo:** un cambio visual cada **2–3 s** en reels (texto, zoom, corte, gráfico, ángulo). En VSL/tutorial largo, cada **4–6 s**.
4. **Entradas rápidas, salidas más rápidas:** entra en 6–12 cuadros (0.2–0.4 s), sale en 4–8 cuadros. Nada tarda más de 0.6 s en aparecer.
5. **Easing:** entradas con desaceleración (`Easing.out`); pops con rebote suave (`back 1.4–1.8`); movimientos de cámara `inOut cubic`; nunca lineal salvo loops y contadores mecánicos.
6. **Sincronía con la voz:** el elemento aparece **0–3 cuadros ANTES** de la palabra (se siente intencional). Usa `corte.words.json`.
7. **Peso físico:** lo grande se mueve lento, lo pequeño rápido. Golpes y sellos con **sacudida** breve (≤0.35 s).
8. **Consistencia:** dentro de un video, misma familia de entradas (todo "pop" o todo "deslizar") y la misma curva.

## 2. Legibilidad en celular (9:16, 1080×1920)
- Zona segura: texto importante entre **y=150 y y=1500**. Nada importante en el **20 % inferior** (barra de TikTok/Reels) ni a la derecha abajo (botones).
- Tamaños mínimos: titulares **≥ 90 px**, texto de apoyo **≥ 40 px**, texto en tarjetas/pantallas **≥ 26 px** (si es menor, usa `ZoomSigue` o `Foco`).
- Máximo **7 palabras** en pantalla a la vez (fuera de subtítulos). Números: grandes y solos.
- Contraste: texto sobre video siempre con caja, sombra o vidrio. Revisar tema claro/oscuro.

## 3. Tiempos de referencia
| Elemento | Duración en pantalla |
|---|---|
| Palabra clave / texto detrás | 1.5–3 s |
| Número que cuenta (odómetro) | 1.2–2 s de conteo + 1 s quieto |
| Tarjeta de UI / notificación | 1.5–2.5 s |
| Demo de pantalla (chat, terminal, formulario) | 3–6 s; respuesta ≤ 25 palabras |
| Gráfica que crece | 1.5–2 s dibujo + 1 s quieto para leer |
| Transición (destello, glitch, whoosh) | 0.2–0.5 s |
| Gancho completo | ≤ 3 s |

## 4. Profundidad con la persona (requiere `_persona.webm`)
- Recortar el **mismo** corte final (si cambias el corte, recorta de nuevo).
- Elegir tramos con la cabeza estable; revisar 3 fotogramas (manos y cabello).
- Texto detrás: la cabeza debe tapar **20–40 %** de las letras; más, no se lee; menos, no se nota.

## 5. Sonido (arsenal de sonido)
- **Un sonido por acción importante**, no por cada cosa que se mueve.
- Volúmenes bajo la voz: efectos 0.25–0.5, golpes/sellos 0.6–0.9, riser 0.4. Música con `MusicaConDucking` (base 0.25–0.3, bajo 0.06–0.08).
- El golpe cae **en el cuadro** del impacto visual; el whoosh empieza **2–4 cuadros antes** del movimiento.
- Silencio antes de un número o revelación (0.3–0.6 s) = más impacto.
- Máster final `loudnorm=I=-14:TP=-1.5:LRA=11`.

## 6. Densidad por tipo de pieza
| Pieza | Efectos por minuto | Estilo |
|---|---|---|
| Reel educativo 30–60 s | 12–20 (cambio cada 2–3 s) | subtítulos + 1 efecto por idea |
| Anuncio (historia/oferta) | 10–16 | gancho fuerte, prueba, CTA claro |
| VSL 3–10 min | 6–10 | más aire, foco en claridad y prueba |
| Tutorial de pantalla | 8–12 | zoom que sigue + cursor + foco |
| Testimonio | 4–8 | frase clave marcada, mucha cara |

## 7. Errores comunes
- Animar todo → nada destaca. · Texto que entra y sale antes de poder leerlo (regla: 0.3 s por palabra + 0.5 s).
- Efectos 3D con texto que hay que leer. · Datos o reseñas inventados en piezas publicadas.
- Música sin ducking que tapa la voz. · Elementos en el 20 % inferior.
