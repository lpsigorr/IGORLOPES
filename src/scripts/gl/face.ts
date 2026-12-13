/* Igor's face, made of white points, living in the fixed background layer of the home page.
   - It is not there at first. When the cube in the hero bursts, the points fly out from the cube's centre and
     settle into the face (burst). If the visitor never bursts the cube, the face forms from a loose cloud
     when the end of the page comes on screen (appear).
   - While the story is read, the face loosens into a faint cloud behind the text (scatter 0..1), and pulls
     back together at the end.
   - Under the pointer the points move aside a little and turn light green; everything else stays white.
   The picture is a prepared map (public/media/igor/face.webp): brightness in the colour channels (local
   contrast already boosted) and the bottom fade baked into the alpha, so the cut of the jacket never shows.
   Points are picked at random, densest where the photo is very light or very dark, and each takes the photo's
   shade (near-black to grey-green to white): a stipple, like an engraving. A soft mid-tone plate behind the
   bust (.world__halo) keeps it readable whether the shader behind is bright or dark.
   WebGL points, motion on the CPU (about 30,000 points on a big screen, 14,000 on a phone). Reduced motion: no
   flight, the face fades in and the cloud is just fainter. */
import { context, program, uniforms, fit, reduceMotion, finePointer } from "./gl";

const VS = `
attribute vec2 a_pos;
attribute vec2 a_info; // brightness, seed
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_size;
uniform vec2 u_mouse;
uniform float u_r;
varying float v_l;
varying float v_g;
void main() {
  vec2 p = a_pos / u_res * 2.0 - 1.0;
  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
  v_l = a_info.x;
  v_g = 1.0 - smoothstep(u_r * 0.45, u_r, distance(a_pos, u_mouse));
  gl_PointSize = u_size * u_dpr * (0.85 + abs(a_info.x - 0.5) * 0.5);
}`;
const FS = `
precision mediump float;
varying float v_l;
varying float v_g;
uniform float u_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float t = clamp(abs(v_l - 0.5) * 2.0, 0.0, 1.0);
  float a = (1.0 - smoothstep(0.3, 0.5, d)) * u_alpha * (0.75 + 0.25 * t);
  // every shade of the photo: near-black green for the darkest parts (hair, eyes, beard), a soft grey-green
  // for the middle tones, white for the light ones
  vec3 ink = vec3(0.03, 0.08, 0.06), mid = vec3(0.55, 0.64, 0.58), white = vec3(0.98, 0.99, 0.96);
  vec3 col = v_l < 0.5 ? mix(ink, mid, v_l * 2.0) : mix(mid, white, v_l * 2.0 - 1.0);
  col = mix(col, vec3(0.62, 0.95, 0.56), v_g);
  gl_FragColor = vec4(col * a, a);
}`;

export type Face = {
  ok: boolean;
  burst: (x: number, y: number) => void;
  appear: () => void;
  setScatter: (k: number) => void;
  get on(): boolean;
};

export function face(canvas: HTMLCanvasElement, src: string): Face {
  const none: Face = { ok: false, burst() {}, appear() {}, setScatter() {}, get on() { return false; } };
  const gl = context(canvas);
  const prog = gl && program(gl, VS, FS);
  if (!gl || !prog) return none;
  gl.useProgram(prog);
  const u = uniforms(gl, prog, ["u_res", "u_dpr", "u_size", "u_mouse", "u_r", "u_alpha"]);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const posBuf = gl.createBuffer(), infoBuf = gl.createBuffer();
  const aPos = gl.getAttribLocation(prog, "a_pos"), aInfo = gl.getAttribLocation(prog, "a_info");

  let n = 0, homes = new Float32Array(0), cloud = new Float32Array(0), info = new Float32Array(0);
  let pos = new Float32Array(0), vel = new Float32Array(0);
  let W = 0, H = 0, ox = 0, oy = 0, fw = 0, fh = 0, imgAr = 1;
  let state: "off" | "on" = "off", pending: null | (() => void) = null;
  let alpha = 0, alphaTo = 0, scatter = 0, scatterTo = 0, born = 1, time = 0;
  let mx = -9999, my = -9999, running = false, last = 0;

  const layout = () => {
    fit(canvas, 1, 2);
    const dpr = canvas.width / Math.max(1, canvas.clientWidth);
    W = canvas.clientWidth; H = canvas.clientHeight;
    // the bust stands on the bottom edge, as big as the screen allows
    if (W / H < 0.8) {
      // a tall screen: bigger, the shoulders running off the sides (they fade anyway)
      fw = W * 1.28; fh = fw / imgAr;
      if (fh > H * 0.8) { fh = H * 0.8; fw = fh * imgAr; }
    } else {
      fh = Math.min(H * 0.9, (W * 0.96) / imgAr);
      fw = fh * imgAr;
    }
    ox = (W - fw) / 2; oy = H - fh;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.u_res, W, H);
    gl.uniform1f(u.u_dpr, dpr);
    gl.uniform1f(u.u_size, Math.max(1.3, Math.min(2.1, fw / 460)));
    gl.uniform1f(u.u_r, finePointer ? 95 : 70);
  };
  const hx = (i: number) => ox + homes[i * 2] * fw;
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
    if (reduceMotion) {
      for (let i = 0; i < n; i++) { pos[i * 2] = hx(i); pos[i * 2 + 1] = hy(i); }
    } else {
      const K = 10 + born * 40, damp = Math.exp(-(3.2 + born * 3.4) * dt);
      const R = finePointer ? 70 : 54, R2 = R * R, push = 1700 * (1 - scatter);
      for (let i = 0; i < n; i++) {
        const j = i * 2, seed = info[j + 1];
        const drift = 0.6 + scatter * 26;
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
    if (!document.hidden) requestAnimationFrame(tick); else { running = false; last = 0; }
  };
  const run = () => { if (!running && n) { running = true; requestAnimationFrame(tick); } };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && state === "on") run(); });

  // only a mouse pushes the dots and lights them; on a touch screen the face just sits there, nothing follows the finger
  if (finePointer) {
    addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } }, { passive: true });
    document.addEventListener("pointerleave", () => { mx = my = -9999; });
  }

  // read the map and pick the points
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  img.onload = () => {
    const iw = img.naturalWidth, ih = img.naturalHeight;
    imgAr = iw / ih;
    const c2 = document.createElement("canvas");
    c2.width = iw; c2.height = ih;
    const g = c2.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, iw, ih).data;
    // points are densest where the photo is very light or very dark (that is where the face is drawn)
    const weight = (l: number, a: number) => a * (0.3 + 0.7 * Math.min(1, Math.abs(l - 0.5) * 2));
    let sum = 0;
    for (let i = 0; i < px.length; i += 4) sum += weight(px[i] / 255, px[i + 3] / 255);
    const want = finePointer && innerWidth > 900 ? 30000 : 14000;
    const dens = Math.min(1, want / Math.max(1, sum));
    const h: number[] = [], inf: number[] = [];
    for (let y = 0; y < ih; y++) for (let x = 0; x < iw; x++) {
      const k = (y * iw + x) * 4;
      const l = px[k] / 255, a = px[k + 3] / 255;
      if (Math.random() < weight(l, a) * dens) { h.push((x + Math.random()) / iw, (y + Math.random()) / ih); inf.push(l, Math.random()); }
    }
    n = h.length / 2;
    homes = new Float32Array(h); info = new Float32Array(inf);
    cloud = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      // the loose cloud: spread over the whole screen, thicker towards the right
      cloud[i * 2] = Math.pow(Math.random(), 0.7) * 1.1 - 0.05;
      cloud[i * 2 + 1] = Math.random() * 1.1 - 0.05;
    }
    pos = new Float32Array(n * 2); vel = new Float32Array(n * 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, infoBuf);
    gl.bufferData(gl.ARRAY_BUFFER, info, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aInfo);
    gl.vertexAttribPointer(aInfo, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    layout();
    new ResizeObserver(() => { layout(); if (state === "on") run(); }).observe(canvas);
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
    setScatter(k) {
      scatterTo = Math.max(0, Math.min(1, k));
      if (state === "on") { alphaTo = 1 - scatterTo * 0.82; run(); }
    },
    get on() { return state === "on"; },
  };
  return api;
}
