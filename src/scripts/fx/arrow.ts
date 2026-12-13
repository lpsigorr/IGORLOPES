/* The cursor's arrow: a glossy slab of mint glass, drawn in SVG (sharp at any size, nothing to load).
   Layers: its shadow on the page, the glass's thickness, a dark outline (so it reads on mint and on light
   pages), the top face, a reflection over the upper half, and bright bevel lines just inside the edge.
   It leans with the movement and bounces over anything you can click. The label capsule stays as it was. */
const SHAPE = "M6 6 L46 21 L28 27 L21 46 Z";

export const ARROW = `<svg class="cur__arrow" viewBox="0 0 56 56" aria-hidden="true">
  <defs>
    <linearGradient id="cur-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9FFC9"/><stop offset=".38" stop-color="#9AF08F"/><stop offset="1" stop-color="#57CF5E"/></linearGradient>
    <linearGradient id="cur-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3FA94C"/><stop offset="1" stop-color="#1E6B2C"/></linearGradient>
    <linearGradient id="cur-g" x1="0" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".45" stop-color="#fff" stop-opacity=".16"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <filter id="cur-b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <clipPath id="cur-c"><path d="${SHAPE}"/></clipPath>
  </defs>
  <path d="${SHAPE}" transform="translate(3 6)" fill="#03120E" opacity=".45" stroke="#03120E" stroke-width="6" stroke-linejoin="round" filter="url(#cur-b)"/>
  <path d="${SHAPE}" transform="translate(2.2 3.6)" fill="url(#cur-s)" stroke="url(#cur-s)" stroke-width="6" stroke-linejoin="round"/>
  <path d="${SHAPE}" fill="none" stroke="#03120E" stroke-opacity=".85" stroke-width="7.4" stroke-linejoin="round"/>
  <path d="${SHAPE}" fill="url(#cur-f)" stroke="url(#cur-f)" stroke-width="6" stroke-linejoin="round"/>
  <g clip-path="url(#cur-c)"><rect width="56" height="56" fill="url(#cur-g)"/></g>
  <path d="M10.5 10.5 L39 21.2 L25.6 25.6 L21 39" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M5.2 3.6 L44 18.4" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M27 31 L23.4 41.5" fill="none" stroke="#E9FFE0" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;

export function arrowCursor() {
  const cur = document.querySelector<HTMLElement>(".cur");
  if (!cur || cur.querySelector(".cur__arrow")) return;
  cur.insertAdjacentHTML("afterbegin", ARROW);
  cur.classList.add("has-arrow");
  const arrow = cur.querySelector<SVGElement>(".cur__arrow")!;
  // lean into the movement, a little
  let lx = 0, lean = 0, target = 0, raf = 0, last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    target *= Math.exp(-6 * dt);
    lean += (target - lean) * Math.min(1, dt * 12);
    arrow.style.setProperty("--lean", `${lean.toFixed(2)}deg`);
    raf = Math.abs(lean) > 0.05 || Math.abs(target) > 0.05 ? requestAnimationFrame(tick) : 0;
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const dx = e.clientX - lx; lx = e.clientX;
    target = Math.max(-14, Math.min(14, target + dx * 0.35));
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }, { passive: true });
}
