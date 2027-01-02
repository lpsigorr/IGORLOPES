/* Chess on the home page (components/Chess.astro). "Play chess" (here, or in Good to know's answer) opens the board
   in the section itself: Igor's 3D chess against Stockfish (public/play/chess/, with ?embed it has no background or
   logo of its own, so the site shows behind it). It only loads then. "Stop playing" closes it and the game stops.
   When the game ends, it tells the page (postMessage "igor-chess"); a win brings a congrats and a burst of
   confetti in the site's colours. */
import { reduceMotion } from "./gl/gl";

export function chess(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>("[data-chess]");
  if (!root) return;
  const board = root.querySelector<HTMLElement>("[data-board]")!;
  const frame = root.querySelector<HTMLElement>("[data-frame]")!;
  const win = root.querySelector<HTMLElement>("[data-win]")!;
  const confetti = root.querySelector<HTMLCanvasElement>(".ch__confetti")!;
  let open = false;
  const show = root.querySelector<HTMLElement>("[data-preview-frame]");
  const showBtn = root.querySelector<HTMLElement>(".ch__show");

  // the invite's board: the game in its preview mode, loaded when the section comes near, resting off screen
  let pv: HTMLIFrameElement | null = null, seen = false;
  const tell = (on: boolean) => pv?.contentWindow?.postMessage({ type: "igor-chess-preview", on: on && !open }, location.origin);
  if (show && showBtn?.dataset.preview) {
    const near = new IntersectionObserver((en) => {
      const e = en[en.length - 1];
      if (e.isIntersecting && !pv) {
        pv = document.createElement("iframe");
        pv.src = showBtn.dataset.preview!;
        pv.title = "";
        pv.tabIndex = -1;
        pv.setAttribute("aria-hidden", "true");
        pv.setAttribute("allowtransparency", "true");
        // the board says when it is drawn: it fades in, and hears whether it is on screen
        addEventListener("message", (m) => {
          if (m.origin !== location.origin || m.source !== pv?.contentWindow || m.data?.type !== "igor-chess-preview-ready") return;
          setTimeout(() => pv?.classList.add("is-in"), 200); tell(seen);
        }, { signal });
        show.append(pv);
      }
    }, { rootMargin: "500px 0px" });
    near.observe(showBtn);
    const vis = new IntersectionObserver((en) => { seen = en[en.length - 1].isIntersecting; tell(seen); });
    vis.observe(showBtn);
    signal.addEventListener("abort", () => { near.disconnect(); vis.disconnect(); }, { once: true });
  }
  // the floating buddy steps aside while the board is open and on screen (it would sit on the game's panel)
  const io = new IntersectionObserver((en) => document.documentElement.classList.toggle("is-chess", open && en[en.length - 1].isIntersecting), { threshold: 0.2 });
  io.observe(board);
  signal.addEventListener("abort", () => { io.disconnect(); document.documentElement.classList.remove("is-chess", "in-game"); }, { once: true });

  const start = () => {
    if (open) return;
    open = true;
    const f = document.createElement("iframe");
    f.src = root.dataset.src || "/play/chess/index.html?embed";
    f.title = "Chess";
    f.allow = "fullscreen";
    f.setAttribute("allowtransparency", "true");
    frame.replaceChildren(f);
    board.hidden = false;
    tell(false);
    root.classList.add("is-playing");
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "open", i: 1 } }));
    // the board fills the screen under the top bar: glide there, so the whole game is in view
    requestAnimationFrame(() => {
      const bar = (document.querySelector<HTMLElement>(".top")?.offsetHeight ?? 0) + 12;
      dispatchEvent(new CustomEvent("scroll-go", { detail: { y: Math.max(0, Math.round(scrollY + board.getBoundingClientRect().top - bar)) } }));
    });
    f.addEventListener("load", () => f.focus({ preventScroll: true }), { once: true });
  };
  const stop = () => {
    if (!open) return;
    open = false;
    frame.replaceChildren();
    board.hidden = true;
    document.documentElement.classList.remove("is-chess", "in-game");
    requestAnimationFrame(() => tell(seen));
    root.classList.remove("is-playing");
    root.querySelector<HTMLElement>("[data-chess-start]")?.focus({ preventScroll: true });
  };
  // the game draws its own arrow: the site's one would stay frozen where the pointer went in
  frame.addEventListener("pointerenter", () => document.documentElement.classList.add("in-game"), { signal });
  frame.addEventListener("pointerleave", () => document.documentElement.classList.remove("in-game"), { signal });
  document.addEventListener("click", (e) => {
    const el = e.target as Element;
    // (a link to #play, as in Good to know's answer, also glides here: scripts/engine.ts)
    if (el.closest?.("[data-chess-start]")) start();
    else if (el.closest?.("[data-chess-stop]")) stop();
    else if (el.closest?.("[data-win-close]")) hideWin();
  }, { signal });

  // the end of a game, told by the board
  addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data || e.data.type !== "igor-chess") return;
    if (e.data.result === "win") showWin();
  }, { signal });

  const showWin = () => {
    win.hidden = false;
    requestAnimationFrame(() => win.classList.add("is-on"));
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "sent" } }));
    if (!reduceMotion) burst();
  };
  const hideWin = () => {
    win.classList.remove("is-on");
    setTimeout(() => (win.hidden = true), 400);
  };

  // confetti in the site's colours, for three seconds
  const burst = () => {
    const g = confetti.getContext("2d");
    if (!g) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = (confetti.width = confetti.clientWidth * dpr), H = (confetti.height = confetti.clientHeight * dpr);
    const colours = ["#7CE577", "#F4FFC7", "#2FA37A", "#F6F4F1", "#0C7C59"];
    const bits = Array.from({ length: 160 }, () => ({
      x: W / 2, y: H * 0.45, vx: (Math.random() - 0.5) * 18 * dpr, vy: (-Math.random() * 16 - 4) * dpr,
      r: (4 + Math.random() * 6) * dpr, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: colours[Math.floor(Math.random() * colours.length)],
    }));
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      g.clearRect(0, 0, W, H);
      for (const b of bits) {
        b.vy += 0.45 * dpr; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.a += b.va;
        g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.globalAlpha = Math.max(0, 1 - t / 3);
        g.fillStyle = b.c; g.fillRect(-b.r / 2, -b.r / 4, b.r, b.r / 2); g.restore();
      }
      if (t < 3 && !signal.aborted) requestAnimationFrame(tick); else g.clearRect(0, 0, W, H);
    };
    requestAnimationFrame(tick);
  };
  signal.addEventListener("abort", stop, { once: true });
}
