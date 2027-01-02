/* The work carousel (components/Work.astro): React Bits' FlexCarousel, "liquid" preset, ported from React + ogl to
   plain WebGL2 (the carousel on Binit Barui's site, which Igor picked). The physics, the lens maths and the shaders
   are the original's; what changed: Igor's projects, the site's cursor and type, autoplay, and the details of a
   project opening in the caption when its card is clicked.
   - The cards are drawn in a row into an offscreen texture; one full-screen pass bends that row through an
     invisible tilted glass lens: the row flexes where it crosses the lens edge, with a little rainbow split right
     on the bend.
   - Drag, swipe, a sideways trackpad or the arrow keys move it (springs, with a throw); it moves on by itself every
     few seconds until touched. Under the middle card: its name, its line and the count.
   - Click the middle card (or Enter): it grows, the others part, the lens lets go, and its details open in the
     caption. A click, Escape or the cross closes it. ?p=<slug> (or a "work-open" event) opens one from elsewhere.
     Opening one leaves the address alone: the page router would take a changed address for another page and
     reload the page on the next link within it.
   Without WebGL2 the plain row of pictures stays (CSS).

   React Bits, FlexCarousel: MIT + Commons Clause License Condition v1.0, Copyright (c) 2026 David Haz
   (https://github.com/DavidHDev/react-bits). Permission is granted to use, copy, modify, merge, publish and
   distribute the Software as part of an application, website or product, provided this notice is included; the
   components themselves may not be sold, sublicensed or redistributed, alone, in a bundle or as a ported version.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND. */
import { reduceMotion } from "./gl/gl";

// the "liquid" preset, as Binit uses it (cardHeight a little bigger here, so the sites read)
const S = {
  cardHeight: 0.6, gap: 14, radius: 10,
  lensWidth: 0.74, lensHeight: 1.18, tilt: 62, roundness: 1, bend: 0.34, reach: 0.38, curl: "twist", dispersion: 0.45, liquid: 0,
  squeeze: 0.2, autoplay: true, interval: 4,
};
const TAPS = 12;
const PIXEL_BUDGET = 4.5e6;
const RISE = 2.1;
// the gap between the card and its caption (px), as in the CSS (1.25rem)
const CAP_GAP = 20;

const wrap = (value: number, size: number) => ((((value + size / 2) % size) + size) % size) - size / 2;
const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const easeOutQuint = (v: number) => 1 - Math.pow(1 - clamp01(v), 5);
const easeInOut = (v: number) => { const t = clamp01(v); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

const cardVertex = `#version 300 es
in vec3 position;
in vec2 uv;
uniform vec4 uRect;
uniform vec2 uResolution;
out vec2 vUv;
out vec2 vLocal;
void main() {
  vUv = uv;
  vLocal = vec2(position.x, -position.y) * uRect.zw;
  vec2 px = uRect.xy + vLocal;
  gl_Position = vec4(px.x / uResolution.x * 2.0 - 1.0, 1.0 - px.y / uResolution.y * 2.0, 0.0, 1.0);
}`;

const cardFragment = `#version 300 es
precision highp float;
uniform sampler2D tMap;
uniform vec2 uSize;
uniform vec2 uImage;
uniform float uRadius;
uniform float uAlpha;
uniform float uReady;
uniform float uShift;
uniform float uDpr;
uniform vec3 uPlaceholder;
in vec2 vUv;
in vec2 vLocal;
out vec4 fragColor;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  float sd = roundedBox(vLocal, uSize * 0.5, min(uRadius, min(uSize.x, uSize.y) * 0.5));
  float mask = clamp(0.5 - sd * uDpr, 0.0, 1.0);
  vec2 local = vLocal / uSize + 0.5;
  float cardAspect = uSize.x / uSize.y;
  float imageAspect = uImage.x / max(uImage.y, 1.0);
  vec2 scale = imageAspect > cardAspect ? vec2(cardAspect / imageAspect, 1.0) : vec2(1.0, imageAspect / cardAspect);
  // no zoom: the whole picture shows (these are screenshots of sites, and their edges matter)
  vec2 uv = vec2(local.x, 1.0 - local.y);
  uv = (uv - 0.5) * scale + 0.5;
  uv.x += uShift * (1.0 - scale.x) * 0.5;
  vec3 image = texture(tMap, uv).rgb;
  vec3 color = mix(uPlaceholder, image, uReady);
  float alpha = mask * uAlpha;
  fragColor = vec4(color * alpha, alpha);
}`;

const lensVertex = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

const lensFragment = `#version 300 es
precision highp float;
uniform sampler2D tScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uAngle;
uniform float uExponent;
uniform float uInner;
uniform float uOuter;
uniform float uFlow;
uniform float uCurl;
uniform float uDispersion;
uniform float uStrength;
uniform float uSceneAlpha;
out vec4 fragColor;
void main() {
  vec2 frag = gl_FragCoord.xy / uDpr;
  vec2 uv = frag / uResolution;
  vec2 rel = frag - vec2(uCenter.x, uResolution.y - uCenter.y);
  float ca = cos(uAngle);
  float sa = sin(uAngle);
  vec2 local = vec2(ca * rel.x + sa * rel.y, -sa * rel.x + ca * rel.y);
  vec2 k = max(abs(local) / uHalf, vec2(1e-5));
  float nd = pow(pow(k.x, uExponent) + pow(k.y, uExponent), 1.0 / uExponent);
  vec2 grad = pow(k, vec2(uExponent - 1.0)) * sign(local) / uHalf * pow(nd, 1.0 - uExponent);
  float glen = max(length(grad), 1e-6);
  float edge = (nd - 1.0) / glen;
  vec2 outward = grad / glen;
  vec2 normal = vec2(ca * outward.x - sa * outward.y, sa * outward.x + ca * outward.y);
  vec2 along = vec2(-normal.y, normal.x);
  float t = clamp((edge + uInner) / (uInner + uOuter), 0.0, 1.0);
  float ramp = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float slope = 16.0 * t * t * (1.0 - t) * (1.0 - t);
  float reachX = rel.x / (uResolution.x * 0.5);
  float side = smoothstep(0.02, 0.3, abs(reachX)) * (uCurl == 0.0 ? sign(reachX) : uCurl);
  float lift = ramp * side * uFlow * uStrength;
  vec2 swirl = along * along.y * side * slope * uFlow * uStrength * 0.35;
  vec2 drift = vec2(0.0, -lift) - swirl;
  vec2 shifted = uv + drift / uResolution;
  vec2 texels = uResolution * uDpr;
  vec2 gx = dFdx(shifted);
  vec2 gy = dFdy(shifted);
  gx *= min(1.0, 3.0 / max(length(gx * texels), 1e-4));
  gy *= min(1.0, 3.0 / max(length(gy * texels), 1e-4));
  vec4 color = textureGrad(tScene, shifted, gx, gy);
  vec2 spread = vec2(0.0, side * slope * uFlow * uStrength) / uResolution * uDispersion;
  float spreadPx = length(spread * texels);
  if (color.a > 0.002 && spreadPx > 0.25) {
    vec3 base = color.rgb / color.a;
    vec3 sumColor = vec3(0.0);
    vec3 sumWeight = vec3(0.0);
    for (int i = 0; i < ${TAPS}; i++) {
      float s = (float(i) + 0.5) / float(${TAPS});
      vec4 c = textureGrad(tScene, shifted + spread * (s - 0.5), gx, gy);
      vec3 w = max(1.0 - abs(vec3(s) - vec3(0.15, 0.5, 0.85)) * 2.6, 0.0) * c.a;
      sumColor += c.rgb * (w / max(c.a, 0.002));
      sumWeight += w;
    }
    vec3 split = mix(base, sumColor / max(sumWeight, vec3(1e-4)), clamp(sumWeight * 2.0, 0.0, 1.0));
    color.rgb = mix(color.rgb, clamp(split, 0.0, 1.0) * color.a, smoothstep(0.25, 1.5, spreadPx));
  }
  fragColor = color * uSceneAlpha;
}`;

type Way = { label: string; href: string; play?: boolean };
type Data = { slug: string; name: string; line: string; what: string; roles: string[]; kind: string; meta: string[]; ways: Way[] };
type Slot = Data & { el: HTMLElement; texture: WebGLTexture; aspect: number; loaded: boolean; failed: boolean; ready: number; color: [number, number, number]; image: [number, number] };
type Metrics = { cardH: number; widths: number[]; centers: number[]; gap: number; loop: number };

function compile(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const p = gl.createProgram()!;
  gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(p)); return null; }
  const u: Record<string, WebGLUniformLocation | null> = {};
  const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) { const info = gl.getActiveUniform(p, i)!; u[info.name] = gl.getUniformLocation(p, info.name); }
  return { p, u };
}

export function reel(signal: AbortSignal) {
  document.querySelectorAll<HTMLElement>("[data-reel]").forEach((root) => one(root, signal));
}

function one(root: HTMLElement, signal: AbortSignal) {
  const container = root.querySelector<HTMLElement>(".wk__stage");
  if (!container) return;
  let data: Data[] = [];
  try { data = JSON.parse(root.querySelector("[data-items]")?.textContent || "[]"); } catch { /* keep the plain row */ }
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-item]"));
  if (!els.length) return;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s);
  const cap = { name: $("[data-name]"), kind: $("[data-kind]"), line: $("[data-line]") };
  const det = { box: $("[data-detail]")!, meta: $("[data-d-meta]"), name: $("[data-d-name]"), roles: $("[data-d-roles]"), ways: $("[data-d-ways]") };
  const live = $("[data-live]");
  const reels = Array.from(root.querySelectorAll<HTMLElement>("[data-digit]"));
  const tpl = root.querySelector<HTMLTemplateElement>("template[data-way]");

  // ---------- GL ----------
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return;
  const card = compile(gl, cardVertex, cardFragment);
  const lensP = compile(gl, lensVertex, lensFragment);
  if (!card || !lensP) return;
  canvas.className = "wk__gl";
  canvas.setAttribute("aria-hidden", "true");
  container.prepend(canvas);
  root.classList.add("is-gl");
  root.querySelectorAll<HTMLButtonElement>("[data-pick]").forEach((b) => (b.tabIndex = -1));
  signal.addEventListener("abort", () => gl.getExtension("WEBGL_lose_context")?.loseContext(), { once: true });
  gl.clearColor(0, 0, 0, 0);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");

  // the card quad (ogl's Plane: -0.5..0.5, uv 0..1) and the full-screen triangle
  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, -0.5, 0.5, 0, 0, 1, 0.5, 0.5, 0, 1, 1]), gl.STATIC_DRAW);
  const cpos = gl.getAttribLocation(card.p, "position"), cuv = gl.getAttribLocation(card.p, "uv");
  gl.enableVertexAttribArray(cpos); gl.vertexAttribPointer(cpos, 3, gl.FLOAT, false, 20, 0);
  if (cuv >= 0) { gl.enableVertexAttribArray(cuv); gl.vertexAttribPointer(cuv, 2, gl.FLOAT, false, 20, 12); }
  const tri = gl.createVertexArray();
  gl.bindVertexArray(tri);
  const tb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const lpos = gl.getAttribLocation(lensP.p, "position");
  gl.enableVertexAttribArray(lpos); gl.vertexAttribPointer(lpos, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  // the offscreen row
  const targetTex = gl.createTexture()!;
  const fbo = gl.createFramebuffer()!;
  let tw = 2, th = 2;
  const sizeTarget = (w: number, h: number) => {
    tw = w; th = h;
    gl.bindTexture(gl.TEXTURE_2D, targetTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, targetTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  sizeTarget(2, 2);

  // ---------- the projects ----------
  const slots: Slot[] = els.map((el, i) => ({
    ...data[i], el, texture: gl.createTexture()!, aspect: 1.6, loaded: false, failed: false, ready: 0, color: [0.2, 0.3, 0.25], image: [1600, 1000],
  }));
  const n = slots.length;
  const big = (window.devicePixelRatio || 1) * innerWidth > 1400;
  const load = (slot: Slot) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      if (signal.aborted) return;
      gl.bindTexture(gl.TEXTURE_2D, slot.texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      slot.image = [image.naturalWidth || 1, image.naturalHeight || 1];
      slot.aspect = slot.image[0] / slot.image[1];
      try {
        const probe = document.createElement("canvas");
        probe.width = probe.height = 8;
        const ctx = probe.getContext("2d", { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(image, 0, 0, 8, 8);
          const px = ctx.getImageData(0, 0, 8, 8).data, avg = [0, 0, 0];
          for (let i = 0; i < px.length; i += 4) { avg[0] += px[i]; avg[1] += px[i + 1]; avg[2] += px[i + 2]; }
          slot.color = avg.map((v) => v / 64 / 255) as [number, number, number];
        }
      } catch { /* keep the grey */ }
      slot.loaded = true; dirty = true; start();
    };
    image.onerror = () => { slot.failed = true; dirty = true; start(); };
    image.src = (big ? slot.el.dataset.big : slot.el.dataset.small) || "";
  };

  // ---------- state (the original's) ----------
  let width = 1, height = 1, dpr = 1, pos = 0, vel = 0, goal = 0, mode: "spring" | "wheel" = "spring", wheelAt = 0;
  let raf = 0, last = performance.now(), visible = false, dirty = true, activeIndex = -1, interactedAt = -Infinity;
  let autoplayAt = performance.now(), hasFocus = false, deform = 0, deformVel = 0, layout: Metrics | null = null, hover = "";
  let lift = 1, energy = 0, lastPos = 0, shiftY = 0, loading = false, capH = 80, detH = 180;
  const lens = { x: 0, y: 0, vx: 0, vy: 0, ready: false };
  const pointer = { x: 0, y: 0, over: false, down: false, id: -1, startX: 0, startY: 0, startPos: 0, dragging: false, touch: false, samples: [] as { x: number; t: number }[] };
  const intro = { t: 0, running: false, done: false, skip: false };
  // a project asked for by name (?p=, the footer, Good to know) skips the rise: it opens straight away
  const hurry = () => { if (intro.running) intro.t = 1; else if (!intro.done) intro.skip = true; };
  const focus = { index: -1, pending: -1, t: 0, v: 0, target: 0 };
  let instances: { index: number; x0: number; x1: number; y0: number; y1: number }[] = [];

  const metrics = (): Metrics => {
    // the card: a share of the stage's height, leaving room for its caption, never wider than most of the stage
    let cardH = Math.max(24, Math.min(S.cardHeight * height, height - CAP_GAP - capH - 32));
    const w0 = (slots[0]?.aspect || 1.6) * cardH;
    if (w0 > width * 0.82) cardH *= (width * 0.82) / w0;
    const widths = slots.map((s) => s.aspect * cardH);
    const centers: number[] = [];
    let cursor = 0;
    for (let i = 0; i < widths.length; i++) { centers.push(cursor + widths[i] / 2); cursor += widths[i] + S.gap; }
    return { cardH, widths, centers, gap: S.gap, loop: Math.max(cursor, 1) };
  };
  const nearest = (m: Metrics, at: number) => {
    let best = 0, bestDist = Infinity;
    for (let i = 0; i < m.centers.length; i++) { const d = Math.abs(wrap(m.centers[i] - at, m.loop)); if (d < bestDist) { bestDist = d; best = i; } }
    return best;
  };
  const snapPoint = (m: Metrics, at: number) => at + wrap(m.centers[nearest(m, at)] - at, m.loop);
  const remap = (from: Metrics, to: Metrics, at: number) => {
    const i = nearest(from, at);
    const offset = wrap(at - from.centers[i], from.loop);
    const cycles = Math.round((at - offset - from.centers[i]) / from.loop);
    return cycles * to.loop + to.centers[i] + offset * (to.widths[i] / from.widths[i]);
  };
  const step = (m: Metrics, delta: number) => {
    let at = snapPoint(m, goal), index = nearest(m, at);
    for (let k = 0; k < Math.abs(delta); k++) {
      const next = (index + (delta > 0 ? 1 : n - 1)) % n;
      at += delta > 0 ? m.widths[index] / 2 + m.gap + m.widths[next] / 2 : -(m.widths[next] / 2 + m.gap + m.widths[index] / 2);
      index = next;
    }
    goal = at; mode = "spring"; dirty = true; start();
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "line", i: index } }));
  };
  const goTo = (m: Metrics, index: number) => {
    const i = ((index % n) + n) % n;
    goal = goal + wrap(m.centers[i] - goal, m.loop); mode = "spring"; dirty = true; start();
  };

  // ---------- the caption and the details ----------
  const setActive = (i: number) => {
    const it = slots[i];
    root.classList.remove("is-swap"); void root.offsetWidth; root.classList.add("is-swap");
    if (cap.name) cap.name.textContent = it.name;
    if (cap.kind) cap.kind.textContent = it.kind;
    if (cap.line) cap.line.textContent = it.line;
    const num = String(i + 1).padStart(2, "0");
    reels.forEach((r, k) => { r.style.transform = `translateY(${-Number(num[k]) * 10}%)`; });
    if (live) live.textContent = `${it.name}, ${i + 1} / ${n}`;
  };
  const fillDetails = (i: number) => {
    const it = slots[i];
    if (det.meta) det.meta.replaceChildren(...it.meta.map((m) => Object.assign(document.createElement("span"), { textContent: m })));
    if (det.name) det.name.textContent = `${it.name}. ${it.what}`;
    if (det.roles) det.roles.replaceChildren(...it.roles.map((r) => Object.assign(document.createElement("li"), { textContent: r })));
    if (det.ways && tpl) {
      det.ways.replaceChildren(...it.ways.map((w) => {
        const a = (tpl.content.firstElementChild as HTMLAnchorElement).cloneNode(true) as HTMLAnchorElement;
        a.href = w.href; a.querySelector("span")!.textContent = w.label;
        if (w.play) { a.dataset.play = w.href; a.dataset.playTitle = it.name; } else { a.target = "_blank"; a.rel = "noopener"; }
        return a;
      }));
    }
  };
  const openFocus = (index: number) => {
    focus.index = index; focus.pending = -1; focus.target = 1;
    fillDetails(index);
    det.box.hidden = false;
    const c = container.querySelector<HTMLElement>(".wk__cap");
    if (c) detH = c.offsetHeight - capH + 4;
    requestAnimationFrame(() => { if (focus.target > 0) root.classList.add("is-open"); });
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "open" } }));
    setTimeout(() => det.name?.focus({ preventScroll: true }), 80);
    dirty = true; start();
  };
  const closeFocus = () => {
    focus.pending = -1;
    if (focus.target === 0) return false;
    focus.target = 0;
    root.classList.remove("is-open");
    setTimeout(() => { if (focus.target === 0) det.box.hidden = true; }, 300);
    dirty = true; start();
    return true;
  };
  $("[data-close]")?.addEventListener("click", (e) => { e.stopPropagation(); closeFocus(); container.focus({ preventScroll: true }); }, { signal });
  root.querySelectorAll<HTMLButtonElement>("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    const m = layout || metrics(); goTo(m, Number(b.dataset.pick)); focus.pending = Number(b.dataset.pick);
  }, { signal }));
  addEventListener("work-open", (e) => {
    const i = slots.findIndex((s) => s.slug === (e as CustomEvent<string>).detail);
    if (i < 0) return;
    const m = layout || metrics(); goTo(m, i); focus.pending = i; hurry();
  }, { signal });

  // ---------- size ----------
  const applyResize = () => {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    const c = container.querySelector<HTMLElement>(".wk__cap");
    if (c) capH = c.offsetHeight - (det.box.hidden ? 0 : det.box.offsetHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (width * height)));
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    sizeTarget(Math.max(2, Math.round(width * dpr)), Math.max(2, Math.round(height * dpr)));
    dirty = true;
  };
  // measured now, so a project asked for before the first frame (?p=, a link from the footer) lands on the right card
  applyResize();
  let resizePending = false;

  // ---------- the frame (the original's, step for step) ----------
  const frame = (now: number) => {
    raf = 0;
    if (signal.aborted) return;
    if (resizePending) { resizePending = false; applyResize(); }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const m = metrics();
    let animating = false;
    if (layout && layout.loop !== m.loop) {
      pos = remap(layout, m, pos); goal = remap(layout, m, goal);
      pointer.startPos = pos + (pointer.x - pointer.startX);
      animating = true;
    }
    layout = m;

    // the rise: once on screen with the pictures in
    if (!intro.running && !intro.done && visible && slots.every((s) => s.loaded || s.failed)) {
      goal = snapPoint(m, goal); pos = goal;
      intro.running = !reduceMotion && !intro.skip; intro.done = reduceMotion || intro.skip; intro.t = 0;
    }
    if (intro.running) {
      intro.t = Math.min(1, intro.t + dt / RISE);
      if (intro.t >= 1) { intro.running = false; intro.done = true; }
      animating = true;
    }

    if (mode === "wheel" && now - wheelAt > 150) { goal = snapPoint(m, goal); mode = "spring"; }
    if (!pointer.dragging) {
      const stiffness = mode === "wheel" ? 80 : 55, damping = 2 * Math.sqrt(stiffness);
      const steps = Math.ceil(dt / (1 / 240)), h = dt / steps;
      for (let i = 0; i < steps; i++) { const acc = stiffness * (goal - pos) - damping * vel; vel += acc * h; pos += vel * h; }
      if (Math.abs(goal - pos) < 0.05 && Math.abs(vel) < 0.5) { pos = goal; vel = 0; } else animating = true;
    } else animating = true;
    if (Math.abs(pos) > m.loop * 8) { const shift = Math.round(pos / m.loop) * m.loop; pos -= shift; goal -= shift; pointer.startPos -= shift; }

    const current = nearest(m, pos);
    if (current !== activeIndex) { activeIndex = current; setActive(current); }
    // a card asked for opens as it arrives in the middle (it doesn't wait for the spring's last millimetres)
    if (focus.pending >= 0 && intro.done && mode === "spring" && Math.abs(goal - pos) < 30 && Math.abs(vel) < 400) {
      if (current === focus.pending) openFocus(current); else focus.pending = -1;
    }
    if (S.autoplay && !reduceMotion && intro.done && focus.target === 0 && focus.t < 0.01 && !pointer.over && !pointer.down && !hasFocus
      && mode === "spring" && Math.abs(goal - pos) < 1 && now - interactedAt > 3000 && now - autoplayAt > S.interval * 1000) {
      autoplayAt = now; step(m, 1);
    }
    if (S.autoplay && !reduceMotion) animating = true;

    const travel = Math.abs(pos - lastPos) / dt;
    lastPos = pos;
    const energyTarget = reduceMotion ? 0 : Math.min(travel / 2600, 1);
    energy += (energyTarget - energy) * (1 - Math.exp(-dt / (energyTarget > energy ? 0.07 : 0.35)));
    if (energy > 0.001) animating = true;
    const push = Math.max(-1, Math.min(1, vel / 2200));
    const dk = 120, dd = 2 * Math.sqrt(dk) * 0.32;
    deformVel += (dk * (push - deform) - dd * deformVel) * dt;
    deform += deformVel * dt;
    if (Math.abs(deform) > 0.0005 || Math.abs(deformVel) > 0.005) animating = true;

    const fk = 64;
    focus.v += (fk * (focus.target - focus.t) - 2 * Math.sqrt(fk) * focus.v) * dt;
    focus.t += focus.v * dt;
    if (Math.abs(focus.target - focus.t) < 0.0005 && Math.abs(focus.v) < 0.001) { focus.t = focus.target; focus.v = 0; } else animating = true;
    const focusAmount = clamp01(focus.t), focusEase = easeInOut(focusAmount);
    const focusW = focus.index >= 0 && focus.index < n ? m.widths[focus.index] : m.cardH;
    // the card and its caption sit together in the middle of the stage; opened, the card grows (as the original)
    // as far as the details under it allow, and the whole block rises to make room for them
    const baseShift = (CAP_GAP + capH) / 2, openShift = (CAP_GAP + capH + detH) / 2;
    const room = height - CAP_GAP - capH - detH - 24;
    const focusScale = Math.max(0.72, Math.min(1.3, room / m.cardH, (width * 0.92) / focusW));
    const nextLift = 1 + (focusScale - 1) * focusEase;
    const nextShift = baseShift + (openShift - baseShift) * focusEase;
    if (Math.abs(nextLift - lift) > 0.0005 || Math.abs(nextShift - shiftY) > 0.2) {
      lift = nextLift; shiftY = nextShift;
      root.style.setProperty("--wk-lift", lift.toFixed(4));
      root.style.setProperty("--wk-shift", `${shiftY.toFixed(1)}px`);
    }
    root.style.setProperty("--wk-half", `${(m.cardH / 2).toFixed(1)}px`);

    // the rise: each card comes up from below, the middle one first; the lens follows
    const it = intro.running ? intro.t : intro.done ? 1 : 0;
    const strength0 = intro.done ? 1 : intro.running ? easeInOut((it - 0.3) / 0.65) : 0;
    const sceneAlpha = intro.done || intro.running ? 1 : 0;
    const homeX = width / 2, homeY = height / 2 - shiftY;
    const lensHome = height / 2 - baseShift;
    if (!lens.ready) { lens.x = homeX; lens.y = lensHome; lens.ready = true; }
    const lk = 110, lc = 2 * Math.sqrt(lk) * 0.8;
    lens.vx += (lk * (homeX - lens.x) - lc * lens.vx) * dt; lens.vy += (lk * (lensHome - lens.y) - lc * lens.vy) * dt;
    lens.x += lens.vx * dt; lens.y += lens.vy * dt;
    // the lens is sized on the stage's width (the original); on a narrow phone, on the card, so it still holds it
    const lensBase = Math.max(width, m.cardH * 2.4);
    let halfW = (S.lensWidth * lensBase) / 2, halfH = (S.lensHeight * lensBase) / 2;
    const squash = Math.abs(deform) * S.liquid;
    halfW *= 1 + squash * 0.16; halfH *= 1 - squash * 0.08;
    const lensX = lens.x - deform * 14 * S.liquid;

    for (const slot of slots) if (slot.loaded && slot.ready < 1) { slot.ready = Math.min(1, slot.ready + dt / 0.45); animating = true; }

    if (dirty || animating || pointer.dragging) {
      dirty = false;
      instances = [];
      // the cards into the offscreen row
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, tw, th);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(card.p); gl.bindVertexArray(quad);
      gl.uniform2f(card.u.uResolution, width, height);
      gl.uniform1f(card.u.uDpr, dpr);
      gl.uniform1f(card.u.uRadius, S.radius);
      gl.uniform1i(card.u.tMap, 0);
      const shrink = 1 - clamp01(S.squeeze) * energy;
      const draws: { i: number; rel: number; x: number; y: number; cw: number; ch: number; alpha: number }[] = [];
      for (let i = 0; i < n; i++) {
        const w = m.widths[i], baseRel = wrap(m.centers[i] - pos, m.loop);
        for (let k = -3; k <= 3; k++) {
          const rel = baseRel + k * m.loop;
          if (Math.abs(rel) - w / 2 > width + 40) continue;
          let x = homeX + rel, y = homeY, scale = shrink, alpha = 1;
          if (intro.running || !intro.done) {
            const delay = Math.min(Math.abs(rel) / (width * 0.6), 1) * 0.34;
            const local = clamp01((it - delay) / 0.6);
            alpha = clamp01(local * 4);
            y += (1 - easeOutQuint(local)) * height * 0.62;
            scale *= 0.5 + 0.5 * easeInOut((local - 0.18) / 0.82);
          }
          if (focusAmount > 0) {
            if (i === focus.index && Math.abs(rel) < w) scale *= 1 + (focusScale - 1) * focusEase;
            else {
              const order = Math.min(Math.abs(rel) / width, 1) * 0.25;
              const part = easeInOut(focusAmount * 1.25 - order);
              x += Math.sign(rel) * part * width * 0.7;
              alpha *= 1 - part;
            }
          }
          const cw = w * scale;
          if (alpha <= 0.001 || x + cw / 2 < -40 || x - cw / 2 > width + 40) continue;
          draws.push({ i, rel, x, y, cw, ch: m.cardH * scale, alpha });
        }
      }
      draws.sort((a, b) => Math.abs(b.rel) - Math.abs(a.rel));
      for (const d of draws) {
        const slot = slots[d.i];
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, slot.texture);
        gl.uniform4f(card.u.uRect, d.x, d.y, d.cw + 2, d.ch + 2);
        gl.uniform2f(card.u.uSize, d.cw, d.ch);
        gl.uniform2f(card.u.uImage, slot.image[0], slot.image[1]);
        gl.uniform1f(card.u.uAlpha, d.alpha);
        gl.uniform1f(card.u.uReady, slot.ready);
        gl.uniform1f(card.u.uShift, reduceMotion ? 0 : Math.max(-1, Math.min(1, d.rel / (width * 0.75))));
        gl.uniform3f(card.u.uPlaceholder, slot.color[0], slot.color[1], slot.color[2]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        instances.push({ index: d.i, x0: d.x - d.cw / 2, x1: d.x + d.cw / 2, y0: d.y - d.ch / 2, y1: d.y + d.ch / 2 });
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindTexture(gl.TEXTURE_2D, targetTex);
      gl.generateMipmap(gl.TEXTURE_2D);
      // the lens pass onto the canvas
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(lensP.p); gl.bindVertexArray(tri);
      const U = lensP.u;
      gl.uniform1i(U.tScene, 0);
      gl.uniform2f(U.uResolution, width, height);
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform2f(U.uCenter, lensX, lens.y);
      gl.uniform2f(U.uHalf, Math.max(halfW, 1), Math.max(halfH, 1));
      gl.uniform1f(U.uAngle, (S.tilt * Math.PI) / 180);
      gl.uniform1f(U.uExponent, 2 + Math.pow(1 - clamp01(S.roundness), 1.5) * 10);
      const inner = Math.max(4, S.reach * (Math.max(halfW, 1) + Math.max(halfH, 1)) * 0.5);
      gl.uniform1f(U.uInner, inner);
      gl.uniform1f(U.uOuter, inner * 1.6);
      gl.uniform1f(U.uFlow, S.bend * (Math.max(halfW, 1) + Math.max(halfH, 1)) * 0.45);
      gl.uniform1f(U.uCurl, S.curl === "rise" ? 1 : S.curl === "fall" ? -1 : 0);
      gl.uniform1f(U.uDispersion, S.dispersion * 0.12 * (1 + Math.abs(deform) * S.liquid * 1.2));
      gl.uniform1f(U.uStrength, strength0 * (1 - focusEase));
      gl.uniform1f(U.uSceneAlpha, sceneAlpha);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
    }

    // the cursor: Open over the middle card, Close once open, Drag elsewhere
    let nextHover = "";
    if (pointer.over && !pointer.dragging && intro.done) {
      const hit = instances.find((i) => pointer.x >= i.x0 && pointer.x <= i.x1 && pointer.y >= i.y0 && pointer.y <= i.y1);
      if (focus.target > 0) nextHover = "close"; else if (hit && hit.index === activeIndex) nextHover = "open";
    }
    if (nextHover !== hover) {
      hover = nextHover;
      const label = hover === "open" ? container.dataset.openLabel : hover === "close" ? container.dataset.closeLabel : container.dataset.cursor;
      const l = document.querySelector<HTMLElement>(".cur__label");
      if (l && label && pointer.over && !pointer.touch) l.textContent = label;
    }
    if (visible && (animating || !intro.done || dirty || pointer.down)) raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (raf || !visible || signal.aborted) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  // ---------- input (the original's) ----------
  const localPoint = (e: PointerEvent | WheelEvent) => { const r = container.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  container.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || (e.target as Element).closest("a, button")) return;
    if (intro.running) intro.t = 1;
    const [x, y] = localPoint(e);
    Object.assign(pointer, { down: true, id: e.pointerId, touch: e.pointerType === "touch", startX: x, startY: y, x, y, startPos: pos, dragging: false, samples: [{ x, t: performance.now() }] });
    interactedAt = performance.now();
    if (Math.abs(vel) > 40) { goal = pos; vel = 0; }
    dirty = true; start();
  }, { signal });
  container.addEventListener("pointermove", (e) => {
    const [x, y] = localPoint(e);
    pointer.x = x; pointer.y = y; pointer.over = true;
    if (pointer.down && e.pointerId === pointer.id) {
      const dx = x - pointer.startX, dy = y - pointer.startY, slop = pointer.touch ? 10 : 5;
      if (!pointer.dragging) {
        if (pointer.touch && Math.abs(dy) > slop && Math.abs(dy) > Math.abs(dx)) { pointer.down = false; return; }
        if (Math.abs(dx) > slop) {
          pointer.dragging = true; pointer.startX = x; pointer.startPos = pos;
          closeFocus();
          try { container.setPointerCapture(e.pointerId); } catch { /* fine */ }
          root.classList.add("is-drag");
        }
      }
      if (pointer.dragging) {
        pos = pointer.startPos - (x - pointer.startX); goal = pos; vel = 0;
        const now = performance.now();
        pointer.samples.push({ x, t: now });
        while (pointer.samples.length > 2 && now - pointer.samples[0].t > 100) pointer.samples.shift();
      }
    }
    dirty = true; start();
  }, { signal });
  container.addEventListener("pointerup", (e) => {
    if (!pointer.down || e.pointerId !== pointer.id) return;
    pointer.down = false;
    root.classList.remove("is-drag");
    const m = metrics();
    interactedAt = performance.now();
    if (pointer.dragging) {
      pointer.dragging = false;
      const now = performance.now(), a = pointer.samples[0], b = pointer.samples[pointer.samples.length - 1];
      let velocity = 0;
      if (a && b && b.t > a.t && now - b.t < 70) velocity = -((b.x - a.x) / (b.t - a.t)) * 1000;
      vel = velocity;
      const landing = snapPoint(m, pos + velocity * 0.32);
      goal = landing;
      if (Math.abs(velocity) > 400 && Math.abs(landing - pos) < 1) step(m, velocity > 0 ? 1 : -1);
      mode = "spring"; start();
      return;
    }
    if (closeFocus()) return;
    const [x, y] = localPoint(e);
    const hit = instances.find((i) => x >= i.x0 && x <= i.x1 && y >= i.y0 && y <= i.y1);
    if (!hit) return;
    if (hit.index === activeIndex && Math.abs(goal - pos) < 2) openFocus(hit.index);
    else {
      const rel = (hit.x0 + hit.x1) / 2 - width / 2;
      goal = snapPoint(m, pos + rel); mode = "spring"; focus.pending = hit.index; start();
    }
  }, { signal });
  container.addEventListener("pointerleave", () => { pointer.over = false; dirty = true; start(); }, { signal });
  container.addEventListener("pointercancel", () => {
    pointer.down = false; pointer.dragging = false; root.classList.remove("is-drag");
    goal = snapPoint(metrics(), pos); mode = "spring"; start();
  }, { signal });
  // a sideways wheel or trackpad moves it; the vertical wheel keeps scrolling the page (Binit's setting)
  container.addEventListener("wheel", (e) => {
    if (e.ctrlKey) return;
    let dx = e.deltaX, dy = e.deltaY;
    if (e.shiftKey && Math.abs(dx) < Math.abs(dy)) { dx = dy; dy = 0; }
    if (Math.abs(dx) <= Math.abs(dy)) return;
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
    e.preventDefault();
    if (intro.running) intro.t = 1;
    interactedAt = performance.now();
    if (closeFocus()) return;
    goal += Math.max(-120, Math.min(120, dx * unit)) * 1.25;
    mode = "wheel"; wheelAt = performance.now(); start();
  }, { passive: false, signal });
  container.addEventListener("keydown", (e) => {
    const m = metrics();
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); closeFocus(); interactedAt = performance.now(); step(m, 1); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); closeFocus(); interactedAt = performance.now(); step(m, -1); }
    else if (e.key === "Home") { e.preventDefault(); closeFocus(); goTo(m, 0); }
    else if (e.key === "End") { e.preventDefault(); closeFocus(); goTo(m, n - 1); }
    else if (e.key === "Escape") { if (closeFocus()) e.preventDefault(); }
    else if (e.key === "Enter" || e.key === " ") { if ((e.target as Element) !== container) return; e.preventDefault(); if (closeFocus() || activeIndex < 0) return; openFocus(activeIndex); }
  }, { signal });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && focus.target > 0 && root.contains(document.activeElement)) closeFocus(); }, { signal });
  container.addEventListener("focus", () => (hasFocus = true), { signal });
  container.addEventListener("blur", () => (hasFocus = false), { signal });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); }, { signal });

  const ro = new ResizeObserver(() => { resizePending = true; start(); });
  ro.observe(container);
  const io = new IntersectionObserver((entries) => {
    // the newest entry counts: on a load that jumps straight to #work, the first one can still say "not in view"
    visible = entries[entries.length - 1].isIntersecting;
    // the pictures load once the carousel comes near
    if (visible && !loading) {
      loading = true; slots.forEach(load);
      const slug = new URLSearchParams(location.search).get("p");
      const i = slug ? slots.findIndex((s) => s.slug === slug) : -1;
      if (i >= 0) { focus.pending = i; hurry(); const m = metrics(); goal = m.centers[i]; pos = goal; }
    }
    start();
  }, { rootMargin: "300px 0px" });
  io.observe(container);
  signal.addEventListener("abort", () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); }, { once: true });
}
