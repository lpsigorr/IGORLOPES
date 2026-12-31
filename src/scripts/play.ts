/* The playful layer every page shares: the green shader backgrounds, the buddy that follows you
   from page to page, the pixel wave between pages, and the menu's sliding pill.
   The sound, the cursor's arrow and the page change are set up once for the whole visit; the rest
   for each page (page.ts). */
import { meshes } from "./gl/mesh";
import { buddy } from "./fx/buddy";
import { transitions } from "./fx/transition";
import { navBlob } from "./fx/nav";
import { arrowCursor } from "./fx/arrow";
import { footerLive } from "./fx/clock";
import { sound } from "./fx/sound";
import { onPage } from "./page";
import { phone } from "./gl/gl";

transitions();
arrowCursor();
sound();

onPage((signal) => {
  meshes();
  // a phone keeps the screen for the content: no buddy floating over it
  const offBuddy = phone ? undefined : buddy(signal);
  navBlob(signal);
  const offClock = footerLive(signal);
  return () => { offBuddy?.(); offClock?.(); };
}, -5);
