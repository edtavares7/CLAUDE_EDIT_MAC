# 01 · Tarjetas flotantes + "simulación de nicho"
Fuente: `videos/01_equipodeia-cualquier-nicho/editado.mp4` (equipodeia.com, muestra de 10 s) · Analizado: 2026-12-01
Qué le gusta al usuario: las tarjetas flotando detrás de la persona.

## Ritmo
- Cambios visuales en 0 s → 3.9 s → 9.1 s. Cada idea dura ~3–5 s; dentro de cada una, elementos nuevos aparecen cada ~1 s.

## Subtítulos
- 1–3 palabras, blancas, negrita, con sombra suave, en minúsculas normales, al centro (~60 % de la altura). Sin palabra resaltada.

## Look
- Toma original sin etalonado fuerte. Las escenas "simuladas" tienen otro escenario completo (biblioteca, consultorio).

## Gráficos
- **0–3 s:** 5–6 tarjetas verticales redondeadas, inclinadas en 3D (perspectiva, giros distintos), flotando DETRÁS de la persona, cada una con un clip. La persona va recortada al frente.
- **Corte con destello blanco** (fade a blanco ~4 cuadros) a la escena simulada.
- Etiqueta pequeña tipo pastilla oscura: "SIMULACIÓN CON IA · ABOGADO" (transparencia: avisa que es IA).
- Burbujas o notas de texto (blancas y oscuras) que aparecen alrededor de la cabeza con un pequeño rebote, apiladas.

## Sonido
- Voz al frente. (Muestra corta: no se aprecia música).

## Estructura
- Pregunta del público ("¿funciona para otros nichos?") → demostración inmediata ("por ejemplo, abogado") → cambio de nicho ("cambiemos").

## Cómo replicarlo
- Recorte: `herramientas/recortar.py VIDEO --inicio --fin` → `_persona.webm` encima de todo.
- Tarjetas: Remotion/HyperFrames con `transform: perspective() rotateY/rotateX` + flotación senoidal lenta; clips con `<Video>`/`<OffthreadVideo>`.
- Clips "disfrazado": IA de video (Flow / Veo / Kling) a partir de una toma de la persona. **Siempre con la etiqueta "simulación con IA".**
- Alternativa sin IA generativa: las tarjetas muestran pantallas reales, clientes, producto.

## Probado en
- (pendiente)
