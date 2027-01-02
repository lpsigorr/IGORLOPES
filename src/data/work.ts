// The work carousel on the home page (components/Work.astro, scripts/reel.ts): which projects, in what order, and
// the one short line each one shows when it is zoomed in. Only facts from projects.ts and what Igor told.
import type { L } from "../i18n";

// client work first, then his own products and installations, then school pieces
export const reel = ["farco", "number-one", "star", "sparx", "dead-woods", "mordida", "world-without-bees", "ehb-arcade", "silo", "tame-impala", "road-to-utopia", "mbdtf"];

// one line on what came out of it
export const results: Record<string, L> = {
  "world-without-bees": {
    en: "Take the bees out of the hive, and the world on screen turns grey.",
    fr: "Retirez les abeilles de la ruche, et le monde à l'écran devient gris.",
    nl: "Haal de bijen uit de korf, en de wereld op het scherm wordt grijs.",
  },
  sparx: {
    en: "A punching bag that logs every hit by zone.",
    fr: "Un sac de frappe qui enregistre chaque coup, zone par zone.",
    nl: "Een bokszak die elke stoot per zone registreert.",
  },
  "dead-woods": {
    en: "Three levels, three lives, playable right here.",
    fr: "Trois niveaux, trois vies, jouable ici même.",
    nl: "Drie levels, drie levens, hier meteen speelbaar.",
  },
  "ehb-arcade": {
    en: "Picked for the fair, then played in the school hallway.",
    fr: "Sélectionnée pour le salon, puis jouée dans le couloir de l'école.",
    nl: "Gekozen voor de beurs, daarna gespeeld in de schoolgang.",
  },
  star: {
    en: "From the first sketch to the campaign in four months.",
    fr: "Du premier croquis à la campagne en quatre mois.",
    nl: "Van de eerste schets tot de campagne in vier maanden.",
  },
  "number-one": {
    en: "From 1 gram to 30 tons, built and working in two months.",
    fr: "De 1 gramme à 30 tonnes, construit et opérationnel en deux mois.",
    nl: "Van 1 gram tot 30 ton, gebouwd en werkend in twee maanden.",
  },
  mordida: {
    en: "A hot sauce brand dressed like a record shop.",
    fr: "Une marque de sauce piquante habillée comme un disquaire.",
    nl: "Een merk van hete saus, gekleed als een platenzaak.",
  },
  silo: {
    en: "A desktop workspace with nothing to distract you.",
    fr: "Un espace de travail sans rien pour vous distraire.",
    nl: "Een werkplek zonder iets dat u afleidt.",
  },
  "tame-impala": {
    en: "A billboard that answers your hand signs with the concert dates.",
    fr: "Un panneau qui répond à vos signes de la main avec les dates du concert.",
    nl: "Een reclamebord dat op uw handgebaren antwoordt met de concertdata.",
  },
  "road-to-utopia": {
    en: "Travis Scott's road to Utopia, as a video edit.",
    fr: "La route de Travis Scott vers Utopia, en montage vidéo.",
    nl: "Travis Scotts weg naar Utopia, als videomontage.",
  },
  mbdtf: {
    en: "How an album was born, told in paper cutouts.",
    fr: "La naissance d'un album, racontée en papier découpé.",
    nl: "Hoe een album ontstond, verteld in uitgeknipt papier.",
  },
  farco: {
    en: "A roofer's site, live since December 2026.",
    fr: "Le site d'un couvreur, en ligne depuis décembre 2026.",
    nl: "De site van een dakwerker, online sinds december 2026.",
  },
};

// what kind of work each one was (the small label next to its name)
export const kinds: Record<string, "client" | "school" | "own"> = {
  farco: "client", "number-one": "client", star: "client",
  sparx: "school", "world-without-bees": "school", "ehb-arcade": "school", "tame-impala": "school", "road-to-utopia": "school", mbdtf: "school",
  "dead-woods": "own", mordida: "own", silo: "own",
};
