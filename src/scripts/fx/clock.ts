// The footer's small live things: the time in Brussels (where Igor works), and one of his sayings,
// a different one on each visit.
export function footerLive(signal: AbortSignal) {
  let wait = 0, every = 0;
  const clock = document.querySelector<HTMLElement>(".foot__time");
  const out = clock?.querySelector("time");
  if (clock && out) {
    const lang = clock.dataset.clock || "en";
    const fmt = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : `${lang}-BE`, { timeZone: "Europe/Brussels", hour: "2-digit", minute: "2-digit", hour12: false });
    const iso = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Brussels", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => {
      const now = new Date();
      out.textContent = fmt.format(now);
      out.dateTime = iso.format(now);
    };
    tick();
    clock.classList.add("is-on");
    // on the minute, then every minute
    wait = window.setTimeout(() => { if (signal.aborted) return; tick(); every = window.setInterval(tick, 60000); }, 60000 - (Date.now() % 60000) + 50);
  }
  deal();
  return () => { clearTimeout(wait); clearInterval(every); };
}

// Igor's sayings, dealt like cards: each page view takes the next ones from a shuffled deck kept for the visit,
// so the saying on the page and the one in the footer change from page to page and none comes back until all have shown.
function deal() {
  const data = document.getElementById("says")?.textContent;
  if (!data) return;
  let all: Record<string, string>;
  try { all = JSON.parse(data); } catch { return; }
  const keys = Object.keys(all);
  const slots = [...document.querySelectorAll<HTMLElement>(".say p, .foot__say")];
  if (!keys.length || !slots.length) return;
  let deck: string[] = [];
  try { deck = (JSON.parse(sessionStorage.getItem("il-says") || "[]") as string[]).filter((k) => keys.includes(k)); } catch {}
  const take = () => {
    if (!deck.length) {
      deck = keys.slice().sort(() => Math.random() - 0.5);
    }
    return deck.shift()!;
  };
  const used = new Set<string>();
  slots.forEach((el) => {
    let k = take();
    if (used.has(k)) k = take(); // never the same one twice on a page
    used.add(k);
    el.textContent = all[k];
  });
  try { sessionStorage.setItem("il-says", JSON.stringify(deck)); } catch {}
}
