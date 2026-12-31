/* The menu capsule: a pale pill slides under the link you point at and goes back to the current page
   when you leave. The link under the pill turns dark. Computers only (phones get the full-screen menu). */
export function navBlob(signal: AbortSignal) {
  const nav = document.querySelector<HTMLElement>(".top__nav");
  const blob = nav?.querySelector<HTMLElement>(".top__blob");
  if (!nav || !blob) return;
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>(":scope > a"));
  const current = links.find((a) => a.getAttribute("aria-current") === "page") || null;
  const to = (a: HTMLAnchorElement | null) => {
    links.forEach((l) => l.classList.toggle("is-lit", l === a));
    if (!a) { blob.style.opacity = "0"; return; }
    blob.style.opacity = "1";
    blob.style.setProperty("--bx", `${a.offsetLeft}px`);
    blob.style.setProperty("--bw", `${a.offsetWidth}px`);
  };
  // the first placement without sliding in from the left (and the link's text dark at once, so it is never
  // light on the mint for a moment)
  blob.classList.add("is-instant"); nav.classList.add("is-instant");
  to(current);
  requestAnimationFrame(() => requestAnimationFrame(() => { blob.classList.remove("is-instant"); nav.classList.remove("is-instant"); }));
  links.forEach((a) => {
    a.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") to(a); });
    a.addEventListener("focus", () => to(a));
  });
  nav.addEventListener("pointerleave", () => to(current));
  nav.addEventListener("focusout", (e) => { if (!nav.contains(e.relatedTarget as Node)) to(current); });
  document.fonts?.ready.then(() => { if (!signal.aborted) to(current); });
  addEventListener("resize", () => to(current), { signal });
}
