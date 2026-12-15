/* The home page's own behaviour (the shared layer, buddy, loader and cursor, is in play.ts).
   - Hero: the cube. Drag to spin it, hover to dent it. Click it (or press Enter on it): the label goes
     "Click me", "Keep clicking", "Harder", "One more", each click squashes it harder, and the last one
     bursts it into the points of Igor's face.
   - Story: short batches, each settling in the middle of the screen before it fades in word by word, and
     fading out before the next arrives. A "keep scrolling" cue (with the batch number) stays at the bottom and
     bounces when you stop. The face loosens into a faint cloud behind the text.
   - End: the face pulls back together (or forms for the first time, if the cube was never burst).
   Reduced motion: the story is lit from the start, the face fades in without flying. */
import { Jelly } from "./gl/jelly";
import { face, type Face } from "./gl/face";
import { reduceMotion, finePointer } from "./gl/gl";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const TAPS = 4;

function hero(f: Face) {
  const hx = document.querySelector<HTMLElement>(".hx");
  const canvas = hx?.querySelector<HTMLCanvasElement>(".hx__jelly");
  const stage = hx?.querySelector<HTMLButtonElement>(".hx__stage");
  const tap = hx?.querySelector<HTMLElement>(".hx__tap b");
  if (!hx || !canvas || !stage || !tap) return;
  const labels = (stage.dataset.taps || "").split("|");
  const j = new Jelly(canvas, { floor: 0, ice: 1 });
  if (!j.ok || !f.ok) { hx.classList.add("no-gl"); return; }
  // the page only scrolls once the cube is burst (not with reduced motion, and not when coming back mid-page).
  // Clicking it 4 times is the fun way; scrolling, swiping up, a scroll key or an in-page link bursts it at once,
  // so nobody is ever stuck on the first screen.
  const lock = !reduceMotion && scrollY < 40 && !location.hash;
  if (lock) { document.documentElement.classList.add("is-locked"); dispatchEvent(new CustomEvent("scroll-lock", { detail: true })); hx.classList.add("is-held"); }

  let count = 0, burst = false;
  const pop = () => { tap.parentElement!.classList.remove("is-pop"); void tap.offsetWidth; tap.parentElement!.classList.add("is-pop"); };
  const explode = () => {
    burst = true;
    hx.classList.add("is-burst");
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "burst" } }));
    stage.disabled = true;
    j.kick(1.75, 3.2);
    setTimeout(() => {
      const r = canvas.getBoundingClientRect();
      f.burst(r.left + r.width / 2, r.top + r.height * 0.52);
      hx.classList.add("is-face");
      document.querySelector(".world")?.classList.add("is-named");
      document.querySelector<HTMLElement>(".world")?.style.setProperty("--halo", "1");
    }, reduceMotion ? 0 : 160);
    // and now the page may scroll
    setTimeout(() => { document.documentElement.classList.remove("is-locked"); dispatchEvent(new CustomEvent("scroll-lock", { detail: false })); hx.classList.remove("is-held"); }, reduceMotion ? 0 : 900);
    // the cube's canvas goes away for good, and its loop with it
    setTimeout(() => { canvas.style.display = "none"; }, 900);
  };
  // trying to move on before the burst: it bursts, and the page is free
  if (lock) {
    const go = () => { if (!burst) explode(); };
    addEventListener("wheel", (e) => { if (e.deltaY > 0) go(); }, { passive: true });
    let ty = 0, onCube = false;
    addEventListener("touchstart", (e) => { ty = e.touches[0]?.clientY ?? 0; onCube = !!(e.target as Element).closest?.(".hx__stage"); }, { passive: true });
    // a swipe up anywhere but on the cube (dragging the cube spins it)
    addEventListener("touchmove", (e) => { if (!onCube && ty - (e.touches[0]?.clientY ?? ty) > 24) go(); }, { passive: true });
    addEventListener("keydown", (e) => {
      if (!["ArrowDown", "PageDown", "End", " "].includes(e.key)) return;
      if (e.key === " " && (e.target as Element).closest?.("a, button, input, textarea, select")) return;
      go();
    });
    // the skip link, "Scroll down" and any other link within the page
    document.addEventListener("click", (e) => { if ((e.target as Element).closest?.('a[href^="#"]')) go(); });
  }
  let dragging = false, lx = 0, ly = 0, moved = 0, lastT = 0;
  stage.addEventListener("click", () => {
    if (burst || moved > 6) return;
    count++;
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "cube", i: count } }));
    if (count >= TAPS) { explode(); return; }
    tap.textContent = labels[count] || labels[labels.length - 1];
    pop();
    // each click squashes harder and wobbles longer
    j.kick(0.72 - count * 0.06, 1.4 + count * 0.7);
    j.wob.v += count * 1.6;
  });
  if (reduceMotion) return;

  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const s = Math.min(r.width, r.height) / 2;
    return [(e.clientX - (r.left + r.width / 2)) / s, -(e.clientY - (r.top + r.height / 2)) / s];
  };
  stage.addEventListener("pointerdown", (e) => {
    if (burst) return;
    dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; lastT = performance.now();
    stage.setPointerCapture(e.pointerId);
    const [x, y] = local(e);
    j.press(x, y, true);
  });
  stage.addEventListener("pointermove", (e) => {
    if (burst) return;
    const [x, y] = local(e);
    if (dragging) {
      const now = performance.now(), dt = Math.max(8, now - lastT) / 1000;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      moved += Math.abs(dx) + Math.abs(dy);
      j.yaw += dx * 0.011; j.pitch = clamp(j.pitch + dy * 0.008, -1.4, 0.6);
      j.vyaw = clamp(dx * 0.011 / dt, -14, 14); j.vpitch = clamp(dy * 0.008 / dt, -8, 8);
      lx = e.clientX; ly = e.clientY; lastT = now;
      j.press(x, y, true);
    } else if (finePointer) {
      j.press(x, y, Math.hypot(x, y) < 0.8);
    }
  });
  const up = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    const [x, y] = local(e);
    j.press(x, y, finePointer && Math.hypot(x, y) < 0.8);
  };
  stage.addEventListener("pointerup", up);
  stage.addEventListener("pointercancel", up);
  stage.addEventListener("pointerleave", () => { if (!dragging) j.poke.to = 0; });
  // scrolling shakes it a little
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const d = scrollY - lastY; lastY = scrollY;
    if (!burst) j.wob.v += clamp(Math.abs(d) * 0.05, 0, 2.5);
  }, { passive: true });
  // a hello when the page opens
  setTimeout(() => j.kick(1.3, 1.2), 450);
}

function story() {
  // One screen per line, its text in the middle. The line nearest the middle of the screen is lit (word by word);
  // the page always comes to rest on a line, never between two:
  // - computer: one wheel gesture (or arrow key, Page Down, Space) = one line, glided to; a hard flick can't skip any
  // - phone: the page follows the finger, and on release glides to the next line (or back, for a tiny nudge):
  //   a soft swipe is enough, a hard one still moves one line
  const blocks = Array.from(document.querySelectorAll<HTMLElement>(".st__b"));
  if (!blocks.length) return;
  const root = document.documentElement;
  const hint = document.querySelector<HTMLElement>(".st__hint");
  const count = hint?.querySelector("b");
  const end = document.querySelector<HTMLElement>(".endx");
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // where the page has to be for line i to sit in the middle of the screen (-1: the top, with the hero)
  const spot = (i: number) => { if (i < 0) return 0; const r = blocks[i].getBoundingClientRect(); return Math.round(scrollY + r.top + r.height / 2 - innerHeight / 2); };
  const nearest = () => {
    let at = 0, d = Infinity;
    blocks.forEach((_, i) => { const di = Math.abs(spot(i) - scrollY); if (di < d) { d = di; at = i; } });
    return { at, d };
  };
  // the line to go to from here, one step in a direction; -1 = back up to the hero; null = past the story, scroll freely
  const next = (dir: number, y = scrollY) => {
    const n = blocks.length, last = spot(n - 1);
    if (dir > 0) {
      if (y >= last - 2) return null;
      for (let i = 0; i < n; i++) if (spot(i) > y + 2) return i;
    } else {
      if (y > last + innerHeight * 0.55 || y <= 2) return null;
      for (let i = n - 1; i >= 0; i--) if (spot(i) < y - 2) return i;
      return -1;
    }
    return null;
  };

  let busy = false, idle = 0, settle = 0, touching = false;
  const go = (i: number) => {
    busy = true;
    dispatchEvent(new CustomEvent("scroll-go", { detail: { y: spot(i), done: () => { busy = false; } } }));
  };

  // the wheel (computer, through the smooth scroll): a new gesture moves one line; the rest of the gesture,
  // and the inertia a trackpad keeps sending, is swallowed
  let lastT = 0, lastA = 0;
  (window as unknown as { __wheelGate?: (dy: number, e: WheelEvent) => boolean }).__wheelGate = (dy, e) => {
    if (e.ctrlKey || root.classList.contains("is-locked") || Math.abs(dy) < 1) return false;
    const k = next(Math.sign(dy));
    if (k === null) return false;
    const now = performance.now(), a = Math.abs(dy);
    // a new gesture: after a pause, a mouse wheel notch (same size as the last one), or a push that grows again
    const fresh = now - lastT > 220 || (a >= 40 && a === lastA) || a > lastA * 1.6 + 6;
    lastT = now; lastA = a;
    if (busy) return true;
    // between two lines (coming in from the top, or a glide that was cut): always settle on the next one
    if (fresh || nearest().d > 3) go(k);
    return true;
  };

  // keys, the same way
  addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement;
    if (t.closest("input, textarea, select, [contenteditable]") || (e.key === " " && t.closest("a, button"))) return;
    const dir = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey) ? 1 : e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey) ? -1 : 0;
    if (!dir || root.classList.contains("is-locked")) return;
    const k = next(dir);
    if (k === null) return;
    e.preventDefault();
    if (!busy) go(k);
  });

  // a phone: inside the story the finger drives the page itself, so a swipe can never fly past a line
  if (!fine && !reduceMotion) {
    let y0 = 0, sy = 0, dir = 0, active = false, lastY = 0, lastT = 0, v = 0;
    addEventListener("touchstart", (e) => {
      active = false; dir = 0;
      if (e.touches.length !== 1) return;
      sy = lastY = e.touches[0].clientY; lastT = performance.now(); y0 = scrollY; v = 0;
    }, { passive: true });
    addEventListener("touchmove", (e) => {
      if (e.touches.length !== 1) { active = false; return; }
      const cy = e.touches[0].clientY, now = performance.now();
      v = (lastY - cy) / Math.max(8, now - lastT); lastY = cy; lastT = now;
      const dy = sy - cy;
      if (!dir) {
        if (Math.abs(dy) < 6) return;
        dir = Math.sign(dy);
        // only inside the story; leaving it (up past the first screen, down past the last line) stays native
        active = !busy && !root.classList.contains("is-locked") && !root.classList.contains("menu-open") && next(dir, y0) !== null;
      }
      if (!active) return;
      if (e.cancelable) e.preventDefault();
      window.scrollTo(0, y0 + dy);
    }, { passive: false });
    addEventListener("touchend", () => {
      if (!active) return;
      active = false;
      const moved = scrollY - y0;
      const k = next(dir, y0);
      // far enough or quick enough in the swipe's direction: the next line; a tiny nudge: back where it was
      if (k !== null && Math.sign(moved) === dir && (Math.abs(moved) > innerHeight * 0.045 || Math.abs(v) > 0.2)) go(k);
      else {
        let back = -1, d = y0;
        blocks.forEach((_, i) => { const di = Math.abs(spot(i) - y0); if (di < d) { d = di; back = i; } });
        go(back);
      }
    });
    addEventListener("touchcancel", () => { if (active) { active = false; rest(); } });
  }

  // a phone (or a scrollbar drag): if the page stops between two lines, it settles on the nearest one
  // or between the hero and the first line (only up to the last line, so leaving the story is never held back)
  addEventListener("touchstart", () => { touching = true; clearTimeout(settle); }, { passive: true });
  addEventListener("touchend", () => { touching = false; }, { passive: true });
  const rest = () => {
    if (busy || touching || reduceMotion) return;
    const n = blocks.length, y = scrollY;
    if (y <= 3 || y >= spot(n - 1) - 3) return;
    const { at, d } = nearest();
    if (y < spot(0) && y < d) go(-1); // nearer the hero than the first line
    else if (d > 3) go(at);
  };

  let lastAt = -1;
  const set = () => {
    const { at: near, d } = nearest();
    const at = d < innerHeight * 0.5 ? near : -1;
    blocks.forEach((b, i) => b.classList.toggle("is-in", i === at || reduceMotion));
    clearTimeout(settle);
    settle = window.setTimeout(rest, fine ? 260 : 180);
    if (!hint) return;
    // the cue: on screen through the whole story, with where you are; gone at the end
    const er = end?.getBoundingClientRect();
    const show = at >= 0 && !(er && er.top < innerHeight * 0.75);
    hint.classList.toggle("is-on", show);
    if (count && at >= 0) count.textContent = String(at + 1);
    if (at >= 0 && at !== lastAt) dispatchEvent(new CustomEvent("sfx", { detail: { name: "line", i: at } }));
    lastAt = at;
    hint.classList.remove("is-nudge");
    clearTimeout(idle);
    // stopped for a moment? it bounces to say: keep going
    if (show && !reduceMotion) idle = window.setTimeout(() => hint.classList.add("is-nudge"), 2200);
  };
  addEventListener("scroll", set, { passive: true });
  addEventListener("resize", set);
  set();
}

function scroll(f: Face) {
  const w = document.querySelector<HTMLElement>(".world");
  const hx = document.querySelector<HTMLElement>(".hx");
  const end = document.querySelector<HTMLElement>(".endx");
  if (!w || !hx || !end) return;
  const set = () => {
    const h = hx.offsetHeight;
    const out = clamp((scrollY - h * 0.2) / (h * 0.6), 0, 1);
    const r = end.getBoundingClientRect();
    const back = clamp((innerHeight - r.top) / (innerHeight * 0.75), 0, 1);
    hx.style.setProperty("--out", clamp(scrollY / (h * 0.8), 0, 1).toFixed(3));
    w.style.setProperty("--out", clamp(scrollY / (h * 0.8), 0, 1).toFixed(3));
    // the shader darkens behind the story, and comes back for the end
    const veil = out * (1 - back);
    w.style.setProperty("--veil", (veil * veil * (3 - 2 * veil) * 0.6).toFixed(3));
    w.querySelector("canvas")?.toggleAttribute("data-dim", veil > 0.98);
    w.style.setProperty("--photo", (1 - veil * 0.75).toFixed(3));
    f.setScatter(out * (1 - back));
    w.style.setProperty("--halo", f.on ? (1 - out * (1 - back)).toFixed(3) : "0");
    if (!f.on && back > 0.4) f.appear();
  };
  addEventListener("scroll", set, { passive: true });
  addEventListener("resize", set);
  set();
}

export function home() {
  const canvas = document.querySelector<HTMLCanvasElement>(".world__face");
  const f = canvas ? face(canvas, canvas.dataset.face || "") : null;
  if (!f || !f.ok) document.querySelector(".world")?.classList.add("no-face");
  const ff = f && f.ok ? f : ({ ok: false, burst() {}, appear() {}, setScatter() {}, on: true } as unknown as Face);
  hero(ff);
  story();
  scroll(ff);
}
