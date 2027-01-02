/* The games window (components/Playbox.astro). A click on anything with data-play opens it with that game in a
   frame; closing it (the cross, Escape, or a click outside) takes the frame away, so the game stops.
   Dead Woods needs a keyboard: on a touch screen the window says so instead of loading it. */
import { finePointer } from "./gl/gl";

export function playbox(signal: AbortSignal) {
  const box = document.querySelector<HTMLDialogElement>("[data-playbox]");
  if (!box || typeof box.showModal !== "function") return;
  const stage = box.querySelector<HTMLElement>("[data-stage]")!;
  const title = box.querySelector<HTMLElement>("[data-title]")!;
  const tab = box.querySelector<HTMLAnchorElement>("[data-tab]")!;
  const note = box.querySelector<HTMLElement>("[data-note]")!;
  let from: HTMLElement | null = null;

  const open = (src: string, name: string, el: HTMLElement) => {
    from = el;
    title.textContent = name;
    tab.href = src;
    stage.replaceChildren();
    const keyboard = /dead-woods/.test(src);
    note.hidden = !(keyboard && !finePointer);
    note.textContent = note.hidden ? "" : box.dataset.desktop || "";
    if (note.hidden) {
      const f = document.createElement("iframe");
      f.src = src; f.title = name;
      f.allow = "fullscreen; autoplay; gamepad";
      f.addEventListener("load", () => f.focus(), { once: true });
      stage.append(f);
    }
    box.classList.toggle("is-wide", keyboard);
    box.showModal();
    document.documentElement.classList.add("is-playing");
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "open", i: 1 } }));
  };
  const close = () => { if (box.open) box.close(); };
  box.addEventListener("close", () => {
    stage.replaceChildren();
    document.documentElement.classList.remove("is-playing");
    from?.focus({ preventScroll: true });
  }, { signal });
  box.querySelector("[data-close]")?.addEventListener("click", close, { signal });
  // a click on the dim area around the window closes it
  box.addEventListener("click", (e) => { if (e.target === box) close(); }, { signal });
  document.addEventListener("click", (e) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-play]");
    if (!el) return;
    e.preventDefault();
    open(el.dataset.play!, el.dataset.playTitle || el.textContent?.trim() || "", el);
  }, { signal });
  signal.addEventListener("abort", close, { once: true });
}
