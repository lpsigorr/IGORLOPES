/* Going from page to page: the same pixel wave as the Work cards. Click a link and dark pixels spread out
   from where you clicked, with a mint glow at the wave's front, until the screen is covered; a small mint
   capsule shows where you're going. The next page is fetched during the wave, so the wait is the wave.
   Then the new page is swapped in under the cover (Astro's ClientRouter: no reload, so the music goes on)
   and the pixels clear away from the same spot once it is set up.
   The router takes every link to another page of this site (and back and forward); new tabs, modified
   clicks, downloads and links to a place on the same page stay with the browser. A page the router can't
   take (one without it, like the 404) is a full load: it opens covered and clears the same way.
   Skipped entirely with reduced motion. */
import { reduceMotion } from "../gl/gl";

const NIGHT = "3, 18, 14", MINT = "124, 229, 119";
const KEY = "pw";

function overlay(name = "") {
  const el = document.createElement("div");
  el.className = "pw is-on";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<canvas></canvas>${name ? `<p class="pw__name"><span></span><b></b></p>` : ""}`;
  if (name) el.querySelector("b")!.textContent = name;
  // on <html>, beside the body, so it stays on screen while the body is swapped
  document.documentElement.appendChild(el);
  return el;
}

/** Runs the wave over the screen: "cover" fills it from (ox, oy), "clear" empties it towards the edges. */
function wave(canvas: HTMLCanvasElement, mode: "cover" | "clear", ox: number, oy: number, ms: number) {
  const g = canvas.getContext("2d")!;
  const W = (canvas.width = innerWidth), H = (canvas.height = innerHeight);
  const cell = W < 700 ? 34 : 46, cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
  const D = Math.max(Math.hypot(ox, oy), Math.hypot(W - ox, oy), Math.hypot(ox, H - oy), Math.hypot(W - ox, H - oy));
  const band = Math.max(220, D * 0.35);
  const t0 = performance.now();
  return new Promise<void>((done) => {
    const frame = (now: number) => {
      let p = Math.min(1, (now - t0) / ms);
      p = mode === "cover" ? p * p * (3 - 2 * p) : 1 - Math.pow(1 - p, 2);
      const front = p * (D + band);
      g.clearRect(0, 0, W, H);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * cell, y = r * cell;
        const d = Math.hypot(x + cell / 2 - ox, y + cell / 2 - oy);
        let t = Math.max(0, Math.min(1, (front - d) / band)); // 0 before the wave, 1 well behind it
        if (mode === "clear") t = 1 - t;
        if (t <= 0) continue;
        const s = Math.ceil(cell * t) + (t >= 1 ? 1 : 0), o = (cell - s) / 2;
        g.fillStyle = `rgb(${NIGHT})`;
        g.fillRect(x + o, y + o, s, s);
        const glow = (1 - t) * 0.9;
        if (glow > 0.03) { g.fillStyle = `rgba(${MINT}, ${glow.toFixed(3)})`; g.fillRect(x + o, y + o, s, s); }
      }
      if (p < 1) requestAnimationFrame(frame); else done();
    };
    requestAnimationFrame(frame);
  });
}

export function transitions() {
  const root = document.documentElement;
  // arriving by a full load: the page was opened covered (see the inline script in Base.astro); clear it
  let from: { x: number; y: number } | null = null;
  try { from = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch {}
  if (from && !reduceMotion) {
    const el = overlay();
    const canvas = el.querySelector("canvas")!;
    const g = canvas.getContext("2d")!;
    canvas.width = innerWidth; canvas.height = innerHeight;
    g.fillStyle = `rgb(${NIGHT})`; g.fillRect(0, 0, canvas.width, canvas.height);
    root.classList.remove("pw-in");
    const x = Math.min(1, Math.max(0, from.x)) * innerWidth, y = Math.min(1, Math.max(0, from.y)) * innerHeight;
    wave(canvas, "clear", x, y, 720).then(() => el.remove());
  } else root.classList.remove("pw-in");
  if (reduceMotion) return;

  // where the wave starts: the pointer when it went down on the link, else the link's middle, else the screen's
  let downX = -1, downY = -1, downAt = 0;
  addEventListener("pointerdown", (e) => { downX = e.clientX; downY = e.clientY; downAt = performance.now(); }, { capture: true, passive: true });

  let el: HTMLElement | null = null, covering: Promise<void> | null = null, ox = 0, oy = 0;
  document.addEventListener("astro:before-preparation", (e) => {
    const ev = e as Event & { loader: () => Promise<void>; sourceElement?: Element; signal: AbortSignal };
    const load = ev.loader;
    const a = ev.sourceElement instanceof HTMLElement ? ev.sourceElement : null;
    ev.loader = async () => {
      if (!el) {
        // a new wave (a second click during one keeps the cover that is already there)
        const r = a?.getBoundingClientRect();
        const fresh = performance.now() - downAt < 1500 && downX >= 0;
        ox = fresh ? downX : r && r.width ? r.left + r.width / 2 : innerWidth / 2;
        oy = fresh ? downY : r && r.height ? r.top + r.height / 2 : innerHeight / 2;
        const name = (a?.dataset.loadName || a?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 38);
        el = overlay(name);
        dispatchEvent(new CustomEvent("sfx", { detail: { name: "page" } }));
        const mine = el;
        covering = wave(el.querySelector("canvas")!, "cover", ox, oy, 620).then(() => { mine.classList.add("is-full"); });
      }
      await Promise.all([load(), covering]);
      // in case the router has to load the page in full after all (it opens covered and clears from here)
      try { sessionStorage.setItem(KEY, JSON.stringify({ x: ox / innerWidth, y: oy / innerHeight })); } catch {}
    };
  });
  // the new page is in and set up: the cover clears from the same spot
  addEventListener("page:start", () => {
    try { sessionStorage.removeItem(KEY); } catch {}
    if (!el) return;
    const done = el; el = null; covering = null;
    done.classList.remove("is-full"); // the capsule fades out as the pixels go
    wave(done.querySelector("canvas")!, "clear", ox, oy, 720).then(() => done.remove());
  });

  // coming back to a page kept by the browser (back button after a full load): no leftover cover
  addEventListener("pageshow", (e) => {
    if ((e as PageTransitionEvent).persisted) { document.querySelectorAll(".pw").forEach((x) => x.remove()); el = null; covering = null; root.classList.remove("pw-in"); }
  });
}
