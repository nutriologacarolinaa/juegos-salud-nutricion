# Juegos de salud y nutrición

Plataforma web de **Dulce Carolina Abarca Martínez, nutrióloga clínica** (Guadalajara, Jalisco): juegos interactivos para aprender de salud y nutrición jugando, en tono cálido, sin culpa y sin miedo. La constancia suma, no la perfección.

**Sitio en vivo:** https://dulceabarca1995-oss.github.io/juegos-salud-nutricion/
**Repositorio:** https://github.com/dulceabarca1995-oss/juegos-salud-nutricion

> Este repositorio es la **fuente de verdad** de la plataforma. Todo cambio futuro se hace aquí: textos, colores, enlaces de los juegos y páginas nuevas.

## Qué hay en la plataforma

| Página | Archivo | Qué es |
|---|---|---|
| Inicio | `index.html` | Portada bonita con las tarjetas de cada juego y de la app B.E.B.E.R. |
| Arma tu plato saludable | `juegos/plato.html` | El juego del plato (56 alimentos reales, SMAE 5.ª edición, por cada 100 g) |
| El semáforo de los alimentos | `juegos/semaforo.html` | Ordenar alimentos en verde / amarillo / rojo |
| El día de la nutria | `juegos/nutria.html` | La nutria y sus 8 hábitos del día |
| B.E.B.E.R. | `beber.html` | La app de hidratación y bienestar (cápsulas educativas cortas) |
| Contacto | `contacto.html` | WhatsApp e Instagram para agendar |

Los 3 juegos viven en su propio espacio (cada uno en su página) y se muestran dentro de la plataforma con un `iframe` que apunta a su enlace público. Los juegos en sí **no** se editan aquí: si hay que cambiar un juego, se cambia en su lugar de origen y aquí solo se actualiza el enlace si cambia.

## Estructura de carpetas

```
juegos-salud-nutricion/
├── index.html            # Portada
├── beber.html            # Página de la app B.E.B.E.R.
├── contacto.html         # Contacto (WhatsApp / Instagram)
├── juegos/
│   ├── plato.html        # Arma tu plato saludable (iframe)
│   ├── semaforo.html     # El semáforo de los alimentos (iframe)
│   └── nutria.html       # El día de la nutria (iframe)
├── css/
│   └── style.css         # Todos los estilos (colores, menú, tarjetas, responsive)
├── js/
│   └── main.js           # Menú móvil y año del pie. Nada más.
├── .nojekyll             # Le dice a GitHub Pages que no use Jekyll
└── README.md             # Este archivo
```

## Cómo hacer cambios (todo aquí, sin tocar nada más)

- **Cambiar un texto:** abre el archivo `.html` de esa página y edita el texto entre las etiquetas. No hace falta tocar el CSS ni el JavaScript.
- **Cambiar el enlace de un juego:** en `juegos/plato.html`, `juegos/semaforo.html` o `juegos/nutria.html`, busca el `src="https://muse.ai/..."` del `iframe` y pon la nueva dirección. Es el único lugar donde vive cada enlace.
- **Cambiar un color:** en `css/style.css`, arriba del todo están las variables (`--cream`, `--sage`, `--pink`, etc.). Cambia el valor ahí y se actualiza en todo el sitio.
- **Agregar una página nueva:** copia una página parecida (por ejemplo `beber.html`), cambia su contenido, y agrega su enlace en el menú de **todas** las páginas (busca `<nav class="site-nav"` en cada archivo `.html`).
- **Agregar un juego nuevo:** crea `juegos/nombre-del-juego.html` copiando `juegos/semaforo.html`, cambia el título, la descripción y el `src` del `iframe`, y agrega su tarjeta en `index.html` y su enlace en el menú de todas las páginas.

## Publicación (GitHub Pages)

El sitio es estático (solo HTML, CSS y JavaScript, sin servidor ni base de datos). Se publica con **GitHub Pages**:

1. En el repositorio, ve a **Settings → Pages**.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. En **Branch**, elige **main** y la carpeta **/(root)**. Guarda.
4. Espera 1–2 minutos. El sitio queda en: `https://dulceabarca1995-oss.github.io/juegos-salud-nutricion/`

Cada vez que se sube un cambio a la rama `main`, GitHub Pages vuelve a publicar el sitio solo.

## Seguridad

- **Sin secretos:** no hay contraseñas, tokens, claves de API ni credenciales en este repositorio, ni las debe haber nunca.
- **Sin recolección de datos:** el sitio no tiene formularios, no guarda nada, no usa cookies propias, no tiene analítica ni rastreadores. El único JavaScript propio (`js/main.js`) solo abre y cierra el menú móvil y pone el año en el pie.
- **HTTPS:** GitHub Pages sirve el sitio por HTTPS. Todos los enlaces del sitio son `https://` (sin contenido mixto).
- **Iframes con sandbox:** cada juego se muestra con `sandbox="allow-scripts allow-same-origin allow-popups"` y `referrerpolicy="no-referrer"`. Eso permite que el juego funcione (scripts y guardado local dentro de su propio origen) pero **no** le permite redirigir esta página ni abrirla en otra ventana. Los juegos son de `muse.ai`, un dominio de confianza de la plataforma donde se construyeron.
- **Únicas peticiones externas:** la hoja de estilos de las fuentes (Google Fonts) y los tres `iframe` de los juegos. Nada más.
- **Datos personales:** la única información personal del sitio es la de contacto pública de la nutrióloga (Instagram `@nutriologacarolinaa`, WhatsApp 9982691057, Guadalajara). No se publica nada privado.
- **Si ves algo raro:** no subas archivos con contraseñas ni datos de pacientes. Si un archivo se sube por error, avísame y lo quitamos del historial.

## Créditos

- Contenido, juegos y textos: Dulce Carolina Abarca Martínez, nutrióloga clínica, Diplomado en Educación en Diabetes.
- App B.E.B.E.R. (Balance Esencial de Bienestar, Energía y Rendimiento): proyecto de Carolina con Yoshua Ramos y Muse.
- Datos de alimentos del juego del plato: Sistema Mexicano de Alimentos Equivalentes, 5.ª edición (por cada 100 g, con cocido/crudo).
