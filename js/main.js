/* ============================================================
   Juegos de salud y nutrición — JavaScript compartido (mejorado)
   Solo: menú móvil, año del pie y nutria guía. Sin rastreo,
   sin cookies, sin envío de datos.
   ============================================================ */
(function () {
  "use strict";

  // Menú móvil (hamburguesa) con soporte de Escape y clic fuera
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.getElementById("menu-principal");

  if (toggle && nav) {
    function closeMenu(returnFocus) {
      if (!nav.classList.contains("open")) return;
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        closeMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu(true);
    });

    document.addEventListener("pointerdown", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        closeMenu(false);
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
(function () {
  "use strict";
  var guide = document.getElementById("otterGuide");
  var section = document.getElementById("juegos");
  var bubble = document.getElementById("otterBubble");
  if (!guide || !section || !bubble) return;

  var reducedQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var coarse = window.matchMedia ? window.matchMedia("(pointer: coarse)").matches : false;
  var timer = null;
  var resizeRaf = null;
  var atHome = true;
  var navigating = false;

  function isReduced() {
    return reducedQuery.matches;
  }

  function otterSize() {
    return window.innerWidth < 720 ? 72 : 96;
  }

  function homePos() {
    var grid = section.querySelector(".cards");
    var sr = section.getBoundingClientRect();
    var size = otterSize();
    if (!grid) return { left: sr.width - size - 12, top: 0 };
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
      void guide.offsetWidth;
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
    var btn = card.querySelector("a.btn") || card.querySelector("a");
    var br = btn ? btn.getBoundingClientRect() : card.getBoundingClientRect();
    var size = otterSize();
    var x = (br.left - sr.left) + br.width / 2 - size / 2;
    var y = (br.top - sr.top) - size * 0.55;
    try { card.scrollIntoView({ behavior: isReduced() ? "auto" : "smooth", block: "center" }); } catch (e) { card.scrollIntoView(); }
    bubble.textContent = invite;
    guide.classList.add("show-bubble");
    guide.classList.add("walking");
    atHome = false;
    navigating = true;
    card.setAttribute("aria-busy", "true");
    place(x, y);
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      window.location.href = href;
    }, isReduced() ? 0 : (coarse ? 1800 : 1100));
  }

  goHome(true);

  window.addEventListener("resize", function () {
    if (!atHome || resizeRaf) return;
    resizeRaf = window.requestAnimationFrame(function () {
      resizeRaf = null;
      if (atHome) goHome(true);
    });
  });

  window.addEventListener("load", function () {
    if (atHome) goHome(true);
  });

  // Restaurar estado al volver con el botón Atrás (bfcache)
  window.addEventListener("pageshow", function () {
    if (timer) { clearTimeout(timer); timer = null; }
    navigating = false;
    var busyCards = section.querySelectorAll("[aria-busy='true']");
    for (var j = 0; j < busyCards.length; j++) {
      busyCards[j].removeAttribute("aria-busy");
    }
    goHome(true);
  });

  section.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    var card = event.target.closest ? event.target.closest("article.card[data-game]") : null;
    if (!card) return;
    var link = card.querySelector("a.btn") || card.querySelector("a");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href) return;
    event.preventDefault();
    if (navigating) return;
    if (isReduced()) {
      window.location.href = href;
      return;
    }
    walkTo(card, href, card.getAttribute("data-invite") || "¡Vamos a jugar!");
  });
})();

/* ---------- Guarda de imágenes de portada ---------- */
(function () {
  "use strict";
  try {
    var imgs = document.querySelectorAll(".av-portada img, .av-boton img");
    for (var i = 0; i < imgs.length; i++) {
      (function (img) {
        function hideBroken() { img.hidden = true; img.style.display = "none"; }
        img.addEventListener("error", hideBroken);
        if (img.complete && img.naturalWidth === 0) hideBroken();
      })(imgs[i]);
    }
  } catch (e) {}
})();
