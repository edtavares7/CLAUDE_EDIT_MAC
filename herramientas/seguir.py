"""SEGUIR — seguimiento de cara, manos y gestos en un video con MediaPipe (local, CPU).
Sirve para que los efectos se peguen a la persona: etiquetas que siguen la cabeza, tarjetas en la mano,
cortes en un gesto, encuadres automáticos.

Uso:  .venv/bin/python herramientas/seguir.py VIDEO [--out ARCHIVO.json] [--cada 1]
Sale: <video>.track.json con, por cuadro (coordenadas en píxeles del video original):
  cara:  [cx, cy, ancho, alto, frente_y, nariz_x, nariz_y, boca_x, boca_y]  o null
  manos: [[palma_x, palma_y, indice_x, indice_y, lado(0=izq,1=der), gesto], ...]
         gesto: Open_Palm, Closed_Fist, Pointing_Up, Thumb_Up, Thumb_Down, Victory, ILoveYou, None
  eventos: lista de gestos estables {"t": seg, "gesto": "Open_Palm", "mano": [x, y]} (para cortes y apariciones)
Los datos se suavizan para que lo que se pegue a la cara no tiemble.
"""
import argparse, json, time
from pathlib import Path
import cv2
import numpy as np
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision

MOD = Path(__file__).resolve().parent / "modelos" / "mediapipe"


def suavizar(serie, alfa=0.35, huecos=8):
    """EMA por componente + rellena huecos cortos (cuadros sin detección) con el último valor."""
    out, prev, falta = [], None, 0
    for v in serie:
        if v is None:
            falta += 1
            out.append(prev if prev is not None and falta <= huecos else None)
            continue
        falta = 0
        v = np.array(v, dtype=float)
        prev = v if prev is None else prev + alfa * (v - prev)
        out.append(prev.copy())
    return [None if x is None else [round(float(y), 1) for y in x] for x in out]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--out"); ap.add_argument("--cada", type=int, default=1)
    ap.add_argument("--ancho", type=int, default=720, help="ancho al que se reduce para analizar (más rápido)")
    a = ap.parse_args()
    v = Path(a.video); cap = cv2.VideoCapture(str(v))
    W, H = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT)); fps = cap.get(cv2.CAP_PROP_FPS) or 30
    esc = min(1.0, a.ancho / W)
    cara_det = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(
        base_options=mpt.BaseOptions(model_asset_path=str(MOD / "face_landmarker.task")), running_mode=vision.RunningMode.VIDEO, num_faces=1))
    mano_det = vision.GestureRecognizer.create_from_options(vision.GestureRecognizerOptions(
        base_options=mpt.BaseOptions(model_asset_path=str(MOD / "gesture_recognizer.task")), running_mode=vision.RunningMode.VIDEO, num_hands=2))
    caras, manos, n, t0 = [], [], 0, time.time()
    ultima_c, ultima_m = None, []
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        if n % a.cada == 0:
            img = cv2.cvtColor(cv2.resize(fr, (int(W * esc), int(H * esc))) if esc < 1 else fr, cv2.COLOR_BGR2RGB)
            mi = mp.Image(image_format=mp.ImageFormat.SRGB, data=img); ts = int(n * 1000 / fps)
            rc = cara_det.detect_for_video(mi, ts)
            ultima_c = None
            if rc.face_landmarks:
                L = rc.face_landmarks[0]; xs = [p.x for p in L]; ys = [p.y for p in L]
                x0, x1, y0, y1 = min(xs) * W, max(xs) * W, min(ys) * H, max(ys) * H
                ultima_c = [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, L[10].y * H, L[1].x * W, L[1].y * H,
                            (L[13].x + L[14].x) / 2 * W, (L[13].y + L[14].y) / 2 * H]
            rm = mano_det.recognize_for_video(mi, ts)
            ultima_m = []
            for i, lm in enumerate(rm.hand_landmarks or []):
                palma = np.mean([[lm[k].x, lm[k].y] for k in (0, 5, 9, 13, 17)], axis=0)
                lado = 1 if rm.handedness[i][0].category_name == "Right" else 0
                g = rm.gestures[i][0].category_name if rm.gestures and rm.gestures[i] else "None"
                ultima_m.append([round(palma[0] * W, 1), round(palma[1] * H, 1), round(lm[8].x * W, 1), round(lm[8].y * H, 1), lado, g])
        caras.append(ultima_c); manos.append(ultima_m); n += 1
        if n % 150 == 0:
            print(f"  {n} cuadros · {n / (time.time() - t0):.1f} cuadros/s", flush=True)
    cap.release()
    # eventos: gesto que se mantiene ≥ 6 cuadros (no Ninguno)
    eventos, actual, desde = [], None, 0
    for i, ms in enumerate(manos + [[]]):
        g = next((m[5] for m in ms if m[5] not in ("None", "")), None)
        if g != actual:
            if actual and i - desde >= 6:
                m0 = next((m for m in manos[desde] if m[5] == actual), manos[desde][0])
                eventos.append({"t": round(desde / fps, 2), "fin": round(i / fps, 2), "gesto": actual, "mano": [m0[0], m0[1]]})
            actual, desde = g, i
    datos = {"video": v.name, "fps": fps, "w": W, "h": H, "n": n, "cara": suavizar(caras), "manos": manos, "eventos": eventos}
    out = Path(a.out) if a.out else v.with_suffix(".track.json")
    out.write_text(json.dumps(datos, separators=(",", ":")), encoding="utf-8")
    con_cara = sum(1 for c in caras if c)
    print(f"Listo: {out} · {n} cuadros · cara en {con_cara * 100 // max(1, n)} % · {len(eventos)} gestos: " +
          ", ".join(f"{e['gesto']}@{e['t']}s" for e in eventos[:12]))


if __name__ == "__main__":
    main()
