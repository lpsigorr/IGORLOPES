// What Igor offers. All on demand: no prices on the site, every request goes through the contact form.
// Each service links to the contact form with its topic picked (?topic=<id>), and to examples from projects.ts.
import type { L } from "../i18n";

export type Service = { id: string; topic: string; title: L; text: L; items: L[]; examples: string[] };

export const services: Service[] = [
  {
    id: "dev", topic: "web",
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
    examples: ["number-one", "prolux"],
  },
  {
    id: "design", topic: "design",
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
    id: "video", topic: "film",
    title: { en: "Video", fr: "Vidéo", nl: "Video" },
    text: {
      en: "Editing and motion that keep people watching.",
      fr: "Du montage et du motion design qui captent l'attention.",
      nl: "Montage en motion design die de aandacht vasthouden.",
    },
    items: [
      { en: "Video editing", fr: "Montage vidéo", nl: "Videomontage" },
      { en: "Motion design", fr: "Motion design", nl: "Motion design" },
      { en: "Brand films", fr: "Films de marque", nl: "Merkfilms" },
      { en: "Photo and video shoots", fr: "Shootings photo et vidéo", nl: "Foto- en videoshoots" },
    ],
    examples: ["star"],
  },
  {
    id: "physical", topic: "objects",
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
    id: "full", topic: "full",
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
