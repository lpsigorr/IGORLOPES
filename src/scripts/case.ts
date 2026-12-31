/* A project page's own behaviour.
   - The cover clears from frosted glass in a pixel wave when the page opens (as the Work cards do).
   - The deck: the pictures stacked like prints. Drag or swipe the top one away, tap it, use the arrows or the
     keyboard (left and right) to go through them; the caption and the count follow.
   - The game (Dead Woods) only loads when Play is pressed; phones and tablets get a note instead.
   - The next project is a Work card (frost, wave, tilt).
   Reduced motion: no wave, no flying prints, the deck just swaps. */
import { wave } from "./fx/wave";
import { cards } from "./work";
import { reduceMotion } from "./gl/gl";

function cover(signal: AbortSignal) {
  const fig = document.querySelector<HTMLElement>("[data-cover]");
  if (!fig) return;
  const fx = fig.querySelector<HTMLCanvasElement>(".cs__fx");
  const img = fig.querySelector<HTMLImageElement>("img.cs__media"); // a video cover has no picture to clear
  if (!fx || !img || reduceMotion) { fig.classList.add("is-clear"); return; }
  const go = () => {
    if (signal.aborted) return;
    fx.style.opacity = "1";
    wave(fx, img).play(0.5, 0.55).then(() => {
      // sharp underneath at once, then the canvas (same sharp picture) fades away: no second flash
      fig.classList.add("is-snap", "is-clear");
      requestAnimationFrame(() => requestAnimationFrame(() => {
        fx.style.opacity = "0";
        fig.classList.remove("is-snap");
        setTimeout(() => fx.getContext("2d")?.clearRect(0, 0, fx.width, fx.height), 500);
      }));
    });
  };
  // after the page transition has cleared
  const start = () => setTimeout(go, document.querySelector(".pw") ? 650 : 250);
  if (img.complete && img.naturalWidth) start(); else img.addEventListener("load", start, { once: true });
}

function decks() {
  document.querySelectorAll<HTMLElement>("[data-deck]").forEach((deck) => {
    const cardsEls = Array.from(deck.querySelectorAll<HTMLElement>(".deck__card"));
    const n = deck.querySelector<HTMLElement>(".deck__n");
    const cap = deck.querySelector<HTMLElement>(".deck__cap span");
    if (!cardsEls.length) return;
    let order = cardsEls.map((_, i) => i), busy = false;
    const layout = () => {
      order.forEach((ci, d) => {
        const c = cardsEls[ci];
        c.style.setProperty("--d", String(d));
        c.style.zIndex = String(cardsEls.length - d);
        c.classList.toggle("is-top", d === 0);
        c.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      });
      const top = order[0];
      if (n) n.textContent = `${top + 1}/${cardsEls.length}`;
      if (cap) cap.textContent = cardsEls[top].dataset.cap || "";
    };
    layout();
    // the top print flies off (dx, dy: where to), then goes to the bottom of the pile
    const forward = (dx = -1, dy = 0.2) => {
      if (busy || cardsEls.length < 2) return;
      const c = cardsEls[order[0]];
      if (reduceMotion) { order.push(order.shift()!); layout(); return; }
      busy = true;
      c.classList.add("is-fly");
      c.style.transform = `translate(calc(-50% + ${dx * 70}vw), calc(-50% + ${dy * 30}vh)) rotate(${dx * 24}deg)`;
      setTimeout(() => {
        order.push(order.shift()!);
        c.classList.remove("is-fly"); c.style.transform = "";
        layout();
        busy = false;
      }, 320);
    };
    const back = () => {
      if (busy || cardsEls.length < 2) return;
      order.unshift(order.pop()!);
      layout();
    };
    deck.querySelectorAll<HTMLButtonElement>(".deck__btn").forEach((b) => b.addEventListener("click", () => (b.dataset.dir === "1" ? forward(-1) : back())));
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); forward(-1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
    });
    // drag or swipe the top print
    let sx = 0, sy = 0, dx = 0, dy = 0, down = false, moved = false, t0 = 0;
    const stage = deck.querySelector<HTMLElement>(".deck__stage")!;
    stage.addEventListener("pointerdown", (e) => {
      const c = cardsEls[order[0]];
      if (busy || !c.contains(e.target as Node)) return;
      down = true; moved = false; sx = e.clientX; sy = e.clientY; dx = dy = 0; t0 = performance.now();
      c.classList.add("is-drag");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!down) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      const c = cardsEls[order[0]];
      c.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${dx / 18}deg)`;
    });
    const up = () => {
      if (!down) return;
      down = false;
      const c = cardsEls[order[0]];
      c.classList.remove("is-drag");
      const fast = Math.abs(dx) / Math.max(1, performance.now() - t0) > 0.5;
      if (!moved) { c.style.transform = ""; forward(-1); return; }
      if (Math.abs(dx) > 90 || fast) forward(Math.sign(dx) || 1, dy / innerHeight);
      else c.style.transform = "";
    };
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
  });
}

function games() {
  const touchOnly = matchMedia("(hover: none) and (pointer: coarse)").matches;
  document.querySelectorAll<HTMLElement>(".game").forEach((block) => {
    const stage = block.querySelector<HTMLElement>(".game__stage")!;
    const play = block.querySelector<HTMLButtonElement>(".game__play")!;
    const full = block.querySelector<HTMLButtonElement>(".game__full")!;
    if (touchOnly) { block.classList.add("is-touch"); return; }
    play.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.className = "game__frame";
      frame.src = stage.dataset.game!;
      frame.title = stage.dataset.title || "Game";
      frame.allow = "fullscreen; autoplay; gamepad";
      frame.addEventListener("load", () => frame.focus());
      // the site's own cursor can't follow the mouse inside the game: hide it there
      frame.addEventListener("pointerenter", () => document.querySelector(".cur")?.classList.remove("is-on"));
      stage.append(frame);
      block.classList.add("is-playing");
      full.hidden = false;
      frame.focus();
    }, { once: true });
    full.addEventListener("click", () => {
      stage.requestFullscreen?.().then(() => stage.querySelector("iframe")?.focus()).catch(() => {});
    });
  });
}

export function caseStudy(signal: AbortSignal) {
  cover(signal);
  decks();
  games();
  cards(signal);
  document.querySelectorAll(".card").forEach((c) => c.classList.add("is-in"));
}
