// Igor's own sayings, in his words (his list, Dec 2026), shown small and calm between sections and one at a time
// in the footer. The site can be loud; these stay quiet. French mottos use "tu", the way people say them.
import type { L } from "../i18n";

export const sayings = {
  looking: {
    en: "We spend so much of our life looking, but never seeing.",
    fr: "On passe tant de temps à regarder, sans jamais voir.",
    nl: "We besteden zoveel van ons leven aan kijken, maar nooit aan zien.",
  },
  created: { en: "I was created to create.", fr: "J'ai été créé pour créer.", nl: "Ik ben gemaakt om te maken." },
  consume: { en: "Create more, consume less.", fr: "Créer plus, consommer moins.", nl: "Meer maken, minder consumeren." },
  italic: {
    en: "Be bold or italic, but never regular.",
    fr: "Sois gras ou italique, mais jamais régulier.",
    nl: "Wees vet of cursief, maar nooit gewoon.",
  },
  recycle: {
    en: "New ideas don't exist. Recycle.",
    fr: "Les idées nouvelles n'existent pas. Recycle.",
    nl: "Nieuwe ideeën bestaan niet. Hergebruik.",
  },
  done: { en: "Done is better than perfect.", fr: "Fait vaut mieux que parfait.", nl: "Af is beter dan perfect." },
  wish: {
    en: "Create things you wish existed.",
    fr: "Crée les choses que tu aimerais voir exister.",
    nl: "Maak de dingen waarvan je wou dat ze bestonden.",
  },
  wrong: {
    en: "In design, thinking wrong is right.",
    fr: "En design, penser de travers, c'est juste.",
    nl: "In design is verkeerd denken juist goed.",
  },
  beautiful: {
    en: "I was meant to create beautiful things.",
    fr: "J'étais fait pour créer de belles choses.",
    nl: "Ik was voorbestemd om mooie dingen te maken.",
  },
  curious: {
    en: "Always be curious, stay hungry for wonder.",
    fr: "Sois toujours curieux, garde faim d'émerveillement.",
    nl: "Blijf altijd nieuwsgierig, blijf hongerig naar verwondering.",
  },
  museum: {
    en: "I am a museum of everything I've loved.",
    fr: "Je suis un musée de tout ce que j'ai aimé.",
    nl: "Ik ben een museum van alles waar ik ooit van hield.",
  },
  failure: { en: "Failure is a lesson.", fr: "L'échec est une leçon.", nl: "Falen is een les." },
  barking: { en: "Stop barking, start biting.", fr: "Arrête d'aboyer, commence à mordre.", nl: "Stop met blaffen, begin te bijten." },
  travel: {
    en: "Travelling opens your mind, and your eyes.",
    fr: "Voyager ouvre l'esprit, et les yeux.",
    nl: "Reizen opent je geest, en je ogen.",
  },
  alone: {
    en: "Being alone is a good way to understand yourself.",
    fr: "Être seul, c'est une bonne façon de se comprendre.",
    nl: "Alleen zijn is een goede manier om jezelf te begrijpen.",
  },
  doing: {
    en: "I'd rather start doing. If it's wrong, I try something else.",
    fr: "Je préfère me lancer. Si ça ne marche pas, j'essaie autre chose.",
    nl: "Ik begin liever gewoon. Werkt het niet, dan probeer ik iets anders.",
  },
} satisfies Record<string, L>;

export type SayingKey = keyof typeof sayings;
// the ones not placed on a page: the footer shows one of these at random
export const footerSayings: SayingKey[] = ["created", "consume", "italic", "recycle", "beautiful", "curious", "barking", "travel", "alone", "doing"];
