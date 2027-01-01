#!/usr/bin/env python3
"""Puerta de la aventura: muros del AGENTS.md + los 12 juegos corren sin error.
Uso: python3 pruebas/harness.py --root . [--self-test] [--report REPORTE.txt]
Nivel arnés: COMPROBAR (revisión automática). Cada error corregido deja aquí su prueba.
"""
import argparse, os, re, subprocess, sys

def leer(root, p):
    with open(os.path.join(root, p), errors="ignore") as f: return f.read()

def revisiones(root):
    R = []
    def ok(nombre, cond, detalle=""): R.append((nombre, bool(cond), detalle))
    idx = leer(root, "aventura/index.html"); ui = leer(root, "aventura/aventura-ui.js")
    baile = leer(root, "aventura/juegos/baile.js")
    todo = ""
    for dp, _, fs in os.walk(root):
        if ".git" in dp: continue
        for fn in fs:
            if fn.endswith((".js", ".html", ".css")) and "atlas.js" not in fn:
                todo += leer(root, os.path.relpath(os.path.join(dp, fn), root))
    # Muros AGENTS.md
    m = re.search(r"\.av-overlay\{[^}]*rgba\([\d,]+,\s*([\d.]+)\)", idx)
    ok("overlay sin velo (>0.25 prohibido)", m and float(m.group(1)) <= 0.25, m.group(1) if m else "sin overlay")
    ok("cero nombre prohibido en UI/juegos", not re.search(r"\bLeo\b", todo))
    ok("cero tono prohibido", "#4a1236" not in todo.lower())
    av = "".join(leer(root, os.path.join(dp, f)) for dp, _, fs in os.walk(os.path.join(root, "aventura")) for f in fs if f.endswith((".js", ".html")))
    ok("privacidad aventura: sin fetch/XHR/beacon/WebSocket", not re.search(r"fetch\(|XMLHttpRequest|sendBeacon|WebSocket", av))
    chips = re.findall(r'data-juego="(\w+)"', idx)
    ok("12 chips de juego", len(chips) == 12, str(len(chips)))
    for j in chips:
        ok(f"juego {j} existe", os.path.exists(os.path.join(root, "aventura/juegos", j + ".js")))
    # Anti-caché: una sola versión en portada y aventura
    vers = set(re.findall(r"\?v=(\w+)", leer(root, "index.html") + idx))
    ok("anti-caché una versión", len(vers) == 1, str(vers))
    # Errores corregidos -> prueba que los detiene
    ok("puente fiel: S centra/pie, T con opciones, boton con id",
       "o.pie" in ui and "botones.push" in ui and "_toca" in ui)
    ok("puente trae nota/soplo/mando/alto (baile y día los usan)",
       all(x in ui for x in ["nota:", "soplo:", "mando:", "alto:"]))
    ok("cámara baile: getUserMedia sin audio, se apaga al salir",
       "getUserMedia" in baile and "audio:false" in baile and "cierra" in baile and "getTracks" in baile)
    ok("cámara no guarda ni sube imagen", not re.search(r"toDataURL|MediaRecorder", baile))
    bac = leer(root, "aventura/juegos/bacterias.js")
    ok("microbiota: misión en equipo con tarjetas y selector niño/niña",
       all(x in bac for x in ["Misión en equipo", "elegirPersonaje", "arrastre", "darDeComer"]))
    ok("microbiota: 6 bacterias con carteles dentro de la panza y límite 0/3 a 3/3",
       all(x in bac for x in ["Fibra", "Brillo", "Fuerza", "Risa", "Calma", "Chispa", "cartel", "MAX_ALIMENTOS = 3", "dentroPanza"]))
    ok("microbiota: aviso por chatarra 1 ruido, 2 dolor, 3 ganas de vomitar",
       all(x in bac for x in ["hizo ruido", "me duele un poquito la pancita", "quiero vomitar"]))
    ok("microbiota: conclusión final para 0, 1, 2 y 3 chatarras",
       all(x in bac for x in ["Equipo campeón", "Buen equipo", "avisó dos veces", "Tres avisos de la pancita"]))
    # Sintaxis + simulación de los 12 juegos
    r = subprocess.run(["node", os.path.join(root, "pruebas/simula.js")], capture_output=True, text=True, cwd=root)
    ok("12 juegos crean/actúan/dibujan sin error", r.returncode == 0, (r.stdout + r.stderr).strip()[-300:])
    return R

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--root", default="."); ap.add_argument("--self-test", action="store_true"); ap.add_argument("--report")
    a = ap.parse_args()
    R = revisiones(a.root)
    lineas = [f"{'PASS' if c else 'FAIL'}  {n}  {d}" for n, c, d in R]
    fallos = [n for n, c, _ in R if not c]
    lineas.append(f"PUERTA FINAL: {100 if not fallos else round(100*(len(R)-len(fallos))/len(R))}% PASS" + ("" if not fallos else "  fallan: " + ", ".join(fallos)))
    texto = "\n".join(lineas); print(texto)
    if a.report:
        with open(a.report, "w") as f: f.write(texto + "\n")
    sys.exit(1 if fallos else 0)

if __name__ == "__main__": main()
