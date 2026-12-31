/* The Work cards' reveal: the picture sits behind frosted glass (blurred), and when you reach it a wave
   runs out from where the pointer came in. Ahead of the wave nothing changes; at the wave's front the
   picture comes through in big mint-tinted pixels, which get smaller and smaller behind it, until the
   picture is sharp. Canvas 2D, drawn cell by cell from a few pre-pixelated copies of the picture; it only
   runs while a wave is moving. It draws the copy the page's own <img> picked for the screen (already in the
   browser's memory, so nothing is downloaded twice), and nothing at all before that picture loads. It reads it
   through its own Image: with srcset, the <img>'s reported size is scaled for the screen, not the file's real one,
   and cropping by it would zoom in.
   Use: const w = wave(canvas, img); w.play(x, y) with x, y from 0 to 1. */
export type Wave = { play: (x: number, y: number) => Promise<void> };

const BLOCKS = [44, 26, 15, 8, 4]; // pixel sizes, coarse to fine (css px)

export function wave(canvas: HTMLCanvasElement, img: HTMLImageElement): Wave {
  const g = canvas.getContext("2d");
  let levels: HTMLCanvasElement[] = [], sharp: HTMLCanvasElement | null = null, W = 0, H = 0, dpr = 1, raf = 0, built = "";
  let pic: HTMLImageElement | null = null; // the same file as the <img>, at its real size

  const build = () => {
    const img = pic!;
    built = img.src;
    dpr = Math.min(1.5, devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const full = (draw: (c: CanvasRenderingContext2D) => void) => {
      const c = document.createElement("canvas");
      c.width = canvas.width; c.height = canvas.height;
      const cg = c.getContext("2d")!;
      draw(cg);
      return c;
    };
    // the picture cropped like the <img> under it (object-fit: cover, object-position: top), so they match exactly
    const ca = W / Math.max(1, H), ia = img.naturalWidth / Math.max(1, img.naturalHeight);
    const sw0 = ia > ca ? img.naturalHeight * ca : img.naturalWidth, sh0 = ia > ca ? img.naturalHeight : img.naturalWidth / ca;
    const card = canvas.closest<HTMLElement>("[data-fx]");
    const fx = Number(card?.dataset.fx ?? 0.5), fy = Number(card?.dataset.fy ?? 0);
    const sx = (img.naturalWidth - sw0) * fx, sy = (img.naturalHeight - sh0) * fy; // like the <img>: at the card's focus
    sharp = full((c) => c.drawImage(img, sx, sy, sw0, sh0, 0, 0, canvas.width, canvas.height));
    levels = BLOCKS.map((b) => {
      const sw = Math.max(1, Math.ceil(W / b)), sh = Math.max(1, Math.ceil(H / b));
      const s = document.createElement("canvas");
      s.width = sw; s.height = sh;
      s.getContext("2d")!.drawImage(img, sx, sy, sw0, sh0, 0, 0, sw, sh);
      return full((c) => { c.imageSmoothingEnabled = false; c.drawImage(s, 0, 0, sw * b * dpr, sh * b * dpr); });
    });
  };

  // a lazy picture starts loading as it nears the screen: the wave waits for it
  const loaded = (el: HTMLImageElement) => new Promise<boolean>((res) => {
    if (el.complete && el.naturalWidth) return res(true);
    el.addEventListener("load", () => res(true), { once: true });
    el.addEventListener("error", () => res(false), { once: true });
  });
  const ready = async () => {
    if (!(img.complete && img.naturalWidth)) img.loading = "eager";
    if (!(await loaded(img))) return false;
    const url = img.currentSrc || img.src;
    if (!pic || pic.src !== url) { pic = new Image(); pic.src = url; }
    return loaded(pic);
  };

  return {
    async play(ox, oy) {
      if (!g || !(await ready())) return;
      if (!sharp || canvas.clientWidth !== W || canvas.clientHeight !== H || pic!.src !== built) build();
      cancelAnimationFrame(raf);
      const cell = 16, cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const px = ox * W, py = oy * H;
      const D = Math.max(Math.hypot(px, py), Math.hypot(W - px, py), Math.hypot(px, H - py), Math.hypot(W - px, H - py));
      const band = Math.max(160, D * 0.6), dur = 1400;
      const t0 = performance.now();
      return new Promise((res) => {
        const frame = (now: number) => {
          let p = Math.min(1, (now - t0) / dur);
          p = 1 - Math.pow(1 - p, 1.6);
          const front = p * (D + band);
          g.clearRect(0, 0, canvas.width, canvas.height);
          for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
            const cx = c * cell + cell / 2, cy = r * cell + cell / 2;
            const t = (front - Math.hypot(cx - px, cy - py)) / band;
            if (t <= 0) continue;
            const sx = c * cell * dpr, sy = r * cell * dpr, s = cell * dpr + 1;
            if (t >= 1) { g.drawImage(sharp!, sx, sy, s, s, sx, sy, s, s); continue; }
            const lv = levels[Math.min(levels.length - 1, Math.floor(t * levels.length))];
            g.drawImage(lv, sx, sy, s, s, sx, sy, s, s);
            // the front glows mint
            const glow = (1 - t) * 0.55;
            if (glow > 0.02) { g.fillStyle = `rgba(124, 229, 119, ${glow.toFixed(3)})`; g.fillRect(sx, sy, s, s); }
          }
          if (p < 1) raf = requestAnimationFrame(frame);
          else { raf = 0; res(); }
        };
        raf = requestAnimationFrame(frame);
      });
    },
  };
}
