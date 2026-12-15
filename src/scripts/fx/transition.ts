/* Going from page to page: the same pixel wave as the Work cards. Click a link and dark pixels spread out
   from where you clicked, with a mint glow at the wave's front, until the screen is covered; a small mint
   capsule shows where you're going. The next page is fetched during the wave, so the wait is the wave.
   The new page opens covered and the pixels clear away from the same spot.
   Every link to another page of this site takes part; new tabs, modified clicks, downloads, links to a place
   on the same page and data-no-wave links don't. Skipped entirely with reduced motion. */
import { reduceMotion } from "../gl/gl";

const NIGHT = "3, 18, 14", MINT = "124, 229, 119";
const KEY = "pw";

function overlay(name = "") {
  const el = document.createElement("div");
  el.className = "pw is-on";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<canvas></canvas>${name ? `<p class="pw__name"><span></span><b></b></p>` : ""}`;
  if (name) el.querySelector("b")!.textContent = name;
  document.body.appendChild(el);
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
  // arriving: the page was opened covered (see the inline script in Base.astro); clear it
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

  let busy = false;
  document.addEventListener("click", async (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
    if (!a || busy || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== "_self") || a.hasAttribute("download") || a.hasAttribute("data-no-wave")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // same page (or a place on it)
    e.preventDefault();
    busy = true;
    const name = (a.dataset.loadName || a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 38);
    const el = overlay(name);
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "page" } }));
    const x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
    const fetched = fetch(url.href, { credentials: "same-origin" }).catch(() => null);
    await wave(el.querySelector("canvas")!, "cover", x, y, 620);
    el.classList.add("is-full");
    await Promise.race([fetched, new Promise((r) => setTimeout(r, 900))]);
    try { sessionStorage.setItem(KEY, JSON.stringify({ x: x / innerWidth, y: y / innerHeight })); } catch {}
    location.href = url.href;
  });

  // coming back with the browser's back button: no leftover cover
  addEventListener("pageshow", (e) => {
    if ((e as PageTransitionEvent).persisted) { document.querySelectorAll(".pw").forEach((x) => x.remove()); busy = false; root.classList.remove("pw-in"); }
  });
}
