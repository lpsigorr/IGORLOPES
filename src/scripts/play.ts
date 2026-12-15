/* The playful layer every page shares: the green shader backgrounds, the buddy that follows you
   from page to page, the pixel wave between pages, and the menu's sliding pill. */
import { meshes } from "./gl/mesh";
import { buddy } from "./fx/buddy";
import { transitions } from "./fx/transition";
import { navBlob } from "./fx/nav";
import { arrowCursor } from "./fx/arrow";
import { footerLive } from "./fx/clock";
import { sound } from "./fx/sound";

meshes();
buddy();
transitions();
navBlob();
arrowCursor();
footerLive();
sound();
