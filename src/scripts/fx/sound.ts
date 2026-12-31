/* Sound. On for every visit unless the visitor turns it off (the button in the bar, or in the menu on phones);
   turning it off is remembered. Browsers only let a page make sound after the visitor's first click, tap or key,
   so the music starts at that first touch (or at once, where the browser allows it), and the button shows it
   waiting until then. It is set up once for the whole visit: pages change without a reload (page.ts), so the
   music plays on from page to page.
   The music is a file (below); the small sounds for each thing you touch are made live with Web Audio.
   Other scripts ask for a sound with: dispatchEvent(new CustomEvent("sfx", { detail: { name, i } })). */

type Sfx = { name: string; i?: number };
const KEY = "il-sound";
// D major pentatonic, from low to high: every sound on the site is in this one key, so nothing clashes
const SCALE = [146.83, 164.81, 185, 220, 246.94, 293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99, 880, 987.77, 1174.66];

let ctx: AudioContext | null = null;
let master: GainNode, amb: GainNode, fx: GainNode, verb: ConvolverNode, verbIn: GainNode;
let on = false, timers: number[] = [], lastHover = 0, hoverEl: Element | null = null;

const now = () => ctx!.currentTime;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function build() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 3;
  master = ctx.createGain(); master.gain.value = 0;
  master.connect(comp).connect(ctx.destination);
  // a soft room: a few seconds of fading noise as the reverb
  verb = ctx.createConvolver();
  const len = ctx.sampleRate * 3, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  verb.buffer = ir;
  verbIn = ctx.createGain(); verbIn.gain.value = 0.55;
  verbIn.connect(verb).connect(master);
  amb = ctx.createGain(); amb.gain.value = 0.5; amb.connect(master); // the music, dry and soft (about 5 dB under the first cut)
  fx = ctx.createGain(); fx.gain.value = 0.7; fx.connect(master); fx.connect(verbIn);
  return true;
}

// ---------- the pieces every sound is made of ----------
function tone(freq: number, { type = "sine" as OscillatorType, at = 0, attack = 0.005, decay = 0.4, gain = 0.1, out = fx, glide = 0 } = {}) {
  const t = now() + at, o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(freq * glide, t + attack + decay);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  o.connect(g).connect(out);
  o.start(t); o.stop(t + attack + decay + 0.05);
}
let noiseBuf: AudioBuffer | null = null;
function makeNoise() {
  if (noiseBuf) return noiseBuf;
  noiseBuf = ctx!.createBuffer(1, ctx!.sampleRate * 2, ctx!.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuf;
}
function noise(dur: number, { at = 0, f0 = 800, f1 = 2400, q = 1.2, gain = 0.05, out = fx, attack = 0.02 } = {}) {
  const t = now() + at, s = ctx!.createBufferSource(), bp = ctx!.createBiquadFilter(), g = ctx!.createGain();
  s.buffer = makeNoise(); s.loop = true;
  bp.type = "bandpass"; bp.Q.value = q;
  bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(bp).connect(g).connect(out);
  s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
const marimba = (f: number, gain = 0.09, at = 0) => { tone(f, { gain, decay: 0.5, at }); tone(f * 4, { gain: gain * 0.25, decay: 0.12, at }); };
const glass = (f: number, gain = 0.06, at = 0) => { tone(f, { gain, decay: 1.4, at }); tone(f * 2.76, { gain: gain * 0.35, decay: 0.7, at }); tone(f * 5.4, { gain: gain * 0.12, decay: 0.3, at }); };

// ---------- the music ----------
// A 1 min 40 s cut from "Ghibli Inspired Pixel Forest | Sunlit Clearing Ambiance & Music" by Araphen
// (public/media/sound/forest.mp3), with a fade in and out, played on a loop. Loaded only once the sound is on.
// Where it is in the piece is kept for the visit, so the next page carries on from there instead of starting over.
const POS = "il-music-pos";
let music: AudioBuffer | null = null, loading: Promise<AudioBuffer | null> | null = null, startedAt = 0, offset = 0;
function loadMusic() {
  if (music) return Promise.resolve(music);
  if (!loading) {
    const src = (document.querySelector<HTMLElement>("[data-music]")?.dataset.music) || "/media/sound/forest.mp3";
    loading = fetch(src).then((r) => r.arrayBuffer()).then((b) => ctx!.decodeAudioData(b)).then((d) => (music = d)).catch(() => null);
  }
  return loading;
}
const where = () => (music ? (offset + now() - startedAt) % music.duration : 0);
function garden() {
  let src: AudioBufferSourceNode | null = null, stopped = false;
  try { offset = Number(sessionStorage.getItem(POS)) || 0; } catch { offset = 0; }
  loadMusic().then((buf) => {
    if (!buf || stopped) return;
    offset %= buf.duration;
    src = ctx!.createBufferSource();
    src.buffer = buf; src.loop = true;
    const g = ctx!.createGain();
    // coming in mid-piece (from another page): a short fade so it never starts with a jump
    g.gain.setValueAtTime(0.0001, now()); g.gain.exponentialRampToValueAtTime(1, now() + (offset > 1 ? 1.2 : 0.05));
    src.connect(g).connect(amb);
    startedAt = now();
    src.start(0, offset);
  });
  const save = () => { if (music && src) try { sessionStorage.setItem(POS, String(where())); } catch {} };
  addEventListener("pagehide", save);
  return () => { stopped = true; save(); removeEventListener("pagehide", save); try { src?.stop(); } catch {} };
}
let stopGarden: (() => void) | null = null;

// ---------- the sounds of the site ----------
function play({ name, i = 0 }: Sfx) {
  if (!on || !ctx || ctx.state !== "running") return;
  switch (name) {
    case "hover": tone(SCALE[8 + (i % 6)], { gain: 0.035, decay: 0.09, type: "triangle" }); break;
    case "click": marimba(SCALE[7 + (i % 5)]); break;
    case "card": noise(0.7, { f0: 3000, f1: 7000, q: 3, gain: 0.03 }); glass(SCALE[10 + (i % 4)], 0.03, 0.1); break;
    case "cube": glass(SCALE[Math.min(15, 5 + i * 2)], 0.07); noise(0.6, { f0: 500, f1: 2600, q: 1.3, gain: 0.022, attack: 0.12 }); break;
    case "burst": for (let k = 0; k < 9; k++) glass(SCALE[15 - k], 0.04, k * 0.045); noise(1.1, { f0: 5000, f1: 900, q: 0.8, gain: 0.05 }); break;
    case "page": noise(0.75, { f0: 300, f1: 3200, q: 0.9, gain: 0.06, attack: 0.25 }); break;
    case "menu": marimba(SCALE[i ? 7 : 9], 0.07); marimba(SCALE[i ? 9 : 7], 0.07, 0.08); break;
    case "lang": glass(SCALE[12], 0.05); break;
    case "buddy": for (let k = 0; k < 3; k++) tone(rnd(1800, 2600), { gain: 0.018, decay: 0.07, glide: 1.4, at: k * 0.08 }); break;
    case "line": glass(SCALE[5 + (i % 8)], 0.045); break;
    case "pause": tone(SCALE[i ? 4 : 6], { gain: 0.06, decay: 0.08, type: "triangle" }); break;
    case "open": marimba(SCALE[i ? 9 : 6], 0.06); break;
    case "sent": [0, 2, 4, 7].forEach((k, j) => glass(SCALE[6 + k], 0.05, j * 0.09)); break;
    case "on": [0, 2, 4].forEach((k, j) => marimba(SCALE[6 + k], 0.07, j * 0.1)); break;
  }
}

async function start() {
  if (!ctx && !build()) return;
  // a browser that blocks sound leaves resume() waiting, so don't wait on it for long
  if (ctx!.state !== "running") await Promise.race([ctx!.resume().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
  if (ctx!.state !== "running") return;
  master.gain.cancelScheduledValues(now());
  master.gain.setTargetAtTime(0.9, now(), 0.35); // a gentle second in
  if (!stopGarden) stopGarden = garden();
}
function stop() {
  if (!ctx) return;
  master.gain.cancelScheduledValues(now());
  master.gain.setTargetAtTime(0.0001, now(), 0.25);
  const g = stopGarden; stopGarden = null;
  timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); timers = [];
  setTimeout(() => { g?.(); if (!on) ctx?.suspend(); }, 1200);
}

export function sound() {
  const btns = () => Array.from(document.querySelectorAll<HTMLButtonElement>("[data-sound]"));
  const playing = () => on && !!ctx && ctx.state === "running";
  // the buttons are part of each page, so they are found again after every page change
  const show = () => btns().forEach((b) => { b.setAttribute("aria-pressed", String(on)); b.toggleAttribute("data-wait", on && !playing()); });
  const save = () => { try { localStorage.setItem(KEY, on ? "1" : "0"); } catch {} };
  addEventListener("page:start", show);
  addEventListener("page:swap", show);
  document.addEventListener("click", async (e) => {
    if (!(e.target as Element).closest?.("[data-sound]")) return;
    on = !on; save(); show();
    if (on) { await start(); play({ name: "on" }); } else stop();
    show();
  });
  // on unless the visitor turned it off before: straight away where the browser allows it,
  // otherwise at the very first touch or key anywhere on the site
  try { on = localStorage.getItem(KEY) !== "0"; } catch { on = true; }
  show();
  const EV = ["pointerdown", "keydown", "touchend"];
  const unwake = () => EV.forEach((t) => removeEventListener(t, wake, true));
  const wake = (e: Event) => {
    if ((e.target as Element)?.closest?.("[data-sound]")) return; // that click decides by itself
    if (!on) { unwake(); return; }
    start().then(() => { if (playing()) unwake(); show(); });
  };
  if (on) {
    EV.forEach((t) => addEventListener(t, wake, true));
    start().then(() => { if (playing()) unwake(); show(); });
  }
  // quiet when the tab is not looked at
  document.addEventListener("visibilitychange", () => {
    if (!ctx || !on) return;
    document.hidden ? ctx.suspend() : ctx.resume();
  });
  addEventListener("sfx", (e) => play((e as CustomEvent<Sfx>).detail));

  // pointing at something you can use: a small soft note, its pitch set by where the thing sits in its group
  const USE = "a, button, summary, [data-card], select, input, textarea";
  document.addEventListener("pointerover", (e) => {
    if (!on || e.pointerType !== "mouse") return;
    const el = (e.target as Element).closest?.(USE);
    if (!el || el === hoverEl) return;
    hoverEl = el;
    if (el.matches(".hx__stage") && !(e.target as Element).closest(".hx__hit")) return;
    const t = performance.now();
    if (t - lastHover < 70) return;
    lastHover = t;
    const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    play({ name: el.closest("[data-card]") ? "card" : "hover", i });
  });
  document.addEventListener("pointerout", (e) => { if (!(e.relatedTarget as Element | null)?.closest?.(USE)) hoverEl = null; });
  // using it: a wooden note (the page change, the menu and the languages have their own)
  document.addEventListener("click", (e) => {
    if (!on) return;
    const el = (e.target as Element).closest?.(USE);
    if (!el || el.matches("[data-sound], .top__menu, [data-lang-pick], summary, .lm__pause")) return;
    const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    play({ name: "click", i });
  });
  document.addEventListener("click", (e) => { if ((e.target as Element).closest?.("[data-lang-pick]")) play({ name: "lang" }); });
  // the questions on the About page
  document.addEventListener("toggle", (e) => {
    const d = e.target as HTMLDetailsElement;
    if (d instanceof HTMLDetailsElement && d.closest(".faq")) play({ name: "open", i: d.open ? 1 : 0 });
  }, true);
}
