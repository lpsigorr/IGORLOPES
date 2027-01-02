/* The jelly: a glossy green cube of soft glass, ray marched in one WebGL1 shader (no three.js).
   It is a rounded box that can melt into a sphere (morph), squash and stretch on a spring, wobble,
   and take a dent where the pointer presses it. The light inside is the turf green, the thin edges glow
   mint, and the surface mirrors a little photo studio (soft boxes), which is what makes it read as glossy.
   The hero one can be dragged round, poked and flicked, and turns into the things Igor loves (a boxing glove,
   a chess king, a brush, a burger, a plane): each is built from simple distance functions (Inigo Quilez,
   iquilezles.org/articles/distfunctions). One becomes the next by blending distance fields: it melts into a
   round drop of resin, and the drop takes the next shape, so no strange half-and-half shape ever shows.
   The small one is the buddy's body.
   Draws only while on screen; lowers its own resolution on a slow GPU; still under reduced motion. */
import { context, program, fullscreen, uniforms, fit, loop, hex, reduceMotion, FULLSCREEN_VS } from "./gl";
import { pageSignal } from "../page";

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
uniform float uShapeA; // the shape it comes from and the one it turns into (0 cube, 1 glove, 2 king, 3 brush, 4 burger, 5 plane,
                       // and for the services: 6 code window, 7 play button, 8 microchip)
uniform float uShapeB;
uniform float uBlend;  // 0: shape A, 1: shape B
uniform float uCore;   // 0..1: the liquid core inside the glass (the hero cube only)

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

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float sdEll(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }
float sdCap(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }
float sdTorus(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
// a round-edged disc around the y axis: radius r, half height h, edge e
float sdDisc(vec3 p, float r, float h, float e) { vec2 d = vec2(length(p.xz) - r + e, abs(p.y) - h + e); return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - e; }
// a cone with round ends, from a (radius r1) to b (radius r2)
float sdRCone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a; float l2 = dot(ba, ba); float rr = r1 - r2; float a2 = l2 - rr * rr; float il2 = 1.0 / l2;
  vec3 pa = p - a; float y = dot(pa, ba); float z = y - l2;
  vec3 xv = pa * l2 - ba * y; float x2 = dot(xv, xv); float y2 = y * y * l2; float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}

// a boxing glove, simple like a 3D icon, leaning with the knuckles up and to the right: a big round mitt (widest at
// the knuckles), the thumb lying along its side with a crease, a thin band at the wrist and a short round cuff
float glove(vec3 p) {
  p.xy = mat2(0.825, 0.565, -0.565, 0.825) * p.xy;
  p.y -= 0.05; // its middle on the turning point
  vec3 m = p; m.z *= 1.15; // the mitt a little flatter front to back
  float d = sdEll(m - vec3(0.03, 0.2, 0.0), vec3(0.37, 0.36, 0.37));
  d = smin(d, sdRCone(m, vec3(0.0, -0.28, 0.0), vec3(0.02, 0.08, 0.0), 0.28, 0.35), 0.15) / 1.15;
  d = smin(d, sdCap(p, vec3(-0.235, -0.2, 0.09), vec3(-0.285, 0.11, 0.14), 0.14), 0.035);
  d = min(d, sdDisc(p - vec3(0.0, -0.37, 0.0), 0.268, 0.03, 0.014));
  float c = sdDisc(p - vec3(0.0, -0.52, 0.0), 0.3, 0.12, 0.06);
  c = smax(c, -sdDisc(p - vec3(0.0, -0.65, 0.0), 0.22, 0.05, 0.02), 0.025); // the opening for the hand
  return min(d, c);
}
// the chess king: foot, ringed body, collar, crown and its cross
float king(vec3 p) {
  p.y += 0.04;
  float d = sdDisc(p - vec3(0.0, -0.66, 0.0), 0.4, 0.07, 0.035);
  d = smin(d, sdTorus(p - vec3(0.0, -0.55, 0.0), 0.3, 0.06), 0.05);
  d = smin(d, sdRCone(p, vec3(0.0, -0.5, 0.0), vec3(0.0, 0.16, 0.0), 0.26, 0.13), 0.08);
  d = smin(d, sdTorus(p - vec3(0.0, 0.2, 0.0), 0.17, 0.045), 0.04);
  d = smin(d, sdRCone(p, vec3(0.0, 0.22, 0.0), vec3(0.0, 0.42, 0.0), 0.14, 0.23), 0.06);
  d = smin(d, sdEll(p - vec3(0.0, 0.45, 0.0), vec3(0.23, 0.1, 0.23)), 0.06);
  float c = sdRoundBox(p - vec3(0.0, 0.66, 0.0), vec3(0.045, 0.14, 0.045), 0.03);
  c = min(c, sdRoundBox(p - vec3(0.0, 0.69, 0.0), vec3(0.13, 0.045, 0.045), 0.03));
  return smin(d, c, 0.05);
}
// a paintbrush, leaning: the handle, the metal band, the bristles drawn to a point
float brush(vec3 p) {
  vec3 q = p;
  q.xy = mat2(0.766, 0.643, -0.643, 0.766) * q.xy;
  float d = sdRCone(q, vec3(0.0, -0.8, 0.0), vec3(0.0, 0.06, 0.0), 0.06, 0.08);
  d = smin(d, sdDisc(q - vec3(0.0, 0.2, 0.0), 0.105, 0.13, 0.03), 0.03);
  d = smin(d, sdTorus(q - vec3(0.0, 0.11, 0.0), 0.105, 0.022), 0.02);
  float b = sdRCone(q, vec3(0.0, 0.42, 0.0), vec3(0.0, 0.8, 0.0), 0.15, 0.012);
  b = smin(b, sdEll(q - vec3(0.0, 0.42, 0.0), vec3(0.155, 0.15, 0.155)), 0.08);
  return smin(d, b, 0.05);
}
// a burger: bun, patty, a slice of cheese, lettuce, and the top bun with its seeds
float burger(vec3 p) {
  p.y += 0.02;
  float a = atan(p.z, p.x);
  float d = sdDisc(p - vec3(0.0, -0.4, 0.0), 0.56, 0.1, 0.08);
  d = min(d, sdDisc(p - vec3(0.0, -0.2, 0.0), 0.6 + 0.012 * sin(a * 9.0), 0.075, 0.06));
  vec3 c = p - vec3(0.0, -0.095, 0.0);
  c.xz = mat2(0.707, 0.707, -0.707, 0.707) * c.xz;
  d = min(d, sdRoundBox(c, vec3(0.5, 0.02, 0.5), 0.015));
  d = min(d, sdDisc(p - vec3(0.0, -0.04 + 0.012 * sin(a * 7.0), 0.0), 0.62 + 0.03 * sin(a * 11.0), 0.022, 0.018));
  vec3 t = p - vec3(0.0, 0.02, 0.0);
  float top = smax(sdEll(t, vec3(0.58, 0.44, 0.58)), -t.y, 0.06);
  if (top < 0.1) {
    top = min(top, sdEll(t - vec3(0.3, 0.37, 0.0), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(-0.15, 0.37, 0.26), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(-0.15, 0.37, -0.26), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(0.08, 0.42, 0.14), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(0.06, 0.425, -0.15), vec3(0.045, 0.024, 0.03)));
    top = min(top, sdEll(t - vec3(-0.17, 0.42, 0.0), vec3(0.045, 0.024, 0.03)));
  }
  return min(d, top);
}
// a plane, nose to the right: the body, swept wings with their engines, the tail
float plane(vec3 p) {
  float d = sdCap(p, vec3(-0.2, 0.0, 0.0), vec3(0.56, 0.0, 0.0), 0.14);
  d = smin(d, sdRCone(p, vec3(-0.2, 0.0, 0.0), vec3(-0.68, 0.07, 0.0), 0.14, 0.045), 0.04);
  vec3 q = p; q.z = abs(q.z);
  vec3 w = q - vec3(0.06 - 0.42 * q.z, -0.03, 0.4);
  d = smin(d, sdRoundBox(w, vec3(0.115 - 0.06 * clamp(q.z / 0.8, 0.0, 1.0), 0.018, 0.37), 0.012), 0.03);
  d = smin(d, sdCap(q, vec3(-0.07, -0.1, 0.3), vec3(0.12, -0.1, 0.3), 0.05), 0.02);
  vec3 s = q - vec3(-0.6 - 0.3 * q.z, 0.06, 0.13);
  d = smin(d, sdRoundBox(s, vec3(0.075, 0.012, 0.13), 0.01), 0.02);
  vec3 f = p - vec3(-0.6, 0.19, 0.0);
  f.xy = mat2(0.9, 0.44, -0.44, 0.9) * f.xy;
  d = smin(d, sdRoundBox(f, vec3(0.095, 0.15, 0.014), 0.012), 0.03);
  return d;
}
// a code window, facing you: a rounded pane, three dots in its corner and </> standing out of it
float codeWindow(vec3 p) {
  float d = sdRoundBox(p, vec3(0.64, 0.47, 0.07), 0.07);
  vec3 f = p - vec3(0.0, -0.05, 0.085);
  float g = sdCap(f, vec3(-0.34, 0.0, 0.0), vec3(-0.19, 0.14, 0.0), 0.04);
  g = min(g, sdCap(f, vec3(-0.34, 0.0, 0.0), vec3(-0.19, -0.14, 0.0), 0.04));
  g = min(g, sdCap(f, vec3(-0.06, -0.17, 0.0), vec3(0.07, 0.17, 0.0), 0.04));
  g = min(g, sdCap(f, vec3(0.34, 0.0, 0.0), vec3(0.19, 0.14, 0.0), 0.04));
  g = min(g, sdCap(f, vec3(0.34, 0.0, 0.0), vec3(0.19, -0.14, 0.0), 0.04));
  vec3 q = p - vec3(-0.44, 0.33, 0.075);
  q.x -= clamp(floor(q.x / 0.11 + 0.5), 0.0, 2.0) * 0.11;
  g = min(g, length(q) - 0.032);
  return smin(d, g, 0.03);
}
// a play button: the triangle pointing right, standing inside a ring
float playButton(vec3 p) {
  vec3 t = vec3(-p.y, p.x - 0.06, p.z);
  vec3 q = abs(t);
  float tri = max(q.z - 0.11, max(q.x * 0.866025 + t.y * 0.5, -t.y) - 0.19) - 0.06;
  float ring = sdTorus(p.xzy, 0.64, 0.075);
  return smin(tri, ring, 0.02);
}
// a microchip: the flat square with its pins on every side and the die raised in the middle
float chip(vec3 p) {
  float d = sdRoundBox(p, vec3(0.46, 0.46, 0.07), 0.06);
  d = smin(d, sdRoundBox(p - vec3(0.0, 0.0, 0.08), vec3(0.27, 0.27, 0.035), 0.035), 0.03);
  vec3 q = vec3(abs(p.x), p.y, p.z);
  q.y -= clamp(floor((q.y + 0.3) / 0.2 + 0.5), 0.0, 3.0) * 0.2 - 0.3;
  float pins = sdRoundBox(q - vec3(0.58, 0.0, 0.0), vec3(0.1, 0.032, 0.028), 0.018);
  vec3 r = vec3(p.x, abs(p.y), p.z);
  r.x -= clamp(floor((r.x + 0.3) / 0.2 + 0.5), 0.0, 3.0) * 0.2 - 0.3;
  pins = min(pins, sdRoundBox(r - vec3(0.0, 0.58, 0.0), vec3(0.032, 0.1, 0.028), 0.018));
  d = min(d, pins);
  return min(d, length(p - vec3(-0.17, 0.17, 0.125)) - 0.04);
}
float shape(float id, vec3 p) {
  // far from it: the sphere around it is a safe step (and much cheaper)
  if (id > 0.5) { float s = length(p) - 0.95; if (s > 0.25) return s; }
  if (id < 0.5) return mix(sdRoundBox(p, vec3(0.6), 0.17), length(p) - 0.8, uMorph);
  if (id < 1.5) return glove(p / 1.32) * 1.32;
  if (id < 2.5) return king(p * 1.1) / 1.1;
  if (id < 3.5) return brush(p / 1.12) * 1.12;
  if (id < 4.5) return burger(p / 1.08) * 1.08;
  if (id < 5.5) return plane(p / 1.16) * 1.16;
  if (id < 6.5) return codeWindow(p / 1.05) * 1.05;
  if (id < 7.5) return playButton(p / 1.05) * 1.05;
  return chip(p / 1.1) * 1.1;
}

// a point of the scene in the jelly's own space (turned, squashed, shivering)
vec3 obj(vec3 p) {
  p = uRot * p;
  p /= uSquash;
  return p + uWob * 0.07 * vec3(sin(p.y * 3.1 + uTime * 5.3), sin(p.z * 2.7 + uTime * 4.1), sin(p.x * 3.3 + uTime * 4.7));
}
float sqz() { return min(uSquash.x, min(uSquash.y, uSquash.z)) * 0.85; }

// the liquid inside the glass cube: a smaller rounded cube, its faces gently warped like poured liquid
float core(vec3 p) {
  p = obj(p);
  float w = 0.018 * sin(p.x * 4.1 + uTime * 0.5) * sin(p.y * 3.7 - uTime * 0.4) * sin(p.z * 4.3 + 1.7);
  return (sdRoundBox(p, vec3(0.5), 0.2) + w) * sqz();
}
vec3 coreNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.002;
  return normalize(k.xyy * core(p + k.xyy * e) + k.yyx * core(p + k.yyx * e) + k.yxy * core(p + k.yxy * e) + k.xxx * core(p + k.xxx * e));
}
// the ribbons swirling in the liquid: distorted bands, thin and bright (0..1), slowly moving
float ribbon(vec3 o) {
  vec3 r = o * 2.2 + vec3(0.0, uTime * 0.12, 0.0);
  float n = sin(r.x * 1.7 + sin(r.y * 2.3 + uTime * 0.3) * 1.6) * cos(r.z * 1.3 + sin(r.x * 1.9 - uTime * 0.2) * 1.4);
  float b = sin((r.y + n * 1.8 + sin(r.z * 2.1 + r.x) * 0.9) * 4.2);
  return smoothstep(0.66, 0.99, b) + 0.2 * smoothstep(0.92, 1.0, -b);
}
// their colour: mint, deep emerald and a pearly cyan, shifting through the liquid
vec3 ribbonColor(vec3 o) {
  float t = 0.5 + 0.5 * sin(o.x * 3.1 + o.y * 2.3 - o.z * 1.7 + uTime * 0.2);
  vec3 c = mix(vec3(0.42, 1.0, 0.55), vec3(0.02, 0.55, 0.3), smoothstep(0.0, 0.6, t));
  return mix(c, vec3(0.35, 0.95, 0.9), smoothstep(0.7, 1.0, t));
}

float map(vec3 p) {
  p = obj(p);
  float d, safe = 1.0;
  if (uBlend >= 1.0) d = shape(uShapeB, p);
  else if (uBlend <= 0.0) d = shape(uShapeA, p);
  else {
    // it melts into a drop, then the drop takes the new shape (the march goes more carefully meanwhile)
    float drop = length(p) - 0.66;
    if (uBlend < 0.5) d = mix(shape(uShapeA, p), drop, smoothstep(0.0, 0.5, uBlend));
    else d = mix(drop, shape(uShapeB, p), smoothstep(0.5, 1.0, uBlend));
    safe = 1.0 - 0.3 * sin(3.14159 * uBlend);
  }
  if (uNotch > 0.0) {
    // the bite: a wedge cut from the upper right, rounded at its edges (the buddy's head)
    vec2 q = p.xy - vec2(0.06, 0.06);
    q = mat2(0.7880, 0.6157, -0.6157, 0.7880) * q; // turn the upper right (52 degrees) to straight up
    d = mix(d, smax(d, -pie(q, vec2(0.53, 0.848)), 0.09), uNotch);
  }
  vec3 dp = p - uPoke.xyz;
  d += uPoke.w * 0.16 * exp(-dot(dp, dp) * 7.0);
  return d * sqz() * safe;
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
  // the glass studio is a dark room: only its lights show in the glass (much more contrast and depth)
  vec3 c = mix(uEnvLow, uEnvHigh, smoothstep(-0.5, 0.9, r.y)) * (1.0 - 0.7 * uIce);
  c += vec3(1.0, 0.99, 0.96) * 3.0 * softbox(r, normalize(vec3(-0.6, 0.6, 0.52)), vec2(0.46, 0.3), 0.12);
  c += vec3(0.88, 1.0, 0.92) * 1.5 * softbox(r, normalize(vec3(0.78, 0.3, 0.42)), vec2(0.16, 0.42), 0.08);
  c += vec3(1.0) * 1.6 * softbox(r, normalize(vec3(0.05, 0.96, -0.25)), vec2(0.6, 0.34), 0.22);
  c += vec3(1.0, 0.97, 0.9) * 1.2 * softbox(r, normalize(vec3(0.15, 0.2, 0.97)), vec2(0.6, 0.06), 0.04);
  // behind it: a mint glow for the jelly; for the glass a deeper emerald glow, like a lit backdrop (it is what you
  // see through the glass, so a bright one turns the whole cube milky)
  c += mix(uGlow * 0.9, mix(uGlow, uBody, 0.65) * 0.42, uIce) * smoothstep(0.55, 1.0, -r.z) * smoothstep(-0.3, 0.4, r.y);
  if (uIce > 0.0) {
    // the glass studio: darker room, a long razor-thin key strip above and a little in front (the streak along the
    // top edge), and two tall strips behind on either side that draw the outline (one cool white, one mint)
    c += vec3(1.0) * 14.0 * uIce * softbox(r, normalize(vec3(0.0, 0.93, 0.36)), vec2(1.2, 0.03), 0.012);
    c += vec3(0.92, 0.96, 1.0) * 3.2 * uIce * softbox(r, normalize(vec3(-0.86, 0.12, -0.5)), vec2(0.05, 0.85), 0.03);
    c += vec3(0.7, 1.0, 0.82) * 2.6 * uIce * softbox(r, normalize(vec3(0.86, 0.05, -0.5)), vec2(0.05, 0.85), 0.03);
  }
  return c;
}

// AgX tone mapping (minimal fit, Benjamin Wrensch): bright glass highlights roll off smoothly instead of clipping
vec3 agxCurve(vec3 x) { vec3 x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 agx(vec3 v) {
  const mat3 m = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  v = clamp(log2(max(m * v, vec3(1e-10))), -12.47393, 4.026069);
  v = agxCurve((v + 12.47393) / 16.5);
  // a punchy look: a little more contrast and saturation
  float l = dot(v, vec3(0.2126, 0.7152, 0.0722));
  v = pow(max(v, vec3(0.0)), vec3(1.5));
  return clamp(l + 1.8 * (v - l), 0.0, 1.0);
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
  // glass: how much of it there is (0 the buddy's soft jelly, 1 clear optical glass)
  float glass = clamp(uIce * 2.0, 0.0, 1.0);
  rr = normalize(mix(rr, refract(rd, n, 1.0 / 1.52), glass * 0.85));
  vec3 q = p - n * 0.02;
  // walk the bent ray to the far side; inside the glass cube it crosses the liquid core, which bends it once more,
  // shows its surface, and carries the ribbons
  float th = 0.0, liq = 0.0, rib = 0.0, innerEdge = 0.0;
  vec3 ribCol = vec3(0.0), innerRefl = vec3(0.0);
  bool inCore = false;
  // each pixel starts its steps through the liquid at its own small offset, so the ribbons come out smooth, not striped
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  for (int i = 0; i < 30; i++) {
    float d = map(q);
    if (d > 0.0) break;
    float dc = uCore > 0.01 ? core(q) : 1.0;
    if (dc < 0.0) {
      if (!inCore) {
        inCore = true;
        vec3 nc = coreNormal(q);
        float g = 1.0 - abs(dot(rr, nc));
        innerEdge += pow(g, 5.0);
        innerRefl += env(reflect(rr, nc)) * (0.06 + 0.45 * pow(g, 3.0));
        vec3 bent = refract(rr, nc, 1.52 / 1.38);
        if (dot(bent, bent) > 0.0) rr = normalize(bent);
        q += rr * 0.055 * jit; th += 0.055 * jit; liq += 0.055 * jit;
      }
      vec3 o = obj(q), o2 = obj(q + rr * 0.0275);
      float r = 0.5 * (ribbon(o) + ribbon(o2)); // two samples a step: smoother ribbons
      rib += r * 0.055; ribCol += ribbonColor(o) * r * 0.055;
      liq += 0.055; q += rr * 0.055; th += 0.055;
    } else {
      inCore = false;
      float st = max(min(-d, dc), 0.03);
      q += rr * st; th += st;
    }
  }
  rib *= uCore; ribCol *= uCore; liq *= uCore; innerEdge *= uCore; innerRefl *= uCore;
  float thin = exp(-th * mix(0.75, 0.6, uIce));
  // the far side seen from inside: its faces catch light, its edges go dark, so the back of the cube shows through
  vec3 nb = normalAt(q);
  float facing = abs(dot(rr, nb));
  vec3 body = mix(uDeep, uBody, smoothstep(0.0, 0.75, thin));
  body = mix(body, uGlow, pow(thin, 2.2) * 0.8);
  // the light inside: a soft core, brightest in the middle of the jelly
  vec3 core0 = uRot * ((p + q) * 0.5);
  body += uGlow * 0.3 * exp(-dot(core0, core0) * 2.6);
  body += env(rr) * uBody * 0.8 * thin;
  // near its outline the light bounces around inside and the jelly looks darker, like real glass
  body *= mix(1.0, 0.5, pow(1.0 - cosv, 1.6));
  body *= mix(0.62, 1.18, smoothstep(0.35, 0.95, facing));
  body += env(reflect(rr, nb)) * uBody * 0.35 * (1.0 - facing);
  // light that reaches the inside from above and leaves at the bottom edge
  body += uGlow * 0.45 * smoothstep(0.2, -0.9, n.y) * (1.0 - cosv);

  if (glass > 0.0) {
    // optical glass: the studio seen through it, split a little into colours at the edges, coloured by what it
    // crossed (Beer-Lambert): a little by the glass, much more by the liquid, deep emerald where it is thickest
    // leaving the glass the light bends again (each colour its own amount), or, too steep, is reflected back inside
    // (total internal reflection, what makes thick glass edges dark and bright in turns)
    float split = 0.012 + 0.03 * pow(1.0 - cosv, 2.0);
    vec3 ex = refract(rr, -nb, 1.52), exR = refract(rr, -nb, 1.52 - split), exB = refract(rr, -nb, 1.52 + split);
    float tir = dot(ex, ex) > 0.0 ? 1.0 : 0.55;
    if (dot(ex, ex) == 0.0) ex = reflect(rr, -nb);
    if (dot(exR, exR) == 0.0) exR = ex;
    if (dot(exB, exB) == 0.0) exB = ex;
    vec3 through = vec3(env(exR).r, env(ex).g, env(exB).b) * tir;
    vec3 absorb = exp(-((th - liq) * 0.7 + liq * 1.25) * vec3(2.3, 0.42, 1.35));
    vec3 g = through * absorb * 0.8;
    // the far wall of the glass seen from inside: its own reflection, tinted
    g += env(reflect(rr, nb)) * absorb * 0.35 * (1.0 - facing);
    // the liquid: its glowing ribbons, the light along its surface, its own faint reflection
    vec3 rc = rib > 0.0001 ? ribCol / rib : vec3(0.0);
    g += rc * rib * 1.9 * (0.5 + 0.5 * absorb.g);
    g += uGlow * innerEdge * 0.8 + innerRefl * absorb * 1.2;
    g += uBody * liq * 0.1;
    // thick glass at the outline: darker and richer
    g *= mix(1.0, 0.7, pow(1.0 - cosv, 2.0));
    body = mix(body, g, glass);
  }

  vec3 refl = reflect(rd, n);
  vec3 col = body * (1.0 - F) + env(refl) * (F + 0.1 * (1.0 - glass) + 0.04 * glass);
  col += vec3(1.0) * 3.0 * pow(max(dot(refl, normalize(vec3(-0.5, 0.65, 0.58))), 0.0), 240.0);
  col += vec3(1.0) * 1.6 * pow(max(dot(refl, normalize(vec3(0.7, 0.45, 0.55))), 0.0), 120.0);
  // a wet clear coat: a second, sharper reflection of the studio, and its rounded edges catch a thin line of light
  col += uIce * (env(refl) * 0.22 * F + vec3(1.0) * 2.2 * pow(max(dot(refl, normalize(vec3(-0.2, 0.9, 0.4))), 0.0), 600.0));
  col += uIce * (1.0 - glass) * mix(uGlow, vec3(1.0), 0.6) * 0.35 * smoothstep(0.55, 0.95, 1.0 - cosv) * smoothstep(-0.2, 0.6, n.y + n.x * 0.3);
  col = glass > 0.0 ? agx(col * 1.4) : 1.0 - exp(-col * 1.25);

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
  /** when set, it no longer spins: it sways around this angle (for a shape that reads best from one side) */
  yawHome: number | null = null;
  yawSwing = 0.45;
  restPitch = -0.62;
  pitchSwing = 0.1;
  /** while the pointer holds it: it stays where the hand puts it */
  held = false;
  squash: Spring = { x: 1, v: 0, to: 1, k: 260, c: 9 };
  wob: Spring = { x: 0, v: 0, to: 0, k: 40, c: 5 };
  morph: Spring = { x: 0, v: 0, to: 0, k: 60, c: 14 };
  /** the shape it comes from, the one it turns into, and how far along (1: done) */
  shapeA = 0; shapeB = 0; blend = 1;
  /** how much of the resin's marbling shows (0..1), and where it is heading: the objects use less, so they read cleanly */
  ice = 0; iceTo = 0;
  /** the liquid core inside the glass (0..1) and where it is heading: the hero cube has one, nothing else */
  core = 0; coreTo = 0;
  private blendDur = 0.9;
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
    this.ice = this.iceTo = this.opts.ice;
    const gl = context(canvas);
    if (!gl) return;
    const prog = program(gl, FULLSCREEN_VS, FS);
    if (!prog) return;
    gl.useProgram(prog);
    fullscreen(gl, prog);
    this.gl = gl;
    this.u = uniforms(gl, prog, ["uRes", "uTime", "uRot", "uMorph", "uSquash", "uPoke", "uWob", "uFocal", "uDeep", "uBody", "uGlow", "uEnvLow", "uEnvHigh", "uFloor", "uNotch", "uIce", "uShapeA", "uShapeB", "uBlend", "uCore"]);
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
      const ro = new ResizeObserver(once);
      ro.observe(canvas);
      pageSignal()?.addEventListener("abort", () => ro.disconnect(), { once: true });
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
  /** Turns into another shape (see shape() in the shader). Refused while it is still turning. */
  morphTo(id: number, seconds = 0.9) {
    if (this.blend < 1 || id === this.shapeB) return false;
    this.shapeA = this.shapeB; this.shapeB = id;
    this.blendDur = seconds;
    this.blend = this.opts.still ? 1 : 0;
    if (this.opts.still) { this.ice = this.iceTo; this.core = this.coreTo; this.render(); }
    return true;
  }

  private rotation() {
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), cr = Math.cos(this.roll), sr = Math.sin(this.roll);
    // on screen: it turns round its own upright (yaw), that upright tips toward or away from you (pitch) and leans
    // left or right (roll), like a thing on a turntable; sent as world to object: Ry(yaw) * Rx(pitch) * Rz(roll)
    const ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy];
    const rx = [1, 0, 0, 0, cp, sp, 0, -sp, cp];
    const rz = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
    const mul = (a: number[], b: number[]) => {
      const o = new Array(9).fill(0);
      for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) o[c * 3 + r] += a[k * 3 + r] * b[c * 3 + k];
      return o;
    };
    return mul(mul(ry, rx), rz);
  }

  private objectPoke() {
    // world point to the jelly's frame, with the same matrix the shader uses
    const m = this.rotation();
    const { x, y, z } = this.poke;
    return [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z];
  }

  step(dt: number) {
    this.time += dt;
    // held: the hand turns it (see home.ts), nothing pulls it back meanwhile
    if (!this.held) {
      // spin: eases back to the idle turn after a flick, or sways around its best side
      if (this.yawHome !== null) {
        const two = Math.PI * 2, aim = this.yawHome + Math.sin(this.time * 0.55) * this.yawSwing;
        const to = aim + two * Math.round((this.yaw - aim) / two);
        this.vyaw += ((to - this.yaw) * 3.2 - this.vyaw * 2.4) * dt;
      } else this.vyaw += (this.idleYaw - this.vyaw) * Math.min(1, dt * 1.4);
      this.vpitch += (0 - this.vpitch) * Math.min(1, dt * 2.5);
      this.yaw += this.vyaw * dt;
      this.pitch += this.vpitch * dt;
      this.pitch += (this.restPitch + Math.sin(this.time * 0.5) * this.pitchSwing - this.pitch) * Math.min(1, dt * 0.8);
    }
    spring(this.squash, dt);
    spring(this.wob, dt);
    spring(this.morph, dt);
    if (this.blend < 1) this.blend = Math.min(1, this.blend + dt / this.blendDur);
    this.ice += (this.iceTo - this.ice) * Math.min(1, dt * 2.5);
    this.core += (this.coreTo - this.core) * Math.min(1, dt * 4);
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
    gl.uniform1f(u.uIce, this.ice);
    gl.uniform1f(u.uShapeA, this.shapeA);
    gl.uniform1f(u.uShapeB, this.shapeB);
    gl.uniform1f(u.uBlend, this.blend);
    gl.uniform1f(u.uCore, this.core);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
