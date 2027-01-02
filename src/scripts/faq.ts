/* Good to know as a chat (components/Faq.astro). A question pressed goes up as your message; "typing..." shows for a
   moment, then Igor's answer comes in word by word. The first question plays by itself when the chat comes on screen.
   The chess question's answer carries a link to the chess just below, which opens the board (scripts/chess.ts).
   Asking everything ends with a way to the form. Reduced motion: answers appear at once. */
import { reduceMotion } from "./gl/gl";

type QA = { q: string; a: string };
type Data = { qa: QA[]; chess: QA; typing: string; online: string; done: string; play: string; contact: string };

export function faqChat(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>("[data-faq]");
  if (!root) return;
  let d: Data;
  try { d = JSON.parse(root.querySelector("[data-qa]")?.textContent || ""); } catch { return; }
  const chat = root.querySelector<HTMLElement>(".fq__chat")!;
  const thread = root.querySelector<HTMLOListElement>("[data-thread]")!;
  const state = root.querySelector<HTMLElement>("[data-state]")!;
  const asked = root.querySelector<HTMLElement>("[data-asked]")!;
  const asks = Array.from(root.querySelectorAll<HTMLButtonElement>(".fq__ask"));
  chat.hidden = false;
  root.classList.add("is-chat");

  let busy = false, n = 0;
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, reduceMotion ? 0 : ms));
  const bubble = (who: "you" | "igor", text = "") => {
    const li = document.createElement("li");
    li.className = `fq__msg fq__msg--${who}`;
    const p = document.createElement("p");
    p.textContent = text;
    li.append(p);
    thread.append(li);
    requestAnimationFrame(() => li.classList.add("is-in"));
    // keep the newest message in view inside the thread (the page itself does not move)
    thread.scrollTo({ top: thread.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
    return { li, p };
  };
  const ask = async (btn: HTMLButtonElement) => {
    if (busy || signal.aborted) return;
    busy = true;
    const key = btn.dataset.q!;
    const item = key === "chess" ? d.chess : d.qa[Number(key)];
    const hadFocus = document.activeElement === btn;
    btn.disabled = true; btn.classList.add("is-asked");
    // the asked question leaves the list: the keyboard moves on to the next one
    if (hadFocus) asks.find((b) => !b.classList.contains("is-asked"))?.focus({ preventScroll: true });
    asked.textContent = String(++n);
    bubble("you", item.q);
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "click", i: n } }));
    // Igor types
    await wait(300);
    const typing = bubble("igor");
    typing.li.classList.add("is-typing");
    typing.p.innerHTML = "<i></i><i></i><i></i>";
    typing.p.setAttribute("aria-label", d.typing);
    state.textContent = d.typing;
    await wait(Math.min(1400, 450 + item.a.length * 6));
    typing.li.classList.remove("is-typing");
    typing.p.removeAttribute("aria-label");
    typing.p.textContent = "";
    // the answer, word by word
    const words = item.a.split(/(\s+)/);
    for (const w of words) {
      typing.p.textContent += w;
      if (!reduceMotion && w.trim()) await wait(22);
      thread.scrollTop = thread.scrollHeight;
    }
    state.textContent = d.online;
    dispatchEvent(new CustomEvent("sfx", { detail: { name: "buddy" } }));
    if (key === "chess") {
      const b = document.createElement("a");
      b.className = "pill fq__play"; b.href = "#play";
      b.dataset.chessStart = "";
      b.innerHTML = `<span></span><i aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M5 3.5v9l7-4.5z" fill="currentColor"/></svg></i>`;
      b.querySelector("span")!.textContent = d.play;
      typing.li.append(b);
    }
    if (n === asks.length) {
      await wait(700);
      const end = bubble("igor", d.done);
      const a = document.createElement("a");
      a.className = "pill"; a.href = "#contact";
      a.innerHTML = `<span></span><i aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>`;
      a.querySelector("span")!.textContent = d.contact;
      end.li.append(a);
    }
    busy = false;
  };
  asks.forEach((b) => b.addEventListener("click", () => ask(b), { signal }));

  // the first question asks itself once the chat is on screen
  const io = new IntersectionObserver((en) => { const e = en[en.length - 1];
    if (!e.isIntersecting) return;
    io.disconnect();
    setTimeout(() => { if (!n) ask(asks[0]); }, 500);
  }, { threshold: 0.45 });
  io.observe(chat);
  signal.addEventListener("abort", () => io.disconnect(), { once: true });
}
