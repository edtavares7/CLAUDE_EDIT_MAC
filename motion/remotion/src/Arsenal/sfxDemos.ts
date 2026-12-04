/* Sonido de cada demo de los catálogos (por nombre de demo). Sirve también de EJEMPLO de qué sonido va con cada efecto. */
import { Golpe, pista } from "./sonido";

const P = pista;
const chat = (t0: number, chars: number, palabrasResp = 20): Golpe[] => {
  const envio = t0 + chars / 34 + 0.2;
  return [...P.escribir(t0, chars, 34, 0.3), [envio - 0.05, "tecla", 0.5], [envio, "mensaje_enviado", 0.5], [envio + 0.5, "mensaje_recibido", 0.35], [envio + 0.5 + palabrasResp / 20, "pop_ui", 0.3]];
};
const navegador = (t0 = 0.2): Golpe[] => [...P.escribir(t0, 20, 26, 0.3), [t0 + 0.8, "tecla", 0.5], [t0 + 0.9, "carga", 0.25], [t0 + 1.52, "whoosh_corto", 0.4], ...P.pops(t0 + 1.8, 3, 0.1, 0.3)];
const hoja = (t0 = 0.3, paso = 0.38): Golpe[] => [...P.pops(t0, 6, paso, 0.3, "pop_ui"), [t0 + 6 * paso + 0.1, "exito", 0.35]];

/** Para el arsenal de persona/interfaz (63 demos): sonido por categoría. */
export const SFX_POR_CATEGORIA: Record<string, Golpe[]> = {
  PERSONA: [[0, "whoosh_corto", 0.45], [0.35, "golpe_suave", 0.5], [0.9, "aire", 0.25]],
  INTERFAZ: [[0, "swipe", 0.4], ...P.pops(0.4, 4, 0.25, 0.35)],
  TEXTO: [[0, "whoosh_corto", 0.4], [0.3, "golpe_seco", 0.55], [0.9, "marcador", 0.3]],
  "CÁMARA": [[0, "zoomin", 0.45], [0.75, "obturador", 0.35]],
  DATOS: [[0, "whoosh_corto", 0.35], ...P.pops(0.4, 5, 0.3, 0.35, "subida_ui"), [2.0, "exito", 0.3]],
  LAYOUT: [[0, "whoosh_largo", 0.4], [0.5, "golpe_suave", 0.45], ...P.pops(1.0, 3, 0.3, 0.3)],
};

export const SFX_POR_DEMO: Record<string, Golpe[]> = {
  // ---------------- PANTALLA Y DEMO (4 s)
  "Terminal que se escribe sola": [...P.escribir(0.2, 30, 24, 0.35), [1.45, "tecla", 0.6], [1.6, "carga", 0.25], ...P.pops(2.2, 3, 0.3, 0.35, "subida_ui"), [2.9, "exito", 0.35]],
  "Terminal · zoom a lo importante": [...P.escribir(0.2, 30, 24, 0.35), [1.45, "tecla", 0.6], [1.7, "zoomin", 0.45], ...P.pops(2.2, 3, 0.3, 0.35, "subida_ui")],
  "Chat con IA · respuesta en vivo": chat(0.2, 42, 22),
  "Chat con IA · entrega una cotización": [...chat(0.2, 27, 3), [1.85, "golpe_suave", 0.5], [1.9, "brillo", 0.3]],
  "Hoja que se llena sola": hoja(),
  "Navegador · escribe y carga": navegador(),
  "Flujo de automatización": [...[0, 1, 2, 3, 4].map((i): Golpe => [0.3 + i * 0.55, "subida_ui", 0.4, 1 + i * 0.08]), ...[0, 1, 2, 3].map((i): Golpe => [0.35 + i * 0.55, "aire", 0.15]), [2.6, "exito", 0.4]],
  "Flujo · se divide en ramas": [[0.3, "pop_ui", 0.4], [0.85, "subida_ui", 0.4], [1.0, "whoosh_doble", 0.35], ...P.pops(1.4, 3, 0.12, 0.4), [1.9, "exito", 0.3]],
  "Código que se corrige solo": [[0.6, "error", 0.25], [1.05, "whoosh_corto", 0.3], ...P.escribir(1.3, 100, 55, 0.3), [3.3, "exito", 0.3]],
  "Formulario que se llena solo": [[0.3, "teclado", 0.3, 1, 0.53], [1.03, "teclado", 0.3, 1, 0.67], [1.9, "teclado", 0.3, 1, 0.33], [2.53, "clic_mouse", 0.7], [2.65, "exito", 0.4]],
  "CRM · de consulta a cotización": [[0.8, "swipe", 0.4], [1.4, "swipe", 0.4], [2.0, "swipe", 0.35], [2.2, "swipe", 0.4], [2.65, "kaching", 0.4], [2.9, "swipe", 0.4], [3.35, "moneda", 0.4]],
  "Mensajes · respuesta automática": [[0.2, "mensaje_recibido", 0.4], [0.9, "mensaje_recibido", 0.35], [2.0, "mensaje_enviado", 0.5], [3.3, "mensaje_recibido", 0.4]],
  "Cursor gigante con clics": [1.0, 1.75, 2.5, 3.25].flatMap((t): Golpe[] => [[t, "clic_mouse", 0.7], [t + 0.03, "pop_ui", 0.25]]),
  "Cursor · foco de presentación": [1.0, 1.75, 2.5, 3.25].flatMap((t): Golpe[] => [[t, "clic_suave", 0.8], [t, "tap", 0.35]]),
  "Zoom que sigue al cursor": [[0.05, "zoomin", 0.4], [0.35, "clic_mouse", 0.5], [0.4, "teclado", 0.3, 1, 0.53], [1.08, "clic_mouse", 0.5], [1.13, "teclado", 0.3, 1, 0.67], [1.95, "clic_mouse", 0.5], [2.0, "teclado", 0.25, 1, 0.33], [2.63, "clic_mouse", 0.7], [2.7, "exito", 0.35], [2.8, "zoomout", 0.35]],
  "Foco · se apaga todo lo demás": [...hoja(), [2.5, "golpe_seco", 0.45], [2.8, "pop_ui", 0.35]],
  "Foco · recuadro con nota": [...navegador(), [2.1, "marcador", 0.45], [2.45, "pop_ui", 0.35]],
  "Ventana inclinada 3D": [[0, "aire", 0.35], ...chat(0.2, 42, 22)],
  "Pila de ventanas": [[0, "aire", 0.3], [1.25, "swipe", 0.5], [2.5, "swipe", 0.5], [3.75, "swipe", 0.4]],
  "Despiece en capas": [[0, "aire", 0.3], [0.6, "whoosh_largo", 0.45], [1.6, "golpe_suave", 0.4], [1.7, "brillo", 0.25]],
  "Cámara burbuja sobre la pantalla": [[0.1, "pop_ui", 0.5], ...navegador()],
  "Pantalla dividida (tú abajo)": [[0.1, "whoosh_corto", 0.4], ...chat(0.2, 42, 22)],
  "Tú delante de la pantalla": [[0.1, "whoosh_reverso", 0.3], [0.45, "golpe_suave", 0.45], ...hoja()],
  "A mano vs. con IA": [[0, "tic_tac", 0.35], [1.6, "tic_tac", 0.3], ...P.pops(0.5, 3, 0.3, 0.35, "subida_ui"), [1.5, "exito", 0.45]],
  "Atajo de teclado": [[0.9, "pop_ui", 0.4], [1.12, "pop_ui", 0.4], [1.44, "tecla", 0.8], [1.46, "golpe_suave", 0.4]],
  "Barra de pasos": [[0.2, "whoosh_corto", 0.4], [0.6, "subida_ui", 0.45], [1.0, "exito", 0.2], [0.2, "mensaje_recibido", 0.3], [2.0, "mensaje_enviado", 0.4]],
  "Tiempo ahorrado": [[0.1, "whoosh_corto", 0.35], [0.8, "lapiz", 0.45], [1.1, "golpe_grave", 0.5], [1.6, "subida_ui", 0.35], [2.5, "sello", 0.6]],
  // ---------------- PRUEBA Y DINERO (3.6 s)
  "Ticket que se imprime + PAGADO": [[0.2, "impresora_ticket", 0.5], [2.2, "sello", 0.8]],
  "Factura que llega + sello": [[0.05, "whoosh_corto", 0.45], ...P.pops(0.6, 3, 0.22, 0.3), [0.8, "contador", 0.2], [1.8, "marcador", 0.4], [2.6, "sello", 0.8]],
  "Pago recibido (recibo digital)": [[0.6, "contador", 0.25], [0.75, "exito", 0.45], [1.6, "kaching", 0.35]],
  "Tablero de ventas": [[0.3, "contador", 0.3], [0.5, "whoosh_largo", 0.25], ...P.pops(0.8, 3, 0.15, 0.3), [1.8, "subida_ui", 0.45]],
  "Contador odómetro": [[0.3, "contador", 0.5], [2.5, "golpe_seco", 0.5]],
  "Meta superada + confeti": [[0.1, "riser_2s", 0.45], [1.55, "golpe_grave", 0.55], [1.55, "confeti", 0.55]],
  "Pagos llegando al celular": [0, 1, 2, 3, 4, 5, 6].flatMap((i): Golpe[] => [[0.4 + i * 0.42, "notificacion", 0.25], [0.42 + i * 0.42, "moneda", 0.15, 1 + i * 0.03]]),
  "Lluvia de monedas": [[0.3, "monedas", 0.5], [1.2, "monedas", 0.45], [2.1, "monedas", 0.4], [2.9, "kaching", 0.35]],
  "Billetes que se apilan": Array.from({ length: 11 }, (_, i): Golpe => [0.3 + i * 0.2, "billete", 0.45]),
  "Reseñas que llegan": [0, 1, 2, 3].flatMap((i): Golpe[] => [[0.2 + i * 0.55, "whoosh_corto", 0.35], ...P.estrellas(0.38 + i * 0.55, 0.1, 0.2)]),
  "Muro de reseñas": [[0, "aire", 0.3], [0.2, "golpe_seco", 0.5], ...P.estrellas(0.5, 0.12, 0.35)],
  "Calificación gigante": [[0.2, "contador", 0.3], ...P.estrellas(0.35, 0.26, 0.4), [1.5, "brillo", 0.3]],
  "Cita con marcatextos": [[0, "whoosh_corto", 0.35], [1.39, "marcador", 0.5], ...P.estrellas(2.6, 0.12, 0.3)],
  "Captura de chat resaltada": [[0.2, "mensaje_recibido", 0.35], [0.5, "mensaje_recibido", 0.3], [0.8, "mensaje_recibido", 0.3], [1.1, "mensaje_recibido", 0.3], [1.4, "zoomin", 0.35], [2.0, "marcador", 0.5]],
  "Correo con círculo y marcatextos": [[0, "whoosh_corto", 0.4], [1.2, "marcador", 0.5], [2.0, "lapiz", 0.5]],
  "Antes → después (métricas)": [0, 1, 2, 3].flatMap((i): Golpe[] => [[0.3 + i * 0.45, "whoosh_corto", 0.3], [0.9 + i * 0.45, "lapiz", 0.25], [1.4 + i * 0.45, "subida_ui", 0.35]]),
  "Deslizador antes / después": [[0.8, "whoosh_largo", 0.45], [0.8, "swipe", 0.3], [2.4, "golpe_suave", 0.45], [2.45, "brillo", 0.25]],
  "Embudo de ventas": [...[0, 1, 2].map((i): Golpe => [0.2 + i * 0.4, "golpe_suave", 0.45]), [1.4, "kaching", 0.45]],
  "Calculadora de resultados": [[0.3, "tecla", 0.5], [0.65, "tecla", 0.5], [1.0, "tecla", 0.5], [1.5, "contador", 0.4], [2.6, "kaching", 0.45]],
  "Dinero que se escapa": [[0, "tic_tac", 0.3], [0.3, "pulso_tension", 0.5], [1.9, "pulso_tension", 0.45], [2.4, "bajada", 0.35]],
  "Sello PAGADO de golpe": [[0.2, "whoosh_reverso", 0.4], [1.2, "sello", 0.9], [1.2, "golpe_grave", 0.4]],
  "Sello VENDIDO": [[0.2, "whoosh_reverso", 0.4], [1.2, "sello", 0.9], [1.25, "kaching", 0.35]],
  "Insignia de garantía": [[0.13, "whoosh_corto", 0.4], [0.5, "golpe_seco", 0.5], [0.7, "brillo", 0.35]],
  "Contador de clientes": [[0.2, "contador", 0.35], ...P.pops(0.3, 8, 0.25, 0.2, "burbuja"), [2.4, "exito", 0.4]],
  // ---------------- FIRMA (3.6 s)
  "Rayos X · escáner": [[0.2, "estatica", 0.25], [0.25, "riser_2s", 0.3, 1, 1.4], [1.4, "golpe_suave", 0.4], [1.7, "whoosh_corto", 0.3]],
  "Rayos X · el sistema dentro de ti": [[0.2, "estatica", 0.25], [0.25, "teclado", 0.25, 1, 1.4], [1.4, "exito", 0.3]],
  "Silueta-ventana · otro video dentro de ti": [[0.3, "whoosh_reverso", 0.35], [1.0, "brillo", 0.35]],
  "Silueta-ventana · color de marca": [[0.3, "whoosh_reverso", 0.35], [0.8, "golpe_suave", 0.4], [1.0, "brillo", 0.3]],
  "Tú en ASCII (la IA te lee)": [[0.2, "glitch_corto", 0.4], [0.25, "teclado", 0.3, 1.2, 0.8], [2.6, "glitch_corto", 0.35]],
  "Tú en puntos": [[0.2, "estatica", 0.3], [2.6, "glitch_corto", 0.3]],
  "Mini tú sobre el tablero": [[0.0, "contador", 0.25], [0.3, "burbuja", 0.5, 0.8], [0.45, "golpe_suave", 0.35]],
  "Mini tú en la terminal": [[0.2, "teclado", 0.3, 1, 0.8], [0.3, "burbuja", 0.5, 0.8], [1.2, "exito", 0.3]],
  "Salir del celular": [[0.0, "pop_ui", 0.4], [0.85, "whoosh_reverso", 0.4, 1.4], [1.55, "golpe_grave", 0.5]],
  "Pensamientos · burbujas": [0, 1, 2, 3, 4].map((i): Golpe => [0.2 + i * 0.35, "burbuja", 0.4, 1 + i * 0.07]),
  "Pensamientos · íconos": [0, 1, 2, 3, 4, 5].map((i): Golpe => [0.2 + i * 0.35, "pop_ui", 0.35, 1 + i * 0.06]),
  "Foco de confesión": [[0.05, "subdrop", 0.5], [0.6, "pulso_tension", 0.3]],
  "Foco de confesión · solo la cara": [[0.05, "subdrop", 0.5], [0.4, "latido", 0.4]],
  "Congelado con jugada": [[0.0, "tapestop", 0.45], [0.02, "obturador", 0.4], [0.35, "marcador", 0.45], [0.95, "marcador", 0.4]],
  "Etiqueta que sigue tu cabeza": [[0.1, "pop_ui", 0.4], [0.2, "whoosh_corto", 0.25]],
  "Tarjeta en tu mano · cotización": [[0.15, "brillo", 0.3], [0.2, "pop_ui", 0.45], [0.6, "kaching", 0.3]],
  "Tarjeta en tu mano · mensaje": [[0.15, "mensaje_recibido", 0.45]],
};
