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
