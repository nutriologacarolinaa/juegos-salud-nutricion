/* ============================================================
   Juegos de salud y nutrición — JavaScript compartido
   Solo: menú móvil y año del pie. Sin rastreo, sin cookies,
   sin envío de datos. No se recoge ninguna información.
   ============================================================ */
(function () {
  "use strict";

  // Menú móvil (hamburguesa)
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.getElementById("menu-principal");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Cerrar el menú al elegir una opción (móvil)
    nav.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Año actual en el pie de página
  var yearSpans = document.querySelectorAll("[data-year]");
  for (var i = 0; i < yearSpans.length; i++) {
    yearSpans[i].textContent = String(new Date().getFullYear());
  }
})();

/* ---------- Nutria guía del inicio ---------- */
/* La nutria descansa sobre la esquina de los juegos. Al tocar una
   tarjeta, baja y se desliza hasta ese juego, dice su invitación
   y luego abre el juego. Sin movimiento si el sistema pide
   reducir animaciones. */
(function () {
  "use strict";
  var guide = document.getElementById("otterGuide");
  var section = document.getElementById("juegos");
  var bubble = document.getElementById("otterBubble");
  if (!guide || !section || !bubble) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia("(pointer: coarse)").matches;
  var timer = null;
  var atHome = true;

  function otterSize() {
    return window.innerWidth < 720 ? 72 : 96;
  }

  function homePos() {
    var grid = section.querySelector(".cards");
    var sr = section.getBoundingClientRect();
    var size = otterSize();
    if (!grid) {
      return { left: sr.width - size - 12, top: 0 };
    }
    var gr = grid.getBoundingClientRect();
    return {
      left: (gr.right - sr.left) - size * 0.5,
      top: (gr.top - sr.top) - size * 0.5
    };
  }

  function place(x, y) {
    guide.style.left = Math.max(0, x) + "px";
    guide.style.top = Math.max(0, y) + "px";
  }

  function goHome(instant) {
    var p = homePos();
    if (instant) {
      guide.style.transition = "none";
      place(p.left, p.top);
      void guide.offsetWidth; // reflow para que el cambio sea instantáneo
      guide.style.transition = "";
    } else {
      place(p.left, p.top);
    }
    guide.classList.remove("walking");
    bubble.textContent = "¡Elige un juego!";
    guide.classList.add("show-bubble");
    atHome = true;
  }

  function walkTo(card, href, invite) {
    var sr = section.getBoundingClientRect();
    /* La nutria baja hasta el botón "Jugar" de la tarjeta, que está
       bien adentro de ella: así el descenso se ve claro en todas
       las tarjetas, también en las de la fila de arriba. */
    var btn = card.querySelector("a.btn") || card.querySelector("a");
    var br = btn ? btn.getBoundingClientRect() : card.getBoundingClientRect();
    var size = otterSize();
    var x = (br.left - sr.left) + br.width / 2 - size / 2;
    var y = (br.top - sr.top) - size * 0.55;
    /* En celular la tarjeta puede estar fuera de la vista: primero se
       centra en pantalla para que el descenso de la nutria se vea. */
    try { card.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }); } catch (e) { card.scrollIntoView(); }
    bubble.textContent = invite;
    guide.classList.add("show-bubble");
    guide.classList.add("walking");
    atHome = false;
    place(x, y);
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      window.location.href = href;
    }, reduced ? 0 : (coarse ? 1800 : 1100));
  }

  // Inicio: la nutria en su lugar, y se recoloca si cambia el tamaño
  goHome(true);
  window.addEventListener("resize", function () {
    if (atHome) goHome(true);
  });
  window.addEventListener("load", function () {
    if (atHome) goHome(true);
  });

  // Tocar una tarjeta de juego (botón, imagen o la tarjeta misma)
  section.addEventListener("click", function (event) {
    var card = event.target.closest ? event.target.closest("article.card[data-game]") : null;
    if (!card) return;
    var link = card.querySelector("a.btn") || card.querySelector("a");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href) return;
    event.preventDefault();
    if (reduced) { window.location.href = href; return; }
    walkTo(card, href, card.getAttribute("data-invite") || "¡Vamos a jugar!");
  });
})();
