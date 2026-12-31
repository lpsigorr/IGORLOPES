/* Pages change without the document reloading (Astro's ClientRouter): the next page is fetched and swapped in,
   so the music, the cursor and the smooth scroll keep going from page to page.
   What belongs to one page is set up with onPage(init): init gets an AbortSignal that ends with the page
   (pass it to addEventListener, check it in loops and timers) and may return its own cleanup.
   - First load: every init runs once all the scripts have run (DOMContentLoaded).
   - Another page: everything is taken down just before the swap (astro:before-swap), the html element gets
     back the classes the shared layer set (the router replaces them with the new page's), and every init runs
     again once the new page's scripts have run (astro:page-load).
   WebGL contexts and draw loops made while a page is on (gl/gl.ts) are released with it. */
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Init = (signal: AbortSignal) => void | (() => void);
const inits: { init: Init; order: number }[] = [];
let ctrl: AbortController | null = null;
let cleanups: (() => void)[] = [];

/** The signal of the page on screen (undefined while pages change). */
export const pageSignal = () => ctrl?.signal;

/** Sets something up for every page; lower `order` runs first (the shared layer before a page's own script). */
export function onPage(init: Init, order = 0) {
  inits.push({ init, order });
  if (ctrl) run(init); // a page script that arrived after the page started
}

function run(init: Init) {
  try {
    const done = init(ctrl!.signal);
    if (typeof done === "function") cleanups.push(done);
  } catch (e) { console.error(e); }
}

function start() {
  if (ctrl) return;
  ctrl = new AbortController();
  cleanups = [];
  [...inits].sort((a, b) => a.order - b.order).forEach((i) => run(i.init));
  dispatchEvent(new Event("page:start"));
}

function stop() {
  if (!ctrl) return;
  const c = ctrl;
  ctrl = null;
  dispatchEvent(new Event("page:stop"));
  c.abort();
  cleanups.reverse().forEach((f) => { try { f(); } catch (e) { console.error(e); } });
  cleanups = [];
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

// the classes the shared layer puts on <html>, kept through the swap (page ones such as is-locked are not, nor the
// smooth scroll's passing states, which it sets again itself)
const KEEP = /^(is-moving|is-still|is-phone|has-mouse|has-cursor|lenis|lenis-stopped|lenis-autoToggle)$/;
let kept: string[] = [];
document.addEventListener("astro:before-swap", () => {
  stop();
  kept = Array.from(document.documentElement.classList).filter((c) => KEEP.test(c));
});
document.addEventListener("astro:after-swap", () => {
  document.documentElement.classList.add(...kept);
  dispatchEvent(new Event("page:swap"));
});
document.addEventListener("astro:page-load", start);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
else queueMicrotask(start);
