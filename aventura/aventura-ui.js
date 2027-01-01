/* aventura-ui.js — Motor de movimiento real y UI visible de «El Río de la Nutria».
   Compatible con navegador y Node.js (para pruebas automáticas del harness). */
(function (root) {
  "use strict";

  var WORLD_W = 480;
  var WORLD_H = 270;
  var BASE_GROUND_Y = 186;
  var MOVE_SPEED = 148;
  var JUMP_VEL = -230;
  var GRAVITY = 560;

  var GAMES_LIST = [
    { id: "cocina", name: "Cocina", em: "🍳" },
    { id: "semaforo", name: "Semáforo", em: "🚦" },
    { id: "dia", name: "Mi día", em: "☀️" },
    { id: "detective", name: "Detective", em: "🔎" },
    { id: "pancita", name: "Pancita", em: "🫃" },
    { id: "bacterias", name: "Bacterias", em: "🦠" },
    { id: "tianguis", name: "Tianguis", em: "🧺" },
    { id: "baile", name: "Baile", em: "💃" },
    { id: "escondidas", name: "Escondidas", em: "🙈" },
    { id: "torneo", name: "Torneo", em: "🏆" },
    { id: "rio", name: "Río", em: "🌊" },
    { id: "chef", name: "Chef", em: "👩‍🍳" }
  ];

  function createState() {
    return {
      mode: "title", // "title" | "playing" | "paused"
      x: 110,
      y: BASE_GROUND_Y,
      vy: 0,
      onGround: true,
      facing: 1, // 1 derecha, -1 izquierda
      vx: 0,
      friction: 0.84,
      speed: MOVE_SPEED,
      time: 0,
      walkPhase: 0,
      bobY: 0,
      score: 0,
      items: [
        { x: 205, y: 172, em: "🍎", got: false },
        { x: 295, y: 158, em: "🥕", got: false },
        { x: 385, y: 170, em: "🍌", got: false },
        { x: 430, y: 145, em: "🥦", got: false }
      ],
      input: { left: false, right: false, up: false, down: false, jump: false }
    };
  }

  function stepState(st, dt) {
    if (!st || st.mode === "paused") return st;
    var safeDt = Math.max(0, Math.min(0.05, Number(dt) || 0.016));
    st.time += safeDt;

    // Animación idle SIEMPRE viva aunque nadie toque controles
    st.bobY = Math.sin(st.time * 4.2) * 3.5;

    if (st.mode !== "playing") return st;

    var dx = 0;
    var dy = 0;
    if (st.input.left) { dx -= 1; st.facing = -1; }
    if (st.input.right) { dx += 1; st.facing = 1; }
    if (st.input.up) dy -= 1;
    if (st.input.down) dy += 1;

    if (dx !== 0) {
      st.vx = dx * st.speed;
      st.walkPhase += safeDt * 12;
    } else {
      st.vx *= Math.pow(st.friction, safeDt * 60);
      if (Math.abs(st.vx) < 1) st.vx = 0;
      if (dy !== 0) st.walkPhase += safeDt * 9;
    }
    st.x += st.vx * safeDt;

    if (st.input.jump && st.onGround) {
      st.vy = JUMP_VEL;
      st.onGround = false;
      st.input.jump = false;
    }

    if (!st.onGround) {
      st.vy += GRAVITY * safeDt;
      st.y += st.vy * safeDt;
      if (st.y >= BASE_GROUND_Y) {
        st.y = BASE_GROUND_Y;
        st.vy = 0;
        st.onGround = true;
      }
    } else if (dy !== 0) {
      st.y += dy * (st.speed * 0.55) * safeDt;
      st.y = Math.max(138, Math.min(226, st.y));
    }

    st.x = Math.max(30, Math.min(WORLD_W - 30, st.x));

    // Recoger frutas del río
    for (var i = 0; i < st.items.length; i++) {
      var it = st.items[i];
      if (!it.got && Math.hypot(st.x - it.x, (st.y - 12) - it.y) < 30) {
        it.got = true;
        st.score += 1;
      }
    }
    if (st.items.every(function (it) { return it.got; })) {
      for (var j = 0; j < st.items.length; j++) {
        st.items[j].got = false;
      }
    }
    return st;
  }

  var api = {
    WORLD_W: WORLD_W,
    WORLD_H: WORLD_H,
    GAMES_LIST: GAMES_LIST,
    createState: createState,
    stepState: stepState
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.AventuraMotor = api;

  // ---------- Parte navegador ----------
  if (typeof document === "undefined" || typeof window === "undefined") return;

  function bootUI() {
    var cv = document.getElementById("lienzo");
    var ctx = cv && cv.getContext ? cv.getContext("2d") : null;
    var overlay = document.getElementById("avStartOverlay");
    var btnPlay = document.getElementById("btnJugar");
    var btnPause = document.getElementById("btnPausa");
    var btnReset = document.getElementById("btnReiniciar");
    var btnLeft = document.getElementById("btnIzq");
    var btnRight = document.getElementById("btnDer");
    var btnUp = document.getElementById("btnArr");
    var btnDown = document.getElementById("btnAba");
    var btnJump = document.getElementById("btnSaltar");
    var hudScore = document.getElementById("hudFrutas");
    var hudStatus = document.getElementById("hudEstado");
    var errBox = document.getElementById("avErrorBox");
    var gamesShelf = document.getElementById("avGamesShelf");

    if (!cv || !ctx) return;

    var state = createState();
    var lastTime = 0;
    var rafId = null;

    function showError(msg) {
      if (!errBox) return;
      errBox.textContent = "Aviso: " + msg + " Puedes reintentar o volver al inicio.";
      errBox.hidden = false;
    }

    function renderGamesShelf() {
      if (!gamesShelf) return;
      gamesShelf.innerHTML = GAMES_LIST.map(function (g) {
        return '<button class="av-game-chip" type="button" data-juego="' + g.id + '" aria-label="Abrir juego ' + g.name + '"><span>' + g.em + '</span>' + g.name + '</button>';
      }).join("");
      var chips = gamesShelf.querySelectorAll(".av-game-chip");
      for (var i = 0; i < chips.length; i++) {
        chips[i].addEventListener("click", function () {
          var jid = this.getAttribute("data-juego");
          if (window.NA && typeof window.NA.ficha === "function") {
            if (overlay) overlay.classList.add("hidden");
            state.mode = "paused";
            window.NA.ficha(jid);
          } else {
            location.search = "?juego=" + encodeURIComponent(jid);
          }
        });
      }
    }

    function drawOtter(x, y, facing, phase, bob, onGround) {
      ctx.save();
      ctx.translate(x, y + (onGround ? bob : 0));
      ctx.scale(facing, 1);

      // Sombra en el río
      ctx.fillStyle = "rgba(17, 74, 86, 0.28)";
      ctx.beginPath();
      ctx.ellipse(0, 14 - (onGround ? bob * 0.5 : 8), 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cola animada
      var tailWag = Math.sin(phase + state.time * 4) * 5;
      ctx.strokeStyle = "#7a5230";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-14, 4);
      ctx.quadraticCurveTo(-28, 2 + tailWag, -35, 8 + tailWag);
      ctx.stroke();

      // Patitas caminando/nadando
      var step = Math.sin(phase) * 5;
      ctx.fillStyle = "#6e4729";
      ctx.beginPath();
      ctx.ellipse(-6 + step, 10, 6, 4, 0, 0, Math.PI * 2);
      ctx.ellipse(8 - step, 10, 6, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cuerpo cálido
      ctx.fillStyle = "#9c6b43";
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 13, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pancita crema
      ctx.fillStyle = "#f2dec1";
      ctx.beginPath();
      ctx.ellipse(3, 3, 10, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cabeza
      ctx.fillStyle = "#9c6b43";
      ctx.beginPath();
      ctx.arc(13, -12, 12, 0, Math.PI * 2);
      ctx.fill();

      // Gorrito verde característico
      ctx.fillStyle = "#2b8a5a";
      ctx.beginPath();
      ctx.ellipse(12, -21, 10, 5, -0.1, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(10, -22, 12, 3);

      // Ojo y sonrisa
      ctx.fillStyle = "#1c1a17";
      ctx.beginPath();
      ctx.arc(17, -13, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(17.7, -13.8, 0.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4d2f18";
      ctx.beginPath();
      ctx.ellipse(23, -10, 2.6, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawScene() {
      // Cielo luminoso cálido
      var sky = ctx.createLinearGradient(0, 0, 0, 136);
      sky.addColorStop(0, "#cdeefd");
      sky.addColorStop(0.7, "#eefaf3");
      sky.addColorStop(1, "#fff6df");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, WORLD_W, 136);

      // Sol suave
      ctx.fillStyle = "rgba(255, 224, 125, 0.85)";
      ctx.beginPath();
      ctx.arc(410, 48, 24, 0, Math.PI * 2);
      ctx.fill();

      // Colinas suaves
      ctx.fillStyle = "#a3d6b4";
      ctx.beginPath();
      ctx.moveTo(0, 136);
      ctx.quadraticCurveTo(110, 82, 240, 120);
      ctx.quadraticCurveTo(370, 78, 480, 128);
      ctx.lineTo(480, 136);
      ctx.closePath();
      ctx.fill();

      // Orilla de pasto
      ctx.fillStyle = "#62b57f";
      ctx.fillRect(0, 128, WORLD_W, 16);

      // Río azul vivo con ondas animadas
      var river = ctx.createLinearGradient(0, 144, 0, WORLD_H);
      river.addColorStop(0, "#4fb8cc");
      river.addColorStop(1, "#1e7c96");
      ctx.fillStyle = river;
      ctx.fillRect(0, 144, WORLD_W, WORLD_H - 144);

      ctx.strokeStyle = "rgba(255,255,255,0.42)";
      ctx.lineWidth = 2;
      for (var w = 0; w < 7; w++) {
        var wx = ((w * 84 + state.time * 28) % (WORLD_W + 70)) - 35;
        var wy = 158 + (w % 3) * 32;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.quadraticCurveTo(wx + 16, wy - 4, wx + 32, wy);
        ctx.stroke();
      }

      // Frutas flotantes en el río
      ctx.font = "22px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (var i = 0; i < state.items.length; i++) {
        var it = state.items[i];
        if (!it.got) {
          var fy = it.y + Math.sin(state.time * 3 + i) * 3;
          ctx.fillText(it.em, it.x, fy);
        }
      }

      // Nutria animada
      drawOtter(state.x, state.y, state.facing, state.walkPhase, state.bobY, state.onGround);

      if (hudScore) hudScore.textContent = "Frutas: " + state.score;
      if (hudStatus) {
        hudStatus.textContent = state.mode === "playing"
          ? "Jugando"
          : (state.mode === "paused" ? "En pausa" : "Lista para jugar");
      }
    }

    function loop(now) {
      try {
        var dt = lastTime ? (now - lastTime) / 1000 : 0.016;
        lastTime = now;
        stepState(state, dt);
        drawScene();
      } catch (e) {
        showError(String(e));
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function startPlay() {
      state.mode = "playing";
      if (overlay) overlay.classList.add("hidden");
      if (btnPause) btnPause.textContent = "⏸ Pausa";
    }

    function togglePause() {
      if (state.mode === "title") return;
      state.mode = state.mode === "paused" ? "playing" : "paused";
      if (btnPause) btnPause.textContent = state.mode === "paused" ? "▶ Seguir" : "⏸ Pausa";
    }

    function resetGame() {
      state = createState();
      state.mode = "playing";
      if (overlay) overlay.classList.add("hidden");
      if (btnPause) btnPause.textContent = "⏸ Pausa";
    }

    if (btnPlay) btnPlay.addEventListener("click", startPlay);
    if (btnPause) btnPause.addEventListener("click", togglePause);
    if (btnReset) btnReset.addEventListener("click", resetGame);

    function bindHold(el, keyName) {
      if (!el) return;
      el.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        if (state.mode === "title") startPlay();
        state.input[keyName] = true;
      });
      function release() { state.input[keyName] = false; }
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);
      el.addEventListener("pointerleave", release);
    }
    bindHold(btnLeft, "left");
    bindHold(btnRight, "right");
    bindHold(btnUp, "up");
    bindHold(btnDown, "down");

    if (btnJump) {
      btnJump.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        if (state.mode === "title") startPlay();
        state.input.jump = true;
      });
    }

    window.addEventListener("keydown", function (e) {
      var k = e.key;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].indexOf(k) >= 0) {
        e.preventDefault();
      }
      if (k === "ArrowLeft" || k === "a" || k === "A") { if (state.mode === "title") startPlay(); state.input.left = true; }
      if (k === "ArrowRight" || k === "d" || k === "D") { if (state.mode === "title") startPlay(); state.input.right = true; }
      if (k === "ArrowUp" || k === "w" || k === "W") { if (state.mode === "title") startPlay(); state.input.up = true; }
      if (k === "ArrowDown" || k === "s" || k === "S") { if (state.mode === "title") startPlay(); state.input.down = true; }
      if (k === " ") {
        if (state.mode === "title") startPlay();
        else state.input.jump = true;
      }
    });

    window.addEventListener("keyup", function (e) {
      var k = e.key;
      if (k === "ArrowLeft" || k === "a" || k === "A") state.input.left = false;
      if (k === "ArrowRight" || k === "d" || k === "D") state.input.right = false;
      if (k === "ArrowUp" || k === "w" || k === "W") state.input.up = false;
      if (k === "ArrowDown" || k === "s" || k === "S") state.input.down = false;
    });

    window.addEventListener("error", function (ev) {
      showError(ev && ev.message ? ev.message : "ocurrió un detalle al cargar");
    });

    renderGamesShelf();
    window.AV_STATE = function () { return state; };
    drawScene();
    rafId = window.requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootUI);
  } else {
    bootUI();
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
