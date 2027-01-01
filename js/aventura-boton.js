/* Botón que lleva de cada actividad original a su videojuego. */
(function () {
  "use strict";
  try {
    if (!document.body) return;
    var M = {
      "plato.html": "cocina",
      "plato-ninos.html": "cocina",
      "taller-plato.html": "cocina",
      "taller-presencial-plato.html": "cocina",
      "semaforo.html": "semaforo",
      "taller-presencial-habitos.html": "dia",
      "taller-habitos.html": "dia",
      "nutria.html": "dia",
      "taller-constancia.html": "dia",
      "taller-presencial-constancia.html": "dia",
      "detective-etiquetas.html": "detective",
      "taller2-hambre.html": "pancita",
      "taller2-online-hambre.html": "pancita",
      "taller2-microbiota.html": "bacterias",
      "taller2-online-microbiota.html": "bacterias",
      "taller2-snacks.html": "tianguis",
      "taller2-online-snacks.html": "tianguis",
      "taller-movimiento.html": "baile",
      "taller-presencial-movimiento.html": "baile",
      "taller-presencial-busca.html": "escondidas",
      "taller-quiz.html": "torneo",
      "taller-presencial-quiz.html": "torneo"
    };
    var f = (location.pathname || "").split("/").pop();
    var j = M[f];
    var a = document.createElement("a");
    a.className = "av-boton";
    a.href = "../aventura/index.html?v=20270101f" + (j ? "&juego=" + j : "");
    var img = document.createElement("img");
    img.src = "../logo-corazon-trigo.png";
    img.alt = "";
    img.addEventListener("error", function () { img.hidden = true; });
    var span = document.createElement("span");
    span.textContent = j ? "Jugar en videojuego" : "El Río de la Nutria";
    a.appendChild(img);
    a.appendChild(span);
    document.body.appendChild(a);
  } catch (e) {}
})();
