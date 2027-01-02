/* The buddy: Igor's little character (a round head with a bite out of the upper right and pixel shades),
   made of the same glossy jelly as the hero cube. It floats on the right of the screen on every page
   (beside the story on the home page, low in the corner elsewhere, in the corner on a phone), bobbing a
   little, its eyes following you; scrolling wobbles it.
   - It takes its time: the first line comes a few seconds after it shows up, then at most one line every
     10 seconds, with a pause after each bubble closes. Clicking it (or tapping, or Enter) skips the wait.
   - On the home page it narrates: each story line (an element with data-aside) has its own asides about
     Igor; the end of the page (data-aside-end) has it point to the work.
   - Elsewhere it gives tips for the page you're on first, then true, slightly exaggerated things about Igor
     (#buddy-lines, from data/buddy.ts). After those it calms down to a line every 30 seconds or so.
   - Its shades are its eyes. Every line has a mood it acts out with them: happy (tilted), wow (they jump), cool
     (a dip and a sparkle), think (tilted aside, dots above its head), laugh (bouncing), sad (down its nose and a
     tear), dizzy (crooked, with stars). Asleep, they slide down and z's float up. It gets excited over projects and falls asleep when nothing happens.
   Reduced motion: it sits still. On the home page it waits until the hero (and its cube) has left the screen. */
import { Jelly } from "../gl/jelly";
import { reduceMotion } from "../gl/gl";

const KEY = "buddy";
const LIME = { deep: "#1E5A1C", body: "#6FCF3E", glow: "#DFFF8C", envLow: "#06130A", envHigh: "#3F7A3E" };
// pixel shades, 18 x 5 (1 black, 2 white glint)
const SHADES = [
  "111111111111111111",
  "011111111011111110",
  "012211110001221110",
  "001221100000122100",
  "000111000000011100",
];
type Mood = "" | "happy" | "wow" | "cool" | "think" | "laugh" | "sad" | "dizzy" | "sleep";
type Line = { text: string; href?: string; label?: string; ext?: boolean; mood?: Mood; work?: string };
const MOODS: Mood[] = ["happy", "wow", "cool", "think", "laugh", "sad", "dizzy", "sleep"];
const GAP = 10000, BREATH = 3500, FIRST = 3500;

function shadesSvg() {
  let r = "";
  SHADES.forEach((row, y) => [...row].forEach((c, x) => { if (c !== "0") r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c === "1" ? "#0b0d0c" : "#f4f6f2"}"/>`; }));
  return `<svg viewBox="0 0 18 5" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}

export function buddy(signal: AbortSignal) {
  if (document.querySelector(".buddy")) return;
  const see = document.documentElement.dataset.see || "See";
  const ask = document.documentElement.dataset.ask || "";
  // tips for this page and things about Igor (data/buddy.ts, through Base.astro)
  let tips: Line[] = [], fun: Line[] = [];
  try { const d = JSON.parse(document.getElementById("buddy-lines")?.textContent || "{}"); tips = d.tips || []; fun = d.fun || []; } catch {}
  // the home page's story lines, each with its asides
  const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-aside]")).map((el) => {
    let lines: Line[] = [];
    try { lines = JSON.parse(el.dataset.aside || "[]"); } catch {}
    return { el, lines, said: 0 };
  });
  const narrating = stops.length > 0;

  const el = document.createElement("div");
  el.className = "buddy is-hidden";
  el.innerHTML = `<canvas class="buddy__body" aria-hidden="true"></canvas>
    <button class="buddy__hit" type="button" aria-label="${ask.replace(/"/g, "&quot;")}"></button>
    <span class="buddy__face" aria-hidden="true"><span class="buddy__eyes"><i></i><i></i></span><span class="buddy__shades">${shadesSvg()}</span><i class="buddy__tear"></i></span>
    <span class="buddy__z" aria-hidden="true">z</span>
    <span class="buddy__stars" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="buddy__dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <div class="buddy__say" role="status" aria-live="polite"><p></p></div>`;
  document.body.appendChild(el);
  const canvas = el.querySelector("canvas")!;
  const eyes = el.querySelector<HTMLElement>(".buddy__eyes")!;
  const face = el.querySelector<HTMLElement>(".buddy__face")!;
  const say = el.querySelector<HTMLElement>(".buddy__say")!;
  const sayText = say.querySelector("p")!;
  // its link is only made once a line has one (an empty link would read as a broken one to search engines)
  let sayLink: HTMLAnchorElement | null = null;
  const jelly = new Jelly(canvas, { morph: 1, floor: 0, notch: 1, focal: 2.95, maxDpr: 2, still: reduceMotion, palette: LIME });
  if (!jelly.ok) { el.remove(); return; }
  // it goes with the page (its jelly's loop and context are released by gl.ts); the next page makes a new one
  // where this one was
  const offs: (() => void)[] = [() => el.remove()];
  jelly.idleYaw = 0; jelly.vyaw = 0; jelly.yaw = 0.25; jelly.restPitch = -0.12; jelly.pitchSwing = 0.05; jelly.pitch = -0.12;

  const size = () => el.offsetWidth || 96;
  const phone = () => innerWidth < 760;
  const spot = () => {
    const s = size();
    // a phone: in the corner, just above the bar (which sits at the bottom there)
    if (phone()) return { x: innerWidth - s * 0.72, y: innerHeight - s * 0.8 - 8 - (document.querySelector<HTMLElement>(".top")?.offsetHeight || 0) };
    const x = innerWidth - s * 0.5 - Math.max(20, innerWidth * 0.03);
    return { x, y: narrating ? innerHeight * 0.8 : innerHeight - s * 0.62 - 14 };
  };
  let saved: { x: number; y: number } | null = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch {}
  let { x, y } = saved ?? spot();
  let vx = 0, vy = 0, mx = innerWidth / 2, my = innerHeight / 2, lastInput = performance.now();
  let mood: Mood = "", moodUntil = 0, talkingUntil = 0, time = 0;
  const place = () => { el.style.transform = `translate3d(${(x - size() / 2).toFixed(1)}px, ${(y - size() / 2).toFixed(1)}px, 0)`; };
  const setMood = (m: Mood, ms = 0) => {
    if (mood !== m) { MOODS.forEach((k) => k && el.classList.remove(`is-${k}`)); if (m) el.classList.add(`is-${m}`); mood = m; }
    moodUntil = ms ? performance.now() + ms : 0;
  };
  if (reduceMotion) ({ x, y } = spot());
  place();

  /* ---------- talking ---------- */
  let hushTimer = 0, lastStart = -1e9, lastEnd = -1e9, readyAt = Infinity;
  const hush = () => {
    if (el.classList.contains("is-talking")) lastEnd = performance.now();
    el.classList.remove("is-talking"); talkingUntil = 0; clearTimeout(hushTimer);
  };
  let talkY = 0; // where the page was when it started talking
  const speak = (l: Line | null | undefined) => {
    if (!l || el.classList.contains("is-hidden") || document.querySelector(".pw.is-on")) return false;
    sayText.textContent = l.text;
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "buddy" } }));
    if (l.href) {
      if (!sayLink) sayLink = say.appendChild(document.createElement("a"));
      sayLink.hidden = false;
      sayLink.textContent = l.label || see;
      sayLink.href = l.href;
      // a project: it opens in the work carousel (scripts/reel.ts)
      if (l.work) sayLink.dataset.openWork = l.work; else delete sayLink.dataset.openWork;
      if (l.ext) { sayLink.target = "_blank"; sayLink.rel = "noopener"; } else sayLink.removeAttribute("target");
    } else if (sayLink) sayLink.hidden = true;
    el.classList.add("is-talking");
    // long enough to read it, then a little more (a phone: shorter, the screen is small and busy)
    const ms = phone() ? Math.max(3600, 2000 + l.text.length * 38) : Math.max(6500, 3800 + l.text.length * 55);
    talkY = scrollY;
    setMood(l.mood || "happy", ms + 1200);
    jelly.kick(l.mood === "sad" ? 1.08 : 1.18, l.mood === "laugh" || l.mood === "dizzy" ? 1.8 : 0.8);
    lastStart = performance.now();
    talkingUntil = lastStart + ms;
    clearTimeout(hushTimer);
    hushTimer = window.setTimeout(hush, ms);
    return true;
  };
  say.addEventListener("pointerenter", () => { talkingUntil = performance.now() + 9000; clearTimeout(hushTimer); });
  say.addEventListener("pointerleave", () => { hushTimer = window.setTimeout(hush, 2500); });
  // may it speak now? not before it has been on screen a moment, and never right after its last line
  const free = (now: number) => now >= readyAt && !el.classList.contains("is-talking") && now - lastStart >= GAP && now - lastEnd >= BREATH;

  // other pages: the tips first, then the things about him in a shuffled order kept across pages
  let order: number[] = [];
  try { order = JSON.parse(sessionStorage.getItem(KEY + ":fun") || "[]"); } catch {}
  let tipAt = 0, spoken = 0;
  const nextLine = (): Line | null => {
    if (tipAt < tips.length) return tips[tipAt++];
    if (!fun.length) return null;
    order = order.filter((i) => i < fun.length);
    if (!order.length) order = fun.map((_, i) => i).sort(() => Math.random() - 0.5);
    const i = order.shift()!;
    try { sessionStorage.setItem(KEY + ":fun", JSON.stringify(order)); } catch {}
    return fun[i];
  };

  // the home page: the story line in the middle of the screen has its asides waiting
  let current: (typeof stops)[number] | null = null;
  const nextAside = (st: (typeof stops)[number] | null) => (st && st.said < st.lines.length ? st.lines[st.said] : null);
  if (narrating) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const st = stops.find((s) => s.el === en.target)!;
        if (en.isIntersecting) current = st;
        else if (current === st) current = null;
      });
    }, { rootMargin: "-38% 0px -38% 0px" });
    stops.forEach((s) => io.observe(s.el));
    offs.push(() => io.disconnect());
  }
  const talker = setInterval(() => {
    const now = performance.now();
    if (!free(now)) return;
    // a phone: never on its own while the home story is being read (a tap still makes it talk), and elsewhere
    // only once the page has been still for a moment
    if (phone() && (narrating || now - lastInput < 1800)) return;
    if (narrating) {
      const l = nextAside(current);
      if (l && speak(l)) current!.said++;
      return;
    }
    if (spoken >= tips.length + 3 && now - lastStart < 30000) return;
    if (speak(nextLine())) spoken++;
  }, 400);
  offs.push(() => { clearInterval(talker); clearTimeout(hushTimer); });

  // shown unless something on the page asks it to wait (the home hero)
  const wait = document.querySelector("[data-buddy-wait]");
  const show = (on: boolean) => {
    if (on === !el.classList.contains("is-hidden")) return;
    el.classList.toggle("is-hidden", !on);
    if (on) { jelly.kick(1.35, 1.4); setMood("happy", 1200); if (readyAt === Infinity) readyAt = performance.now() + FIRST; }
    else hush();
  };
  if (wait) {
    const io = new IntersectionObserver((en) => { const e = en[en.length - 1]; show(!e.isIntersecting || e.intersectionRatio < 0.35); }, { threshold: [0, 0.35, 0.6] });
    io.observe(wait);
    offs.push(() => io.disconnect());
  } else requestAnimationFrame(() => { if (!signal.aborted) show(true); });

  /* ---------- input ---------- */
  const wake = () => { lastInput = performance.now(); if (mood === "sleep") { setMood("happy", 900); jelly.kick(1.3, 1.2); } };
  // a mouse is followed; a finger only wakes it up when it touches the screen
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; mx = e.clientX; my = e.clientY; wake(); }, { passive: true, signal });
  addEventListener("pointerdown", (e) => { mx = e.clientX; my = e.clientY; wake(); }, { passive: true, signal });
  let lastScroll = scrollY;
  addEventListener("scroll", () => {
    const d = scrollY - lastScroll; lastScroll = scrollY;
    // a phone: moving on closes the bubble, it doesn't follow you down the page
    if (phone() && el.classList.contains("is-talking") && Math.abs(scrollY - talkY) > 90) hush();
    if (Math.abs(d) > 4) { jelly.wob.v += Math.min(3, Math.abs(d) * 0.04); vy -= Math.max(-300, Math.min(300, d * 3)); }
    wake();
  }, { passive: true, signal });
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    if ((e.target as Element).closest?.("[data-buddy-wow]") && mood !== "sleep" && !el.classList.contains("is-talking")) setMood("wow", 1500);
  }, { signal });
  el.querySelector(".buddy__hit")!.addEventListener("click", () => {
    jelly.kick(0.62, 1.6); vy -= 380;
    if (el.classList.contains("is-talking")) { hush(); return; }
    // a click doesn't wait: the next aside for this story line, or else something about him
    const l = narrating ? nextAside(current) : null;
    if (l) { if (speak(l)) current!.said++; }
    else if (speak(narrating ? fun[Math.floor(Math.random() * fun.length)] : nextLine())) spoken++;
  });

  /* ---------- the frame ---------- */
  let saveAt = 0;
  jelly.onFrame = (dt) => {
    time += dt;
    const look = Math.max(-1, Math.min(1, (mx - x) / 500));
    jelly.yaw += (0.22 + look * 0.35 + Math.sin(time * 0.9) * 0.08 - jelly.yaw) * Math.min(1, dt * 4);
    if (reduceMotion) return;
    const now = performance.now();
    // float at its spot, bobbing; a little hop now and then when laughing
    const p = spot();
    const hopY = mood === "laugh" ? -Math.abs(Math.sin(time * 9)) * 7 : 0;
    const tx = p.x + Math.sin(time * 0.7) * 4, ty = p.y + Math.sin(time * 1.15) * 9 + hopY + (mood === "sad" ? 6 : 0);
    vx += ((tx - x) * 30 - vx * 9) * dt;
    vy += ((ty - y) * 30 - vy * 9) * dt;
    x += vx * dt; y += vy * dt;
    place();
    const tilt = mood === "dizzy" ? Math.sin(time * 6) * 0.22 : mood === "sad" ? 0.12 : 0;
    jelly.roll = Math.max(-0.4, Math.min(0.4, -vx * 0.0012 + Math.sin(time * 0.8) * 0.05 + tilt));
    face.style.transform = `translate(${(look * size() * 0.06).toFixed(1)}px, ${(Math.sin(time * 1.8) * 1.2).toFixed(1)}px) rotate(${(jelly.roll * -40).toFixed(1)}deg)`;
    const ly = mood === "think" ? -1 : Math.max(-1, Math.min(1, (my - y) / 300));
    const lx = mood === "think" ? -0.6 : look;
    eyes.style.transform = `translate(${(lx * size() * 0.05).toFixed(1)}px, ${(ly * size() * 0.04).toFixed(1)}px)`;
    if (moodUntil && now > moodUntil) setMood("");
    if (!moodUntil && mood !== "sleep" && now > talkingUntil && now - lastInput > 14000) setMood("sleep");
    if (now > saveAt) { saveAt = now + 500; try { sessionStorage.setItem(KEY, JSON.stringify({ x, y })); } catch {} }
  };
  addEventListener("resize", () => { if (reduceMotion) { ({ x, y } = spot()); place(); } }, { signal });
  return () => offs.forEach((f) => f());
}
