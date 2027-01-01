# AGENTS.md — Juegos de Salud y Nutrición (Carolina Abarca)

## Qué es
Sitio estático en GitHub Pages (`nutriologacarolinaa/juegos-salud-nutricion`) con portada y aventura *El Río de la Nutria*, sin culpa ni rastreo.

## Estructura
- `index.html`, `css/style.css`, `css/aventura.css`, `js/main.js`, `js/aventura-boton.js`: portada principal.
- `aventura/index.html`, `aventura/aventura-ui.js`, `aventura/nucleo.js`: aventura con nutria animada, controles y acceso a los 12 juegos.
- `pruebas/harness.py`: suite automática (Python stdlib + `node`).
- `REPORTE_PRUEBAS.txt`: evidencia de la última corrida.

## Ciclo obligatorio: DECIR → MOSTRAR → COMPROBAR → BLOQUEAR
```bash
python3 pruebas/harness.py --self-test --microbiota /ruta/a/juegos/taller2-microbiota.html
```
Si **cualquier** prueba falla (`FAIL`), la entrega se bloquea hasta corregir y obtener **100% PASS**.

## Muros bloqueantes
- **Sin bloque rosa (`#4a1236`)** ni imágenes rotas en portada; título y botones **antes** del banner.
- **Personaje se mueve de verdad** (`x`/`y` cambian con entrada, `idle` vivo sin entrada), UI HTML y botones `>=48px` siempre visibles.
- **Privacidad infantil:** 0 trackers, 0 cookies, 0 `fetch`/XHR a terceros, 0 inputs de datos personales de menores.
- **Reglas del juego:** 0 «Leo» en todo el paquete; en microbiota (donde aplique): niño/niña, bacterias en panza con carteles, límite estricto de 3 alimentos.
