/* Liquid metal (Paper Shaders, Apache-2.0) behind anything marked data-metal: it fills the element's
   .ctx__metal layer with the flow Igor picked (repetition 2.2, softness .14, distortion .09, contour .6, angle 70),
   in his greens: night behind, mint in the metal, and a stronger red and blue shift so it runs in colours.
   It runs only while on screen; it flows faster under the pointer.
   Reduced motion: one still frame. No WebGL2: the CSS chrome gradient stays. */
import { ShaderMount, liquidMetalFragmentShader, getShaderColorFromString, emptyPixel, ShaderFitOptions } from "@paper-design/shaders";
import { reduceMotion } from "../gl/gl";

export function metal(signal: AbortSignal) {
  document.querySelectorAll<HTMLElement>("[data-metal]").forEach((el) => {
    const layer = el.querySelector<HTMLElement>(".ctx__metal") || el;
    let mount: ShaderMount | null = null;
    const img = new Image();
    img.src = emptyPixel;
    const start = () => {
      if (mount || signal.aborted) return;
      try {
        mount = new ShaderMount(layer, liquidMetalFragmentShader, {
          u_colorBack: getShaderColorFromString("#03120E"), u_colorTint: getShaderColorFromString("#7CE577"),
          u_repetition: 2.2, u_softness: 0.14, u_shiftRed: 0.6, u_shiftBlue: 0.6, u_distortion: 0.09, u_contour: 0.6, u_angle: 70,
          u_shape: 0, u_isImage: false, u_image: img,
          u_fit: ShaderFitOptions.cover, u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0,
        }, { alpha: true, premultipliedAlpha: true }, reduceMotion ? 0 : 1, 0, 1.5, 1920 * 1080);
        el.classList.add("is-metal");
      } catch { mount = null; }
    };
    const io = new IntersectionObserver((en) => { const e = en[en.length - 1];
      if (e.isIntersecting) start();
      mount?.setSpeed?.(e.isIntersecting && !reduceMotion ? 1 : 0);
    }, { rootMargin: "200px" });
    io.observe(el);
    if (!reduceMotion) {
      el.addEventListener("pointerenter", () => mount?.setSpeed?.(2.4), { signal });
      el.addEventListener("pointerleave", () => mount?.setSpeed?.(1), { signal });
    }
    signal.addEventListener("abort", () => { io.disconnect(); mount?.dispose(); mount = null; }, { once: true });
  });
}
