/* Small WebGL helpers shared by the shader background, the jelly and the particles.
   Everything here draws only while its canvas is on screen and the tab is visible,
   caps the pixel density, and gives up quietly (returns null) where WebGL is missing.
   A context or a loop made while a page is on is released when that page goes (see page.ts), so moving
   from page to page never piles up GPU contexts. */
import { pageSignal } from "../page";

/** A phone (narrower than 760px) keeps the site's motion but not what you would have to tap at or fight with:
    no cube (the face forms by itself), no buddy over the content, and the scroll is never taken over
    (mobile usability research: scroll hijacking hurts most on small screens). */
export const phone = matchMedia("(max-width: 759px)").matches;
export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

export function hex(c: string): [number, number, number] {
  const n = parseInt(c.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function context(canvas: HTMLCanvasElement, opts: WebGLContextAttributes = {}): WebGLRenderingContext | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = (canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true, alpha: true, powerPreference: "high-performance", ...opts })
      || canvas.getContext("experimental-webgl", opts)) as WebGLRenderingContext | null;
  } catch { return null; }
  const sig = pageSignal();
  if (gl && sig) sig.addEventListener("abort", () => gl!.getExtension("WEBGL_lose_context")?.loseContext(), { once: true });
  return gl;
}

export function program(gl: WebGLRenderingContext, vs: string, fs: string): WebGLProgram | null {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const p = gl.createProgram()!;
  gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(p)); return null; }
  return p;
}

/** One triangle that covers the whole canvas. */
export function fullscreen(gl: WebGLRenderingContext, prog: WebGLProgram) {
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
}
export const FULLSCREEN_VS = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;

export function uniforms(gl: WebGLRenderingContext, prog: WebGLProgram, names: string[]) {
  const u: Record<string, WebGLUniformLocation | null> = {};
  names.forEach((n) => (u[n] = gl.getUniformLocation(prog, n)));
  return u;
}

/** Keep the canvas buffer matched to its size on screen (times `scale`, density capped). Returns true when it changed. */
export function fit(canvas: HTMLCanvasElement, scale = 1, maxDpr = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr) * scale;
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; return true; }
  return false;
}

/** Runs `frame(time, dt)` on every animation frame while `el` is on screen and the tab is visible. */
export function loop(el: Element, frame: (t: number, dt: number) => void, margin = "120px") {
  let on = false, raf = 0, last = 0;
  const tick = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    frame(now / 1000, dt);
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!raf && on && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const io = new IntersectionObserver((en) => { const e = en[en.length - 1]; on = e.isIntersecting; on ? start() : stop(); }, { rootMargin: margin });
  io.observe(el);
  const vis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", vis);
  const kill = () => { on = false; stop(); io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  pageSignal()?.addEventListener("abort", kill, { once: true });
  return { stop, start, kill, get running() { return !!raf; } };
}
