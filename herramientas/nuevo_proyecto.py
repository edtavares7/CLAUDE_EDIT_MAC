"""NUEVO PROYECTO — crea la carpeta de una marca nueva con toda la estructura de la fábrica, ya con sus colores.

Uso:  .venv/bin/python herramientas/nuevo_proyecto.py "RUTA/MI_MARCA_VIDEO" --nombre "Mi Marca" --corto MM
          --primario "#FF5A1F" --fondo "#0B0B0F" [--secundario "#FFC2A8"] [--texto "#FFFFFF"] [--fuente "Montserrat ExtraBold"]
Crea: 00_ENTRADA, 10_TRABAJO, 20_ENTREGA, marca\\ (estilo.json, guía, correcciones, logos, fuentes, musica, sfx), motion, guiones,
      estructuras\\, aprendizaje\\, ARSENAL_<CORTO>.md, CLAUDE.md, PROGRESO.md, .claude/skills (editar-con-mi-estilo, fabrica-de-clips).
Nunca sobrescribe archivos que ya existan. Registra el proyecto en ARSENAL/aprendizaje/proyectos.json (ranking global).
"""
import argparse, json, shutil
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PLANTILLA = RAIZ / "FABRICA" / "plantilla_proyecto"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ruta"); ap.add_argument("--nombre", required=True); ap.add_argument("--corto", required=True)
    ap.add_argument("--primario", required=True); ap.add_argument("--fondo", default="#05070A"); ap.add_argument("--secundario")
    ap.add_argument("--texto", default="#FFFFFF"); ap.add_argument("--fuente", default="Montserrat ExtraBold")
    a = ap.parse_args()
    dest = Path(a.ruta).resolve(); hoy = date.today().isoformat()
    rep = {"{{NOMBRE}}": a.nombre, "{{CORTO}}": a.corto.upper(), "{{FECHA}}": hoy, "{{EST}}": str(RAIZ), "{{PRIMARIO}}": a.primario, "{{FONDO}}": a.fondo}
    creados = []
    for d in ["00_ENTRADA", "10_TRABAJO", "20_ENTREGA", "marca/logos", "marca/fuentes", "marca/musica", "marca/sfx", "motion", "guiones"]:
        (dest / d).mkdir(parents=True, exist_ok=True)
    for f in PLANTILLA.rglob("*"):
        if f.is_dir(): continue
        rel = f.relative_to(PLANTILLA)
        if rel.name == "ARSENAL_PROYECTO.md": rel = rel.with_name(f"ARSENAL_{a.corto.upper()}.md")
        out = dest / rel; out.parent.mkdir(parents=True, exist_ok=True)
        if out.exists(): continue
        try:
            txt = f.read_text("utf-8")
            for k, v in rep.items(): txt = txt.replace(k, v)
            out.write_text(txt, "utf-8")
        except UnicodeDecodeError:
            shutil.copy2(f, out)
        creados.append(str(rel))
    est = dest / "marca" / "estilo.json"
    if not est.exists():
        est.write_text(json.dumps({
            "_nota": f"Marca de {a.nombre}. Claude la edita cuando pides cambios de gusto; queda para siempre.",
            "marca": a.nombre,
            "colores": {"primario": a.primario, "primario_suave": a.secundario or a.primario, "acento": "#FF4A5E", "fondo": a.fondo, "fondo_2": a.fondo, "texto": a.texto, "gris": "#8A94A6"},
            "fuente_titulos": "Inter", "fuente_datos": "JetBrains Mono", "logo": "",
            "subtitulos": {"fuente": a.fuente, "tamano": 90, "color": "#FFFFFF", "resaltado": a.primario, "borde": "#000000", "grosor_borde": 6, "sombra": 2,
                           "mayusculas": True, "posicion_vertical": 0.70, "palabras_por_linea": 3, "pop": True},
            "corte": {"pausa_max": 0.30, "zoom_en_cortes": 1.08},
            "audio": {"lufs_objetivo": -14, "musica_db_bajo_voz": -20},
            "fabrica": {"_nota": "Solo lo que este proyecto quiera distinto de FABRICA/predeterminados.json", "cta_texto": "", "ganchos_extra": []},
        }, ensure_ascii=False, indent=2), "utf-8")
        creados.append("marca/estilo.json")
    pj = RAIZ / "ARSENAL" / "aprendizaje" / "proyectos.json"
    lista = json.loads(pj.read_text("utf-8")) if pj.exists() else []
    if not any(Path(p["carpeta"]).resolve() == dest for p in lista):
        lista.append({"nombre": a.nombre, "corto": a.corto.upper(), "carpeta": dest.as_posix(), "marca": f"{a.primario} sobre {a.fondo}"})
        pj.write_text(json.dumps(lista, ensure_ascii=False, indent=1), "utf-8")
    print(f"Proyecto listo: {dest}\n  {len(creados)} archivos nuevos · registrado en el aprendizaje global\n  Abre una sesión en esa carpeta y graba: «edita este video» o «sácame clips de este video».")


if __name__ == "__main__":
    main()
