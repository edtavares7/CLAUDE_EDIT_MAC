# Ejemplo: «La teoría de las restricciones» en estilo Luz

Cómo se hizo el ejemplo `LUZ-Restricciones`, de punta a punta:
1. Guion por frases → voz.
2. Voz → tiempos por palabra.
3. Escenas animadas que caen en esas palabras.

## Archivos
- `guion.json`: las 22 frases con la voz (`es-MX-JorgeNeural`), la velocidad y las pausas.
- `armar_voz.py`: une las frases con silencios a medida y escribe `voz.wav` y `restricciones.json`, con el inicio, el fin y las palabras de cada línea en tiempo absoluto.
- Código del video: `motion/remotion/src/Luz/Restricciones.tsx`. Usa `hacerReloj(lineas).w("l07", "palabra")` para que cada animación caiga en una palabra.
- Kit del estilo: `motion/remotion/src/Arsenal/luz.tsx`. Ficha del estilo y guía para grabarlo: `inspiracion/fichas/07_luz-explicador-ia.md`.

## Rehacer la voz (o hacer otro tema)
```bash
cd ejemplos/luz-restricciones
../../.venv/bin/python ../../herramientas/voz_lineas.py guion.json --out voz
../../.venv/bin/python armar_voz.py
cp restricciones.json ../../motion/remotion/src/Luz/restricciones.json
cp voz.wav ../../motion/remotion/public/luz/restricciones_voz.wav
```
Para otro tema: copia esta carpeta, cambia `guion.json` y pídele a Claude que adapte las escenas de `Restricciones.tsx` a las nuevas frases.

## Renderizar
```bash
cd motion/remotion
npx remotion render LUZ-Restricciones-Cian-Neon ../../20_ENTREGA/restricciones_cian-neon.mp4 --bundle-cache=false
```
Temas: `LUZ-Restricciones` (multicolor), `-Noche` (multicolor con neón), `-Cian`, `-Cian-Neon`. Para crear uno propio, agrégalo en `TEMAS`, dentro de `src/Arsenal/luz.tsx`.
