# AGENTS.md — Juegos de Salud y Nutrición (Carolina Abarca)

## Qué es
Sitio estático en GitHub Pages (`nutriologacarolinaa/juegos-salud-nutricion`) con juegos educativos de nutrición infantil (sin culpa, sin dietas restrictivas y sin rastreo).

## Estructura clave
- `index.html`: portada principal y acceso a juegos.
- `css/style.css`, `css/aventura.css`: estilos globales y banner de *El Río de la Nutria*.
- `js/main.js`, `js/aventura-boton.js`: menú móvil, nutria guía, guardas de imagen y botón a videojuegos.
- `juegos/`: juegos individuales (incluyendo `taller2-microbiota.html` y `taller2-online-microbiota.html`).
- `pruebas/harness.py`: suite automática de verificación (solo biblioteca estándar de Python + `node --check`).
- `REPORTE_PRUEBAS.txt`: evidencia de la última corrida de la puerta final.

## Cómo probar (Puerta Final)
Ejecutar desde la raíz del paquete:
```bash
python3 pruebas/harness.py
```
Para incluir también la prueba de errores plantados y el juego de microbiota enlazado:
```bash
python3 pruebas/harness.py --self-test --microbiota /ruta/a/juegos/taller2-microbiota.html
```

## Ciclo obligatorio
**DECIR → MOSTRAR → COMPROBAR → BLOQUEAR**
1. No dar por buena ninguna entrega por inspección visual: correr `pruebas/harness.py`.
2. Si **cualquier** comprobación falla (`FAIL`), la entrega se **bloquea**, se corrige la causa y se repite la puerta completa.
3. Solo se entrega ZIP final con **100% PASS**.

## Muros bloqueantes (no negociables)
- **Recursos reales:** 0 referencias a archivos inexistentes (`portada-rio.png`, `aventura/arte/portada.png`, `aventura/arte/portada-cel.png`, `aventura/arte/nutria.png`).
- **Portada segura:** nunca bloque ciruela/rosa oscuro vacío (`#4a1236`), altura acotada, degradado claro, visible sin JS.
- **Privacidad infantil:** 0 trackers/analytics, 0 cookies de seguimiento, 0 `fetch`/`XHR`/`sendBeacon` a terceros, 0 formularios o inputs de datos personales de menores (nombre, edad, correo, teléfono, foto, ubicación).
- **Reglas del juego de microbiota:** 0 menciones de «Leo» (excluyendo base64), selector niño/niña al inicio, 6 bacterias dentro de la panza con carteles, límite estricto de **3 alimentos** por partida (`0/3→3/3`) con bloqueo.
