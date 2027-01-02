/* Igor's face, made of points, living in the fixed background layer of the home page.
   - It is not there at first. When the cube in the hero bursts, the points fly out from the cube's centre and
     settle into the face (burst). If the visitor never bursts the cube, the face forms from a loose cloud
     when the end of the page comes on screen (appear).
   - While the story is read, the face loosens into a faint cloud behind the text (scatter 0..1), and pulls
     back together at the end.
   - Under the pointer the points move aside a little and turn light green.
   The picture is public/media/igor/face-color.webp: the colour portrait, with the bottom fade in the alpha so the
   cut of the jacket never shows. Every point takes the photo's own colour (skin, hair, the cream jacket, its blue
   stripes), and points are densest where the photo has detail (eyes, brows, mouth, beard, hair edges), so the
   face reads at a glance. A soft dark plate behind the bust (.world__halo) keeps it clear on any background.
   WebGL points, motion on the CPU (about 70,000 points on a big screen, 26,000 on a phone). Reduced motion: no
   flight, the face fades in and the cloud is just fainter. */
import { context, program, uniforms, fit, reduceMotion, finePointer } from "./gl";
import { pageSignal } from "../page";

const VS = `
attribute vec2 a_pos;
attribute vec3 a_col;
attribute float a_l;
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_size;
uniform vec2 u_mouse;
uniform float u_r;
varying vec3 v_col;
varying float v_g;
void main() {
  vec2 p = a_pos / u_res * 2.0 - 1.0;
  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
  v_col = a_col;
  v_g = 1.0 - smoothstep(u_r * 0.45, u_r, distance(a_pos, u_mouse));
  // dark points a touch bigger, so hair, brows and beard hold together
  gl_PointSize = u_size * u_dpr * (1.15 - a_l * 0.3);
}`;
const FS = `
precision mediump float;
varying vec3 v_col;
varying float v_g;
uniform float u_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.28, 0.5, d)) * u_alpha;
  // the photo's own colour, a little brighter so it holds on the green
  vec3 c = pow(v_col, vec3(0.9));
  c = mix(c, vec3(0.62, 0.95, 0.56), v_g * 0.85);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0) * a, a);
}`;

export type Face = {
  ok: boolean;
  burst: (x: number, y: number) => void;
  appear: () => void;
  /** fades the face away (the hero starting over: the cube comes back); burst or appear bring it back */
  hide: () => void;
  setScatter: (k: number) => void;
  /** 0: the hero's place (the bust on the bottom edge, as big as the screen allows); 1: About's (smaller, right of
      the text column); it glides between the two */
  setPlace: (k: number) => void;
  get on(): boolean;
};

/** Where the face stands in About, in screen pixels (shared with scripts/about.ts, which places the words around it). */
export function aboutFrame(W: number, H: number, ar: number) {
  const h = Math.min(H * 0.74, (W * 0.5) / ar), w = h * ar;
  return { x: W * 0.66 - w / 2, y: H * 0.99 - h, w, h };
}

/** lift: how far above the bottom of the screen the bust stands (a phone keeps its words under it) */
export function face(canvas: HTMLCanvasElement, src: string, opts: { lift?: () => number } = {}): Face {
  const none: Face = { ok: false, burst() {}, appear() {}, hide() {}, setScatter() {}, setPlace() {}, get on() { return false; } };
  const gl = context(canvas);
  const prog = gl && program(gl, VS, FS);
  if (!gl || !prog) return none;
  // ends with the page (the context itself is released by gl.ts)
  const sig = pageSignal();
  gl.useProgram(prog);
  const u = uniforms(gl, prog, ["u_res", "u_dpr", "u_size", "u_mouse", "u_r", "u_alpha"]);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const posBuf = gl.createBuffer(), colBuf = gl.createBuffer(), lBuf = gl.createBuffer();
  const aPos = gl.getAttribLocation(prog, "a_pos"), aCol = gl.getAttribLocation(prog, "a_col"), aL = gl.getAttribLocation(prog, "a_l");

  let n = 0, homes = new Float32Array(0), cloud = new Float32Array(0), seeds = new Float32Array(0), depth = new Float32Array(0);
  let pos = new Float32Array(0), vel = new Float32Array(0);
  let W = 0, H = 0, ox = 0, oy = 0, fw = 0, fh = 0, imgAr = 1, turn = 0, turnTo = 0;
  // the two places (hero, About) and how far between them
  let A = { x: 0, y: 0, w: 1, h: 1 }, B = { x: 0, y: 0, w: 1, h: 1 }, place = 0, placeTo = 0;
  const frame = () => {
    const e = place * place * (3 - 2 * place);
    ox = A.x + (B.x - A.x) * e; oy = A.y + (B.y - A.y) * e; fw = A.w + (B.w - A.w) * e; fh = A.h + (B.h - A.h) * e;
  };
  let state: "off" | "on" = "off", pending: null | (() => void) = null;
  let alpha = 0, alphaTo = 0, scatter = 0, scatterTo = 0, born = 1, time = 0;
  let mx = -9999, my = -9999, running = false, last = 0;

  const layout = () => {
    fit(canvas, 1, 2);
    const dpr = canvas.width / Math.max(1, canvas.clientWidth);
    W = canvas.clientWidth; H = canvas.clientHeight;
    const lift = Math.max(0, Math.min(H * 0.5, opts.lift?.() ?? 0)), room = H - lift;
    // the bust stands on the bottom edge (or just above the words), as big as the screen allows
    if (W / room < 0.8) {
      // a tall screen: bigger, the shoulders running off the sides (they fade anyway)
      fw = W * 1.28; fh = fw / imgAr;
      if (fh > room * 0.8) { fh = room * 0.8; fw = fh * imgAr; }
    } else {
      fh = Math.min(room * 0.9, (W * 0.96) / imgAr);
      fw = fh * imgAr;
    }
    ox = (W - fw) / 2; oy = room - fh;
    A = { x: ox, y: oy, w: fw, h: fh };
    // a phone has no About place (its About is a plain list)
    B = W < 760 ? A : aboutFrame(W, H, imgAr);
    frame();
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.u_res, W, H);
    gl.uniform1f(u.u_dpr, dpr);
    gl.uniform1f(u.u_size, Math.max(1.5, Math.min(2.5, fw / 380)));
    gl.uniform1f(u.u_r, finePointer ? 95 : 70);
  };
  // a slight turn with the mouse: lighter (nearer) points shift a little more than dark ones
  const hx = (i: number) => ox + (homes[i * 2] + turn * (depth[i] - 0.5) * 0.025) * fw;
  const hy = (i: number) => oy + homes[i * 2 + 1] * fh;
  const cx = (i: number) => cloud[i * 2] * W;
  const cy = (i: number) => cloud[i * 2 + 1] * H;

  const draw = () => {
    gl.uniform1f(u.u_alpha, alpha);
    gl.uniform2f(u.u_mouse, mx, my);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (alpha > 0.002) gl.drawArrays(gl.POINTS, 0, n);
  };

  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now; time += dt;
    alpha += (alphaTo - alpha) * Math.min(1, dt * 3.2);
    scatter += (scatterTo - scatter) * Math.min(1, dt * 2.6);
    born = Math.min(1, born + dt * 0.7);
    if (place !== placeTo) { place += Math.sign(placeTo - place) * Math.min(Math.abs(placeTo - place), dt * 0.9); frame(); }
    turnTo = (mx > -9000 ? (mx / Math.max(1, W) - 0.5) * 1.6 : 0) + Math.sin(time * 0.22) * 0.35;
    turn += (turnTo - turn) * Math.min(1, dt * 1.8);
    if (reduceMotion) {
      for (let i = 0; i < n; i++) { pos[i * 2] = hx(i); pos[i * 2 + 1] = hy(i); }
    } else {
      const K = 10 + born * 40, damp = Math.exp(-(3.2 + born * 3.4) * dt);
      const R = finePointer ? 70 : 54, R2 = R * R, push = 1700 * (1 - scatter);
      for (let i = 0; i < n; i++) {
        const j = i * 2, seed = seeds[i];
        const drift = 0.35 + scatter * 26;
        const tx = hx(i) + (cx(i) - hx(i)) * scatter + Math.sin(time * (0.5 + seed) + seed * 40) * drift;
        const ty = hy(i) + (cy(i) - hy(i)) * scatter + Math.cos(time * (0.4 + seed * 0.8) + seed * 30) * drift;
        const x = pos[j], y = pos[j + 1];
        let vx = vel[j] + (tx - x) * K * dt;
        let vy = vel[j + 1] + (ty - y) * K * dt;
        const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const d = Math.sqrt(d2), f = (1 - d / R) * push * dt;
          vx += (dx / d) * f; vy += (dy / d) * f;
        }
        vx *= damp; vy *= damp;
        pos[j] = x + vx * dt; pos[j + 1] = y + vy * dt;
        vel[j] = vx; vel[j + 1] = vy;
      }
    }
    draw();
    // stop when invisible and settled
    if (alphaTo === 0 && alpha < 0.002) { running = false; last = 0; draw(); return; }
    if (!document.hidden && !sig?.aborted) requestAnimationFrame(tick); else { running = false; last = 0; }
  };
  const run = () => { if (!running && n && !sig?.aborted) { running = true; requestAnimationFrame(tick); } };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && state === "on") run(); }, { signal: sig });

  // only a mouse pushes the dots and lights them; on a touch screen the face just sits there, nothing follows the finger
  if (finePointer) {
    addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } }, { passive: true, signal: sig });
    document.addEventListener("pointerleave", () => { mx = my = -9999; }, { signal: sig });
  }

  // read the photo and pick the points
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  img.onload = () => {
    if (sig?.aborted) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    imgAr = iw / ih;
    const c2 = document.createElement("canvas");
    c2.width = iw; c2.height = ih;
    const g = c2.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, iw, ih).data;
    // lightness, and how much detail there is around each pixel (the change from its neighbours)
    const L = new Float32Array(iw * ih);
    for (let i = 0; i < iw * ih; i++) L[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
    const detail = (x: number, y: number) => {
      if (x < 1 || y < 1 || x >= iw - 1 || y >= ih - 1) return 0;
      const k = y * iw + x;
      const gx = L[k + 1] - L[k - 1], gy = L[k + iw] - L[k - iw];
      return Math.min(1, Math.sqrt(gx * gx + gy * gy) * 7);
    };
    // points everywhere on the bust, twice as many where the face is drawn (edges, dark features)
    const weight = (x: number, y: number) => {
      const k = y * iw + x, a = px[k * 4 + 3] / 255;
      return a * (0.42 + 0.58 * Math.max(detail(x, y), (1 - L[k]) * 0.6));
    };
    let sum = 0;
    for (let y = 0; y < ih; y++) for (let x = 0; x < iw; x++) sum += weight(x, y);
    const want = finePointer && innerWidth > 900 ? 70000 : 26000;
    const dens = Math.min(1, want / Math.max(1, sum));
    const h: number[] = [], col: number[] = [], lum: number[] = [];
    for (let y = 0; y < ih; y++) for (let x = 0; x < iw; x++) {
      if (Math.random() >= weight(x, y) * dens) continue;
      const k = (y * iw + x) * 4;
      h.push((x + Math.random()) / iw, (y + Math.random()) / ih);
      col.push(px[k] / 255, px[k + 1] / 255, px[k + 2] / 255);
      lum.push(L[y * iw + x]);
    }
    n = h.length / 2;
    homes = new Float32Array(h);
    depth = new Float32Array(lum);
    seeds = new Float32Array(n);
    cloud = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      seeds[i] = Math.random();
      // the loose cloud: spread over the whole screen, thicker towards the right
      cloud[i * 2] = Math.pow(Math.random(), 0.7) * 1.1 - 0.05;
      cloud[i * 2 + 1] = Math.random() * 1.1 - 0.05;
    }
    pos = new Float32Array(n * 2); vel = new Float32Array(n * 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(col), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aCol);
    gl.vertexAttribPointer(aCol, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, lBuf);
    gl.bufferData(gl.ARRAY_BUFFER, depth, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aL);
    gl.vertexAttribPointer(aL, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    layout();
    const ro = new ResizeObserver(() => { layout(); if (state === "on") run(); });
    ro.observe(canvas);
    sig?.addEventListener("abort", () => ro.disconnect(), { once: true });
    canvas.classList.add("is-live");
    if (pending) { const p = pending; pending = null; p(); }
  };

  const api: Face = {
    ok: true,
    burst(x, y) {
      if (!n) { pending = () => api.burst(x, y); return; }
      state = "on"; alphaTo = 1; alpha = 1; born = 0;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * 30;
        const sp = 500 + Math.random() * 2300;
        pos[i * 2] = x + Math.cos(a) * r; pos[i * 2 + 1] = y + Math.sin(a) * r;
        vel[i * 2] = Math.cos(a) * sp; vel[i * 2 + 1] = Math.sin(a) * sp;
      }
      if (reduceMotion) alpha = 0;
      run();
    },
    appear() {
      if (state === "on") return;
      if (!n) { pending = api.appear; return; }
      state = "on"; alphaTo = 1; alpha = 0; born = 0.2;
      for (let i = 0; i < n; i++) { pos[i * 2] = cx(i); pos[i * 2 + 1] = cy(i); vel[i * 2] = vel[i * 2 + 1] = 0; }
      run();
    },
    hide() {
      pending = null;
      if (state === "off") return;
      state = "off"; alphaTo = 0;
      if (reduceMotion) alpha = 0;
      run();
    },
    setPlace(k) {
      placeTo = Math.max(0, Math.min(1, k));
      if (reduceMotion) { place = placeTo; if (n) frame(); }
      if (state === "on") run();
    },
    setScatter(k) {
      scatterTo = Math.max(0, Math.min(1, k));
      if (state === "on") { alphaTo = 1 - scatterTo * 0.82; run(); }
    },
    get on() { return state === "on"; },
  };
  return api;
}
