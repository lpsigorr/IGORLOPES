/* The jelly: a glossy green cube of soft glass, ray marched in one WebGL1 shader (no three.js).
   It is a rounded box that can melt into a sphere (morph), squash and stretch on a spring, wobble,
   and take a dent where the pointer presses it. The light inside is the turf green, the thin edges glow
   mint, and the surface mirrors a little photo studio (soft boxes), which is what makes it read as glossy.
   The hero one can be dragged round, poked and flicked; the small one is the buddy's body.
   Draws only while on screen; lowers its own resolution on a slow GPU; still under reduced motion. */
import { context, program, fullscreen, uniforms, fit, loop, hex, reduceMotion, FULLSCREEN_VS } from "./gl";

const FS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform mat3 uRot;
uniform float uMorph;
uniform vec3 uSquash;
uniform vec4 uPoke;
uniform float uWob;
uniform float uFocal;
uniform vec3 uDeep;
uniform vec3 uBody;
uniform vec3 uGlow;
uniform vec3 uEnvLow;
uniform vec3 uEnvHigh;
uniform float uFloor;
uniform float uNotch;
uniform float uIce; // 0: soft jelly (the buddy), 1: clear resin, like a block of ice (the home cube)

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}
// a wedge from the centre outwards, pointing up (iq's pie), as long as the head is wide
float pie(vec2 p, vec2 c) {
  p.x = abs(p.x);
  float l = length(p) - 2.0;
  float m = length(p - c * clamp(dot(p, c), 0.0, 2.0));
  return max(l, m * sign(c.y * p.x - c.x * p.y));
}

float map(vec3 p) {
  p = uRot * p;
  p /= uSquash;
  p += uWob * 0.07 * vec3(sin(p.y * 3.1 + uTime * 5.3), sin(p.z * 2.7 + uTime * 4.1), sin(p.x * 3.3 + uTime * 4.7));
  float box = sdRoundBox(p, vec3(0.6), 0.17);
  float ball = length(p) - 0.8;
  float d = mix(box, ball, uMorph);
  if (uNotch > 0.0) {
    // the bite: a wedge cut from the upper right, rounded at its edges (the buddy's head)
    vec2 q = p.xy - vec2(0.06, 0.06);
    q = mat2(0.7880, 0.6157, -0.6157, 0.7880) * q; // turn the upper right (52 degrees) to straight up
    d = mix(d, smax(d, -pie(q, vec2(0.53, 0.848)), 0.09), uNotch);
  }
  vec3 dp = p - uPoke.xyz;
  d += uPoke.w * 0.16 * exp(-dot(dp, dp) * 7.0);
  return d * min(uSquash.x, min(uSquash.y, uSquash.z)) * 0.85;
}

vec3 normalAt(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0015;
  return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
}

float softbox(vec3 r, vec3 c, vec2 size, float softness) {
  float facing = dot(r, c);
  if (facing <= 0.0) return 0.0;
  vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  vec3 top = cross(c, side);
  vec2 q = abs(vec2(dot(r, side), dot(r, top))) / facing;
  vec2 inside = 1.0 - smoothstep(size - softness, size, q);
  return inside.x * inside.y;
}

// the studio the gloss mirrors: a dark room, two soft boxes, a light from above, a mint rim from behind
vec3 env(vec3 r) {
  vec3 c = mix(uEnvLow, uEnvHigh, smoothstep(-0.5, 0.9, r.y));
  c += vec3(1.0, 0.99, 0.96) * 3.0 * softbox(r, normalize(vec3(-0.6, 0.6, 0.52)), vec2(0.46, 0.3), 0.12);
  c += vec3(0.88, 1.0, 0.92) * 1.5 * softbox(r, normalize(vec3(0.78, 0.3, 0.42)), vec2(0.16, 0.42), 0.08);
  c += vec3(1.0) * 1.6 * softbox(r, normalize(vec3(0.05, 0.96, -0.25)), vec2(0.6, 0.34), 0.22);
  c += vec3(1.0, 0.97, 0.9) * 1.2 * softbox(r, normalize(vec3(0.15, 0.2, 0.97)), vec2(0.6, 0.06), 0.04);
  c += uGlow * 0.9 * smoothstep(0.55, 1.0, -r.z) * smoothstep(-0.3, 0.4, r.y);
  return c;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / (0.5 * min(uRes.x, uRes.y));
  vec3 ro = vec3(0.0, 0.0, 3.4);
  vec3 rd = normalize(vec3(uv, -uFocal));
  float R = 1.08 * max(uSquash.x, max(uSquash.y, uSquash.z)) + 0.12 * uWob;

  vec4 outc = vec4(0.0);
  // the soft light the green body throws on the floor below it
  if (uFloor > 0.0 && rd.y < 0.0) {
    float tf = (-1.28 - ro.y) / rd.y;
    vec3 fp = ro + rd * tf;
    vec2 q = fp.xz / vec2(1.05 * uSquash.x, 0.75);
    float shade = exp(-dot(q, q) * 2.0);
    float glow = exp(-dot(q, q) * 0.9);
    float edge = 1.0 - smoothstep(0.62, 0.98, max(abs(uv.x), abs(uv.y)));
    outc = (vec4(uGlow * 0.16 * glow, 0.0) + vec4(0.0, 0.0, 0.0, 0.38 * shade)) * uFloor * edge;
  }

  float b = dot(ro, rd);
  float h = b * b - dot(ro, ro) + R * R;
  if (h < 0.0) { gl_FragColor = outc; return; }
  h = sqrt(h);
  float t = max(-b - h, 0.0), tFar = -b + h;
  float dmin = 1e9, tmin = t;
  bool hit = false;
  for (int i = 0; i < 72; i++) {
    float d = map(ro + rd * t);
    if (d < dmin) { dmin = d; tmin = t; }
    if (d < 0.0012) { hit = true; break; }
    t += d;
    if (t > tFar) break;
  }
  float px = tmin / uFocal / (0.5 * min(uRes.x, uRes.y));
  float alpha = hit ? 1.0 : 1.0 - smoothstep(0.0, px * 1.5, dmin);
  if (alpha <= 0.0) { gl_FragColor = outc; return; }
  if (!hit) t = tmin;

  vec3 p = ro + rd * t;
  vec3 n = normalAt(p);
  vec3 v = -rd;
  float cosv = max(dot(n, v), 0.0);
  float F = 0.045 + 0.955 * pow(1.0 - cosv, 5.0);

  // through the jelly: walk the bent ray to the far side and count how much green it crossed
  vec3 rr = refract(rd, n, 1.0 / 1.45);
  // resin: the light bends in slow waves inside it, as if the block was poured and set
  vec3 lp = uRot * p;
  rr = normalize(rr + uIce * 0.16 * vec3(sin(lp.y * 7.0 + lp.z * 3.0 + uTime * 0.35), sin(lp.x * 6.0 - lp.z * 4.0 + 1.3), sin(lp.x * 5.0 + lp.y * 5.0 + 2.1)));
  vec3 q = p - n * 0.02;
  float th = 0.0;
  for (int i = 0; i < 22; i++) {
    float d = map(q);
    if (d > 0.0) break;
    float s = max(-d, 0.035);
    q += rr * s;
    th += s;
  }
  float thin = exp(-th * mix(0.75, 0.6, uIce));
  // the far side seen from inside: its faces catch light, its edges go dark, so the back of the cube shows through
  vec3 nb = normalAt(q);
  float facing = abs(dot(rr, nb));
  vec3 body = mix(uDeep, uBody, smoothstep(0.0, 0.75, thin));
  body = mix(body, uGlow, pow(thin, 2.2) * 0.8);
  // the light inside: a soft core, brightest in the middle of the jelly
  vec3 core = uRot * ((p + q) * 0.5);
  body += uGlow * 0.3 * exp(-dot(core, core) * 2.6);
  body += env(rr) * uBody * 0.8 * thin;
  // near its outline the light bounces around inside and the jelly looks darker, like real glass
  body *= mix(1.0, 0.5, pow(1.0 - cosv, 1.6));
  body *= mix(0.62, 1.18, smoothstep(0.35, 0.95, facing));
  body += env(reflect(rr, nb)) * uBody * 0.35 * (1.0 - facing);
  // light that reaches the inside from above and leaves at the bottom edge
  body += uGlow * 0.45 * smoothstep(0.2, -0.9, n.y) * (1.0 - cosv);
  if (uIce > 0.0) {
    // the room seen through it, split a little into colours (each colour bends its own amount)
    vec3 rR = refract(rd, n, 1.0 / 1.43), rB = refract(rd, n, 1.0 / 1.50);
    vec3 through = vec3(env(rR).r, env(rr).g, env(rB).b);
    body += through * vec3(0.45, 1.0, 0.85) * 0.16 * uIce * (0.3 + thin);
    // the ripples of the resin read as broad bands of light and shade, with a soft bright crest on each
    vec3 cq = uRot * q;
    float w1 = sin(dot(cq, vec3(5.0, 8.0, 3.0)) + 2.2 * sin(cq.y * 6.0 + cq.x * 2.0 + uTime * 0.5));
    float w2 = sin(dot(lp, vec3(-4.0, 6.5, 5.0)) + 1.8 * sin(lp.z * 7.0 - uTime * 0.4));
    body *= 1.0 + uIce * (0.28 * w1 + 0.16 * w2);
    body += mix(uGlow, vec3(1.0), 0.3) * uIce * (pow(max(w1, 0.0), 6.0) * 0.22 + pow(max(w2, 0.0), 8.0) * 0.12) * (0.4 + thin);
  }

  vec3 refl = reflect(rd, n);
  vec3 col = body * (1.0 - F) + env(refl) * (F + 0.1);
  col += vec3(1.0) * 3.0 * pow(max(dot(refl, normalize(vec3(-0.5, 0.65, 0.58))), 0.0), 240.0);
  col += vec3(1.0) * 1.6 * pow(max(dot(refl, normalize(vec3(0.7, 0.45, 0.55))), 0.0), 120.0);
  // resin: wetter, sharper gloss, and its rounded edges catch a thin line of light
  col += uIce * (env(refl) * 0.22 * F + vec3(1.0) * 2.2 * pow(max(dot(refl, normalize(vec3(-0.2, 0.9, 0.4))), 0.0), 600.0));
  col += uIce * mix(uGlow, vec3(1.0), 0.6) * 0.35 * smoothstep(0.55, 0.95, 1.0 - cosv) * smoothstep(-0.2, 0.6, n.y + n.x * 0.3);
  col = 1.0 - exp(-col * 1.25);

  vec4 jc = vec4(col * alpha, alpha);
  gl_FragColor = jc + outc * (1.0 - alpha);
}`;

export type JellyOptions = {
  morph?: number;
  floor?: number;
  /** 0 none, 1 the bite out of the upper right */
  notch?: number;
  /** camera zoom: higher fills more of the canvas (default 2.3) */
  focal?: number;
  maxDpr?: number;
  palette?: { deep: string; body: string; glow: string; envLow: string; envHigh: string };
  /** 0 soft jelly, 1 clear resin with wavy light inside */
  ice?: number;
  /** stays still: one frame, redrawn only on resize */
  still?: boolean;
};

const GREEN = { deep: "#012216", body: "#0B8F5F", glow: "#7FEA86", envLow: "#020C08", envHigh: "#2F6B54" };

type Spring = { x: number; v: number; to: number; k: number; c: number };
const spring = (s: Spring, dt: number) => {
  const a = -s.k * (s.x - s.to) - s.c * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
};

export class Jelly {
  canvas: HTMLCanvasElement;
  ok = false;
  yaw = 0.7; pitch = -0.62; roll = 0.16;
  vyaw = 0.32; vpitch = 0;
  idleYaw = 0.32;
  restPitch = -0.62;
  pitchSwing = 0.1;
  squash: Spring = { x: 1, v: 0, to: 1, k: 260, c: 9 };
  wob: Spring = { x: 0, v: 0, to: 0, k: 40, c: 5 };
  morph: Spring = { x: 0, v: 0, to: 0, k: 60, c: 14 };
  poke = { x: 0, y: 0, z: 0.8, s: 0, to: 0 };
  scale = 1;
  private gl!: WebGLRenderingContext;
  private u!: Record<string, WebGLUniformLocation | null>;
  private slow = 0;
  private time = 0;
  private opts: Required<Omit<JellyOptions, "palette">> & { palette: NonNullable<JellyOptions["palette"]> };
  onFrame?: (dt: number) => void;

  constructor(canvas: HTMLCanvasElement, options: JellyOptions = {}) {
    this.canvas = canvas;
    this.opts = { morph: 0, floor: 1, notch: 0, ice: 0, focal: 2.3, maxDpr: 1.75, still: reduceMotion, palette: GREEN, ...options };
    this.morph.x = this.morph.to = this.opts.morph;
    const gl = context(canvas);
    if (!gl) return;
    const prog = program(gl, FULLSCREEN_VS, FS);
    if (!prog) return;
    gl.useProgram(prog);
    fullscreen(gl, prog);
    this.gl = gl;
    this.u = uniforms(gl, prog, ["uRes", "uTime", "uRot", "uMorph", "uSquash", "uPoke", "uWob", "uFocal", "uDeep", "uBody", "uGlow", "uEnvLow", "uEnvHigh", "uFloor", "uNotch", "uIce"]);
    const pal = this.opts.palette;
    gl.uniform3fv(this.u.uDeep, hex(pal.deep));
    gl.uniform3fv(this.u.uBody, hex(pal.body));
    gl.uniform3fv(this.u.uGlow, hex(pal.glow));
    gl.uniform3fv(this.u.uEnvLow, hex(pal.envLow));
    gl.uniform3fv(this.u.uEnvHigh, hex(pal.envHigh));
    gl.uniform1f(this.u.uFocal, this.opts.focal);
    gl.clearColor(0, 0, 0, 0);
    this.ok = true;
    canvas.classList.add("is-live");
    if (this.opts.still) {
      const once = () => this.render();
      once();
      new ResizeObserver(once).observe(canvas);
    } else {
      loop(canvas, (_t, dt) => this.step(dt));
    }
  }

  /** A squash (k < 1) or stretch (k > 1) that springs back, with a shiver. */
  kick(k = 0.78, wobble = 1) {
    this.squash.x = k;
    this.squash.v = 0;
    this.wob.v += 6 * wobble;
  }
  /** Set where the pointer presses, in the canvas's own -1..1 square (x right, y up), and how hard. */
  press(x: number, y: number, on: boolean) {
    // the point on a ball around the jelly under that spot, turned into the jelly's own frame below
    const f = this.opts.focal, ro = 3.4;
    let dx = x, dy = y, dz = -f;
    const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
    const b = ro * dz, h = b * b - ro * ro + 0.85 * 0.85;
    if (h > 0) {
      const t = -b - Math.sqrt(h);
      this.poke.x = dx * t; this.poke.y = dy * t; this.poke.z = ro + dz * t;
      this.poke.to = on ? 1 : 0;
    } else this.poke.to = 0;
  }
  setMorph(m: number) { this.morph.to = m; }

  private rotation() {
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), cr = Math.cos(this.roll), sr = Math.sin(this.roll);
    // object = Rz(roll) * Rx(pitch) * Ry(yaw), sent transposed (world to object)
    const ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy];
    const rx = [1, 0, 0, 0, cp, sp, 0, -sp, cp];
    const rz = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
    const mul = (a: number[], b: number[]) => {
      const o = new Array(9).fill(0);
      for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) o[c * 3 + r] += a[k * 3 + r] * b[c * 3 + k];
      return o;
    };
    return mul(mul(rz, rx), ry);
  }

  private objectPoke() {
    // world point to the jelly's frame, with the same matrix the shader uses
    const m = this.rotation();
    const { x, y, z } = this.poke;
    return [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z];
  }

  step(dt: number) {
    this.time += dt;
    // spin: eases back to the idle turn after a flick
    this.vyaw += (this.idleYaw - this.vyaw) * Math.min(1, dt * 1.4);
    this.vpitch += (0 - this.vpitch) * Math.min(1, dt * 2.5);
    this.yaw += this.vyaw * dt;
    this.pitch += this.vpitch * dt;
    this.pitch += (this.restPitch + Math.sin(this.time * 0.5) * this.pitchSwing - this.pitch) * Math.min(1, dt * 0.8);
    spring(this.squash, dt);
    spring(this.wob, dt);
    spring(this.morph, dt);
    this.poke.s += (this.poke.to - this.poke.s) * Math.min(1, dt * 9);
    this.onFrame?.(dt);
    // a slow GPU gets fewer pixels, never below half
    this.slow = this.slow * 0.95 + (dt > 1 / 42 ? 1 : 0) * 0.05;
    if (this.slow > 0.6 && this.scale > 0.5) { this.scale *= 0.85; this.slow = 0.3; }
    else if (this.slow < 0.02 && this.scale < 1) this.scale = Math.min(1, this.scale + 0.002);
    this.render();
  }

  render() {
    const gl = this.gl;
    if (!gl) return;
    fit(this.canvas, this.scale, this.opts.maxDpr);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    const u = this.u;
    const s = Math.max(0.4, this.squash.x);
    const side = 1 / Math.sqrt(s);
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uTime, this.time);
    gl.uniformMatrix3fv(u.uRot, false, new Float32Array(this.rotation()));
    gl.uniform1f(u.uMorph, Math.min(1, Math.max(0, this.morph.x)));
    gl.uniform3f(u.uSquash, side, s, side);
    const op = this.objectPoke();
    gl.uniform4f(u.uPoke, op[0], op[1], op[2], this.poke.s);
    gl.uniform1f(u.uWob, Math.min(1.6, Math.abs(this.wob.x) + Math.abs(this.wob.v) * 0.04));
    gl.uniform1f(u.uFloor, this.opts.floor);
    gl.uniform1f(u.uNotch, this.opts.notch);
    gl.uniform1f(u.uIce, this.opts.ice);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
