/* What ties the one page together:
   - the menu follows the section you are in (a "nav-here" event for fx/nav.ts);
   - "Ask for a quote" under a service, or ?topic=... in the address, picks that topic in the form;
   - a project named anywhere (the buddy, the footer: data-open-work) opens in the work carousel once the page is there. */
import { reduceMotion } from "./gl/gl";

export function onepage(signal: AbortSignal) {
  // the section you are in
  const ids = ["work", "services", "about", "faq", "play", "contact"];
  const secs = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  let here: string | null | undefined;
  const spy = () => {
    const line = innerHeight * 0.45;
    let cur: string | null = null;
    for (const s of secs) if (s.getBoundingClientRect().top <= line) cur = s.id;
    // Good to know and the chess belong to About in the menu
    if (cur === "faq" || cur === "play") cur = "about";
    const foot = document.querySelector(".foot")?.getBoundingClientRect();
    if (foot && foot.top < innerHeight * 0.5) cur = "contact";
    if (cur !== here) { here = cur; dispatchEvent(new CustomEvent("nav-here", { detail: cur })); }
  };
  spy();
  addEventListener("scroll", spy, { passive: true, signal });
  addEventListener("resize", spy, { signal });

  // a topic for the form
  const pick = (k: string | null) => {
    if (!k) return;
    const r = document.querySelector<HTMLInputElement>(`.ctx__topic input[data-k="${CSS.escape(k)}"]`);
    if (r) r.checked = true;
  };
  pick(new URLSearchParams(location.search).get("topic"));
  document.addEventListener("click", (e) => {
    const el = e.target as Element;
    const ask = el.closest?.<HTMLElement>("[data-topic]");
    if (ask) pick(ask.dataset.topic || null);
    const w = el.closest?.<HTMLElement>("[data-open-work]");
    if (w?.dataset.openWork) {
      const slug = w.dataset.openWork;
      // the glide to the carousel first (the link's #work), then the project
      setTimeout(() => dispatchEvent(new CustomEvent("work-open", { detail: slug })), reduceMotion ? 0 : 750);
    }
  }, { signal });
}
