/* The Work page: all the cases as frosted glass cards, then the Lab as two drifting rows.
   - A card's picture sits behind frosted glass. Reach it (pointer, keyboard focus, or on a phone when it
     scrolls into view) and a pixel wave clears it from where you came in (fx/wave.ts). Leave and it frosts
     over again. With a mouse the card also tilts towards the pointer, with a moving shine.
   - Lab: two rows drifting in opposite directions; drag or throw them, scrolling pushes them.
   - Everything rises into place once as it comes on screen.
   Reduced motion: no wave, the frost just fades; rows scroll by hand. */
import { wave } from "./fx/wave";
import { reduceMotion, finePointer } from "./gl/gl";

export function cards() {
  document.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
    const a = card.querySelector<HTMLElement>("a")!;
    const media = card.querySelector<HTMLElement>(".card__media")!;
    const fx = card.querySelector<HTMLCanvasElement>(".card__fx");
    const src = card.dataset.src || "";
    const w = fx && src && !reduceMotion ? wave(fx, src) : null;
    let inside = false, busy = false;
    const enter = (x: number, y: number) => {
      inside = true;
      if (card.classList.contains("is-clear") || busy) return;
      if (!w || !fx) { card.classList.add("is-clear"); return; }
      busy = true;
      fx.style.opacity = "1";
      w.play(x, y).then(() => {
        busy = false;
        if (inside) {
          card.classList.add("is-clear");
          requestAnimationFrame(() => fx.getContext("2d")?.clearRect(0, 0, fx.width, fx.height));
        } else fx.style.opacity = "0";
      });
    };
    const leave = () => {
      inside = false;
      if (!finePointer) return; // on a phone a card stays clear once revealed
      card.classList.remove("is-clear");
      if (fx && !busy) fx.style.opacity = "0";
    };
    const local = (e: PointerEvent) => {
      const r = media.getBoundingClientRect();
      return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
    };
    a.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { const [x, y] = local(e); enter(x, y); } });
    a.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") leave(); });
    a.addEventListener("focus", () => enter(0.5, 0.5));
    a.addEventListener("blur", leave);
    if (!finePointer) {
      // phones: the card clears when it is well on screen, from the bottom up
      new IntersectionObserver(([en], io) => { if (en.isIntersecting) { enter(0.5, 1); io.disconnect(); } }, { threshold: 0.6 }).observe(card);
      return;
    }
    if (reduceMotion) return;
    // tilt and shine
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0, on = false;
    const frame = () => {
      rx += (tx - rx) * 0.12; ry += (ty - ry) * 0.12;
      a.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (on || Math.abs(rx) + Math.abs(ry) > 0.02) raf = requestAnimationFrame(frame); else { raf = 0; a.style.transform = ""; }
    };
    a.addEventListener("pointermove", (e) => {
      const r = a.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      tx = (0.5 - py) * 6; ty = (px - 0.5) * 8;
      media.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      media.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      on = true;
      if (!raf) raf = requestAnimationFrame(frame);
    });
    a.addEventListener("pointerleave", () => { on = false; tx = ty = 0; if (!raf) raf = requestAnimationFrame(frame); });
  });
}

function marquee() {
  // two rows drift in opposite directions; scrolling pushes them, the pointer over a row slows it,
  // and a row can be dragged and thrown (mouse or finger). Reduced motion: rows scroll by hand.
  const box = document.querySelector<HTMLElement>("[data-marquee]");
  if (!box) return;
  if (reduceMotion) { box.classList.add("is-static"); return; }
  const rows = Array.from(box.querySelectorAll<HTMLElement>(".lm__row")).map((el) => ({
    el, dir: Number(el.dataset.dir) || 1, x: 0, w: 0, speed: 1, hover: false, drag: false, sx: 0, ox: 0, v: 0, lx: 0, lt: 0, moved: 0,
  }));
  const measure = () => rows.forEach((r) => { r.w = (r.el.firstElementChild as HTMLElement).offsetWidth; });
  measure();
  addEventListener("resize", measure);
  addEventListener("load", measure);
  let push = 0, lastY = scrollY, on = false, last = 0;
  addEventListener("scroll", () => { push += (scrollY - lastY) * 0.9; lastY = scrollY; }, { passive: true });
  rows.forEach((r) => {
    r.el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") r.hover = true; });
    r.el.addEventListener("pointerleave", () => { r.hover = false; });
    r.el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      r.drag = true; r.sx = r.lx = e.clientX; r.ox = r.x; r.v = 0; r.moved = 0; r.lt = performance.now();
    });
    addEventListener("pointermove", (e) => {
      if (!r.drag) return;
      const now = performance.now();
      r.x = r.ox + (e.clientX - r.sx);
      r.moved = Math.max(r.moved, Math.abs(e.clientX - r.sx));
      r.v = (e.clientX - r.lx) / Math.max(1, now - r.lt) * 1000; r.lx = e.clientX; r.lt = now;
      if (r.moved > 6) r.el.classList.add("is-dragging");
    });
    addEventListener("pointerup", () => { if (r.drag) { r.drag = false; setTimeout(() => r.el.classList.remove("is-dragging"), 0); } });
    // a drag is not a click
    r.el.addEventListener("click", (e) => { if (r.moved > 6) { e.preventDefault(); e.stopPropagation(); r.moved = 0; } }, true);
  });
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
    push *= Math.exp(-4 * dt);
    rows.forEach((r) => {
      if (!r.drag) {
        r.speed += ((r.hover ? 0.12 : 1) - r.speed) * Math.min(1, dt * 4);
        r.v *= Math.exp(-3 * dt);
        r.x += (r.dir * 34 * r.speed + r.v) * dt + r.dir * push * dt * 2.2;
      }
      if (r.w) { r.x = ((r.x % r.w) + r.w) % r.w - r.w; }
      r.el.style.transform = `translate3d(${r.x.toFixed(2)}px, 0, 0)`;
    });
    if (on) requestAnimationFrame(tick); else last = 0;
  };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) requestAnimationFrame(tick); }, { rootMargin: "100px" }).observe(box);
}

function reveals() {
  const els = document.querySelectorAll<HTMLElement>(".card, .lm, .ls__head");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target as HTMLElement;
      const sib = Array.from(el.parentElement?.children || []).indexOf(el);
      el.style.transitionDelay = `${Math.min(sib, 6) * 70}ms`;
      el.classList.add("is-in");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e) => io.observe(e));
}

export function work() {
  cards();
  marquee();
  reveals();
}
