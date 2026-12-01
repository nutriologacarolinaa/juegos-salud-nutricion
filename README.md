# Juegos de salud y nutrición

Plataforma web de **Dulce Carolina Abarca Martínez, nutrióloga clínica** (Guadalajara, Jalisco): juegos interactivos para aprender de salud y nutrición jugando, en tono cálido, sin culpa y sin miedo. La constancia suma, no la perfección.

**Sitio en vivo:** https://nutriologacarolinaa.github.io/juegos-salud-nutricion/
**Repositorio:** https://github.com/nutriologacarolinaa/juegos-salud-nutricion

> Este repositorio es la **fuente de verdad** de la plataforma. Todo cambio futuro se hace aquí: textos, colores, juegos y páginas nuevas.

## Qué hay en la plataforma

| Página | Archivo | Qué es |
|---|---|---|
| Inicio | `index.html` | Portada bonita con las tarjetas de cada juego y de la app B.E.B.E.R. |
| Arma tu plato saludable | `juegos/plato.html` | Arma tu plato con 78 alimentos, cada uno = 1 equivalente del SMAE 5.ª edición, con porciones en medida casera |
| El semáforo de los alimentos | `juegos/semaforo.html` | Ordenar 41 alimentos en verde / amarillo / rojo, con 3 niveles, modo niños y adultos, reto y Top 10 |
| El día de la nutria | `juegos/nutria.html` | La nutria y sus 11 momentos del día, de despertar a dormir |
| B.E.B.E.R. | `beber.html` | La app de hidratación y bienestar (cápsulas educativas cortas) |
| Contacto | `contacto.html` | WhatsApp e Instagram para agendar |

Los 3 juegos viven **dentro de la plataforma**: su código (HTML, CSS y JavaScript) está en este repositorio y se juegan directo en cada página, sin depender de ningún enlace externo. Si hay que cambiar un juego, se cambia aquí.

## Estructura de carpetas

```
juegos-salud-nutricion/
├── index.html            # Portada
├── beber.html            # Página de la app B.E.B.E.R.
├── contacto.html         # Contacto (WhatsApp / Instagram)
├── juegos/
│   ├── plato.html        # Arma tu plato saludable (juego completo)
│   ├── semaforo.html     # El semáforo de los alimentos (juego completo)
│   └── nutria.html       # El día de la nutria (juego completo)
├── css/
│   └── style.css         # Todos los estilos (colores, menú, tarjetas, juegos, responsive)
├── js/
│   ├── main.js           # Menú móvil y año del pie.
│   ├── plato-datos.js    # Catálogo del plato: 78 alimentos SMAE 5.ª ed. + fotos
│   ├── semaforo-datos.js # Catálogo del semáforo: 41 alimentos + tips
│   └── nutria-datos.js   # Momentos de la nutria, desayunos y foto de la nutria
├── .nojekyll             # Le dice a GitHub Pages que no use Jekyll
└── README.md             # Este archivo
```

## Cómo hacer cambios (todo aquí, sin tocar nada más)

- **Cambiar un texto:** abre el archivo `.html` de esa página y edita el texto entre las etiquetas. No hace falta tocar el CSS ni el JavaScript.
- **Cambiar un alimento o un tip:** edita el archivo de datos de ese juego (`js/plato-datos.js`, `js/semaforo-datos.js` o `js/nutria-datos.js`). Cada alimento tiene su nombre, su porción, sus valores y su foto.
- **Cambiar un color:** en `css/style.css`, arriba del todo están las variables (`--cream`, `--sage`, `--pink`, etc.). Cambia el valor ahí y se actualiza en todo el sitio.
- **Agregar una página nueva:** copia una página parecida (por ejemplo `beber.html`), cambia su contenido, y agrega su enlace en el menú de **todas** las páginas (busca `<nav class="site-nav"` en cada archivo `.html`).
- **Agregar un juego nuevo:** crea `juegos/nombre-del-juego.html` copiando `juegos/nutria.html`, cambia el título, la descripción y la lógica, y agrega su tarjeta en `index.html` y su enlace en el menú de todas las páginas.

## Publicación (GitHub Pages)

El sitio es estático (solo HTML, CSS y JavaScript, sin servidor ni base de datos). Se publica con **GitHub Pages**:

1. En el repositorio, ve a **Settings → Pages**.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. En **Branch**, elige **main** y la carpeta **/(root)**. Guarda.
4. Espera 1–2 minutos. El sitio queda en: `https://nutriologacarolinaa.github.io/juegos-salud-nutricion/`

Cada vez que se sube un cambio a la rama `main`, GitHub Pages vuelve a publicar el sitio solo.

## Seguridad

- **Sin secretos:** no hay contraseñas, tokens, claves de API ni credenciales en este repositorio, ni las debe haber nunca.
- **Sin recolección de datos:** el sitio no tiene formularios, no usa cookies propias, no tiene analítica ni rastreadores. El Top 10 del semáforo se guarda solo en el propio dispositivo de quien juega (localStorage del navegador) y nunca sale de ahí.
- **HTTPS:** GitHub Pages sirve el sitio por HTTPS. Todos los enlaces del sitio son `https://` (sin contenido mixto).
- **Sin iframes:** los juegos ya no se incrustan desde otro sitio; todo el código vive en este repositorio.
- **Únicas peticiones externas:** la hoja de estilos de las fuentes (Google Fonts) y las fotos de los alimentos (Flickr, vía Openverse, licencias abiertas). Nada más.
- **Datos personales:** la única información personal del sitio es la de contacto pública de la nutrióloga (Instagram `@nutriologacarolinaa`, WhatsApp 9982691057, Guadalajara). No se publica nada privado.
- **Si ves algo raro:** no subas archivos con contraseñas ni datos de pacientes. Si un archivo se sube por error, avísame y lo quitamos del historial.

## Créditos

- Contenido, juegos y textos: Dulce Carolina Abarca Martínez, nutrióloga clínica, Diplomado en Educación en Diabetes.
- App B.E.B.E.R. (Balance Esencial de Bienestar, Energía y Rendimiento): proyecto de Carolina con Yoshua Ramos y Muse.
- Datos de alimentos del juego del plato: Sistema Mexicano de Alimentos Equivalentes, 5.ª edición (porción en medida casera por alimento y aporte promedio por 1 equivalente, Tabla 2). Los pesos en gramos, donde se muestran, vienen de la lista de equivalentes basada en la 4.ª edición y son orientativos.
- Fotos de alimentos: Flickr, vía Openverse (licencias abiertas).
