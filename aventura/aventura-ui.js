/* aventura-ui.js — Motor vivo, sin velo, escudo de teclado y lanzador in-page de los 12 juegos (v20270101d).
   Compatible con navegador y Node.js (para pruebas automáticas del harness). */
(function (root) {
  "use strict";

  var WORLD_W = 480;
  var WORLD_H = 270;
  var BASE_GROUND_Y = 188;
  var MOVE_SPEED = 148;
  var JUMP_VEL = -238;
  var GRAVITY = 560;
  var OTTER_SCALE = 1.45;
  var OVERLAY_VEIL_OPACITY = 0.20; // <= 0.25 obligatorio

  var GAMES_LIST = [
    { id: "cocina", name: "Cocina", em: "🍳", mision: "Atrapa en la canasta los alimentos del grupo que toca.", color: "#2d8f5d" },
    { id: "semaforo", name: "Semáforo", em: "🚦", mision: "Elige qué alimentos van seguido, a veces o de vez en cuando.", color: "#2e7d32" },
    { id: "dia", name: "Mi día", em: "☀️", mision: "Recoge hábitos saludables durante el amanecer, tarde y noche.", color: "#e09f1f" },
    { id: "detective", name: "Detective", em: "🔎", mision: "Usa la lupa para descubrir pistas y sellos en el mercado.", color: "#3d6b99" },
    { id: "pancita", name: "Pancita", em: "🫃", mision: "Escucha si es hambre de pancita o antojo de boquita.", color: "#7f5aa2" },
    { id: "bacterias", name: "Bacterias", em: "🦠", mision: "Elige niño o niña y alimenta a las 6 bacterias (máximo 3 alimentos).", color: "#1c8c5e" },
    { id: "tianguis", name: "Tianguis", em: "🧺", mision: "Arma una lonchera variada con colores del tianguis.", color: "#d16b2e" },
    { id: "baile", name: "Baile", em: "💃", mision: "Sigue el ritmo del barrio tocando en el momento justo.", color: "#b83684" },
    { id: "escondidas", name: "Escondidas", em: "🙈", mision: "Toca los escondites de la huerta para encontrar cada alimento.", color: "#3c9961" },
    { id: "torneo", name: "Torneo", em: "🏆", mision: "Salta a la rama correcta en el árbol preguntón.", color: "#2c7da0" },
    { id: "rio", name: "Río", em: "🌊", mision: "Guía la balsa por el río y junta frutas de colores.", color: "#1d7a99" },
    { id: "chef", name: "Chef", em: "👩‍🍳", mision: "Combina súper dúos ricos y nutritivos en la cocina.", color: "#c2553a" }
  ];

  var GAMES_BY_ID = {};
  for (var gi = 0; gi < GAMES_LIST.length; gi++) {
    GAMES_BY_ID[GAMES_LIST[gi].id] = GAMES_LIST[gi];
  }

  function createState() {
    return {
      mode: "title", // "title" | "playing" | "paused"
      activeGame: null,
      activeTitle: "El Río de la Nutria",
      activeMission: "Recoge frutas saludables nadando y saltando.",
      x: 112,
      y: BASE_GROUND_Y,
      vy: 0,
      onGround: true,
      facing: 1,
      vx: 0,
      friction: 0.84,
      speed: MOVE_SPEED,
      time: 0,
      walkPhase: 0,
      bobY: 0,
      score: 0,
      otterScale: OTTER_SCALE,
      items: [
        { x: 225, y: 174, em: "🍎", got: false },
        { x: 312, y: 158, em: "🥕", got: false },
        { x: 392, y: 170, em: "🍌", got: false },
        { x: 438, y: 146, em: "🥦", got: false }
      ],
      input: { left: false, right: false, up: false, down: false, jump: false }
    };
  }

  function stepState(st, dt) {
    if (!st || st.mode === "paused") return st;
    var safeDt = Math.max(0, Math.min(0.05, Number(dt) || 0.016));
    st.time += safeDt;

    // Animación idle SIEMPRE viva aunque nadie toque controles
    st.bobY = Math.sin(st.time * 4.5) * 4.0;

    if (st.mode !== "playing" || st.activeGame) return st;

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
      st.y = Math.max(142, Math.min(226, st.y));
    }

    st.x = Math.max(36, Math.min(WORLD_W - 36, st.x));

    for (var i = 0; i < st.items.length; i++) {
      var it = st.items[i];
      if (!it.got && Math.hypot(st.x - it.x, (st.y - 14) - it.y) < 34) {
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

  // Manejo puro de teclado (testeable en Node.js y usado en captura en navegador)
  function handleKeyEvent(st, key, isDown, preventFn, stopFn, blurFn) {
    var navKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "Spacebar"];
    var isNav = navKeys.indexOf(key) >= 0;
    if (isNav) {
      if (typeof preventFn === "function") preventFn();
      if (typeof stopFn === "function") stopFn();
      if (typeof blurFn === "function") blurFn();
    }
    if (!st) return { handled: isNav, jumped: false };
    var jumped = false;
    if (key === "ArrowLeft" || key === "a" || key === "A") {
      if (isDown && st.mode === "title") st.mode = "playing";
      st.input.left = !!isDown;
    } else if (key === "ArrowRight" || key === "d" || key === "D") {
      if (isDown && st.mode === "title") st.mode = "playing";
      st.input.right = !!isDown;
    } else if (key === "ArrowUp" || key === "w" || key === "W") {
      if (isDown && st.mode === "title") st.mode = "playing";
      st.input.up = !!isDown;
    } else if (key === "ArrowDown" || key === "s" || key === "S") {
      if (isDown && st.mode === "title") st.mode = "playing";
      st.input.down = !!isDown;
    } else if (key === " " || key === "Spacebar") {
      if (isDown) {
        if (st.mode === "title") st.mode = "playing";
        st.input.jump = true;
        stepState(st, 0.016);
        jumped = st.vy < 0;
      }
    }
    return { handled: isNav, jumped: jumped };
  }

  function openGameState(st, gameId) {
    var meta = GAMES_BY_ID[gameId];
    if (!meta) return false;
    st.activeGame = meta.id;
    st.activeTitle = meta.em + " " + meta.name;
    st.activeMission = meta.mision;
    st.mode = "playing";
    st.input.left = st.input.right = st.input.up = st.input.down = st.input.jump = false;
    return true;
  }

  function closeGameState(st) {
    st.activeGame = null;
    st.activeTitle = "El Río de la Nutria";
    st.activeMission = "Recoge frutas saludables nadando y saltando.";
    st.mode = "playing";
    return true;
  }

  var api = {
    WORLD_W: WORLD_W,
    WORLD_H: WORLD_H,
    OTTER_SCALE: OTTER_SCALE,
    OVERLAY_VEIL_OPACITY: OVERLAY_VEIL_OPACITY,
    GAMES_LIST: GAMES_LIST,
    GAMES_BY_ID: GAMES_BY_ID,
    createState: createState,
    stepState: stepState,
    handleKeyEvent: handleKeyEvent,
    openGameState: openGameState,
    closeGameState: closeGameState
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
    var errText = document.getElementById("avErrorText");
    var btnRetry = document.getElementById("btnReintentar");
    var gamesShelf = document.getElementById("avGamesShelf");
    var gameHeader = document.getElementById("avGameHeader");
    var gameTitleEl = document.getElementById("avGameTitle");
    var gameMissionEl = document.getElementById("avGameMission");
    var btnGameRetry = document.getElementById("btnGameRetry");
    var btnGameBack = document.getElementById("btnGameBack");
    var charBar = document.getElementById("avCharBar");
    var btnCharNino = document.getElementById("btnCharNino");
    var btnCharNina = document.getElementById("btnCharNina");

    if (!cv || !ctx) return;

    var state = createState();
    var lastTime = 0;
    var activeInst = null;
    var activeBridge = null;
    var lastFailedGame = null;
    var miniFinMsg = "";

    function blurActive() {
      try {
        if (document.activeElement && typeof document.activeElement.blur === "function") {
          var tag = (document.activeElement.tagName || "").toUpperCase();
          if (tag === "BUTTON" || tag === "A") {
            document.activeElement.blur();
          }
        }
      } catch (e) {}
    }

    function clearError() {
      lastFailedGame = null;
      if (errBox) errBox.hidden = true;
    }

    function showError(msg, retryGameId) {
      lastFailedGame = retryGameId || null;
      if (errText) errText.textContent = "Aviso: " + msg;
      if (errBox) errBox.hidden = false;
    }

    function findGameDef(gameId) {
      if (window.NA && Array.isArray(window.NA.J)) {
        for (var i = 0; i < window.NA.J.length; i++) {
          if (window.NA.J[i] && window.NA.J[i].id === gameId) return window.NA.J[i];
        }
      }
      if (window.REG_JUEGOS && window.REG_JUEGOS[gameId]) return window.REG_JUEGOS[gameId];
      return null;
    }

    function makeSafeCanvas(w, h) {
      var c = document.createElement("canvas");
      c.width = w || 32;
      c.height = h || 32;
      return c;
    }

    function makeBridge(gameId) {
      var fondoCache = {};
      var K = { izq: 0, der: 0, arr: 0, aba: 0, ok: 0 };
      var P = window.PINTA || {
        Pix: function () { return { p: function () {}, rect: function () {}, listo: function () { return makeSafeCanvas(24, 24); } }; },
        rampa: function (s) { return String(s || "").split(" "); },
        rr: function () { return ["#2d8f5d", "#4fb37c", "#8cd4aa", "#d2f5e1"]; },
        hex: function () { return [45, 143, 93]; },
        azar: function () { return function () { return 0.5; }; },
        h2: function () { return 0.5; },
        ruido: function () { return 0.5; },
        ANT: {}
      };
      function safeDraw(fn) {
        try { return fn(); } catch (e) { return makeSafeCanvas(24, 24); }
      }
      var bridge = {
        W: WORLD_W, H: WORLD_H, t: 0, facil: true, calma: false,
        c: ctx, P: P, K: K,
        S: function (img, x, y, w, h) {
          try {
            if (!img) return;
            if (typeof img === "object" && "naturalWidth" in img && img.naturalWidth === 0) return;
            if (w != null && h != null) ctx.drawImage(img, x, y, w, h);
            else ctx.drawImage(img, x, y);
          } catch (e) {}
        },
        T: function (txt, x, y, tam, col, al) {
          ctx.save();
          ctx.font = "800 " + Math.max(9, tam || 11) + "px system-ui,sans-serif";
          ctx.fillStyle = col || "#0f3d27";
          ctx.textAlign = al || "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(txt || ""), x, y);
          ctx.restore();
        },
        fondo: function (k, fn) {
          var key = gameId + ":" + k;
          if (!fondoCache[key]) fondoCache[key] = safeDraw(fn) || makeSafeCanvas(WORLD_W, WORLD_H);
          return fondoCache[key];
        },
        panel: function (x, y, w, h, col) {
          ctx.save();
          ctx.fillStyle = col || "rgba(255,255,255,0.92)";
          ctx.strokeStyle = "#18854f";
          ctx.lineWidth = 2;
          ctx.fillRect(x, y, w, h);
          ctx.strokeRect(x, y, w, h);
          ctx.restore();
        },
        boton: function (txt, x, y, w, h, col) {
          ctx.save();
          ctx.fillStyle = col || "#18854f";
          ctx.fillRect(x, y, w, h);
          ctx.fillStyle = "#ffffff";
          ctx.font = "800 12px system-ui,sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(txt || ""), x + w / 2, y + h / 2);
          ctx.restore();
        },
        luz: function () {}, agua: function () {}, noche: function () {},
        chispa: function (x, y, col) {
          ctx.save();
          ctx.fillStyle = col || "#ffcf33";
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        },
        flota: function (txt, x, y, col) { bridge.T(txt, x, y, 12, col || "#0f5c35", "center"); },
        tiembla: function () {},
        barra: function (x, y, w, h, pct, col) {
          ctx.save();
          ctx.fillStyle = "rgba(0,0,0,0.22)";
          ctx.fillRect(x, y, w, h);
          ctx.fillStyle = col || "#18854f";
          ctx.fillRect(x, y, Math.max(0, Math.min(1, pct || 0)) * w, h);
          ctx.restore();
        },
        dice: function (txt) { miniFinMsg = String(txt || ""); },
        son: function () {}, soplo: function () {}, voz: function () {},
        fin: function (ok, txt) {
          miniFinMsg = (ok ? "¡Muy bien! " : "¡Buen intento! ") + String(txt || "");
          if (hudStatus) hudStatus.textContent = miniFinMsg;
        },
        spr: function () { return makeSafeCanvas(24, 24); },
        est: function () {},
        mandoToca: function () { return false; },
        mandoDibuja: function () {}
      };
      return bridge;
    }

    function updateActiveChip(gameId) {
      if (!gamesShelf) return;
      var chips = gamesShelf.querySelectorAll(".av-game-chip");
      for (var i = 0; i < chips.length; i++) {
        var isMatch = gameId && chips[i].getAttribute("data-juego") === gameId;
        chips[i].classList.toggle("active", !!isMatch);
      }
    }

    function launchGame(gameId) {
      clearError();
      blurActive();
      miniFinMsg = "";
      var meta = GAMES_BY_ID[gameId];
      if (!meta) {
        showError("No se encontró el juego solicitado.", null);
        return;
      }
      openGameState(state, gameId);
      if (overlay) overlay.classList.add("hidden");
      if (gameHeader) gameHeader.hidden = false;
      if (gameTitleEl) gameTitleEl.textContent = meta.em + " " + meta.name;
      if (gameMissionEl) gameMissionEl.textContent = meta.mision;
      if (hudStatus) hudStatus.textContent = meta.name + " · Jugando";
      if (charBar) charBar.hidden = (gameId !== "bacterias");
      updateActiveChip(gameId);

      var def = findGameDef(gameId);
      if (!def || typeof def.crea !== "function") {
        activeInst = null;
        activeBridge = null;
        showError("El juego " + meta.name + " aún no terminó de cargar. Pulsa Reintentar.", gameId);
        return;
      }
      try {
        activeBridge = makeBridge(gameId);
        activeInst = def.crea(activeBridge);
        if (hudScore) hudScore.textContent = meta.name;
      } catch (e) {
        activeInst = null;
        activeBridge = null;
        showError("No pudimos iniciar " + meta.name + " (" + String(e.message || e) + ").", gameId);
      }
    }

    function backToAdventure() {
      clearError();
      blurActive();
      activeInst = null;
      activeBridge = null;
      miniFinMsg = "";
      closeGameState(state);
      if (gameHeader) gameHeader.hidden = true;
      if (charBar) charBar.hidden = true;
      if (overlay) overlay.classList.add("hidden");
      if (hudStatus) hudStatus.textContent = "Jugando · El Río de la Nutria";
      if (hudScore) hudScore.textContent = "Frutas: " + state.score;
      updateActiveChip(null);
    }

    function bindChips() {
      if (!gamesShelf) return;
      var chips = gamesShelf.querySelectorAll(".av-game-chip");
      for (var i = 0; i < chips.length; i++) {
        chips[i].addEventListener("click", function (ev) {
          ev.preventDefault();
          var jid = this.getAttribute("data-juego");
          this.blur();
          launchGame(jid);
        });
      }
    }

    function drawOtter(x, y, facing, phase, bob, onGround) {
      ctx.save();
      ctx.translate(x, y + (onGround ? bob : 0));
      ctx.scale(facing * OTTER_SCALE, OTTER_SCALE);

      // Sombra fuerte en el río
      ctx.fillStyle = "rgba(8, 46, 56, 0.38)";
      ctx.beginPath();
      ctx.ellipse(0, 14 - (onGround ? bob * 0.35 : 8), 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cola animada con contorno
      var tailWag = Math.sin(phase + state.time * 4.6) * 5.5;
      ctx.strokeStyle = "#2b190d";
      ctx.lineWidth = 10.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-14, 4);
      ctx.quadraticCurveTo(-28, 2 + tailWag, -35, 8 + tailWag);
      ctx.stroke();
      ctx.strokeStyle = "#8c5327";
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(-14, 4);
      ctx.quadraticCurveTo(-28, 2 + tailWag, -35, 8 + tailWag);
      ctx.stroke();

      // Patitas
      var step = Math.sin(phase) * 5;
      ctx.fillStyle = "#6e3e1c";
      ctx.strokeStyle = "#2b190d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-6 + step, 10, 6, 4.2, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(8 - step, 10, 6, 4.2, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Cuerpo saturado con contorno nítido
      ctx.fillStyle = "#a86532";
      ctx.strokeStyle = "#2b190d";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 13, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Pancita crema brillante
      ctx.fillStyle = "#ffe6c2";
      ctx.beginPath();
      ctx.ellipse(3, 3, 10.5, 7.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cabeza grande expresiva
      ctx.fillStyle = "#a86532";
      ctx.strokeStyle = "#2b190d";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(13, -12, 12.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Gorrito verde vivo
      ctx.fillStyle = "#149c58";
      ctx.strokeStyle = "#0b4f2c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(12, -21, 10.5, 5.2, -0.1, Math.PI, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillRect(10, -22, 13, 3.4);

      // Ojo brillante, nariz y mejilla cálida
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.arc(17, -13, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(17.9, -13.9, 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f28482";
      ctx.beginPath();
      ctx.arc(14, -9, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#361e0c";
      ctx.beginPath();
      ctx.ellipse(23, -10, 2.8, 2.0, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawRiverScene() {
      // Cielo VIVO saturado
      var sky = ctx.createLinearGradient(0, 0, 0, 136);
      sky.addColorStop(0, "#45b8f0");
      sky.addColorStop(0.65, "#9fe2fa");
      sky.addColorStop(1, "#fff2bd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, WORLD_W, 136);

      // Sol dorado brillante
      ctx.fillStyle = "#ffd13b";
      ctx.strokeStyle = "#f49d1a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(412, 46, 26, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Nubes nítidas
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(82, 42, 16, 0, Math.PI * 2);
      ctx.arc(100, 38, 20, 0, Math.PI * 2);
      ctx.arc(122, 43, 14, 0, Math.PI * 2);
      ctx.fill();

      // Colinas verdes saturadas
      ctx.fillStyle = "#38a363";
      ctx.beginPath();
      ctx.moveTo(0, 136);
      ctx.quadraticCurveTo(115, 76, 245, 118);
      ctx.quadraticCurveTo(375, 72, 480, 126);
      ctx.lineTo(480, 136);
      ctx.closePath();
      ctx.fill();

      // Orilla de pasto
      ctx.fillStyle = "#1f8a4c";
      ctx.fillRect(0, 128, WORLD_W, 16);

      // Río azul turquesa intenso con ondas blancas nítidas
      var river = ctx.createLinearGradient(0, 144, 0, WORLD_H);
      river.addColorStop(0, "#19a7ce");
      river.addColorStop(1, "#0d5e7a");
      ctx.fillStyle = river;
      ctx.fillRect(0, 144, WORLD_W, WORLD_H - 144);

      ctx.strokeStyle = "rgba(255,255,255,0.68)";
      ctx.lineWidth = 2.5;
      for (var w = 0; w < 7; w++) {
        var wx = ((w * 82 + state.time * 32) % (WORLD_W + 70)) - 35;
        var wy = 158 + (w % 3) * 32;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.quadraticCurveTo(wx + 16, wy - 5, wx + 32, wy);
        ctx.stroke();
      }

      // Frutas flotantes con halo blanco para alto contraste
      ctx.font = "24px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (var i = 0; i < state.items.length; i++) {
        var it = state.items[i];
        if (!it.got) {
          var fy = it.y + Math.sin(state.time * 3.2 + i) * 3.5;
          ctx.fillStyle = "rgba(255,255,255,0.88)";
          ctx.beginPath();
          ctx.arc(it.x, fy, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillText(it.em, it.x, fy + 1);
        }
      }

      // Nutria GRANDE, nítida y con contorno fuerte
      drawOtter(state.x, state.y, state.facing, state.walkPhase, state.bobY, state.onGround);

      if (hudScore) hudScore.textContent = "Frutas: " + state.score;
      if (hudStatus) {
        hudStatus.textContent = state.mode === "playing"
          ? "Jugando · El Río de la Nutria"
          : (state.mode === "paused" ? "En pausa" : "Lista para jugar · Escenario en vivo");
      }
    }

    function drawActiveGameFallback(meta) {
      ctx.fillStyle = meta ? meta.color : "#18854f";
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.fillRect(28, 36, WORLD_W - 56, WORLD_H - 72);
      ctx.fillStyle = "#0f3d27";
      ctx.font = "900 24px system-ui,sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(meta ? meta.em + " " + meta.name : "Juego", WORLD_W / 2, 108);
      ctx.font = "700 13px system-ui,sans-serif";
      ctx.fillStyle = "#274a38";
      ctx.fillText(meta ? meta.mision : "", WORLD_W / 2, 146);
    }

    function loop(now) {
      try {
        var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
        lastTime = now;
        stepState(state, dt);

        if (state.activeGame) {
          var meta = GAMES_BY_ID[state.activeGame];
          if (activeInst && activeBridge && state.mode !== "paused") {
            activeBridge.t += dt;
            activeBridge.K.izq = state.input.left ? 1 : 0;
            activeBridge.K.der = state.input.right ? 1 : 0;
            activeBridge.K.arr = state.input.up ? 1 : 0;
            activeBridge.K.aba = state.input.down ? 1 : 0;
            activeBridge.K.ok = state.input.jump ? 1 : 0;
            if (typeof activeInst.act === "function") activeInst.act(dt);
          }
          if (activeInst && typeof activeInst.dib === "function") {
            ctx.save();
            ctx.fillStyle = meta ? meta.color : "#18854f";
            ctx.fillRect(0, 0, WORLD_W, WORLD_H);
            activeInst.dib();
            ctx.restore();
          } else {
            drawActiveGameFallback(meta);
          }
          if (miniFinMsg) {
            ctx.save();
            ctx.fillStyle = "rgba(15,61,39,0.92)";
            ctx.fillRect(24, WORLD_H - 42, WORLD_W - 48, 32);
            ctx.fillStyle = "#ffffff";
            ctx.font = "800 12px system-ui,sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(miniFinMsg.slice(0, 56), WORLD_W / 2, WORLD_H - 26);
            ctx.restore();
          }
        } else {
          drawRiverScene();
        }
      } catch (e) {
        showError(String(e.message || e), state.activeGame);
      }
      window.requestAnimationFrame(loop);
    }

    function canvasPoint(ev) {
      var rect = cv.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / Math.max(1, rect.width)) * WORLD_W,
        y: ((ev.clientY - rect.top) / Math.max(1, rect.height)) * WORLD_H
      };
    }

    cv.addEventListener("pointerdown", function (ev) {
      blurActive();
      if (state.activeGame && activeInst && typeof activeInst.baja === "function") {
        var pt = canvasPoint(ev);
        activeInst.baja(pt.x, pt.y);
      } else if (state.mode === "title") {
        startPlay();
      }
    });
    cv.addEventListener("pointermove", function (ev) {
      if (state.activeGame && activeInst && typeof activeInst.mueve === "function") {
        var pt = canvasPoint(ev);
        activeInst.mueve(pt.x, pt.y);
      }
    });
    cv.addEventListener("pointerup", function (ev) {
      if (state.activeGame && activeInst && typeof activeInst.sube === "function") {
        var pt = canvasPoint(ev);
        activeInst.sube(pt.x, pt.y);
      }
    });

    function startPlay() {
      blurActive();
      state.mode = "playing";
      if (overlay) overlay.classList.add("hidden");
      if (btnPause) btnPause.textContent = "⏸ Pausa";
    }

    function togglePause() {
      blurActive();
      if (state.mode === "title") return;
      state.mode = state.mode === "paused" ? "playing" : "paused";
      if (btnPause) btnPause.textContent = state.mode === "paused" ? "▶ Seguir" : "⏸ Pausa";
    }

    function resetGame() {
      blurActive();
      if (state.activeGame) {
        launchGame(state.activeGame);
      } else {
        state = createState();
        state.mode = "playing";
        if (overlay) overlay.classList.add("hidden");
        if (btnPause) btnPause.textContent = "⏸ Pausa";
      }
    }

    if (btnPlay) btnPlay.addEventListener("click", startPlay);
    if (btnPause) btnPause.addEventListener("click", togglePause);
    if (btnReset) btnReset.addEventListener("click", resetGame);
    if (btnGameRetry) btnGameRetry.addEventListener("click", function () { if (state.activeGame) launchGame(state.activeGame); });
    if (btnGameBack) btnGameBack.addEventListener("click", backToAdventure);
    if (btnRetry) btnRetry.addEventListener("click", function () { if (lastFailedGame) launchGame(lastFailedGame); else resetGame(); });
    if (btnCharNino) btnCharNino.addEventListener("click", function () {
      blurActive();
      if (activeInst && typeof activeInst.elegirPersonaje === "function") activeInst.elegirPersonaje("nino");
    });
    if (btnCharNina) btnCharNina.addEventListener("click", function () {
      blurActive();
      if (activeInst && typeof activeInst.elegirPersonaje === "function") activeInst.elegirPersonaje("nina");
    });

    function bindHold(el, keyName) {
      if (!el) return;
      el.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        blurActive();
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
        blurActive();
        if (state.mode === "title") startPlay();
        state.input.jump = true;
        if (state.activeGame && activeInst && typeof activeInst.tecla === "function") {
          activeInst.tecla("ok");
        }
      });
    }

    // Escudo en fase de CAPTURA: Espacio / Flechas / WASD NUNCA activan botones ni navegan
    window.addEventListener("keydown", function (e) {
      var k = e.key;
      var wasGame = state.activeGame;
      var res = handleKeyEvent(
        state,
        k,
        true,
        function () { e.preventDefault(); },
        function () { e.stopPropagation(); },
        blurActive
      );
      if (res.handled && !wasGame && state.mode === "playing" && overlay) {
        overlay.classList.add("hidden");
      }
      if (wasGame && activeInst && typeof activeInst.tecla === "function") {
        if (k === "ArrowLeft" || k === "a" || k === "A") activeInst.tecla("izq");
        if (k === "ArrowRight" || k === "d" || k === "D") activeInst.tecla("der");
        if (k === "ArrowUp" || k === "w" || k === "W") activeInst.tecla("arr");
        if (k === "ArrowDown" || k === "s" || k === "S") activeInst.tecla("aba");
        if (k === " " || k === "Spacebar") activeInst.tecla("ok");
      }
    }, true);

    window.addEventListener("keyup", function (e) {
      handleKeyEvent(state, e.key, false, null, null, null);
    }, true);

    window.addEventListener("error", function (ev) {
      showError(ev && ev.message ? ev.message : "ocurrió un detalle al cargar", state.activeGame);
    });

    bindChips();
    window.AV_STATE = function () { return state; };
    window.AV_OPEN_GAME = launchGame;
    window.AV_BACK = backToAdventure;

    // Si alguien llega con ?juego=xxx, abrir ese juego directo dentro de la misma página
    try {
      var qJuego = new URLSearchParams(window.location.search).get("juego");
      if (qJuego && GAMES_BY_ID[qJuego]) {
        setTimeout(function () { launchGame(qJuego); }, 60);
      }
    } catch (e) {}

    drawRiverScene();
    window.requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootUI);
  } else {
    bootUI();
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
