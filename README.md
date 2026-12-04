# CLAUDE EDIT · Estudio de video con Claude Code (Mac)

Un estudio completo de edición de video que se maneja **hablando en español con Claude Code**. Tú dices qué quieres y Claude corre todo:
- edita con tu estilo: mejores tomas, cortes, subtítulos de tu marca, audio a −14 LUFS;
- convierte un video largo en muchos clips;
- arma piezas con motion graphics, sonidos y música.

## Qué trae
- **30 herramientas propias** (Python):
  - editar con tu estilo;
  - fábrica de clips con puntaje explicable;
  - plantilla universal de pieza (nivel 2);
  - transcribir palabra por palabra;
  - subtítulos animados;
  - vertical siguiendo la cara;
  - recortar a la persona;
  - seguir cara, manos y gestos;
  - looks de color;
  - música y sonidos;
  - aprendizaje por proyecto.
- **Más de 130 efectos de motion graphics** (Remotion), sin marca: cada uno toma los colores de tu proyecto.
  - Arsenal: texto detrás de ti, rompe el marco, hologramas, tarjetas 3D…
  - Pantalla y demo: terminal, chat con IA, navegador, CRM, cursor…
  - Prueba y dinero: tickets, pagos, reseñas, tableros…
  - Firma: rayos X en tu silueta, tú en ASCII, mini tú…
  - Luz: explicador claro con palabras en degradado, en 4 temas.
- **64 sonidos 100 % sintetizados**, sin licencias, y música que baja sola cuando hablas.
- **15 estilos de subtítulos**, 10 looks de color, 54 fuentes libres y formatos 9:16, 16:9, 4:5 y 1:1.
- **Manuales**:
  - catálogo de efectos con usos e índice por momento y emoción;
  - recetas por tipo de video;
  - guía de motion;
  - criterios para elegir momentos;
  - fichas de estilos de inspiración.
- **Habilidades de Claude** para Remotion y HyperFrames, más una plantilla de proyecto con sus propias habilidades (`editar-con-mi-estilo`, `fabrica-de-clips`).

## Instalar (Mac con chip Apple, macOS 15+)
1. Instala [Claude Code](https://claude.com/claude-code) y ábrelo.
2. Descarga este repositorio. Con git: `git clone <enlace-de-este-repo> CLAUDE_EDIT_MAC`. Sin git: botón verde **Code → Download ZIP** y descomprímelo.
3. Abre Claude Code en esa carpeta y escribe:
   > instala el estudio siguiendo INSTALAR.md

Claude instala todo:
- programas: FFmpeg, Node.js, Python;
- unos 180 paquetes;
- modelos de IA: Whisper, recorte de persona, MediaPipe;
- Remotion.

Al terminar revisa pieza por pieza que todo funcione. Tarda de 30 a 60 minutos y ocupa unos 20 GB. El único paso manual: si la Mac no tiene Homebrew, hay que pegar una línea en Terminal y escribir la contraseña de la Mac.

## Primer uso
- «Crea mi proyecto: se llama X, mis colores son #… y #…»
- «Edita este video con mi estilo» (y le pasas el archivo)
- «Sácame clips de este video»
- «Hazme un explicador estilo Luz sobre …»

## No incluye (a propósito)
- Videos de entrada, trabajos y entregas.
- Videos de referencia de terceros. Solo van las fichas que describen la técnica.
- Demos con la cara de alguien: se generan con `herramientas/preparar_demo.py` y tu propio video.
- Llaves o contraseñas de ningún servicio.

Licencias de terceros y condiciones (Remotion, MusicGen, modelos): ver [LICENCIAS.md](LICENCIAS.md).
