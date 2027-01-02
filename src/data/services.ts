// What Igor offers. All on demand: no prices on the site, every request goes through the contact form.
// Each service links to the contact form with its topic picked (?topic=<id>), and to examples from projects.ts.
import type { L } from "../i18n";

// shape: the glass object it turns into on the home page (scripts/gl/jelly.ts: 6 code window, 3 brush, 7 play button,
// 8 microchip, 5 plane)
export type Service = { id: string; topic: string; shape: number; title: L; text: L; items: L[]; examples: string[] };

export const services: Service[] = [
  {
    id: "dev", shape: 6, topic: "web",
    title: { en: "Development", fr: "Développement", nl: "Ontwikkeling" },
    text: {
      en: "Websites and apps that work on every screen, built and put online.",
      fr: "Des sites et des applications qui fonctionnent sur tous les écrans, construits et mis en ligne.",
      nl: "Websites en apps die op elk scherm werken, gebouwd en online gezet.",
    },
    items: [
      { en: "Websites, from one page to a full site", fr: "Sites web, d'une page au site complet", nl: "Websites, van één pagina tot een volledige site" },
      { en: "Web apps", fr: "Applications web", nl: "Webapps" },
      { en: "Apps", fr: "Applications", nl: "Apps" },
      { en: "Forms, automatic emails, bookings", fr: "Formulaires, e-mails automatiques, réservations", nl: "Formulieren, automatische e-mails, boekingen" },
    ],
    examples: ["number-one", "farco"],
  },
  {
    id: "design", shape: 3, topic: "design",
    title: { en: "Design", fr: "Design", nl: "Design" },
    text: {
      en: "A look people remember, from the logo to the poster on the wall.",
      fr: "Une image dont on se souvient, du logo à l'affiche au mur.",
      nl: "Een uitstraling die bijblijft, van het logo tot de affiche aan de muur.",
    },
    items: [
      { en: "Logos", fr: "Logos", nl: "Logo's" },
      { en: "Branding", fr: "Identité de marque", nl: "Branding" },
      { en: "Posters", fr: "Affiches", nl: "Affiches" },
      { en: "Images and visuals", fr: "Images et visuels", nl: "Beelden en visuals" },
    ],
    examples: ["star"],
  },
  {
    id: "video", shape: 7, topic: "film",
    title: { en: "Video", fr: "Vidéo", nl: "Video" },
    text: {
      en: "Brand films, collages and edits that keep people watching.",
      fr: "Des films de marque, des collages et du montage qui captent l'attention.",
      nl: "Merkfilms, collages en montage die de aandacht vasthouden.",
    },
    items: [
      { en: "Collage", fr: "Collage", nl: "Collage" },
      { en: "Brand films", fr: "Films de marque", nl: "Merkfilms" },
      { en: "Video editing", fr: "Montage vidéo", nl: "Videomontage" },
      { en: "Photo and video shoots", fr: "Shootings photo et vidéo", nl: "Foto- en videoshoots" },
    ],
    examples: ["star"],
  },
  {
    id: "physical", shape: 8, topic: "objects",
    title: { en: "Physical installations", fr: "Installations physiques", nl: "Fysieke installaties" },
    text: {
      en: "Things you can touch: interactive installations, prototypes and the electronics inside them.",
      fr: "Des choses qu'on peut toucher : installations interactives, prototypes et l'électronique à l'intérieur.",
      nl: "Dingen om aan te raken: interactieve installaties, prototypes en de elektronica erin.",
    },
    items: [
      { en: "Interactive installations", fr: "Installations interactives", nl: "Interactieve installaties" },
      { en: "Prototypes", fr: "Prototypes", nl: "Prototypes" },
      { en: "Electronics: ESP32, Arduino, sensors", fr: "Électronique : ESP32, Arduino, capteurs", nl: "Elektronica: ESP32, Arduino, sensoren" },
      { en: "3D printing", fr: "Impression 3D", nl: "3D-printen" },
    ],
    examples: ["sparx", "ehb-arcade", "world-without-bees"],
  },
  {
    id: "full", shape: 5, topic: "full",
    title: { en: "From concept to launch", fr: "Du concept au lancement", nl: "Van concept tot lancering" },
    text: {
      en: "The whole project in one pair of hands, so nothing gets lost between the idea and the result.",
      fr: "Tout le projet dans les mêmes mains, pour que rien ne se perde entre l'idée et le résultat.",
      nl: "Het hele project in één paar handen, zodat er niets verloren gaat tussen het idee en het resultaat.",
    },
    items: [
      { en: "Concept", fr: "Concept", nl: "Concept" },
      { en: "Design", fr: "Design", nl: "Design" },
      { en: "Build", fr: "Réalisation", nl: "Bouw" },
      { en: "Launch", fr: "Lancement", nl: "Lancering" },
    ],
    examples: ["sparx", "star"],
  },
];
