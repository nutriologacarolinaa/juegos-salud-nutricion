/* Pancita Viva (bacterias.js) — Misión en equipo con tarjetas (actividad de refuerzo presencial):
   - Selector niño o niña: se ve de la panza para arriba, mueve manos, ojos y boca, y habla como niño.
   - Agarra tarjetas de alimentos (tocar o arrastrar hasta la boca) y se las come con física.
   - Las 6 bacterias viven SIEMPRE dentro de la panza, con carteles, saltos y caritas.
   - Derecho a 3 alimentos por partida (0/3 -> 3/3), bloqueo estricto al llegar a 3.
   - Cada chatarra avisa: 1 ruido en la pancita, 2 dolor, 3 ganas de vomitar.
     (2 buenos + 1 chatarra = solo el aviso 1.) Conclusión final según 0, 1, 2 o 3 chatarras. */
var MAX_ALIMENTOS = 3;
JUEGO({
  id: "bacterias",
  nombre: "Pancita Viva",
  lema: "Misión en equipo: elige niño o niña, agarra 3 tarjetas y cuida a las 6 bacterias de la pancita.",
  icono: "frijoles",
  mus: "panza",
  cielo: "#b8ebd1 #8ad8b7 #5db998 #2f8f58",
  como: [
    "En equipo: elijan niño o niña para empezar la misión.",
    "Agarren una tarjeta y llévenla a la boca, o tóquenla. Solo hay 3 alimentos (0/3 → 3/3).",
    "Escuchen a la pancita: la chatarra avisa con ruido, dolor y ganas de vomitar."
  ],
  demo: function (N, x, y, an) {
    var t = N.t % 2.4, u = Math.min(1, t / 1.3);
    N.S("dona", x - an * 0.25 + an * 0.45 * u, y + 14 - Math.sin(u * 3.14) * 28, { r: u * 4 });
  },
  crea: function (N) {
    var W = N.W, H = N.H, c = N.c, S = N.S, T = N.T;
    var ho = W > H;
    var BACS = [
      { n: "Fibra", col: "#58b468", osc: "#2f8f58" },
      { n: "Brillo", col: "#ff8fab", osc: "#d85c9c" },
      { n: "Fuerza", col: "#ffd166", osc: "#e09f1f" },
      { n: "Risa", col: "#74c0fc", osc: "#3a84b6" },
      { n: "Calma", col: "#b197fc", osc: "#7f5aa2" },
      { n: "Chispa", col: "#ffa94d", osc: "#e07b2a" }
    ];
    var BUENOS = ["manzana", "brocoli", "platano", "zanahoria", "frijoles", "yogur", "agua", "fresas", "naranja"];
    var CHATARRA = ["refresco", "dona", "papas", "galleta", "paleta", "helado"];
    var NOMBRES = { manzana: "Manzana", brocoli: "Brócoli", platano: "Plátano", zanahoria: "Zanahoria",
      frijoles: "Frijoles", yogur: "Yogur", agua: "Agua", fresas: "Fresas", naranja: "Naranja",
      refresco: "Refresco", dona: "Dona", papas: "Papas fritas", galleta: "Galletas", paleta: "Dulces", helado: "Helado" };
    var FRASES_BUENAS = {
      manzana: "¡Cruje, cruje! ¡Mmm, qué rica manzana!",
      brocoli: "¡Un arbolito! ¡Mis bacterias hacen fiesta!",
      platano: "¡Ñam! ¡Siento energía para jugar!",
      zanahoria: "¡Croc, croc! ¡Mis ojos dicen gracias!",
      frijoles: "¡Frijolitos de la olla! ¡Qué fuertes nos ponen!",
      yogur: "¡Cremoso y rico! ¡A mis bacterias les encanta!",
      agua: "¡Glup, glup! ¡Agüita fresca, qué bien se siente!",
      fresas: "¡Dulcecitas! ¡Ñam, ñam, qué ricas!",
      naranja: "¡Jugosa! ¡Hasta me salpica la nariz, ja, ja!"
    };
    var AVISOS = [
      null,
      "¡Uy! ¿Escucharon? Mi pancita hizo ruido...",
      "¡Ay! Ahora me duele un poquito la pancita...",
      "¡Uf! Siento que quiero vomitar... mejor paro y tomo agua."
    ];
    var CARTELES = ["¡A barrer!", "¡A brillar!", "¡A crecer!", "¡Ja, ja!", "¡Tranquila!", "¡Energía!"];

    // Geometría del niño/niña (de la panza para arriba) y de su panza
    var kx = ho ? W * 0.44 : W * 0.5;
    var escala = Math.min(W, H) / 300;
    var cabeza = { x: kx, y: ho ? 64 : H * 0.22, r: 32 * escala + 6 };
    var panza = { x: kx, y: cabeza.y + 84 * escala + 14, r: 42 * escala + 8, dentroPanza: true };
    var boca = { x: kx, y: cabeza.y + cabeza.r * 0.42 };

    var personaje = null;         // "nino" | "nina"
    var fase = "elige";           // elige | juega | vuela | come | traga | reacciona | fin
    var elegidos = 0, chatarras = 0, buenos = 0;
    var bloqueado = false;
    var vi = 0, faseT = 0;
    var decir = "¡Hola! ¿Jugamos en equipo?";
    var decirT = 0;
    var expresion = "feliz";      // feliz | come | sorpresa | dolor | asco
    var sel = 0;                  // tarjeta elegida con teclado
    var arrastre = null;          // {carta, x, y, vx, vy, x0, y0}
    var vuelo = null;             // comida volando a la boca
    var bulto = null;             // bocado bajando a la panza
    var panzaSalto = 0;           // resorte de la panza
    var finDicho = false;
    var conclusion = null;
    var elegidas = [];            // claves ya comidas, para las 3 casillas de la misión

    function mezcla(a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
    // Mazo de la misión: 4 tarjetas que ayudan + 3 de chatarra, revueltas
    var mazo = mezcla(mezcla(BUENOS).slice(0, 4).concat(mezcla(CHATARRA).slice(0, 3)));
    var cartas = mazo.map(function (k, i) {
      return { k: k, chatarra: CHATARRA.indexOf(k) >= 0, usada: false, i: i, x: 0, y: 0, w: 0, h: 0, giro: 0, rebote: Math.random() * 6 };
    });
    function acomodaCartas() {
      var n = cartas.length;
      if (ho) {
        var w = Math.min(62, (W - 24) / n - 4), h = 54;
        var x0 = W / 2 - (n * (w + 4) - 4) / 2;
        cartas.forEach(function (ct, i) { ct.w = w; ct.h = h; ct.x = x0 + i * (w + 4) + w / 2; ct.y = H - h / 2 - 6; });
      } else {
        var w2 = Math.min(54, (W - 16) / 4 - 4), h2 = 50;
        cartas.forEach(function (ct, i) {
          var fila = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4, enFila = fila ? 3 : 4;
          ct.w = w2; ct.h = h2;
          ct.x = W / 2 + (col - (enFila - 1) / 2) * (w2 + 4);
          ct.y = H - h2 / 2 - 6 - (1 - fila) * (h2 + 6);
        });
      }
    }
    acomodaCartas();

    // 6 bacterias con física propia, SIEMPRE dentro del círculo de la panza
    var bs = BACS.map(function (b, i) {
      var a = (i / 6) * Math.PI * 2;
      return { n: b.n, col: b.col, osc: b.osc, cartel: CARTELES[i], on: false, animo: "calma",
        x: panza.x + Math.cos(a) * panza.r * 0.5, y: panza.y + Math.sin(a) * panza.r * 0.42,
        vx: Math.cos(a + 1.6) * 14, vy: Math.sin(a + 1.6) * 10, r: 8.5, semilla: i * 1.7 };
    });
    var burbujas = [];

    function habla(s, dur) { decir = s; decirT = dur || 3.2; if (N.voz) N.voz(s); }
    function elegirPersonaje(tipo) {
      if (personaje) return;
      personaje = tipo === "nina" ? "nina" : "nino";
      fase = "juega";
      habla("¡Yo soy " + (personaje === "nina" ? "la niña" : "el niño") + "! En equipo elegimos 3 tarjetas, ¿va?");
      if (N.son) N.son("pop");
    }

    function darDeComer(carta, desdeX, desdeY) {
      if (!personaje || bloqueado || fase !== "juega" || carta.usada || elegidos >= MAX_ALIMENTOS) return;
      carta.usada = true;
      fase = "vuela"; faseT = 0;
      vuelo = { k: carta.k, chatarra: carta.chatarra, x: desdeX, y: desdeY, x0: desdeX, y0: desdeY, giro: 0 };
      expresion = "feliz";
      if (N.son) N.son("lanza");
    }

    function registrarBocado(esChatarra) {
      elegidos++;
      elegidas.push(vuelo ? vuelo.k : "");
      panzaSalto = 1;
      if (esChatarra) {
        chatarras++;
        expresion = chatarras === 1 ? "sorpresa" : chatarras === 2 ? "dolor" : "asco";
        habla(AVISOS[chatarras], 3.6);
        bs.forEach(function (b) {
          b.animo = chatarras >= 2 ? "mareada" : "asustada";
          b.cartel = chatarras === 1 ? "¡Ruido!" : chatarras === 2 ? "¡Ay!" : "¡Auxilio!";
          b.vy -= 26; b.vx += (Math.random() - 0.5) * 40;
        });
        for (var i = 0; i < 10; i++) burbujas.push({ x: panza.x + (Math.random() - 0.5) * panza.r, y: panza.y + panza.r * 0.6, r: 2 + Math.random() * 3, v: 12 + Math.random() * 16 });
        if (N.son) N.son("panza");
        if (N.tiembla) N.tiembla(chatarras * 1.6);
      } else {
        buenos++;
        expresion = "feliz";
        habla(FRASES_BUENAS[vuelo.k] || "¡Mmm, qué rico!", 3.2);
        var despiertas = Math.min(bs.length, buenos * 2);
        bs.forEach(function (b, i) {
          if (i < despiertas) { b.on = true; b.animo = "fiesta"; b.cartel = "¡Qué rico!"; b.vy = -42 - Math.random() * 22; }
          else if (b.animo !== "mareada") { b.animo = "calma"; b.cartel = CARTELES[i]; }
        });
        if (N.son) N.son("bien");
        if (N.chispa) N.chispa(panza.x, panza.y, 20, { c: ["#6ad686", "#ffd166", "#ff8fab", "#74c0fc"] });
      }
      if (elegidos >= MAX_ALIMENTOS) bloqueado = true;
    }

    function cerrarMision() {
      fase = "fin"; faseT = 0;
      if (chatarras === 0) conclusion = { e: 3, titulo: "¡Equipo campeón!",
        texto: "Tres alimentos que ayudan: las 6 bacterias están felices, fuertes y con energía para jugar." };
      else if (chatarras === 1) conclusion = { e: 2, titulo: "¡Buen equipo!",
        texto: "Una chatarra hizo ruido en la pancita, pero lo bueno ayudó a las bacterias a recuperarse." };
      else if (chatarras === 2) conclusion = { e: 1, titulo: "La pancita avisó dos veces",
        texto: "Primero ruido y luego dolor. La próxima, en equipo, elijan más alimentos que ayuden a las bacterias." };
      else conclusion = { e: 1, titulo: "¡Tres avisos de la pancita!",
        texto: "Ruido, dolor y ganas de vomitar. La pancita pide agua, descanso y alimentos de verdad. ¡La próxima lo logramos en equipo!" };
      habla(conclusion.titulo, 4);
      if (N.son) N.son("fin");
      if (N.chispa) for (var i = 0; i < 4; i++) N.chispa(W * (0.2 + i * 0.2), H * 0.3, 16, { v: 100 });
    }

    function reiniciar() {
      elegidos = 0; chatarras = 0; buenos = 0; bloqueado = false; elegidas = [];
      conclusion = null; finDicho = false; expresion = "feliz"; fase = "juega";
      mazo = mezcla(mezcla(BUENOS).slice(0, 4).concat(mezcla(CHATARRA).slice(0, 3)));
      cartas.forEach(function (ct, i) { ct.k = mazo[i]; ct.chatarra = CHATARRA.indexOf(mazo[i]) >= 0; ct.usada = false; });
      bs.forEach(function (b, i) { b.on = false; b.animo = "calma"; b.cartel = CARTELES[i]; });
      habla("¡Otra vez en equipo! Elijan 3 tarjetas.");
    }

    /* ---------- dibujo de alimentos buenos (la chatarra usa los sprites de pinta.js) ---------- */
    function dibAlimento(k, x, y, s, giro) {
      if (CHATARRA.indexOf(k) >= 0) { S(k, x, y, { sx: s * 0.95, r: giro || 0 }); return; }
      c.save(); c.translate(x, y); if (giro) c.rotate(giro); c.scale(s, s);
      c.lineWidth = 2; c.strokeStyle = "#2a4028"; c.lineJoin = "round";
      var circ = function (cx, cy, r, col) { c.fillStyle = col; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.stroke(); };
      if (k === "manzana") { circ(-5, 3, 9, "#e63946"); circ(5, 3, 9, "#ef4756"); c.strokeStyle = "#6d4540"; c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(1, -11, 4, -13); c.stroke(); c.fillStyle = "#58b468"; c.beginPath(); c.ellipse(8, -11, 6, 3.4, -0.5, 0, 7); c.fill(); c.strokeStyle = "#2a4028"; c.stroke(); circ(-5, 0, 2.6, "rgba(255,255,255,.75)"); }
      else if (k === "brocoli") { c.fillStyle = "#a8d08d"; c.beginPath(); c.moveTo(-3, 14); c.lineTo(-2, 0); c.lineTo(3, 0); c.lineTo(4, 14); c.closePath(); c.fill(); c.stroke(); circ(-8, -4, 8, "#2f8f58"); circ(8, -4, 8, "#37a566"); circ(0, -10, 9, "#43b06a"); circ(-3, -12, 2.4, "rgba(255,255,255,.5)"); }
      else if (k === "platano") { c.fillStyle = "#ffd93b"; c.beginPath(); c.moveTo(-14, -12); c.quadraticCurveTo(-12, 10, 12, 13); c.quadraticCurveTo(14, 6, 4, 4); c.quadraticCurveTo(-6, 2, -8, -11); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = "#e0a81f"; c.beginPath(); c.moveTo(-11, -8); c.quadraticCurveTo(-8, 7, 10, 10); c.stroke(); c.fillStyle = "#8a6d2a"; c.fillRect(-15, -15, 5, 5); }
      else if (k === "zanahoria") { c.fillStyle = "#f5853a"; c.beginPath(); c.moveTo(-8, -4); c.lineTo(8, -4); c.lineTo(0, 15); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = "#d96a24"; c.beginPath(); c.moveTo(-5, 2); c.lineTo(3, 2); c.moveTo(-3, 7); c.lineTo(2, 7); c.stroke(); c.strokeStyle = "#2f8f58"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -4); c.lineTo(-6, -14); c.moveTo(0, -4); c.lineTo(0, -15); c.moveTo(0, -4); c.lineTo(6, -14); c.stroke(); }
      else if (k === "frijoles") { c.fillStyle = "#b8578a"; c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(0, 18, 15, 0); c.closePath(); c.fill(); c.stroke(); circ(-7, -2, 4.4, "#8a4b3a"); circ(0, -4, 4.6, "#a05a44"); circ(7, -2, 4.4, "#8a4b3a"); circ(-3, -6, 3.6, "#b06a50"); }
      else if (k === "yogur") { c.fillStyle = "#ffffff"; c.beginPath(); c.moveTo(-10, -8); c.lineTo(10, -8); c.lineTo(7, 13); c.lineTo(-7, 13); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#ff8fab"; c.fillRect(-9, -1, 18, 7); circ(0, 2.5, 3.4, "#e63946"); c.strokeStyle = "#9aa5b1"; c.lineWidth = 3; c.beginPath(); c.moveTo(5, -8); c.lineTo(12, -15); c.stroke(); }
      else if (k === "agua") { c.fillStyle = "rgba(190,235,255,.85)"; c.beginPath(); c.moveTo(-9, -13); c.lineTo(9, -13); c.lineTo(7, 13); c.lineTo(-7, 13); c.closePath(); c.fill(); c.strokeStyle = "#3a84b6"; c.stroke(); c.fillStyle = "#4db8e8"; c.fillRect(-8, -4, 16, 15); circ(-3, 2, 2, "rgba(255,255,255,.8)"); circ(3, 7, 1.6, "rgba(255,255,255,.8)"); }
      else if (k === "fresas") { [[-7, 4], [7, 4], [0, -3]].forEach(function (p) { c.fillStyle = "#ef4756"; c.beginPath(); c.moveTo(p[0] - 7, p[1] - 4); c.quadraticCurveTo(p[0], p[1] + 13, p[0] + 7, p[1] - 4); c.quadraticCurveTo(p[0], p[1] - 9, p[0] - 7, p[1] - 4); c.fill(); c.stroke(); c.fillStyle = "#58b468"; c.beginPath(); c.ellipse(p[0], p[1] - 7, 5, 2.6, 0, 0, 7); c.fill(); }); }
      else if (k === "naranja") { circ(0, 2, 13, "#ffa62b"); c.fillStyle = "#58b468"; c.beginPath(); c.ellipse(5, -11, 6, 3.2, -0.4, 0, 7); c.fill(); c.stroke(); circ(-5, -2, 3, "rgba(255,255,255,.55)"); }
      else circ(0, 0, 11, "#ffd166");
      c.restore();
    }

    /* ---------- fondo bonito: cocina de colores con banderines ---------- */
    function dibFondo() {
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#aee7ff"); g.addColorStop(0.55, "#d8f7e3"); g.addColorStop(1, "#ffe9c9");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      // ventana con sol
      var vx = ho ? W * 0.85 : W * 0.82, vy = ho ? 52 : H * 0.13;
      c.fillStyle = "#fff8e6"; c.strokeStyle = "#b98a5e"; c.lineWidth = 4;
      c.beginPath(); c.roundRect(vx - 34, vy - 30, 68, 60, 8); c.fill(); c.stroke();
      c.fillStyle = "#ffd93b"; c.beginPath(); c.arc(vx - 12, vy - 8, 11, 0, 7); c.fill();
      c.fillStyle = "#8ad8b7"; c.beginPath(); c.ellipse(vx + 8, vy + 24, 30, 12, 0, Math.PI, 7); c.fill();
      c.strokeStyle = "#b98a5e"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(vx, vy - 30); c.lineTo(vx, vy + 30); c.moveTo(vx - 34, vy); c.lineTo(vx + 34, vy); c.stroke();
      // banderines de papel picado
      var cols = ["#ff8fab", "#ffd166", "#6ad686", "#74c0fc", "#b197fc", "#ffa94d"];
      for (var i = 0; i < 12; i++) {
        var bx = (i + 0.5) * W / 12, by = 8 + Math.sin(i / 11 * Math.PI) * 10 + Math.sin(vi * 2 + i) * 1.6;
        c.fillStyle = cols[i % 6];
        c.beginPath(); c.moveTo(bx - 11, by); c.lineTo(bx + 11, by); c.lineTo(bx, by + 17); c.closePath(); c.fill();
      }
      // mesa
      var mesaY = ho ? H - 62 : H - 118;
      c.fillStyle = "#c98a5a"; c.fillRect(0, mesaY, W, H - mesaY);
      c.fillStyle = "#e0aa72"; c.fillRect(0, mesaY, W, 8);
      c.fillStyle = "rgba(255,255,255,.35)";
      for (var j = 0; j < 7; j++) c.fillRect(0, mesaY + 16 + j * 14, W, 2);
      // plantita
      var px = ho ? 34 : 26, py = mesaY;
      c.fillStyle = "#e07b4a"; c.beginPath(); c.moveTo(px - 11, py); c.lineTo(px + 11, py); c.lineTo(px + 8, py - 14); c.lineTo(px - 8, py - 14); c.closePath(); c.fill();
      c.strokeStyle = "#2f8f58"; c.lineWidth = 3.4; c.lineCap = "round";
      for (var q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(px, py - 13); c.quadraticCurveTo(px + q * 10, py - 26, px + q * 14, py - 34 + Math.abs(q) * 6); c.stroke(); }
    }

    /* ---------- niño/niña de la panza para arriba ---------- */
    function dibNino(cx, cy, esc, tipo, expr, manoIzq, manoDer, mirada) {
      var r = cabeza.r * esc, piel = "#f2b183", pielOsc = "#d98d5f";
      var pelo = tipo === "nina" ? "#5a3520" : "#3a2418";
      var camisa = tipo === "nina" ? "#ff8fab" : "#4db8e8";
      var camisaOsc = tipo === "nina" ? "#e56b93" : "#2f8fc4";
      var rebote = Math.sin(vi * 2.6) * 1.6 * esc;
      var dolor = expr === "dolor" || expr === "asco";
      var temblor = dolor ? Math.sin(vi * 26) * 1.1 : 0;
      cx += temblor; cy += rebote;
      var hombroY = cy + r * 1.18, torsoAbajo = panza.y + panza.r * 0.92;
      if (esc !== 1) torsoAbajo = cy + r * 3.1;
      // pelo largo detrás (niña)
      if (tipo === "nina") {
        c.fillStyle = pelo;
        c.beginPath(); c.ellipse(cx, cy + r * 0.55, r * 1.08, r * 1.35, 0, 0, 7); c.fill();
      }
      // brazos (detrás del torso): manga + mano
      var brazo = function (lado, mano) {
        var hx = cx + lado * r * 1.02, hy = hombroY + 4;
        var mx = mano ? mano.x : cx + lado * r * 1.55, my = mano ? mano.y : hombroY + r * 1.15 + Math.sin(vi * 3 + lado) * 3;
        var codoX = (hx + mx) / 2 + lado * r * 0.34, codoY = (hy + my) / 2 + r * 0.3;
        c.strokeStyle = piel; c.lineWidth = r * 0.34; c.lineCap = "round";
        c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(codoX, codoY, mx, my); c.stroke();
        c.strokeStyle = camisaOsc; c.lineWidth = r * 0.46;
        c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + lado * r * 0.3, hy + r * 0.34, hx + lado * r * 0.42, hy + r * 0.62); c.stroke();
        c.fillStyle = piel; c.strokeStyle = pielOsc; c.lineWidth = 1.6;
        c.beginPath(); c.arc(mx, my, r * 0.24, 0, 7); c.fill(); c.stroke();
        for (var d = -1; d <= 1; d++) { c.beginPath(); c.arc(mx + d * r * 0.15, my - r * 0.2, r * 0.09, 0, 7); c.fill(); }
      };
      brazo(-1, manoIzq); brazo(1, manoDer);
      // torso con camisa a rayas
      c.fillStyle = camisa; c.strokeStyle = camisaOsc; c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(cx - r * 1.18, torsoAbajo);
      c.quadraticCurveTo(cx - r * 1.28, hombroY, cx - r * 0.55, hombroY - r * 0.16);
      c.lineTo(cx + r * 0.55, hombroY - r * 0.16);
      c.quadraticCurveTo(cx + r * 1.28, hombroY, cx + r * 1.18, torsoAbajo);
      c.closePath(); c.fill(); c.stroke();
      c.save(); c.clip();
      c.fillStyle = "rgba(255,255,255,.45)";
      for (var f = 0; f < 4; f++) c.fillRect(cx - r * 1.3, hombroY + f * r * 0.52, r * 2.6, r * 0.2);
      c.restore();
      // cuello y cabeza
      c.fillStyle = piel; c.fillRect(cx - r * 0.2, cy + r * 0.72, r * 0.4, r * 0.5);
      c.beginPath(); c.arc(cx - r * 0.98, cy + r * 0.05, r * 0.2, 0, 7); c.arc(cx + r * 0.98, cy + r * 0.05, r * 0.2, 0, 7); c.fill();
      c.strokeStyle = pielOsc; c.lineWidth = 1.8;
      c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fillStyle = piel; c.fill(); c.stroke();
      // pelo
      c.fillStyle = pelo;
      if (tipo === "nina") {
        c.beginPath(); c.arc(cx, cy - r * 0.18, r * 1.0, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(cx, cy - r * 0.62, cx - r, cy - r * 0.18); c.fill();
        [-1, 1].forEach(function (lado) {
          var tx = cx + lado * r * 1.02, ty = cy + r * 0.28 + Math.sin(vi * 3 + lado) * 2;
          c.beginPath(); c.ellipse(tx, ty + r * 0.4, r * 0.3, r * 0.55, lado * 0.24, 0, 7); c.fill();
          c.fillStyle = "#ffd93b"; c.beginPath(); c.arc(tx, ty - r * 0.12, r * 0.17, 0, 7); c.fill(); c.fillStyle = pelo;
        });
        // moño
        c.fillStyle = "#ffd93b";
        c.beginPath(); c.ellipse(cx - r * 0.3, cy - r * 1.02, r * 0.3, r * 0.18, -0.5, 0, 7); c.fill();
        c.beginPath(); c.ellipse(cx + r * 0.3, cy - r * 1.02, r * 0.3, r * 0.18, 0.5, 0, 7); c.fill();
        c.beginPath(); c.arc(cx, cy - r * 1.0, r * 0.16, 0, 7); c.fill();
      } else {
        c.beginPath(); c.arc(cx, cy - r * 0.24, r * 0.99, Math.PI * 1.0, Math.PI * 2.0);
        c.quadraticCurveTo(cx + r * 0.5, cy - r * 0.72, cx + r * 0.16, cy - r * 0.6);
        c.quadraticCurveTo(cx - r * 0.3, cy - r * 0.86, cx - r * 0.99, cy - r * 0.24); c.fill();
        c.beginPath(); c.ellipse(cx + r * 0.34, cy - r * 0.98, r * 0.3, r * 0.16, 0.5, 0, 7); c.fill();
      }
      // mejillas
      c.fillStyle = expr === "asco" ? "rgba(140,200,130,.75)" : "rgba(255,140,160,.65)";
      c.beginPath(); c.ellipse(cx - r * 0.58, cy + r * 0.34, r * 0.2, r * 0.13, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(cx + r * 0.58, cy + r * 0.34, r * 0.2, r * 0.13, 0, 0, 7); c.fill();
      // ojos que miran y parpadean
      var parpadeo = (vi % 3.4) < 0.12 || expr === "asco";
      var mx2 = mirada ? Math.max(-1, Math.min(1, (mirada.x - cx) / 160)) : Math.sin(vi * 0.9) * 0.5;
      var my2 = mirada ? Math.max(-1, Math.min(1, (mirada.y - cy) / 160)) : 0.15;
      [-1, 1].forEach(function (lado) {
        var ex = cx + lado * r * 0.36, ey = cy + r * 0.02;
        if (parpadeo) {
          c.strokeStyle = "#33241c"; c.lineWidth = 2.6; c.lineCap = "round";
          c.beginPath(); c.moveTo(ex - r * 0.14, ey); c.quadraticCurveTo(ex, ey + r * 0.1, ex + r * 0.14, ey); c.stroke();
        } else {
          c.fillStyle = "#ffffff"; c.beginPath(); c.ellipse(ex, ey, r * 0.17, r * 0.21, 0, 0, 7); c.fill();
          c.fillStyle = "#33241c"; c.beginPath(); c.arc(ex + mx2 * r * 0.07, ey + my2 * r * 0.08, r * 0.1, 0, 7); c.fill();
          c.fillStyle = "#ffffff"; c.beginPath(); c.arc(ex + mx2 * r * 0.07 - 2, ey + my2 * r * 0.08 - 2.4, r * 0.04, 0, 7); c.fill();
        }
        // ceja según expresión
        c.strokeStyle = pelo; c.lineWidth = 3; c.lineCap = "round";
        var cejaY = ey - r * 0.34 + (expr === "sorpresa" ? -r * 0.1 : dolor ? r * 0.06 : 0);
        c.beginPath();
        c.moveTo(ex - r * 0.16, cejaY + (dolor ? -lado * r * 0.1 : 0));
        c.quadraticCurveTo(ex, cejaY - r * 0.08, ex + r * 0.16, cejaY + (dolor ? lado * r * 0.1 : 0));
        c.stroke();
      });
      // nariz y boca que se mueve
      c.strokeStyle = pielOsc; c.lineWidth = 2;
      c.beginPath(); c.moveTo(cx + r * 0.05, cy + r * 0.18); c.quadraticCurveTo(cx + r * 0.14, cy + r * 0.3, cx, cy + r * 0.34); c.stroke();
      var by = cy + r * 0.52;
      if (expr === "come") {
        var abre = (Math.sin(vi * 13) * 0.5 + 0.5) * r * 0.3 + r * 0.06;
        c.fillStyle = "#8a3b46"; c.beginPath(); c.ellipse(cx, by, r * 0.24, abre, 0, 0, 7); c.fill();
        c.fillStyle = "#ff8fab"; c.beginPath(); c.ellipse(cx, by + abre * 0.45, r * 0.15, abre * 0.42, 0, 0, 7); c.fill();
      } else if (expr === "sorpresa") {
        c.fillStyle = "#8a3b46"; c.beginPath(); c.ellipse(cx, by, r * 0.15, r * 0.2, 0, 0, 7); c.fill();
      } else if (dolor) {
        c.strokeStyle = "#8a3b46"; c.lineWidth = 3; c.lineCap = "round";
        c.beginPath();
        for (var s2 = 0; s2 <= 4; s2++) {
          var wx = cx - r * 0.26 + s2 * r * 0.13, wy = by + (s2 % 2 ? -r * 0.07 : r * 0.07);
          if (s2 === 0) c.moveTo(wx, wy); else c.lineTo(wx, wy);
        }
        c.stroke();
      } else {
        var hablaAbre = decirT > 0 ? (Math.sin(vi * 11) * 0.5 + 0.5) * r * 0.13 : 0;
        c.fillStyle = "#8a3b46";
        c.beginPath(); c.ellipse(cx, by, r * 0.27, r * 0.1 + hablaAbre, 0, 0, Math.PI); c.fill();
        c.fillStyle = "#ffffff"; c.fillRect(cx - r * 0.2, by - 1, r * 0.4, r * 0.09);
      }
      return { x: cx, y: cy + rebote };
    }

    /* ---------- panza con las 6 bacterias y sus carteles ---------- */
    function dibPanza() {
      var salto = 1 + Math.sin(Math.min(1, panzaSalto) * Math.PI) * 0.07;
      var r = panza.r * salto;
      var agitado = chatarras > 0 && (expresion === "dolor" || expresion === "asco");
      var px = panza.x + (agitado ? Math.sin(vi * 24) * 1.6 : 0), py = panza.y;
      c.fillStyle = "rgba(90,40,60,.22)";
      c.beginPath(); c.ellipse(px, py + r + 8, r * 0.9, 8, 0, 0, 7); c.fill();
      var g = c.createRadialGradient(px - r * 0.3, py - r * 0.35, r * 0.2, px, py, r);
      g.addColorStop(0, "#fff3e0"); g.addColorStop(0.7, "#ffd9c2"); g.addColorStop(1, "#ffbfa3");
      c.fillStyle = g; c.strokeStyle = "#d98d5f"; c.lineWidth = 3;
      c.beginPath(); c.arc(px, py, r, 0, 7); c.fill(); c.stroke();
      c.save();
      c.beginPath(); c.arc(px, py, r - 3, 0, 7); c.clip();
      // burbujitas de la pancita
      burbujas.forEach(function (b) {
        c.fillStyle = "rgba(255,255,255,.65)"; c.strokeStyle = "rgba(217,141,95,.7)"; c.lineWidth = 1.2;
        c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke();
      });
      bs.forEach(function (b, i) { dibBacteria(b, i); });
      c.restore();
      // ombligo y brillo
      c.fillStyle = "rgba(217,141,95,.8)";
      c.beginPath(); c.ellipse(px, py + r * 0.55, 3.4, 4.6, 0, 0, 7); c.fill();
      c.fillStyle = "rgba(255,255,255,.5)";
      c.beginPath(); c.ellipse(px - r * 0.42, py - r * 0.5, r * 0.3, r * 0.14, -0.6, 0, 7); c.fill();
      // carteles de las bacterias, en banderitas alrededor de la panza
      bs.forEach(function (b, i) {
        var a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        var lx = px + Math.cos(a) * (r + 30), ly = py + Math.sin(a) * (r + 10);
        lx = Math.max(36, Math.min(W - 36, lx)); ly = Math.max(36, Math.min(H - 88, ly));
        c.strokeStyle = b.osc; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(px + Math.cos(a) * r * 0.8, py + Math.sin(a) * r * 0.8); c.lineTo(lx, ly); c.stroke();
        if (N.panel) N.panel(lx - 32, ly - 14, 64, 28, b.animo === "fiesta" ? "verde" : b.animo === "calma" ? "papel" : "oro");
        T(b.n, lx, ly - 6, { t: 9.5, c: b.animo === "calma" ? "#8a2c66" : "#ffffff", b: b.animo === "calma" ? undefined : "#2a4028" });
        T(b.cartel, lx, ly + 6, { t: 8.5, c: b.animo === "calma" ? "#3a4a3a" : "#ffffff", b: b.animo === "calma" ? undefined : "#2a4028" });
      });
    }
    function dibBacteria(b, i) {
      var r = b.r * (b.animo === "fiesta" ? 1.18 + Math.sin(vi * 10 + i) * 0.1 : 1);
      var giro = Math.sin(vi * 2 + b.semilla) * 0.35 + (b.animo === "mareada" ? Math.sin(vi * 7 + i) * 0.5 : 0);
      c.save(); c.translate(b.x, b.y); c.rotate(giro);
      // pelitos
      c.strokeStyle = b.osc; c.lineWidth = 2; c.lineCap = "round";
      for (var p = 0; p < 8; p++) {
        var a = p / 8 * Math.PI * 2 + Math.sin(vi * 4 + i + p) * 0.16;
        c.beginPath();
        c.moveTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
        c.lineTo(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32);
        c.stroke();
      }
      var g = c.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.2, 0, 0, r);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.35, b.col); g.addColorStop(1, b.osc);
      c.fillStyle = g; c.strokeStyle = b.osc; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, 0, r * 1.08, r * 0.92, 0, 0, 7); c.fill(); c.stroke();
      // carita
      var parp = (vi + i * 0.7) % 3.1 < 0.11;
      [-1, 1].forEach(function (lado) {
        var ex = lado * r * 0.34, ey = -r * 0.14;
        if (b.animo === "mareada") {
          c.strokeStyle = "#33241c"; c.lineWidth = 1.8;
          c.beginPath(); c.arc(ex, ey, r * 0.17, vi * 6 + i, vi * 6 + i + 4.4); c.stroke();
        } else if (parp || b.animo === "fiesta") {
          c.strokeStyle = "#33241c"; c.lineWidth = 2; c.lineCap = "round";
          c.beginPath(); c.moveTo(ex - r * 0.15, ey + r * 0.05); c.quadraticCurveTo(ex, ey - r * 0.14, ex + r * 0.15, ey + r * 0.05); c.stroke();
        } else {
          c.fillStyle = "#fff"; c.beginPath(); c.arc(ex, ey, r * 0.2, 0, 7); c.fill();
          c.fillStyle = "#33241c"; c.beginPath(); c.arc(ex, ey + r * 0.04, r * 0.11, 0, 7); c.fill();
        }
      });
      c.strokeStyle = "#33241c"; c.lineWidth = 1.9; c.lineCap = "round";
      c.beginPath();
      if (b.animo === "fiesta" || b.animo === "calma") c.arc(0, r * 0.18, r * 0.3, 0.25, Math.PI - 0.25);
      else if (b.animo === "asustada") { c.fillStyle = "#33241c"; c.beginPath(); c.arc(0, r * 0.34, r * 0.15, 0, 7); c.fill(); }
      else c.arc(0, r * 0.62, r * 0.26, Math.PI + 0.5, -0.5);
      c.stroke();
      c.fillStyle = "rgba(255,140,160,.7)";
      c.beginPath(); c.ellipse(-r * 0.58, r * 0.24, r * 0.18, r * 0.12, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(r * 0.58, r * 0.24, r * 0.18, r * 0.12, 0, 0, 7); c.fill();
      c.restore();
    }

    /* ---------- tarjetas, misión y bocadillo ---------- */
    function dibCartas() {
      cartas.forEach(function (ct, i) {
        var esSel = fase === "juega" && i === sel && !ct.usada;
        var flota = Math.sin(vi * 2.6 + ct.rebote) * 2;
        var x = ct.x, y = ct.y + flota, w = ct.w, h = ct.h;
        if (arrastre && arrastre.carta === ct) { x = arrastre.x; y = arrastre.y; }
        c.save(); c.translate(x, y); c.rotate(arrastre && arrastre.carta === ct ? arrastre.giro : Math.sin(vi * 1.8 + i) * 0.03);
        c.fillStyle = "rgba(60,30,20,.25)";
        c.beginPath(); c.roundRect(-w / 2 + 2, -h / 2 + 4, w, h, 9); c.fill();
        var g = c.createLinearGradient(0, -h / 2, 0, h / 2);
        if (ct.usada) { g.addColorStop(0, "#e8e4da"); g.addColorStop(1, "#cfc9ba"); }
        else if (ct.chatarra) { g.addColorStop(0, "#ffe3ec"); g.addColorStop(1, "#ffc2d4"); }
        else { g.addColorStop(0, "#eaffea"); g.addColorStop(1, "#b8f0c0"); }
        c.fillStyle = g;
        c.strokeStyle = esSel ? "#ffb703" : ct.chatarra ? "#e56b93" : "#43a566";
        c.lineWidth = esSel ? 4 : 2.4;
        c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 9); c.fill(); c.stroke();
        c.globalAlpha = ct.usada ? 0.35 : 1;
        dibAlimento(ct.k, 0, -7, 0.92, 0);
        c.globalAlpha = 1;
        if (ct.usada) T("✓", 0, -4, { t: 24, c: "#2f8f58", b: "#ffffff" });
        c.restore();
        T(NOMBRES[ct.k], x, y + h / 2 - 8, { t: 9, c: "#3a4a3a", b: "rgba(255,255,255,.8)", an: w + 8 });
      });
    }
    function dibMision() {
      // letrero de la misión en equipo + 3 casillas + contador 0/3
      if (N.panel) N.panel(8, 26, ho ? 168 : 172, 40, "papel");
      T("Misión en equipo", ho ? 92 : 94, 38, { t: 11.5, c: "#8a2c66" });
      for (var i = 0; i < MAX_ALIMENTOS; i++) {
        var sx = (ho ? 44 : 44) + i * 42, sy = 56;
        c.fillStyle = i < elegidos ? "#fff3d6" : "rgba(255,255,255,.55)";
        c.strokeStyle = i < elegidos ? "#e0a81f" : "#b9a888"; c.lineWidth = 2;
        c.beginPath(); c.arc(sx, sy, 15, 0, 7); c.fill(); c.stroke();
        if (i < elegidas.length) dibAlimento(elegidas[i], sx, sy, 0.62, 0);
        else T("?", sx, sy, { t: 12, c: "#b9a888" });
      }
      if (N.panel) N.panel(W - 74, 26, 66, 40, bloqueado ? "oro" : "verde");
      T(elegidos + "/" + MAX_ALIMENTOS, W - 41, 47, { t: 17, c: "#ffffff", b: "#2a4028" });
      // avisos de la pancita
      if (chatarras > 0) {
        var avisos = ["", "🔔 ruido", "🔔 ruido · 🤕 dolor", "🔔 ruido · 🤕 dolor · 🤢 ¡uf!"];
        T(avisos[chatarras], W - 41, 78, { t: 9.5, c: "#8a4b2a", b: "rgba(255,248,230,.9)" });
      }
    }
    function dibBocadillo() {
      if (decirT <= 0) return;
      var an = ho ? 196 : 168;
      var bx = ho ? Math.min(W - an / 2 - 8, kx + cabeza.r + an / 2 + 16) : W / 2;
      var by = ho ? cabeza.y + 10 : cabeza.y - cabeza.r - 26;
      if (N.dice) N.dice(decir, bx, by + 34, an, { t: 11 });
    }

    return {
      estado: function () {
        return { personaje: personaje, elegidos: elegidos, maxAlimentos: MAX_ALIMENTOS,
          buenos: buenos, chatarras: chatarras, bloqueado: bloqueado, fase: fase, sel: sel,
          dentroPanza: panza.dentroPanza, expresion: expresion,
          conclusion: conclusion ? conclusion.titulo : null,
          bacterias: bs.map(function (b) { return { n: b.n, x: b.x, y: b.y, cartel: b.cartel, on: b.on, animo: b.animo }; }),
          cartas: cartas.map(function (ct) { return { k: ct.k, chatarra: ct.chatarra, usada: ct.usada }; }) };
      },
      elegirPersonaje: elegirPersonaje,
      lanzar: function () { if (cartas[sel]) darDeComer(cartas[sel], cartas[sel].x, cartas[sel].y); },
      act: function (dt) {
        vi += dt; faseT += dt;
        if (decirT > 0) decirT -= dt;
        panzaSalto = Math.max(0, panzaSalto - dt * 1.7);
        // física de bacterias dentro de la panza: flotan, rebotan en la pared
        bs.forEach(function (b) {
          b.vx += Math.sin(vi * 1.7 + b.semilla) * 16 * dt;
          b.vy += Math.cos(vi * 1.4 + b.semilla * 2) * 13 * dt + (b.animo === "fiesta" ? 60 * dt : 0);
          b.vx *= 0.985; b.vy *= 0.985;
          b.x += b.vx * dt; b.y += b.vy * dt;
          var dx = b.x - panza.x, dy = b.y - panza.y, d = Math.hypot(dx, dy), max = panza.r - b.r - 6;
          if (d > max && d > 0) {
            b.x = panza.x + dx / d * max; b.y = panza.y + dy / d * max;
            var vn = (b.vx * dx + b.vy * dy) / d;
            b.vx -= 1.7 * vn * dx / d; b.vy -= 1.7 * vn * dy / d;
          }
        });
        burbujas = burbujas.filter(function (b) { b.y -= b.v * dt; b.x += Math.sin(vi * 6 + b.r) * 6 * dt; return b.y > panza.y - panza.r + 8; });
        if (arrastre) arrastre.giro += ((Math.max(-0.4, Math.min(0.4, arrastre.vx * 0.0016))) - arrastre.giro) * Math.min(1, dt * 10);

        if (fase === "vuela" && vuelo) {
          var u = Math.min(1, faseT / 0.55), e = u * u * (3 - 2 * u);
          vuelo.x = vuelo.x0 + (boca.x - vuelo.x0) * e;
          vuelo.y = vuelo.y0 + (boca.y - vuelo.y0) * e - Math.sin(u * Math.PI) * 46;
          vuelo.giro = u * 5;
          if (u >= 1) { fase = "come"; faseT = 0; expresion = "come"; if (N.son) N.son("toma"); }
        } else if (fase === "come") {
          if (faseT > 0.95) { fase = "traga"; faseT = 0; bulto = { y: boca.y + 8 }; expresion = "feliz"; }
        } else if (fase === "traga" && bulto) {
          bulto.y += dt * 130;
          if (bulto.y >= panza.y - 6) {
            bulto = null; fase = "reacciona"; faseT = 0;
            registrarBocado(vuelo.chatarra);
          }
        } else if (fase === "reacciona") {
          if (faseT > 2.1) {
            vuelo = null;
            if (elegidos >= MAX_ALIMENTOS) cerrarMision();
            else { fase = "juega"; expresion = "feliz"; habla("Van " + elegidos + " de 3. ¿Cuál sigue, equipo?", 2.6); }
          }
        } else if (fase === "fin") {
          if (faseT > 1.2 && !finDicho && N.fin && conclusion) {
            finDicho = true;
            N.fin(conclusion.e, conclusion.titulo, conclusion.texto);
          }
          if (Math.random() < dt * 2 && N.chispa) N.chispa(W * (0.15 + Math.random() * 0.7), H * 0.35, 10, { v: 80 });
        }
      },
      dib: function () {
        dibFondo();
        if (!personaje) {
          T("Pancita Viva", W / 2, ho ? 40 : H * 0.1, { t: 24, c: "#1d6a4b", b: "#ffffff" });
          T("Misión en equipo: ¿con quién jugamos?", W / 2, ho ? 66 : H * 0.1 + 28, { t: 13, c: "#8a2c66", b: "#ffffff" });
          var sy = ho ? H * 0.52 : H * 0.42, ss = ho ? 0.82 : 0.95;
          dibNino(W * 0.3, sy, ss, "nino", "feliz",
            { x: W * 0.3 - cabeza.r * 1.5, y: sy + cabeza.r * 0.4 + Math.sin(vi * 4) * 6 },
            { x: W * 0.3 + cabeza.r * 1.5, y: sy + cabeza.r * 0.4 - Math.sin(vi * 4) * 6 }, null);
          dibNino(W * 0.7, sy, ss, "nina", "feliz",
            { x: W * 0.7 - cabeza.r * 1.5, y: sy + cabeza.r * 0.4 - Math.sin(vi * 4 + 2) * 6 },
            { x: W * 0.7 + cabeza.r * 1.5, y: sy + cabeza.r * 0.4 + Math.sin(vi * 4 + 2) * 6 }, null);
          if (N.boton) {
            N.boton("pickBoy", "👦 Niño", W * 0.3, H - 34, 104, 34, { m: "azul", t: 14, f: function () { elegirPersonaje("nino"); } });
            N.boton("pickGirl", "👧 Niña", W * 0.7, H - 34, 104, 34, { m: "rosa", t: 14, f: function () { elegirPersonaje("nina"); } });
          }
          S(N.P.nutria({ fase: Math.round(vi * 3 % 6.28), bd: 4.9, bi: 2.1, ojos: "fel", boca: 1 }), W / 2, H - 30, { pie: true, sx: 0.85 });
          return;
        }

        // manos según lo que pasa: agarrar, comer, agarrarse la panza, taparse la boca
        var manoIzq = null, manoDer = null;
        if (arrastre) manoDer = { x: arrastre.x, y: arrastre.y + 16 };
        else if (fase === "vuela" && vuelo) manoDer = { x: vuelo.x, y: vuelo.y + 14 };
        else if (fase === "come") { manoDer = { x: boca.x + 16, y: boca.y + 12 }; manoIzq = { x: kx - cabeza.r * 1.5, y: panza.y - 6 }; }
        else if (expresion === "dolor") { manoIzq = { x: panza.x - panza.r * 0.55, y: panza.y + 8 }; manoDer = { x: panza.x + panza.r * 0.55, y: panza.y + 8 }; }
        else if (expresion === "asco") { manoDer = { x: boca.x + 8, y: boca.y + 6 }; manoIzq = { x: panza.x - panza.r * 0.6, y: panza.y + 10 }; }
        else if (fase === "fin") {
          manoIzq = { x: kx - cabeza.r * 1.7, y: cabeza.y - cabeza.r * 0.7 + Math.sin(vi * 7) * 7 };
          manoDer = { x: kx + cabeza.r * 1.7, y: cabeza.y - cabeza.r * 0.7 - Math.sin(vi * 7) * 7 };
        }
        var mirada = arrastre ? { x: arrastre.x, y: arrastre.y } : vuelo ? { x: vuelo.x, y: vuelo.y } : cartas[sel] ? { x: cartas[sel].x, y: cartas[sel].y } : null;
        dibNino(kx, cabeza.y, 1, personaje, expresion, manoIzq, manoDer, mirada);
        dibPanza();
        // bocado bajando por la garganta
        if (bulto) {
          c.fillStyle = vuelo && vuelo.chatarra ? "#e5a0b8" : "#a8d88a";
          c.strokeStyle = "rgba(90,60,40,.5)"; c.lineWidth = 1.6;
          c.beginPath(); c.arc(kx, bulto.y, 8, 0, 7); c.fill(); c.stroke();
        }
        if (vuelo && (fase === "vuela" || fase === "come")) {
          var esc2 = fase === "come" ? Math.max(0.25, 1 - faseT * 0.8) : 1;
          dibAlimento(vuelo.k, fase === "come" ? boca.x : vuelo.x, fase === "come" ? boca.y + 4 : vuelo.y, esc2, vuelo.giro);
        }
        // nutria compañera que anima al equipo
        var nx = ho ? W - 42 : 34, ny = ho ? H - 66 : H - 132;
        S(N.P.nutria({ fase: Math.round(vi * 3 % 6.28), bd: fase === "fin" ? 5.2 : 4.6, bi: 2.1, ojos: expresion === "asco" ? "cie" : "fel", boca: 1 }),
          nx, ny + Math.abs(Math.sin(vi * 4)) * -4, { pie: true, sx: 0.95 });
        dibMision();
        dibBocadillo();
        dibCartas();
        if (fase === "juega" && !bloqueado && !ho) {
          T("Toca una tarjeta o arrástrala a la boca", W / 2, 24, { t: 10.5, c: "#5a4a3a", b: "rgba(255,248,230,.9)" });
        }
        if (fase === "fin" && conclusion) {
          var an = Math.min(W - 30, 330), px2 = W / 2 - an / 2, py2 = ho ? 84 : H * 0.3;
          if (N.panel) N.panel(px2, py2, an, 92, "papel");
          T("⭐".repeat(conclusion.e) + "  " + conclusion.titulo, W / 2, py2 + 22, { t: 15, c: "#8a2c66", an: an - 18 });
          T(conclusion.texto, W / 2, py2 + 54, { t: 10.5, c: "#3a4a3a", an: an - 24 });
          if (N.boton) N.boton("otra", "↻ Jugar otra vez en equipo", W / 2, py2 + 112, 190, 30, { m: "verde", t: 12.5, f: reiniciar });
        }
      },
      baja: function (x, y) {
        if (!personaje) { elegirPersonaje(x < W / 2 ? "nino" : "nina"); return; }
        if (fase !== "juega" || bloqueado) return;
        for (var i = cartas.length - 1; i >= 0; i--) {
          var ct = cartas[i];
          if (!ct.usada && Math.abs(x - ct.x) <= ct.w / 2 + 4 && Math.abs(y - ct.y) <= ct.h / 2 + 6) {
            sel = i;
            arrastre = { carta: ct, x: ct.x, y: ct.y, x0: x, y0: y, vx: 0, giro: 0, t: vi };
            if (N.son) N.son("pop");
            return;
          }
        }
      },
      mueve: function (x, y) {
        if (!arrastre) return;
        arrastre.vx = (x - arrastre.x) * 8;
        arrastre.x = x; arrastre.y = y;
      },
      sube: function (x, y) {
        if (!arrastre) return;
        var ct = arrastre.carta;
        var cercaBoca = Math.hypot(x - boca.x, y - boca.y) < 78;
        var toque = Math.hypot(x - arrastre.x0, y - arrastre.y0) < 10;
        var desdeX = arrastre.x, desdeY = arrastre.y;
        arrastre = null;
        if (cercaBoca || toque) darDeComer(ct, desdeX, desdeY);
        else if (N.son) N.son("casi");
      },
      tecla: function (k) {
        if (!personaje) {
          if (k === "izq" || k === "ok") elegirPersonaje("nino");
          else if (k === "der") elegirPersonaje("nina");
          return;
        }
        if (fase === "fin") { if (k === "ok") reiniciar(); return; }
        if (fase !== "juega") return;
        if (k === "izq" || k === "der") {
          var paso = k === "izq" ? -1 : 1;
          for (var n = 0; n < cartas.length; n++) {
            sel = (sel + paso + cartas.length) % cartas.length;
            if (!cartas[sel].usada) break;
          }
          if (N.son) N.son("pop");
        } else if (k === "ok" && cartas[sel]) darDeComer(cartas[sel], cartas[sel].x, cartas[sel].y);
      },
      bot: function () {
        if (!personaje) { elegirPersonaje("nina"); return; }
        if (fase === "juega") {
          var buena = cartas.filter(function (ct) { return !ct.usada && !ct.chatarra; })[0] || cartas.filter(function (ct) { return !ct.usada; })[0];
          if (buena) darDeComer(buena, buena.x, buena.y);
        }
      }
    };
  }
});
