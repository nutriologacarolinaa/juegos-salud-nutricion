/* Simula los 12 juegos con canvas de mentiras: crea, actúa 600 cuadros, dibuja, toca teclas.
   Detiene regresiones del puente (firmas de S/T/boton/barra) sin navegador. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
function ctxStub(cv) {
  const grad = { addColorStop() {} };
  return new Proxy({ canvas: cv, measureText: s => ({ width: String(s).length * 6 }),
    createLinearGradient: () => grad, createRadialGradient: () => grad,
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }),
    getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) },
    { get: (t, k) => k in t ? t[k] : () => {}, set: () => true });
}
function canvasStub() {
  const cv = { width: 480, height: 270, style: {}, getContext: () => ctxStub(cv),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 270 }) };
  return cv;
}
const elems = {};
function elem(id) {
  if (!elems[id]) elems[id] = { id, hidden: false, textContent: "", style: {}, classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {}, querySelectorAll: () => [], getContext: () => ctxStub(canvasStub()),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 270 }), blur() {}, appendChild() {}, remove() {} };
  return elems[id];
}
const sandbox = { console, setTimeout, clearTimeout, performance, Math, JSON, URLSearchParams,
  navigator: { maxTouchPoints: 0 }, localStorage: { getItem: () => null, setItem() {} },
  document: { getElementById: elem, createElement: () => canvasStub(), querySelector: () => null,
    fonts: null, activeElement: null, hidden: false },
  Image: function () { this.complete = true; this.naturalWidth = 0; },
  AudioContext: undefined, requestAnimationFrame: () => {}, addEventListener() {},
  innerWidth: 960, innerHeight: 540, devicePixelRatio: 1, location: { search: "", pathname: "/" }, history: { replaceState() {} } };
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const carga = p => vm.runInContext(fs.readFileSync(path.join(root, p), "utf8"), sandbox, { filename: p });
carga("aventura/pinta.js");
carga("aventura/datos.js");
const J = [];
sandbox.JUEGO = o => J.push(o);
const juegos = fs.readdirSync(path.join(root, "aventura/juegos")).filter(f => f.endsWith(".js")).sort();
for (const f of juegos) carga("aventura/juegos/" + f);
if (J.length !== 12) { console.error("juegos registrados:", J.length); process.exit(1); }
// Puente real extraído de aventura-ui.js
const ui = fs.readFileSync(path.join(root, "aventura/aventura-ui.js"), "utf8");
const m = ui.match(/    function makeBridge\(gameId\) \{[\s\S]*?\n    \}\n/);
if (!m) { console.error("no se encontró makeBridge"); process.exit(1); }
sandbox.ctx = ctxStub(canvasStub()); sandbox.WORLD_W = 480; sandbox.WORLD_H = 270;
sandbox.hudStatus = null; sandbox.miniFinMsg = ""; sandbox.activeInst = null;
vm.runInContext(m[0] + ";this.makeBridge = makeBridge;", sandbox);
let fallos = 0;
for (const j of J) {
  try {
    const bridge = sandbox.makeBridge(j.id);
    const inst = j.crea(bridge);
    for (let i = 0; i < 600; i++) { bridge.t += 1 / 60; bridge._nuevoCuadro(); inst.act(1 / 60); inst.dib(); bridge._pintaExtra(1 / 60); }
    for (const k of ["izq", "aba", "arr", "der", "ok"]) if (inst.tecla) inst.tecla(k);
    if (inst.baja) inst.baja(240, 135);
    if (inst.mueve) inst.mueve(250, 140);
    if (inst.sube) inst.sube(250, 140);
    if (inst.cierra) inst.cierra();
    console.log("OK", j.id);
  } catch (e) { fallos++; console.error("FALLA", j.id, e.message); }
}
process.exit(fallos ? 1 : 0);
