/* The home page's own behaviour (the shared layer, buddy, loader and cursor, is in play.ts).
   - Hero: the cube of green resin. Drag to spin it. Each click (or tap, or Enter) turns it into the next thing
     Igor loves, with his reason under it: green, boxing, chess, art, travel, food (a boxing glove, a chess king,
     a brush, a plane, a burger). The click after the burger bursts it into the points of Igor's face.
     Scrolling, a swipe up, a scroll key or an in-page link bursts it at once.
   - A phone: no cube to click; the face gathers from its points by itself as the page opens, with the name behind
     it. The story lights up line by line as you scroll, but the page is never moved for you (see gl/gl.ts).
   - Story: short batches, each settling in the middle of the screen before it fades in word by word, and
     fading out before the next arrives. A "keep scrolling" cue (with the batch number) stays at the bottom and
     bounces when you stop. The face loosens into a faint cloud behind the text.
   - After the story the face stays a faint cloud behind the sections. In About it pulls back together, smaller and
     right of the text, with the facts coming out around it (scripts/about.ts); a click there scatters it again.
   Reduced motion: the story is lit from the start, the face fades in without flying. */
import { Jelly } from "./gl/jelly";
import { face, type Face } from "./gl/face";
import { reduceMotion, finePointer, phone } from "./gl/gl";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
// the order of the shapes (their numbers in the shader: 0 cube, 1 glove, 2 king, 3 brush, 4 burger, 5 plane):
// green, boxing, chess, art, travel, then food (the food of the places he travels to)
const ORDER = [0, 1, 2, 3, 5, 4];
// how each shape is held: the cube, the king and the burger turn round; the glove, the brush and the plane
// read best from one side, so they sway gently around it (see Jelly.yawHome)
const POSE: Record<number, { pitch: number; home: number | null; swing?: number }> = {
  0: { pitch: -0.62, home: null },
  1: { pitch: -0.18, home: 0.1, swing: 0.32 },
  2: { pitch: -0.2, home: null },
  3: { pitch: -0.22, home: 0.3, swing: 0.4 },
  4: { pitch: -0.45, home: null },
  5: { pitch: -0.34, home: 0.85, swing: 0.4 },
};
// this visit of the page: every listener on the window or the document ends with it (see page.ts)
let signal!: AbortSignal;

function hero(f: Face) {
  const hx = document.querySelector<HTMLElement>(".hx");
  const canvas = hx?.querySelector<HTMLCanvasElement>(".hx__jelly");
  const stage = hx?.querySelector<HTMLButtonElement>(".hx__stage");
  const tap = hx?.querySelector<HTMLElement>(".hx__tap b");
  const why = hx?.querySelector<HTMLElement>(".hx__why");
  if (!hx || !canvas || !stage || !tap) return;
  // a phone: no cube; the face gathers from its points by itself, the name behind it (what the burst shows on a computer)
  if (phone) {
    setTimeout(() => {
      if (signal.aborted) return;
      f.appear();
      const w = document.querySelector<HTMLElement>(".world");
      w?.classList.add("is-named"); w?.style.setProperty("--halo", "1");
    }, 300);
    return;
  }
  const labels = (stage.dataset.taps || "").split("|"); // the first shape, the ones in between, the last one
  let likes: [string, string][] = [];
  try { likes = JSON.parse(stage.dataset.likes || "[]"); } catch {}
  const j = new Jelly(canvas, { floor: 0, ice: 1 });
  j.core = j.coreTo = 1; // the glass cube holds its liquid; the objects it becomes are solid glass
  if (!j.ok || !f.ok) { hx.classList.add("no-gl"); return; }
  // The page only scrolls once the cube is burst (not with reduced motion). Clicking it 4 times is the fun way;
  // scrolling, swiping up, a scroll key or an in-page link bursts it at once, so nobody is ever stuck on the first
  // screen. And it happens every time the visitor is back on the first screen: after a reload, a step back, or
  // scrolling (or a link) all the way up, the face goes, the cube comes back, and the hero starts over.
  const root = document.documentElement;
  const nav = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
  let step = 0, burst = false, held = false;
  // each burst gets a number: a timer left from an earlier burst does nothing once the hero has started over
  let gen = 0;
  const hold = () => {
    if (held || burst || reduceMotion) return;
    held = true;
    root.classList.add("is-locked"); dispatchEvent(new CustomEvent("scroll-lock", { detail: true })); hx.classList.add("is-held");
  };
  // the page is free: no hold any more (safe to call twice)
  const release = () => {
    if (!held && !root.classList.contains("is-locked")) return;
    held = false;
    root.classList.remove("is-locked"); dispatchEvent(new CustomEvent("scroll-lock", { detail: false })); hx.classList.remove("is-held");
  };
  const pop = (el: HTMLElement) => { el.classList.remove("is-pop"); void el.offsetWidth; el.classList.add("is-pop"); };
  const say = (title: string, reason: string) => {
    if (!why) return;
    why.querySelector("b")!.textContent = title;
    why.querySelector("span")!.textContent = reason;
    pop(why);
  };
  // a link clicked while the page is held (the skip link to the work): followed once the page is free
  let after: HTMLElement | null = null;
  // byScroll: the burst came from a scroll or a swipe, not from the last click
  const explode = (byScroll = false) => {
    burst = true;
    const g = ++gen;
    hx.classList.add("is-burst");
    if (why) { why.querySelector("b")!.textContent = ""; why.querySelector("span")!.textContent = stage.dataset.me || ""; pop(why); }
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "burst" } }));
    stage.disabled = true;
    j.kick(1.75, 3.2);
    setTimeout(() => {
      if (signal.aborted || g !== gen) return;
      const r = canvas.getBoundingClientRect();
      f.burst(r.left + r.width / 2, r.top + r.height * 0.52);
      hx.classList.add("is-face");
      document.querySelector(".world")?.classList.add("is-named");
      document.querySelector<HTMLElement>(".world")?.style.setProperty("--halo", "1");
    }, reduceMotion ? 0 : 160);
    // and now the page may scroll
    const free = () => {
      if (signal.aborted || g !== gen) return;
      release();
      if (after) {
        const el = after; after = null;
        // a section starts at the top (its own padding clears the bar); anything else stops just under the top bar
        const bar = el.matches("section") ? 0 : (document.querySelector<HTMLElement>(".top")?.offsetHeight ?? 0) + 8;
        dispatchEvent(new CustomEvent("scroll-go", { detail: { y: Math.max(0, Math.round(scrollY + el.getBoundingClientRect().top - bar)), done: () => el.focus({ preventScroll: true }) } }));
      }
    };
    if (reduceMotion || !byScroll) setTimeout(free, reduceMotion ? 0 : 900);
    else {
      // a scroll burst it: the page stays held until the face has formed and that scroll has stopped, or the
      // rest of the gesture (a trackpad keeps sending it for a second or two) would carry the page past the face.
      // The next scroll then goes on down as usual.
      const t0 = performance.now(); let last = t0;
      const still = () => { last = performance.now(); };
      addEventListener("wheel", still, { passive: true, signal });
      addEventListener("touchmove", still, { passive: true, signal });
      const wait = () => {
        if (signal.aborted) return;
        if (g !== gen) { removeEventListener("wheel", still); removeEventListener("touchmove", still); return; }
        const now = performance.now();
        // never longer than 2.6 seconds, even if the scroll keeps coming (someone scrolling again and again
        // because nothing seems to happen must not be held): the story swallows the rest of a gesture anyway
        if (now - t0 < 1800 || (now - last < 450 && now - t0 < 2600)) { setTimeout(wait, 100); return; }
        removeEventListener("wheel", still); removeEventListener("touchmove", still);
        free();
      };
      setTimeout(wait, 900);
    }
    // the cube's canvas goes away, and its loop with it (until the hero starts over)
    setTimeout(() => { if (g === gen) canvas.style.display = "none"; }, 900);
  };
  // the face gathered elsewhere (About) before the cube was burst: the hero quietly takes its after-burst look, and
  // if the page was still held, it lets go
  addEventListener("face-met", () => {
    if (burst) return;
    burst = true; gen++;
    release();
    hx.classList.add("is-burst", "is-face");
    stage.disabled = true;
    canvas.style.display = "none";
    if (why) { why.querySelector("b")!.textContent = ""; why.querySelector("span")!.textContent = ""; }
    document.querySelector(".world")?.classList.add("is-named");
  }, { signal });
  // trying to move on while held: it bursts, and the page is free
  const go = (byScroll = false) => { if (held && !burst) explode(byScroll); };
  addEventListener("wheel", (e) => { if (e.deltaY > 0) go(true); }, { passive: true, signal });
  let ty = 0, onCube = false;
  addEventListener("touchstart", (e) => { ty = e.touches[0]?.clientY ?? 0; onCube = !!(e.target as Element).closest?.(".hx__stage"); }, { passive: true, signal });
  // a swipe up anywhere but on the cube (dragging the cube spins it)
  addEventListener("touchmove", (e) => { if (!onCube && ty - (e.touches[0]?.clientY ?? ty) > 24) go(true); }, { passive: true, signal });
  addEventListener("keydown", (e) => {
    if (!["ArrowDown", "PageDown", "End", " "].includes(e.key)) return;
    if (e.key === " " && (e.target as Element).closest?.("a, button, input, textarea, select")) return;
    go();
  }, { signal });
  // the skip link, "Scroll down" and any other link within the page
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
    if (!a || !held) return;
    const to = a.getAttribute("href") || "";
    if (!burst && to.length > 1 && to !== "#story") after = document.querySelector<HTMLElement>(to);
    go();
  }, { signal });
  let dragging = false, lx = 0, ly = 0, moved = 0, lastT = 0, sx = 0, sy = 0;
  // the next thing, on a click only: it melts into a drop of resin and the drop takes the new shape (about a
  // second); a click while it is still turning is kept for right after
  let queued = false;
  const next = () => {
    if (burst) return;
    if (step >= ORDER.length - 1) { explode(); return; }
    if (j.blend < 1) { queued = true; return; }
    const id = ORDER[step + 1];
    if (!j.morphTo(id, 1.0)) return;
    step++;
    const pose = POSE[id];
    j.restPitch = pose.pitch; j.yawHome = pose.home; j.yawSwing = pose.swing ?? 0.45;
    j.iceTo = id === 0 ? 1 : 0.55; j.coreTo = id === 0 ? 1 : 0; // the objects are solid glass, so their shapes read at once
    j.kick(0.8, 1.5); j.vyaw += 4;
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "cube", i: step } }));
    tap.textContent = step === ORDER.length - 1 ? labels[2] || "" : labels[1] || "";
    pop(tap.parentElement!);
    if (likes[step]) say(likes[step][0], likes[step][1]);
  };
  j.onFrame = () => { if (queued && j.blend >= 1) { queued = false; next(); } };
  stage.addEventListener("click", () => { if (!burst && moved <= 6) next(); });
  // back on the first screen after being away: the face goes, the name with it, and the cube is there again as on
  // the first visit (the cube, "Click to meet me", green), held until it bursts again
  const startOver = () => {
    // nothing to undo: still the cube as it was when the visitor left
    if (!burst && step === 0) return;
    burst = false; gen++; step = 0; queued = false; after = null;
    f.hide();
    const w = document.querySelector<HTMLElement>(".world");
    w?.classList.remove("is-named"); w?.style.setProperty("--halo", "0");
    hx.classList.remove("is-burst", "is-face");
    stage.disabled = false;
    canvas.style.display = "";
    j.shapeA = j.shapeB = 0; j.blend = 1;
    j.restPitch = POSE[0].pitch; j.yawHome = POSE[0].home; j.yawSwing = 0.45;
    j.ice = j.iceTo = 1; j.core = j.coreTo = 1;
    j.kick(1.3, 1.2);
    tap.textContent = labels[0] || "";
    pop(tap.parentElement!);
    if (likes[0]) say(likes[0][0], likes[0][1]);
  };
  let away = false;
  const atTop = () => {
    if (scrollY > innerHeight * 0.9) { away = true; return; }
    if (scrollY > 3) return;
    if (away) { away = false; startOver(); }
    hold();
  };
  addEventListener("scroll", () => {
    // moved off the first screen while held, by something other than the visitor (the browser putting the page
    // back after a reload): the hold lets go at once and the cube waits for the way back up
    if (held && !burst && scrollY > innerHeight * 0.5) { release(); away = true; return; }
    atTop();
  }, { passive: true, signal });
  // the first screen: held at once on a plain visit at the top. A reload or a step back may put the page back
  // further down a moment after this runs (scrollY still reads 0 here), so that waits until the page is in place.
  if (nav === "reload" || nav === "back_forward") {
    const check = () => setTimeout(() => { if (!signal.aborted) atTop(); }, 300);
    if (document.readyState === "complete") check(); else addEventListener("load", check, { once: true, signal });
  } else if (!location.hash && scrollY < 40) hold();
  else away = true;
  if (reduceMotion) return;

  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const s = Math.min(r.width, r.height) / 2;
    return [(e.clientX - (r.left + r.width / 2)) / s, -(e.clientY - (r.top + r.height / 2)) / s];
  };
  stage.addEventListener("pointerdown", (e) => {
    if (burst) return;
    dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; lastT = performance.now(); sx = sy = 0;
    j.held = true; j.vyaw = j.vpitch = 0;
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
      // the side facing you follows the pointer, like turning a real thing in your hand: about one radian for
      // each object-radius on screen; across turns it round its upright, up and down tips it toward or away
      const r = canvas.getBoundingClientRect(), k = 1.1 / (0.27 * Math.min(r.width, r.height));
      j.yaw -= dx * k; j.pitch = clamp(j.pitch - dy * k, -1.45, 1.1);
      // its speed, smoothed, for the throw when it is let go
      sx = sx * 0.5 + (-dx * k / dt) * 0.5; sy = sy * 0.5 + (-dy * k / dt) * 0.5;
      lx = e.clientX; ly = e.clientY; lastT = now;
      j.press(x, y, true);
    } else if (finePointer) {
      j.press(x, y, Math.hypot(x, y) < 0.8);
    }
  });
  const up = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    // thrown if it was moving when let go, still if the pointer had stopped
    const still = performance.now() - lastT > 90;
    j.vyaw = still ? 0 : clamp(sx, -12, 12); j.vpitch = still ? 0 : clamp(sy, -6, 6);
    j.held = false;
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
  }, { passive: true, signal });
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

  let busy = false, idle = 0, settle = 0, touching = false, busyT = 0;
  const go = (i: number) => {
    if (signal.aborted) return; // a late timer from a page already left
    busy = true;
    // the glide says when it is done; if something cuts it off, it never says it, and the story would swallow every
    // scroll from then on: so it counts as done after 1.5 seconds whatever happens
    clearTimeout(busyT);
    busyT = window.setTimeout(() => { busy = false; }, 1500);
    dispatchEvent(new CustomEvent("scroll-go", { detail: { y: spot(i), done: () => { busy = false; clearTimeout(busyT); } } }));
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
  }, { signal });

  // a touch screen (a tablet; never a phone, whose scroll stays its own): inside the story the finger drives the page
  // itself, so a swipe can never fly past a line
  if (!fine && !reduceMotion && !phone) {
    let y0 = 0, sy = 0, dir = 0, active = false, lastY = 0, lastT = 0, v = 0;
    addEventListener("touchstart", (e) => {
      active = false; dir = 0;
      if (e.touches.length !== 1) return;
      sy = lastY = e.touches[0].clientY; lastT = performance.now(); y0 = scrollY; v = 0;
    }, { passive: true, signal });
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
    }, { passive: false, signal });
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
    }, { signal });
    addEventListener("touchcancel", () => { if (active) { active = false; rest(); } }, { signal });
  }

  // a phone (or a scrollbar drag): if the page stops between two lines, it settles on the nearest one
  // or between the hero and the first line (only up to the last line, so leaving the story is never held back)
  addEventListener("touchstart", () => { touching = true; clearTimeout(settle); }, { passive: true, signal });
  addEventListener("touchend", () => { touching = false; }, { passive: true, signal });
  const rest = () => {
    if (busy || touching || reduceMotion || phone) return;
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
  addEventListener("scroll", set, { passive: true, signal });
  addEventListener("resize", set, { signal });
  set();
}

function scroll(f: Face) {
  const w = document.querySelector<HTMLElement>(".world");
  const hx = document.querySelector<HTMLElement>(".hx");
  const ab = document.querySelector<HTMLElement>("#about");
  if (!w || !hx) return;
  const set = () => {
    const h = hx.offsetHeight;
    const out = clamp((scrollY - h * 0.2) / (h * 0.6), 0, 1);
    // About (on a computer): the face pulls back together, smaller and right of the text, while it is on screen
    const r = ab?.classList.contains("is-live") ? ab.getBoundingClientRect() : undefined;
    const inAb = r ? clamp((innerHeight - r.top) / (innerHeight * 0.7), 0, 1) * clamp(r.bottom / (innerHeight * 0.7), 0, 1) : 0;
    // the face gathers for About: if the cube was never burst (a visit that started mid-page), the hero takes its
    // after-burst look too, so the way back up shows the face and the name, not the cube in front of the face
    if (inAb > 0.01 && !f.on) { f.appear(); dispatchEvent(new CustomEvent("face-met")); }
    f.setPlace(r && r.top < innerHeight * 1.2 && r.bottom > -innerHeight * 0.2 ? 1 : 0);
    const spread = out * (1 - inAb);
    hx.style.setProperty("--out", clamp(scrollY / (h * 0.8), 0, 1).toFixed(3));
    w.style.setProperty("--out", clamp(scrollY / (h * 0.8), 0, 1).toFixed(3));
    // the shader darkens behind the story and stays dark under the sections
    w.style.setProperty("--veil", (out * out * (3 - 2 * out) * 0.6).toFixed(3));
    w.querySelector("canvas")?.toggleAttribute("data-dim", out > 0.98);
    w.style.setProperty("--photo", (1 - out * 0.75).toFixed(3));
    f.setScatter(spread);
    w.style.setProperty("--halo", f.on ? (1 - out).toFixed(3) : "0");
    w.classList.toggle("is-about", inAb > 0.5);
  };
  addEventListener("scroll", set, { passive: true, signal });
  addEventListener("resize", set, { signal });
  set();
  // About asks for the face to be scattered from a point (a click on it); it pulls itself back together
  addEventListener("face-poke", (e) => { const d = (e as CustomEvent<{ x: number; y: number }>).detail; f.burst(d.x, d.y); }, { signal });
}

export function home(sig: AbortSignal) {
  signal = sig;
  const canvas = document.querySelector<HTMLCanvasElement>(".world__face");
  // a phone: the bust stands just above the words at the bottom of the first screen
  const hx = document.querySelector<HTMLElement>(".hx"), who = hx?.querySelector<HTMLElement>(".hx__who");
  const lift = phone && hx && who ? () => hx.offsetHeight - who.offsetTop + 14 : undefined;
  const f = canvas ? face(canvas, canvas.dataset.face || "", { lift }) : null;
  if (!f || !f.ok) document.querySelector(".world")?.classList.add("no-face");
  const ff = f && f.ok ? f : ({ ok: false, burst() {}, appear() {}, hide() {}, setScatter() {}, setPlace() {}, on: true } as unknown as Face);
  hero(ff);
  story();
  scroll(ff);
  return () => {
    // leaving while the cube still holds the page: the next page must scroll
    if (document.documentElement.classList.contains("is-locked")) dispatchEvent(new CustomEvent("scroll-lock", { detail: false }));
    (window as unknown as { __wheelGate?: unknown }).__wheelGate = undefined;
  };
}
