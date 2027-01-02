/* Services on the home page (components/Services.astro): the section holds still for a while as you scroll; the
   scroll picks the service on stage. Each new service melts the glass object into its sign (Jelly.morphTo), and its
   name, line and list roll in. The names under it scroll to that service.
   The object is the hero's: the same glass, and it is handled the same way. Drag it to turn it in your hand (throw
   it and it spins on, then comes back to its best side), it dents where the pointer is, squashes on a click and
   wobbles when the page scrolls.
   Phones and reduced motion: nothing here (the services are simply listed, see the styles). */
import { Jelly } from "./gl/jelly";
import { phone, reduceMotion, finePointer } from "./gl/gl";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function services(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>("[data-services]");
  if (!root || phone || reduceMotion) return;
  const canvas = root.querySelector<HTMLCanvasElement>(".sv__gl");
  const items = Array.from(root.querySelectorAll<HTMLElement>(".sv__item"));
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>(".sv__tab"));
  const n = items.length;
  if (!canvas || !n) return;
  root.classList.add("is-live");
  // the hero's glass: the objects the cube turns into there are solid glass at this ice (home.ts)
  const j = new Jelly(canvas, { floor: 0, ice: 0.55, focal: 2.55, maxDpr: 1.5 });
  if (!j.ok) { root.classList.remove("is-live"); return; }
  // the flat signs read best from the front: it sways around facing you, and comes back there after a spin
  j.yawHome = 0.25; j.yawSwing = 0.38; j.restPitch = -0.12; j.pitchSwing = 0.06; j.roll = 0.04;
  j.iceTo = 0.55; j.core = j.coreTo = 0;
  j.morphTo(Number(items[0].dataset.shape), 0.01);

  let current = 0, want = 0;
  const show = (i: number) => {
    if (i === current) return;
    current = i;
    items.forEach((el, k) => el.classList.toggle("is-on", k === i));
    tabs.forEach((el, k) => { el.classList.toggle("is-on", k === i); el.classList.toggle("is-done", k < i); });
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "line", i } }));
  };
  // a new shape only once the last one has finished turning (Jelly refuses while it turns): try again each frame
  j.onFrame = () => {
    const shape = Number(items[want].dataset.shape);
    if (j.shapeB !== shape && j.morphTo(shape, 0.85)) j.kick(0.86, 0.6);
  };

  const measure = () => {
    const r = root.getBoundingClientRect();
    const span = Math.max(1, r.height - innerHeight);
    const p = Math.min(0.9999, Math.max(0, -r.top / span));
    root.style.setProperty("--p", p.toFixed(4));
    // each service gets an equal share of the hold; the fill under its name shows how far along
    const i = Math.min(n - 1, Math.floor(p * n));
    tabs.forEach((el, k) => el.style.setProperty("--f", String(Math.min(1, Math.max(0, p * n - k)))));
    want = i;
    show(i);
  };
  measure();
  addEventListener("scroll", measure, { passive: true, signal });
  addEventListener("resize", measure, { signal });
  tabs.forEach((b, k) => b.addEventListener("click", () => {
    const top = root.getBoundingClientRect().top + scrollY;
    const span = root.offsetHeight - innerHeight;
    dispatchEvent(new CustomEvent("scroll-go", { detail: { y: Math.round(top + span * ((k + 0.5) / n)) } }));
  }, { signal }));

  // the hand: drag to turn it (the side facing you follows the pointer), let go to throw it, a click squashes it
  const stage = root.querySelector<HTMLElement>(".sv__stage")!;
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const h = Math.min(r.width, r.height) / 2;
    return [(e.clientX - (r.left + r.width / 2)) / h, -(e.clientY - (r.top + r.height / 2)) / h];
  };
  let dragging = false, lx = 0, ly = 0, moved = 0, lastT = 0, sx = 0, sy = 0;
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; lastT = performance.now(); sx = sy = 0;
    j.held = true; j.vyaw = j.vpitch = 0;
    stage.setPointerCapture(e.pointerId);
    const [x, y] = local(e);
    j.press(x, y, true);
    root.classList.add("is-hold");
  }, { signal });
  stage.addEventListener("pointermove", (e) => {
    const [x, y] = local(e);
    if (dragging) {
      const now = performance.now(), dt = Math.max(8, now - lastT) / 1000;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      moved += Math.abs(dx) + Math.abs(dy);
      const r = canvas.getBoundingClientRect(), k = 1.1 / (0.27 * Math.min(r.width, r.height));
      j.yaw -= dx * k; j.pitch = clamp(j.pitch - dy * k, -1.45, 1.1);
      sx = sx * 0.5 + (-dx * k / dt) * 0.5; sy = sy * 0.5 + (-dy * k / dt) * 0.5;
      lx = e.clientX; ly = e.clientY; lastT = now;
      j.press(x, y, true);
    } else if (finePointer) j.press(x, y, Math.hypot(x, y) < 0.8);
  }, { signal });
  const up = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove("is-hold");
    const still = performance.now() - lastT > 90;
    j.vyaw = still ? 0 : clamp(sx, -12, 12); j.vpitch = still ? 0 : clamp(sy, -6, 6);
    j.held = false;
    const [x, y] = local(e);
    j.press(x, y, finePointer && Math.hypot(x, y) < 0.8);
    // a click (not a drag): it squashes, with the hero's sound
    if (moved <= 6) { j.kick(0.72, 1.2); dispatchEvent(new CustomEvent("sfx", { detail: { name: "cube", i: current + 1 } })); }
  };
  stage.addEventListener("pointerup", up, { signal });
  stage.addEventListener("pointercancel", up, { signal });
  stage.addEventListener("pointerleave", () => { if (!dragging) j.press(0, 0, false); }, { signal });
  // scrolling shakes it a little, as in the hero
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const d = scrollY - lastY; lastY = scrollY;
    j.wob.v += clamp(Math.abs(d) * 0.04, 0, 2);
  }, { passive: true, signal });
}
