# AGENTS.md — Reglas permanentes de juegos-salud-nutricion

## Qué es
Sitio educativo infantil de nutrición (Carolina Abarca) sin culpa ni miedo. Estructura estática para GitHub Pages: portada (`index.html`, `css/`, `js/`) + Aventura de 12 juegos (`aventura/index.html`, `aventura/aventura-ui.js`, `aventura/nucleo.js`, `aventura/juegos/*.js`).

## Muros obligatorios (bloquean entrega si fallan)
- **Escenario vivo y sin velo**: `.av-overlay` nunca cubre todo el canvas ni lava la escena (opacidad de velo `<= 0.25`). Nutria grande, contorneada y visible desde el primer cuadro.
- **Espacio/Flechas/WASD no navegan**: `preventDefault` + `stopPropagation` + `blur()` en fase de captura. Espacio salta (`vy < 0`) y jamás activa chips ni cambia de juego.
- **12 juegos reales in-page**: cada chip abre su juego en la misma página con título, misión, escena propia, `Volver a la aventura` y `Jugar otra vez` (sin recargar URL).
- **Anti-caché**: `?v=20270101f` en CSS/JS de portada y aventura y en los enlaces hacia `aventura/index.html?v=20270101f`.
- **Cero «Leo»**, **cero `#4a1236`**, **cero rutas rotas**.
- **Microbiota (`bacterias.js`)**: selector niño/niña (de la panza para arriba, manos/ojos/boca animados y bocadillos), misión en equipo con tarjetas que se agarran y se llevan a la boca, 6 bacterias dentro de la panza con carteles, límite estricto `0/3 → 3/3`, aviso por cada chatarra (1 ruido, 2 dolor, 3 ganas de vomitar) y conclusión final para 0, 1, 2 o 3 chatarras.
- **Privacidad infantil**: 0 trackers, 0 cookies, 0 `fetch`/`XHR`/`sendBeacon`/`WebSocket`, 0 inputs de datos personales.

## Ciclo Harness y puerta final
`DECIR → MOSTRAR → COMPROBAR → BLOQUEAR` ejecutando:
```bash
python3 pruebas/harness.py --root . --self-test --report REPORTE_PRUEBAS.txt
```
Solo se entrega ZIP final con `PUERTA FINAL: 100% PASS` y todos los errores plantados en `FAIL`.
