/* aventura-ui.js — Motor vivo v20270101e: sentido nutricional mexicano, 12 escenas propias,
   escudo de teclado, velo <= 0.20, sonido suave opcional y prefers-reduced-motion.
   Compatible con navegador y Node.js (pruebas automáticas del harness). */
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
    {
      id: "cocina", name: "Cocina", em: "🍳", escena: "Cocina mexicana",
      paleta: ["#fff3e0", "#d97736"], tema: "Plato del Bien Comer", edad: "5–9 años",
      mecanica: "Atrapar con inercia en la canasta", sello: "Chef de colores",
      aprende: "Hoy aprendes: cómo combinar verduras, cereales y leguminosas en un mismo plato.",
      mision: "Atrapa en la canasta lo que falta para completar el Plato del Bien Comer.",
      porque: "El frijol con tortilla y jitomate da energía duradera, fibra y proteína juntos.",
      paraTuVida: "Para tu vida: en tu comida busca tres colores distintos en el plato, sin quitar nada."
    },
    {
      id: "semaforo", name: "Semáforo", em: "🚦", escena: "Cruce del parque",
      paleta: ["#e8f7ec", "#2e7d32"], tema: "Frecuencia sin culpa", edad: "5–10 años",
      mecanica: "Clasificar con decisiones rápidas", sello: "Guía equilibrado",
      aprende: "Hoy aprendes: que ningún alimento es malo; unos van seguido y otros de vez en cuando.",
      mision: "Elige el carril del semáforo para cada alimento del día a día.",
      porque: "El agua simple y la fruta fresca se disfrutan seguido porque hidratan y dan fibra.",
      paraTuVida: "Para tu vida: todos los alimentos caben en una vida sana, solo cambia qué tan seguido."
    },
    {
      id: "dia", name: "Mi día", em: "☀️", escena: "Sendero amanecer-noche",
      paleta: ["#fff8d6", "#d48806"], tema: "Sueño, agua e higiene", edad: "6–10 años",
      mecanica: "Salto con gravedad y parallax", sello: "Ritmo saludable",
      aprende: "Hoy aprendes: cómo el sueño, el agua, lavar manos y cepillar dientes te dan energía.",
      mision: "Salta y junta hábitos del amanecer, la tarde y la noche.",
      porque: "Dormir bien ayuda a que tu cuerpo crezca y tu mente recuerde mejor en la escuela.",
      paraTuVida: "Para tu vida: prepara un vaso de agua simple y lava tus manos antes de cada comida."
    },
    {
      id: "detective", name: "Detective", em: "🔎", escena: "Mercado con sellos",
      paleta: ["#e6f1fc", "#2b5d8f"], tema: "Sellos de advertencia", edad: "7–11 años",
      mecanica: "Buscar pistas con lupa brillante", sello: "Lupa lista",
      aprende: "Hoy aprendes: a leer los sellos negros mexicanos para elegir con información.",
      mision: "Usa la lupa para descubrir qué empaques tienen menos sellos y más comida real.",
      porque: "Los sellos te avisan si algo tiene exceso de azúcar, sodio o grasa; así decides tú.",
      paraTuVida: "Para tu vida: cuando vayas a la tienda, voltea el empaque y mira los sellos con calma."
    },
    {
      id: "pancita", name: "Pancita", em: "🫃", escena: "Rincón tranquilo",
      paleta: ["#f3ebfa", "#6c4891"], tema: "Hambre vs. antojo", edad: "6–11 años",
      mecanica: "Radar de señales y respiración", sello: "Oído atento",
      aprende: "Hoy aprendes: a escuchar si tu cuerpo pide hambre de pancita o antojo de boquita.",
      mision: "Lee las señales de tu pancita y elige qué hacer con calma y cariño.",
      porque: "El hambre de pancita llega poco a poco y acepta fruta, tacos o sopita; el antojo llega de golpe.",
      paraTuVida: "Para tu vida: antes de servirte otra vez, haz una pausa de tres respiraciones y siente tu pancita."
    },
    {
      id: "bacterias", name: "Bacterias", em: "🦠", escena: "Laboratorio de pancita",
      paleta: ["#e4f9f0", "#177d52"], tema: "Microbiota y fibra", edad: "5–10 años",
      mecanica: "Resortera con gravedad y 3 elecciones", sello: "Amigo de la panza",
      aprende: "Hoy aprendes: que tus 6 bacterias buenas comen fibra, frutas, verduras y fermentados.",
      mision: "Elige niño o niña y dale 3 alimentos (0/3 → 3/3) a las bacterias dentro de la pancita.",
      porque: "La jícama, el frijol y el yogur natural tienen fibra o fermentados que cuidan tu panza.",
      paraTuVida: "Para tu vida: incluye una fruta con cáscara, verdura o leguminosa cada día para alimentar tu microbiota."
    },
    {
      id: "tianguis", name: "Tianguis", em: "🧺", escena: "Tianguis mexicano",
      paleta: ["#fff0e3", "#c95b24"], tema: "Compras y lonchera", edad: "6–10 años",
      mecanica: "Armar canasta y lonchera variada", sello: "Comprador listo",
      aprende: "Hoy aprendes: a armar una lonchera práctica y rica con alimentos de temporada del tianguis.",
      mision: "Recorre los puestos del tianguis y junta agua, fruta, cereal y proteína.",
      porque: "La fruta de temporada como mango, guayaba o mandarina es más fresca, rica y económica.",
      paraTuVida: "Para tu vida: ayuda en casa a elegir dos frutas o verduras coloridas para tu lonchera."
    },
    {
      id: "baile", name: "Baile", em: "💃", escena: "Plaza del barrio",
      paleta: ["#fdeaf5", "#b02f7c"], tema: "Movimiento alegre", edad: "5–11 años",
      mecanica: "Ritmo musical con rebote y racha", sello: "Paso feliz",
      aprende: "Hoy aprendes: que moverte bailando o jugando también cuida tu corazón y tu ánimo.",
      mision: "Toca los pasos al ritmo del barrio para sumar energía positiva.",
      porque: "El movimiento que disfrutas libera alegría y fortalece tus músculos sin sentirse como obligación.",
      paraTuVida: "Para tu vida: pon tu canción favorita y baila cinco minutos con tu familia o amigos."
    },
    {
      id: "escondidas", name: "Escondidas", em: "🙈", escena: "Huerta colorida",
      paleta: ["#eaf9ee", "#2e8b57"], tema: "Variedad de colores", edad: "4–8 años",
      mecanica: "Buscar y memoria en escondites", sello: "Explorador verde",
      aprende: "Hoy aprendes: que cada color en frutas y verduras aporta vitaminas diferentes.",
      mision: "Toca los arbustos de la huerta para encontrar los alimentos escondidos del grupo.",
      porque: "El rojo del jitomate, el verde del nopal y el naranja de la zanahoria protegen tu cuerpo.",
      paraTuVida: "Para tu vida: juega en casa a contar cuántos colores distintos hay en tu comida de hoy."
    },
    {
      id: "torneo", name: "Torneo", em: "🏆", escena: "Árbol preguntón",
      paleta: ["#e6f5fa", "#1f6f8f"], tema: "Porciones con la mano", edad: "7–11 años",
      mecanica: "Salto parabólico entre ramas", sello: "Súper mente",
      aprende: "Hoy aprendes: a calcular porciones prácticas usando tu propia mano, sin báscula.",
      mision: "Salta a la rama correcta para responder retos cortos sobre comida y salud.",
      porque: "Tu mano crece contigo: dos palmas para verdura, un puño para fruta o cereal y una palma para proteína.",
      paraTuVida: "Para tu vida: usa tus manos como guía amable para servirte, sin contar calorías ni pesarte."
    },
    {
      id: "rio", name: "Río", em: "🌊", escena: "Río arcoíris",
      paleta: ["#ddf6fb", "#146e8a"], tema: "Hidratación y frutas", edad: "5–9 años",
      mecanica: "Balsa con inercia lateral y olas", sello: "Capitán del río",
      aprende: "Hoy aprendes: por qué el agua simple y las frutas con agua te mantienen fresco y atento.",
      mision: "Guía la balsa por el río y junta frutas arcoíris y gotitas de agua simple.",
      porque: "La sandía, el pepino y la naranja tienen mucha agua que ayuda a refrescarte al jugar.",
      paraTuVida: "Para tu vida: lleva tu botella de agua simple a la escuela y da traguitos durante el recreo."
    },
    {
      id: "chef", name: "Chef", em: "👩‍🍳", escena: "Taller del chef",
      paleta: ["#fcece8", "#b34830"], tema: "Súper dúos mexicanos", edad: "6–11 años",
      mecanica: "Arrastrar y combinar pares ricos", sello: "Dúo estrella",
      aprende: "Hoy aprendes: a crear dúos ricos combinando alimentos que se ayudan entre sí.",
      mision: "Une pares de alimentos para descubrir cómo potencian su sabor y energía.",
      porque: "El aguacate con verduras ayuda a absorber vitaminas y el limón con frijoles aprovecha mejor el hierro.",
      paraTuVida: "Para tu vida: prueba una combinación nueva en casa, como pepino con limón o manzana con cacahuate."
    }
  ];

  var GAMES_BY_ID = {};
  for (var gi = 0; gi < GAMES_LIST.length; gi++) {
    GAMES_BY_ID[GAMES_LIST[gi].id] = GAMES_LIST[gi];
  }

  function createState() {
    return {
      mode: "title",
      activeGame: null,
      activeTitle: "El Río de la Nutria",
      activeAprendes: "Hoy aprendes: a hidratarte, comer variado y moverte con alegría.",
      activeMission: "Recoge frutas saludables nadando y saltando.",
      activePorque: "Las frutas mexicanas como guayaba, mango y plátano dan agua, fibra y energía.",
      activeParaTuVida: "Para tu vida: toma agua simple y disfruta frutas de colores cada día.",
      activeEscena: "Río principal",
      activePaleta: ["#45b8f0", "#19a7ce"],
      muted: false,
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
      completed: false,
      selloGanado: null,
      items: [
        { x: 225, y: 174, em: "🍎", msg: "La manzana tiene fibra y agua para tu pancita.", got: false },
        { x: 312, y: 158, em: "🥕", msg: "La zanahoria tiene color naranja que cuida tu vista.", got: false },
        { x: 392, y: 170, em: "🍌", msg: "El plátano te da energía rápida para jugar.", got: false },
        { x: 438, y: 146, em: "🥦", msg: "El brócoli aporta fibra y vitaminas verdes.", got: false }
      ],
      lastFeedback: "",
      input: { left: false, right: false, up: false, down: false, jump: false }
    };
  }

  function stepState(st, dt) {
    if (!st || st.mode === "paused") return st;
    var safeDt = Math.max(0, Math.min(0.05, Number(dt) || 0.016));
    st.time += safeDt;
    st.bobY = Math.sin(st.time * 4.5) * 4.0;

    if (st.mode !== "playing" || st.activeGame) return st;

    var dx = 0, dy = 0;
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
        st.lastFeedback = it.msg;
      }
    }
    if (st.items.every(function (it) { return it.got; })) {
      for (var j = 0; j < st.items.length; j++) st.items[j].got = false;
      st.completed = true;
      st.selloGanado = "Río completo";
    }
    return st;
  }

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
    st.activeAprendes = meta.aprende;
    st.activeMission = meta.mision;
    st.activePorque = meta.porque;
    st.activeParaTuVida = meta.paraTuVida;
    st.activeEscena = meta.escena;
    st.activePaleta = meta.paleta;
    st.lastFeedback = meta.porque;
    st.completed = false;
    st.selloGanado = null;
    st.mode = "playing";
    st.input.left = st.input.right = st.input.up = st.input.down = st.input.jump = false;
    return true;
  }

  function completeGameState(st) {
    var meta = st.activeGame ? GAMES_BY_ID[st.activeGame] : null;
    st.completed = true;
    st.selloGanado = meta ? meta.sello : "Sello estrella";
    st.lastFeedback = meta ? meta.paraTuVida : st.activeParaTuVida;
    return true;
  }

  function closeGameState(st) {
    st.activeGame = null;
    st.activeTitle = "El Río de la Nutria";
    st.activeAprendes = "Hoy aprendes: a hidratarte, comer variado y moverte con alegría.";
    st.activeMission = "Recoge frutas saludables nadando y saltando.";
    st.activePorque = "Las frutas mexicanas dan agua, fibra y energía.";
    st.activeParaTuVida = "Para tu vida: toma agua simple y disfruta frutas de colores cada día.";
    st.activeEscena = "Río principal";
    st.activePaleta = ["#45b8f0", "#19a7ce"];
    st.completed = false;
    st.selloGanado = null;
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
    completeGameState: completeGameState,
    closeGameState: closeGameState
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AventuraMotor = api;

  if (typeof document === "undefined" || typeof window === "undefined") return;

  function bootUI() {
    var cv = document.getElementById("lienzo");
    var ctx = cv && cv.getContext ? cv.getContext("2d") : null;
    var overlay = document.getElementById("avStartOverlay");
    var btnPlay = document.getElementById("btnJugar");
    var btnPause = document.getElementById("btnPausa");
    var btnReset = document.getElementById("btnReiniciar");
    var btnMute = document.getElementById("btnSonido");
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
    var gameAprendesEl = document.getElementById("avGameAprendes");
    var gameMissionEl = document.getElementById("avGameMission");
    var btnGameRetry = document.getElementById("btnGameRetry");
    var btnGameBack = document.getElementById("btnGameBack");
    var charBar = document.getElementById("avCharBar");
    var btnCharNino = document.getElementById("btnCharNino");
    var btnCharNina = document.getElementById("btnCharNina");
    var feedbackBar = document.getElementById("avFeedbackBar");

    if (!cv || !ctx) return;

    var reduceMotion = false;
    try {
      reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {}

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
          if (tag === "BUTTON" || tag === "A") document.activeElement.blur();
        }
      } catch (e) {}
    }

    function setFeedback(txt) {
      if (!feedbackBar) return;
      feedbackBar.textContent = txt || "";
      feedbackBar.hidden = !txt;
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
      return null;
    }

    function makeSafeCanvas(w, h) {
      var c = document.createElement("canvas");
      c.width = w || 32; c.height = h || 32;
      return c;
    }

    function makeBridge(gameId) {
      var meta = GAMES_BY_ID[gameId];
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
      var bridge = {
        W: WORLD_W, H: WORLD_H, t: 0, facil: true, calma: reduceMotion,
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
          if (!fondoCache[key]) {
            try { fondoCache[key] = fn() || makeSafeCanvas(WORLD_W, WORLD_H); }
            catch (e) { fondoCache[key] = makeSafeCanvas(WORLD_W, WORLD_H); }
          }
          return fondoCache[key];
        },
        panel: function (x, y, w, h, col) {
          ctx.save();
          ctx.fillStyle = col || "rgba(255,255,255,0.92)";
          ctx.strokeStyle = meta ? meta.paleta[1] : "#18854f";
          ctx.lineWidth = 2;
          ctx.fillRect(x, y, w, h);
          ctx.strokeRect(x, y, w, h);
          ctx.restore();
        },
        boton: function (txt, x, y, w, h, col) {
          ctx.save();
          ctx.fillStyle = col || (meta ? meta.paleta[1] : "#18854f");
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
          ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        },
        flota: function (txt, x, y, col) { bridge.T(txt, x, y, 12, col || "#0f5c35", "center"); },
        tiembla: function () {},
        barra: function (x, y, w, h, pct, col) {
          ctx.save();
          ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fillRect(x, y, w, h);
          ctx.fillStyle = col || (meta ? meta.paleta[1] : "#18854f");
          ctx.fillRect(x, y, Math.max(0, Math.min(1, pct || 0)) * w, h);
          ctx.restore();
        },
        dice: function (txt) {
          if (txt) {
            var msg = String(txt);
            miniFinMsg = msg;
            setFeedback(msg);
          }
        },
        son: function () { /* respetando silencio */ if (state.muted) return; },
        soplo: function () {},
        voz: function () { if (state.muted) return; },
        fin: function (ok, txt) {
          completeGameState(state);
          var badge = meta ? "⭐ Sello: " + meta.sello + " · " : "⭐ ";
          miniFinMsg = badge + (meta ? meta.paraTuVida : String(txt || ""));
          setFeedback(miniFinMsg);
          if (hudStatus) hudStatus.textContent = badge + "Completado";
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
        chips[i].classList.toggle("active", !!(gameId && chips[i].getAttribute("data-juego") === gameId));
      }
    }

    function launchGame(gameId) {
      clearError(); blurActive(); miniFinMsg = "";
      var meta = GAMES_BY_ID[gameId];
      if (!meta) { showError("No se encontró el juego solicitado.", null); return; }
      openGameState(state, gameId);
      if (overlay) overlay.classList.add("hidden");
      if (gameHeader) {
        gameHeader.hidden = false;
        gameHeader.style.background = meta.paleta[1];
      }
      if (gameTitleEl) gameTitleEl.textContent = meta.em + " " + meta.name + " · " + meta.escena;
      if (gameAprendesEl) gameAprendesEl.textContent = meta.aprende;
      if (gameMissionEl) gameMissionEl.textContent = "Misión: " + meta.mision;
      if (hudStatus) hudStatus.textContent = meta.escena + " · " + meta.tema;
      if (hudScore) hudScore.textContent = meta.edad;
      if (charBar) charBar.hidden = (gameId !== "bacterias");
      setFeedback("💡 " + meta.porque);
      updateActiveChip(gameId);

      var def = findGameDef(gameId);
      if (!def || typeof def.crea !== "function") {
        activeInst = null; activeBridge = null;
        showError("El juego " + meta.name + " aún no terminó de cargar. Pulsa Reintentar.", gameId);
        return;
      }
      try {
        activeBridge = makeBridge(gameId);
        activeInst = def.crea(activeBridge);
      } catch (e) {
        activeInst = null; activeBridge = null;
        showError("No pudimos iniciar " + meta.name + " (" + String(e.message || e) + ").", gameId);
      }
    }

    function backToAdventure() {
      clearError(); blurActive();
      activeInst = null; activeBridge = null; miniFinMsg = "";
      closeGameState(state);
      if (gameHeader) gameHeader.hidden = true;
      if (charBar) charBar.hidden = true;
      if (overlay) overlay.classList.add("hidden");
      if (hudStatus) hudStatus.textContent = "Jugando · El Río de la Nutria";
      if (hudScore) hudScore.textContent = "Frutas: " + state.score;
      setFeedback("💡 " + state.activePorque);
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
      ctx.translate(x, y + (onGround && !reduceMotion ? bob : 0));
      ctx.scale(facing * OTTER_SCALE, OTTER_SCALE);

      ctx.fillStyle = "rgba(8,46,56,0.36)";
      ctx.beginPath(); ctx.ellipse(0, 14 - (onGround ? bob * 0.3 : 8), 22, 6, 0, 0, Math.PI * 2); ctx.fill();

      var tailWag = reduceMotion ? 0 : Math.sin(phase + state.time * 4.6) * 5.5;
      ctx.strokeStyle = "#2b190d"; ctx.lineWidth = 10.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-14, 4); ctx.quadraticCurveTo(-28, 2 + tailWag, -35, 8 + tailWag); ctx.stroke();
      ctx.strokeStyle = "#8c5327"; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(-14, 4); ctx.quadraticCurveTo(-28, 2 + tailWag, -35, 8 + tailWag); ctx.stroke();

      var step = reduceMotion ? 0 : Math.sin(phase) * 5;
      ctx.fillStyle = "#6e3e1c"; ctx.strokeStyle = "#2b190d"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-6 + step, 10, 6, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(8 - step, 10, 6, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#a86532"; ctx.strokeStyle = "#2b190d"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#ffe6c2";
      ctx.beginPath(); ctx.ellipse(3, 3, 10.5, 7.8, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#a86532"; ctx.strokeStyle = "#2b190d"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(13, -12, 12.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#149c58"; ctx.strokeStyle = "#0b4f2c"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(12, -21, 10.5, 5.2, -0.1, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(10, -22, 13, 3.4);

      ctx.fillStyle = "#111111"; ctx.beginPath(); ctx.arc(17, -13, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(17.9, -13.9, 1.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f28482"; ctx.beginPath(); ctx.arc(14, -9, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#361e0c"; ctx.beginPath(); ctx.ellipse(23, -10, 2.8, 2.0, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawRiverScene() {
      var sky = ctx.createLinearGradient(0, 0, 0, 136);
      sky.addColorStop(0, "#45b8f0"); sky.addColorStop(0.65, "#9fe2fa"); sky.addColorStop(1, "#fff2bd");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, WORLD_W, 136);

      ctx.fillStyle = "#ffd13b"; ctx.strokeStyle = "#f49d1a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(412, 46, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(82, 42, 16, 0, Math.PI * 2); ctx.arc(100, 38, 20, 0, Math.PI * 2); ctx.arc(122, 43, 14, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#38a363";
      ctx.beginPath(); ctx.moveTo(0, 136); ctx.quadraticCurveTo(115, 76, 245, 118); ctx.quadraticCurveTo(375, 72, 480, 126); ctx.lineTo(480, 136); ctx.closePath(); ctx.fill();

      ctx.fillStyle = "#1f8a4c"; ctx.fillRect(0, 128, WORLD_W, 16);

      var river = ctx.createLinearGradient(0, 144, 0, WORLD_H);
      river.addColorStop(0, "#19a7ce"); river.addColorStop(1, "#0d5e7a");
      ctx.fillStyle = river; ctx.fillRect(0, 144, WORLD_W, WORLD_H - 144);

      ctx.strokeStyle = "rgba(255,255,255,0.68)"; ctx.lineWidth = 2.5;
      for (var w = 0; w < 7; w++) {
        var wx = ((w * 82 + (reduceMotion ? 0 : state.time * 32)) % (WORLD_W + 70)) - 35;
        var wy = 158 + (w % 3) * 32;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 16, wy - 5, wx + 32, wy); ctx.stroke();
      }

      ctx.font = "24px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (var i = 0; i < state.items.length; i++) {
        var it = state.items[i];
        if (!it.got) {
          var fy = it.y + (reduceMotion ? 0 : Math.sin(state.time * 3.2 + i) * 3.5);
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          ctx.beginPath(); ctx.arc(it.x, fy, 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillText(it.em, it.x, fy + 1);
        }
      }

      drawOtter(state.x, state.y, state.facing, state.walkPhase, state.bobY, state.onGround);

      if (hudScore) hudScore.textContent = "Frutas: " + state.score;
      if (hudStatus) {
        hudStatus.textContent = state.mode === "playing" ? "Jugando · El Río de la Nutria" : (state.mode === "paused" ? "En pausa" : "Lista para jugar · Escenario en vivo");
      }
      if (state.lastFeedback) setFeedback("💡 " + state.lastFeedback);
    }

    function drawGameBackdrop(meta) {
      var bg = meta ? meta.paleta[0] : "#eefaf3";
      var ac = meta ? meta.paleta[1] : "#18854f";
      ctx.fillStyle = bg; ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = ac; ctx.globalAlpha = 0.14;
      ctx.fillRect(0, WORLD_H - 48, WORLD_W, 48);
      ctx.beginPath(); ctx.arc(60, 44, 34, 0, Math.PI * 2); ctx.arc(430, 52, 42, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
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
          drawGameBackdrop(meta);
          if (activeInst && typeof activeInst.dib === "function") {
            ctx.save(); activeInst.dib(); ctx.restore();
          }
          if (miniFinMsg) {
            ctx.save();
            ctx.fillStyle = "rgba(15,61,39,0.92)";
            ctx.fillRect(16, WORLD_H - 38, WORLD_W - 32, 30);
            ctx.fillStyle = "#ffffff";
            ctx.font = "800 11px system-ui,sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(miniFinMsg.slice(0, 64), WORLD_W / 2, WORLD_H - 23);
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
      return { x: ((ev.clientX - rect.left) / Math.max(1, rect.width)) * WORLD_W, y: ((ev.clientY - rect.top) / Math.max(1, rect.height)) * WORLD_H };
    }

    cv.addEventListener("pointerdown", function (ev) {
      blurActive();
      if (state.activeGame && activeInst && typeof activeInst.baja === "function") {
        var pt = canvasPoint(ev); activeInst.baja(pt.x, pt.y);
      } else if (state.mode === "title") startPlay();
    });
    cv.addEventListener("pointermove", function (ev) {
      if (state.activeGame && activeInst && typeof activeInst.mueve === "function") {
        var pt = canvasPoint(ev); activeInst.mueve(pt.x, pt.y);
      }
    });
    cv.addEventListener("pointerup", function (ev) {
      if (state.activeGame && activeInst && typeof activeInst.sube === "function") {
        var pt = canvasPoint(ev); activeInst.sube(pt.x, pt.y);
      }
    });

    function startPlay() {
      blurActive(); state.mode = "playing";
      if (overlay) overlay.classList.add("hidden");
      if (btnPause) btnPause.textContent = "⏸ Pausa";
      setFeedback("💡 " + state.activeAprendes);
    }
    function togglePause() {
      blurActive(); if (state.mode === "title") return;
      state.mode = state.mode === "paused" ? "playing" : "paused";
      if (btnPause) btnPause.textContent = state.mode === "paused" ? "▶ Seguir" : "⏸ Pausa";
    }
    function toggleMute() {
      blurActive(); state.muted = !state.muted;
      if (btnMute) btnMute.textContent = state.muted ? "🔇 Silencio" : "🔊 Sonido";
    }
    function resetGame() {
      blurActive();
      if (state.activeGame) launchGame(state.activeGame);
      else {
        state = createState(); state.mode = "playing";
        if (overlay) overlay.classList.add("hidden");
        if (btnPause) btnPause.textContent = "⏸ Pausa";
        setFeedback("💡 " + state.activeAprendes);
      }
    }

    if (btnPlay) btnPlay.addEventListener("click", startPlay);
    if (btnPause) btnPause.addEventListener("click", togglePause);
    if (btnReset) btnReset.addEventListener("click", resetGame);
    if (btnMute) btnMute.addEventListener("click", toggleMute);
    if (btnGameRetry) btnGameRetry.addEventListener("click", function () { if (state.activeGame) launchGame(state.activeGame); });
    if (btnGameBack) btnGameBack.addEventListener("click", backToAdventure);
    if (btnRetry) btnRetry.addEventListener("click", function () { if (lastFailedGame) launchGame(lastFailedGame); else resetGame(); });
    if (btnCharNino) btnCharNino.addEventListener("click", function () { blurActive(); if (activeInst && activeInst.elegirPersonaje) activeInst.elegirPersonaje("nino"); });
    if (btnCharNina) btnCharNina.addEventListener("click", function () { blurActive(); if (activeInst && activeInst.elegirPersonaje) activeInst.elegirPersonaje("nina"); });

    function bindHold(el, keyName) {
      if (!el) return;
      el.addEventListener("pointerdown", function (e) { e.preventDefault(); blurActive(); if (state.mode === "title") startPlay(); state.input[keyName] = true; });
      function release() { state.input[keyName] = false; }
      el.addEventListener("pointerup", release); el.addEventListener("pointercancel", release); el.addEventListener("pointerleave", release);
    }
    bindHold(btnLeft, "left"); bindHold(btnRight, "right"); bindHold(btnUp, "up"); bindHold(btnDown, "down");
    if (btnJump) btnJump.addEventListener("pointerdown", function (e) {
      e.preventDefault(); blurActive(); if (state.mode === "title") startPlay();
      state.input.jump = true;
      if (state.activeGame && activeInst && typeof activeInst.tecla === "function") activeInst.tecla("ok");
    });

    window.addEventListener("keydown", function (e) {
      var k = e.key; var wasGame = state.activeGame;
      var res = handleKeyEvent(state, k, true, function () { e.preventDefault(); }, function () { e.stopPropagation(); }, blurActive);
      if (res.handled && !wasGame && state.mode === "playing" && overlay) overlay.classList.add("hidden");
      if (wasGame && activeInst && typeof activeInst.tecla === "function") {
        if (k === "ArrowLeft" || k === "a" || k === "A") activeInst.tecla("izq");
        if (k === "ArrowRight" || k === "d" || k === "D") activeInst.tecla("der");
        if (k === "ArrowUp" || k === "w" || k === "W") activeInst.tecla("arr");
        if (k === "ArrowDown" || k === "s" || k === "S") activeInst.tecla("aba");
        if (k === " " || k === "Spacebar") activeInst.tecla("ok");
      }
    }, true);

    window.addEventListener("keyup", function (e) { handleKeyEvent(state, e.key, false, null, null, null); }, true);
    window.addEventListener("error", function (ev) { showError(ev && ev.message ? ev.message : "ocurrió un detalle al cargar", state.activeGame); });

    bindChips();
    window.AV_STATE = function () { return state; };
    window.AV_OPEN_GAME = launchGame;
    window.AV_BACK = backToAdventure;

    try {
      var qJuego = new URLSearchParams(window.location.search).get("juego");
      if (qJuego && GAMES_BY_ID[qJuego]) setTimeout(function () { launchGame(qJuego); }, 60);
    } catch (e) {}

    drawRiverScene();
    window.requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootUI);
  else bootUI();
})(typeof globalThis !== "undefined" ? globalThis : window);
