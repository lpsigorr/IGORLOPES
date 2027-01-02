/* About on the home page (components/About.astro), on a computer.
   The text scrolls as on any page, in the left column: nothing holds the scroll. Igor's face in points (the
   background face, scripts/gl/face.ts: home.ts moves it here) stays on screen on the right, and each fact, as its
   text comes up the screen, comes out of the face in the site's capsules: 1 Brussels, pinned by his head; 2 his
   languages, as speech bubbles from his mouth; 3 his disciplines, circling his head; 4 his tools, drifting
   around him; 5 the last line and the way to the form. The capsules follow the text exactly: out of the face one
   after another as it rises, held while it is in the middle, back into the face as it leaves at the top.
   A click on the face scatters it into points; it pulls itself back together.
   Narrow windows, phones and reduced motion: nothing moves here (the photo and the cards, see the styles). */
import { aboutFrame } from "./gl/face";
import { reduceMotion, loop } from "./gl/gl";

const FACE_AR = 800 / 796; // public/media/igor/face-color.webp

type Word = { el: HTMLElement; step: number; j: number; n: number; kind: string; show: number; x: number; y: number };

const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export function about(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>("[data-about]");
  if (!root || reduceMotion) return;
  const facts = Array.from(root.querySelectorAll<HTMLElement>(".ab1__fact"));
  const hit = root.querySelector<HTMLButtonElement>(".ab1__hit")!;
  const text = root.querySelector<HTMLElement>(".ab1__text")!;
  const words: Word[] = Array.from(root.querySelectorAll<HTMLElement>(".ab1__w")).map((el) => ({
    el, step: Number(el.dataset.step), j: Number(el.dataset.j), n: Number(el.dataset.n),
    kind: (el.className.match(/ab1__w--(\w+)/) || [])[1] || "", show: 0, x: 0, y: 0,
  }));
  let step = -1, time = 0, W = innerWidth, H = innerHeight, F = aboutFrame(W, H, FACE_AR), textRight = 0;
  const size = () => {
    W = innerWidth; H = innerHeight; F = aboutFrame(W, H, FACE_AR);
    const r = text.getBoundingClientRect();
    textRight = r.right + 24;
    Object.assign(hit.style, { left: `${F.x + F.w * 0.22}px`, top: `${F.y}px`, width: `${F.w * 0.56}px`, height: `${F.h * 0.75}px` });
  };
  size();
  addEventListener("resize", size, { signal });

  // only on a screen wide enough for the text column and the face side by side; below that, the phone layout
  // (the photo and the cards). It follows the window as it is resized.
  const wide = matchMedia("(min-width: 900px)");
  let live = false;
  const setLive = () => {
    live = wide.matches;
    root.classList.toggle("is-live", live);
    if (!live) { for (const w of words) { w.show = 0; w.el.style.opacity = "0"; } step = -1; facts.forEach((el) => el.classList.remove("is-on")); }
    size();
    dispatchEvent(new Event("scroll"));
  };
  setLive();
  wide.addEventListener("change", setLive, { signal });

  const setStep = (s: number) => {
    if (s === step) return;
    step = s;
    facts.forEach((el) => el.classList.toggle("is-on", Number(el.dataset.step) === s));
    root.dataset.step = String(s);
    if (s) dispatchEvent(new CustomEvent("sfx", { detail: { name: "line", i: s + 2 } }));
  };

  // where a capsule goes, around the face
  const target = (w: Word) => {
    const fx = F.x + F.w * 0.5, mouthY = F.y + F.h * 0.53;
    if (w.kind === "pin") return { x: fx + F.w * 0.34, y: F.y + F.h * 0.1 + Math.sin(time * 1.1) * 4, z: 1 };
    if (w.kind === "talk") {
      const side = w.j % 2 ? 1 : -1, row = Math.floor(w.j / 2);
      return { x: fx + side * F.w * (0.4 + row * 0.06), y: mouthY - F.h * (0.02 + row * 0.2) + Math.sin(time * 0.9 + w.j) * 3, z: 1 };
    }
    if (w.kind === "ring") {
      const a = (w.j / w.n) * Math.PI * 2 + time * 0.22;
      const z = Math.sin(a);
      return { x: fx + Math.cos(a) * F.w * 0.56, y: F.y + F.h * 0.4 + z * F.h * 0.09, z };
    }
    // the tools: a loose cloud around him, drifting, kept clear of the text column
    const a = w.j * 2.39996 + time * 0.06, r = 0.52 + 0.16 * ((w.j * 0.618) % 1);
    const x = fx + Math.cos(a) * F.w * r * 1.05 + Math.sin(time * 0.5 + w.j) * 6;
    const y = F.y + F.h * 0.44 + Math.sin(a) * F.h * r * 0.62 + Math.cos(time * 0.4 + w.j) * 5;
    return { x: Math.max(textRight, Math.min(W - 24, x)), y: Math.max(F.y + 20, Math.min(H - 30, y)), z: 0.6 + 0.4 * Math.sin(a + 1) };
  };

  // where each fact's text is: 0 as its middle comes up past the bottom of the screen, 1 as it leaves at the top
  const place = new Map<number, number>();
  const frame = (dt: number) => {
    if (!live) return;
    time += dt;
    let best = 0, bestD = Infinity;
    for (const el of facts) {
      const r = el.getBoundingClientRect(), c = (r.top + r.height / 2) / H, k = Number(el.dataset.step);
      place.set(k, Math.min(1.2, Math.max(-0.2, (1.05 - c) / 0.9)));
      const d = Math.abs(c - 0.5);
      if (d < bestD && c > 0.08 && c < 0.95) { bestD = d; best = k; }
    }
    setStep(best);
    const fx = F.x + F.w * 0.5, fy = F.y + F.h * 0.45;
    for (const w of words) {
      // out of the face one after another as the text rises, held in the middle, back in as it leaves
      const local = place.get(w.step) ?? 0;
      const spread = w.kind === "swarm" ? 0.012 : 0.03, a0 = 0.04 + Math.min(0.2, w.j * spread);
      w.show = smooth(a0, a0 + 0.22, local) * (1 - smooth(0.74, 0.96, local));
      if (w.show < 0.002) { if (w.el.style.opacity !== "0") w.el.style.opacity = "0"; continue; }
      const t = target(w);
      const e = 1 - Math.pow(1 - w.show, 3);
      // out of the face and back into it
      w.x = fx + (t.x - fx) * e; w.y = fy + (t.y - fy) * e;
      const back = w.kind === "ring" ? Math.max(0, -t.z) : 0;
      const s = (0.6 + 0.4 * e) * (1 - back * 0.22) * (w.kind === "swarm" ? 0.85 + 0.15 * t.z : 1);
      const o = w.show * (1 - back * 0.65);
      w.el.style.transform = `translate3d(${w.x.toFixed(1)}px, ${w.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`;
      w.el.style.opacity = o.toFixed(3);
      w.el.style.zIndex = String(Math.round(100 + t.z * 50));
    }
  };
  loop(root, (_t, dt) => frame(dt), "200px");

  // a click on the face scatters it from that point (home.ts passes it to the face)
  hit.addEventListener("click", (e) => {
    dispatchEvent(new CustomEvent("face-poke", { detail: { x: e.clientX, y: e.clientY } }));
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "burst" } }));
  }, { signal });
}
