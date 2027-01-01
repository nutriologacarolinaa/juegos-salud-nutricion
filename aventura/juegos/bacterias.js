/* Pancita Viva (bacterias.js) — Resortera con gravedad/rebote + reglas estrictas de microbiota:
   - Selector niño o niña al inicio (sin nombre prohibido).
   - Las 6 bacterias (Fibra, Brillo, Fuerza, Risa, Calma, Chispa) SIEMPRE dentro de la panza con carteles.
   - Límite estricto de 3 alimentos por partida (0/3 -> 3/3) con bloqueo al llegar a 3. */
var MAX_ALIMENTOS = 3;
JUEGO({
  id: "bacterias",
  nombre: "Pancita Viva",
  lema: "Elige niño o niña y despierta las 6 bacterias dentro de la panza con 3 alimentos.",
  icono: "frijoles",
  mus: "panza",
  cielo: "#dff7ea #b8ebd1 #8ad8b7 #5db998",
  como: [
    "Elige primero niño o niña para comenzar.",
    "Lanza o toca hasta 3 alimentos (0/3 → 3/3) hacia la panza.",
    "Las 6 bacterias viven siempre dentro de la panza y muestran su cartel."
  ],
  demo: function (N, x, y, an) {
    var t = N.t % 2.4, u = Math.min(1, t / 1.3);
    N.S("manzana", x - an * 0.25 + an * 0.45 * u, y + 14 - Math.sin(u * 3.14) * 28, { r: u * 4 });
  },
  crea: function (N) {
    var W = N.W, H = N.H, c = N.c, S = N.S, T = N.T;
    var BACS = [
      { id: 0, n: "Fibra", col: "#6ad686", cartel: "¡Fibra!" },
      { id: 1, n: "Brillo", col: "#ff8fab", cartel: "¡Brillo!" },
      { id: 2, n: "Fuerza", col: "#ffd166", cartel: "¡Fuerza!" },
      { id: 3, n: "Risa", col: "#74c0fc", cartel: "¡Risa!" },
      { id: 4, n: "Calma", col: "#b197fc", cartel: "¡Calma!" },
      { id: 5, n: "Chispa", col: "#ffa94d", cartel: "¡Chispa!" }
    ];
    var FOODS = ["manzana", "brocoli", "platano", "zanahoria", "frijoles", "avena"];
    var ox = W * 0.5, oy = H - 56;
    var panza = { x: W * 0.5, y: H * 0.44, r: Math.min(W, H) * 0.23, dentroPanza: true };
    var G = 310;
    var personaje = null; // "nino" | "nina"
    var elegidos = 0;
    var bloqueado = false;
    var vu = null;
    var ang = -1.57;
    var vi = 0;
    var msg = "Elige niño o niña para empezar.";
    var fin = 0;
    var foodIdx = 0;

    // 6 bacterias SIEMPRE colocadas dentro del círculo de la panza
    var bs = BACS.map(function (b, i) {
      var a = (i / 6) * Math.PI * 2;
      return {
        n: b.n, col: b.col, cartel: b.cartel,
        x: panza.x + Math.cos(a) * (panza.r * 0.48),
        y: panza.y + Math.sin(a) * (panza.r * 0.42),
        on: false, pulse: 0
      };
    });

    function elegirPersonaje(tipo) {
      personaje = tipo === "nina" ? "nina" : "nino";
      msg = "Lanza 3 alimentos a la panza (" + elegidos + "/" + MAX_ALIMENTOS + ").";
      if (N.son) N.son("pop");
    }

    function lanzar(vx, vy) {
      if (!personaje || bloqueado || elegidos >= MAX_ALIMENTOS || vu) return;
      vu = { x: ox, y: oy, vx: vx, vy: vy, r: 0, food: FOODS[foodIdx % FOODS.length] };
      foodIdx++;
      if (N.son) N.son("lanza");
    }

    function registrarBocado() {
      if (elegidos >= MAX_ALIMENTOS) { bloqueado = true; return; }
      elegidos++;
      var despiertas = Math.min(bs.length, elegidos * 2);
      for (var i = 0; i < despiertas; i++) {
        bs[i].on = true;
        bs[i].pulse = 1;
        bs[i].cartel = "¡Qué rico!";
      }
      msg = "Elegidos: " + elegidos + "/" + MAX_ALIMENTOS;
      if (N.son) N.son("bien");
      if (N.chispa) N.chispa(panza.x, panza.y, 18, { c: ["#6ad686", "#ffd166", "#ff8fab"] });
      if (elegidos >= MAX_ALIMENTOS) {
        bloqueado = true;
        fin = 1.6;
        msg = "¡3/3 listo! Todas las bacterias celebran en la panza.";
      }
    }

    return {
      estado: function () {
        return {
          personaje: personaje,
          elegidos: elegidos,
          maxAlimentos: MAX_ALIMENTOS,
          bloqueado: bloqueado,
          dentroPanza: panza.dentroPanza,
          bacterias: bs.map(function (b) { return { n: b.n, x: b.x, y: b.y, cartel: b.cartel, on: b.on }; }),
          gravedad: G,
          enVuelo: !!vu
        };
      },
      elegirPersonaje: elegirPersonaje,
      lanzar: lanzar,
      act: function (dt) {
        vi += dt;
        if (fin > 0) {
          fin -= dt;
          if (fin <= 0 && N.fin) {
            N.fin(3, "¡Fiesta en la pancita!", "Completaste 3/3 alimentos. Tus 6 bacterias están felices y listas para jugar.");
          }
          return;
        }
        for (var i = 0; i < bs.length; i++) {
          bs[i].pulse = Math.max(0, bs[i].pulse - dt);
        }
        if (!vu && N.K) {
          ang += ((N.K.der ? 1 : 0) - (N.K.izq ? 1 : 0)) * 1.4 * dt;
        }
        if (vu) {
          vu.x += vu.vx * dt;
          vu.y += vu.vy * dt;
          vu.vy += G * dt;
          vu.r += dt * 6;
          if (vu.x < 12 || vu.x > W - 12) { vu.vx *= -0.78; vu.x = Math.max(12, Math.min(W - 12, vu.x)); }
          if (Math.hypot(vu.x - panza.x, vu.y - panza.y) <= panza.r + 14) {
            vu = null;
            registrarBocado();
          } else if (vu.y > H + 20) {
            vu = null;
          }
        }
      },
      dib: function () {
        var g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#eefaf3");
        g.addColorStop(1, "#c8eed9");
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);

        // Selector visual Niño / Niña si no ha elegido
        if (!personaje) {
          T("¿Con quién quieres jugar?", W / 2, H * 0.28, { t: 13, c: "#16442f" });
          if (N.boton) {
            N.boton("pickBoy", "Niño", W * 0.34, H * 0.54, 72, 32, { m: "verde", f: function () { elegirPersonaje("nino"); } });
            N.boton("pickGirl", "Niña", W * 0.66, H * 0.54, 72, 32, { m: "rosa", f: function () { elegirPersonaje("nina"); } });
          }
          return;
        }

        // Personaje + círculo de panza SIEMPRE visible
        c.fillStyle = "#4fa876";
        c.beginPath();
        c.arc(panza.x, panza.y, panza.r + 10, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#eefaf3";
        c.strokeStyle = "#ffffff";
        c.lineWidth = 3;
        c.beginPath();
        c.arc(panza.x, panza.y, panza.r, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // 6 bacterias SIEMPRE dentro de la panza + carteles
        for (var i = 0; i < bs.length; i++) {
          var b = bs[i];
          var bob = Math.sin(vi * 3 + i) * 2.5;
          c.fillStyle = b.col;
          c.beginPath();
          c.arc(b.x, b.y + bob, 9 + b.pulse * 3, 0, Math.PI * 2);
          c.fill();
          T(b.n, b.x, b.y + bob + 11, { t: 6.5, c: "#133324" });
        }
        T(bs[0].cartel + " · " + bs[1].cartel, panza.x - panza.r - 28, panza.y, { t: 7.5, c: "#133324" });
        T(bs[2].cartel + " · " + bs[3].cartel, panza.x + panza.r + 28, panza.y, { t: 7.5, c: "#133324" });

        // Alimento en vuelo o listo en la resortera
        if (vu) S(vu.food, vu.x, vu.y, { r: vu.r });
        else if (!bloqueado) S(FOODS[foodIdx % FOODS.length], ox, oy, { sx: 0.95 });

        T(personaje === "nina" ? "Niña" : "Niño", 28, 16, { t: 9, c: "#14442e" });
        T(elegidos + "/" + MAX_ALIMENTOS, W - 26, 16, { t: 10, c: "#14442e" });
        T(msg, W / 2, H - 18, { t: 8.5, c: "#14442e", an: W - 24 });
      },
      baja: function (x, y) {
        if (!personaje) {
          if (x < W / 2) elegirPersonaje("nino"); else elegirPersonaje("nina");
          return;
        }
        if (!bloqueado && !vu) {
          var dx = panza.x - ox, dy = panza.y - oy;
          lanzar(dx * 1.4, dy * 2.2 - 120);
        }
      },
      tecla: function (k) {
        if (!personaje && (k === "izq" || k === "ok")) elegirPersonaje("nino");
        else if (!personaje && k === "der") elegirPersonaje("nina");
        else if (k === "ok" && !bloqueado && !vu) {
          lanzar(Math.cos(ang) * 260, Math.sin(ang) * 320);
        }
      }
    };
  }
});
