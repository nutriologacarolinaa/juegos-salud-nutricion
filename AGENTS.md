# AGENTS.md — Juegos de Salud y Nutrición (12 Juegos + Portada)

## Qué es
Sitio estático en GitHub Pages (`nutriologacarolinaa/juegos-salud-nutricion`) con portada clara y aventura *El Río de la Nutria* (12 juegos educativos infantiles sin culpa ni rastreo).

## Ciclo obligatorio: DECIR → MOSTRAR → COMPROBAR → BLOQUEAR
```bash
python3 pruebas/harness.py --self-test --manifest /ruta/tree.json
```
Si **cualquier** prueba falla (`FAIL`), la entrega se **bloquea** hasta corregir y lograr **100% PASS**.

## Muros bloqueantes
- **Sin bloque rosa (`#4a1236`)** ni imágenes rotas; título y botones **antes** del banner.
- **Movimiento y física reales:** la nutria camina/nada/salta con inercia y gravedad; UI HTML y botones `>=48px` siempre visibles.
- **12/12 juegos probados:** cada archivo en `aventura/juegos/*.js` carga sin error y cambia su estado real al interactuar.
- **Reglas de microbiota (`bacterias.js`):** 0 «Leo», selector niño/niña, 6 bacterias dentro de la panza con carteles, límite estricto de 3 alimentos (`0/3→3/3`).
- **Privacidad infantil:** 0 trackers, 0 cookies, 0 `fetch`/XHR a terceros, 0 inputs de datos personales de menores.
