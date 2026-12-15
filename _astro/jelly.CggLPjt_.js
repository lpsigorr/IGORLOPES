import{a as e,c as t,i as n,l as r,n as i,o as a,s as o,t as s,u as c}from"./gl.DrRtp5yJ.js";var l=`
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
}`,u={deep:`#012216`,body:`#0B8F5F`,glow:`#7FEA86`,envLow:`#020C08`,envHigh:`#2F6B54`},d=(e,t)=>{let n=-e.k*(e.x-e.to)-e.c*e.v;e.v+=n*t,e.x+=e.v*t},f=class{canvas;ok=!1;yaw=.7;pitch=-.62;roll=.16;vyaw=.32;vpitch=0;idleYaw=.32;restPitch=-.62;pitchSwing=.1;squash={x:1,v:0,to:1,k:260,c:9};wob={x:0,v:0,to:0,k:40,c:5};morph={x:0,v:0,to:0,k:60,c:14};poke={x:0,y:0,z:.8,s:0,to:0};scale=1;gl;u;slow=0;time=0;opts;onFrame;constructor(n,d={}){this.canvas=n,this.opts={morph:0,floor:1,notch:0,ice:0,focal:2.3,maxDpr:1.75,still:r,palette:u,...d},this.morph.x=this.morph.to=this.opts.morph;let f=i(n);if(!f)return;let p=t(f,s,l);if(!p)return;f.useProgram(p),e(f,p),this.gl=f,this.u=c(f,p,[`uRes`,`uTime`,`uRot`,`uMorph`,`uSquash`,`uPoke`,`uWob`,`uFocal`,`uDeep`,`uBody`,`uGlow`,`uEnvLow`,`uEnvHigh`,`uFloor`,`uNotch`,`uIce`]);let m=this.opts.palette;if(f.uniform3fv(this.u.uDeep,a(m.deep)),f.uniform3fv(this.u.uBody,a(m.body)),f.uniform3fv(this.u.uGlow,a(m.glow)),f.uniform3fv(this.u.uEnvLow,a(m.envLow)),f.uniform3fv(this.u.uEnvHigh,a(m.envHigh)),f.uniform1f(this.u.uFocal,this.opts.focal),f.clearColor(0,0,0,0),this.ok=!0,n.classList.add(`is-live`),this.opts.still){let e=()=>this.render();e(),new ResizeObserver(e).observe(n)}else o(n,(e,t)=>this.step(t))}kick(e=.78,t=1){this.squash.x=e,this.squash.v=0,this.wob.v+=6*t}press(e,t,n){let r=this.opts.focal,i=3.4,a=e,o=t,s=-r,c=Math.hypot(a,o,s);a/=c,o/=c,s/=c;let l=i*s,u=l*l-i*i+.85*.85;if(u>0){let e=-l-Math.sqrt(u);this.poke.x=a*e,this.poke.y=o*e,this.poke.z=i+s*e,this.poke.to=+!!n}else this.poke.to=0}setMorph(e){this.morph.to=e}rotation(){let e=Math.cos(this.yaw),t=Math.sin(this.yaw),n=Math.cos(this.pitch),r=Math.sin(this.pitch),i=Math.cos(this.roll),a=Math.sin(this.roll),o=[e,0,-t,0,1,0,t,0,e],s=[1,0,0,0,n,r,0,-r,n],c=[i,a,0,-a,i,0,0,0,1],l=(e,t)=>{let n=Array(9).fill(0);for(let r=0;r<3;r++)for(let i=0;i<3;i++)for(let a=0;a<3;a++)n[r*3+i]+=e[a*3+i]*t[r*3+a];return n};return l(l(c,s),o)}objectPoke(){let e=this.rotation(),{x:t,y:n,z:r}=this.poke;return[e[0]*t+e[3]*n+e[6]*r,e[1]*t+e[4]*n+e[7]*r,e[2]*t+e[5]*n+e[8]*r]}step(e){this.time+=e,this.vyaw+=(this.idleYaw-this.vyaw)*Math.min(1,e*1.4),this.vpitch+=(0-this.vpitch)*Math.min(1,e*2.5),this.yaw+=this.vyaw*e,this.pitch+=this.vpitch*e,this.pitch+=(this.restPitch+Math.sin(this.time*.5)*this.pitchSwing-this.pitch)*Math.min(1,e*.8),d(this.squash,e),d(this.wob,e),d(this.morph,e),this.poke.s+=(this.poke.to-this.poke.s)*Math.min(1,e*9),this.onFrame?.(e),this.slow=this.slow*.95+(e>1/42)*.05,this.slow>.6&&this.scale>.5?(this.scale*=.85,this.slow=.3):this.slow<.02&&this.scale<1&&(this.scale=Math.min(1,this.scale+.002)),this.render()}render(){let e=this.gl;if(!e)return;n(this.canvas,this.scale,this.opts.maxDpr),e.viewport(0,0,this.canvas.width,this.canvas.height);let t=this.u,r=Math.max(.4,this.squash.x),i=1/Math.sqrt(r);e.uniform2f(t.uRes,this.canvas.width,this.canvas.height),e.uniform1f(t.uTime,this.time),e.uniformMatrix3fv(t.uRot,!1,new Float32Array(this.rotation())),e.uniform1f(t.uMorph,Math.min(1,Math.max(0,this.morph.x))),e.uniform3f(t.uSquash,i,r,i);let a=this.objectPoke();e.uniform4f(t.uPoke,a[0],a[1],a[2],this.poke.s),e.uniform1f(t.uWob,Math.min(1.6,Math.abs(this.wob.x)+Math.abs(this.wob.v)*.04)),e.uniform1f(t.uFloor,this.opts.floor),e.uniform1f(t.uNotch,this.opts.notch),e.uniform1f(t.uIce,this.opts.ice),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,3)}};export{f as t};