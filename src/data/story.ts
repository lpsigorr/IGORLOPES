// The home page story: Igor's own lines, in short batches. Each batch settles in the middle of the screen,
// fades in word by word, waits while you read, and leaves as you scroll on. Words in [brackets] become chips.
// Each batch can have asides: what the buddy says about Igor ("he") while it is on screen, a bit exaggerated
// on purpose, with the mood it acts out. Every line and aside is true: things Igor said, or facts from his projects.
// An aside can link to a project (slug) or a page (page).
import type { L } from "../i18n";
import type { Mood } from "./buddy";

export type Aside = { text: L; mood: Mood; slug?: string; page?: string; label?: L };
export type Line = { text: L; asides: Aside[] };

export const story: Line[] = [
  {
    text: { en: "I'm a jack of all trades. But a good one.", fr: "Je touche à tout. Et je le fais bien.", nl: "Ik ben een manusje-van-alles. Maar wel een goede." },
    asides: [
      { mood: "wow", slug: "ehb-arcade", label: { en: "See the arcade", fr: "Voir la borne", nl: "Bekijk de kast" }, text: {
        en: "He built an entire arcade machine. The wood, the wires, the game. All of it.",
        fr: "Il a construit une borne d'arcade de A à Z. Le bois, les câbles, le jeu. Tout.",
        nl: "Hij bouwde een complete arcadekast. Het hout, de bedrading, het spel. Alles.",
      } },
      { mood: "dizzy", text: {
        en: "He boxes, so he takes a lot of hits. That's why some of his ideas come out a bit weird. The good kind of weird.",
        fr: "Il fait de la boxe, alors il encaisse pas mal de coups. C'est pour ça que certaines de ses idées sont un peu bizarres. Mais du bon bizarre.",
        nl: "Hij bokst, dus hij incasseert heel wat klappen. Daarom zijn sommige van zijn ideeën een beetje raar. Maar wel het goede soort raar.",
      } },
    ],
  },
  {
    // what it means for the visitor: the usual way, then the way with Igor
    text: {
      en: "Most projects need a [designer], a [developer] and a [video editor]. And someone to make them work together.",
      fr: "La plupart des projets demandent un [designer], un [développeur] et un [monteur vidéo]. Et quelqu'un pour les faire travailler ensemble.",
      nl: "De meeste projecten hebben een [designer], een [developer] en een [video-editor] nodig. En iemand die ze laat samenwerken.",
    },
    asides: [
      { mood: "happy", text: {
        en: "He travels to see design through other people's eyes. Travelling opens your mind, he says. And your eyes.",
        fr: "Il voyage pour voir le design à travers le regard des autres. Voyager ouvre l'esprit, dit-il. Et les yeux.",
        nl: "Hij reist om design door de ogen van anderen te zien. Reizen verruimt je geest, zegt hij. En het opent je ogen.",
      } },
    ],
  },
  {
    text: {
      en: "With me, that's [one person], from the first idea to launch day.",
      fr: "Avec moi, c'est [une seule personne], de la première idée au jour du lancement.",
      nl: "Bij mij is dat [één persoon], van het eerste idee tot de lancering.",
    },
    asides: [
      { mood: "cool", text: {
        en: "He writes every idea down. Then he stops barking and starts biting. His words, not mine.",
        fr: "Il note chaque idée. Puis il arrête d'aboyer et commence à mordre. Ce sont ses mots, pas les miens.",
        nl: "Hij schrijft elk idee op. Dan stopt hij met blaffen en begint hij te bijten. Zijn woorden, niet de mijne.",
      } },
    ],
  },
  {
    text: {
      en: "I [listen], I [think], I [build] and I [ship].",
      fr: "J'[écoute], je [réfléchis], je [construis] et je [livre].",
      nl: "Ik [luister], ik [denk na], ik [bouw] en ik [lever op].",
    },
    asides: [
      { mood: "laugh", text: {
        en: "Discovering something new puts him close to ecstasy. A new tool, a new font, a new city. Anything.",
        fr: "Découvrir quelque chose de nouveau le met presque en extase. Un nouvel outil, une nouvelle police, une nouvelle ville. Peu importe.",
        nl: "Iets nieuws ontdekken brengt hem bijna in extase. Een nieuwe tool, een nieuw lettertype, een nieuwe stad. Maakt niet uit.",
      } },
    ],
  },
  {
    text: {
      en: "I put sensors on a punching bag. Now it [counts every punch].",
      fr: "J'ai mis des capteurs sur un sac de frappe. Maintenant, il [compte chaque coup].",
      nl: "Ik heb sensoren op een bokszak gezet. Nu [telt hij elke stoot].",
    },
    asides: [
      { mood: "sad", text: {
        en: "He once bought a coffee he hates, just because it matched his red jacket. Colour runs his life.",
        fr: "Un jour, il a acheté un café qu'il déteste, juste parce qu'il était assorti à sa veste rouge. La couleur dirige sa vie.",
        nl: "Hij kocht ooit een koffie die hij vreselijk vindt, gewoon omdat die bij zijn rode jas paste. Kleur bepaalt zijn leven.",
      } },
    ],
  },
  {
    text: {
      en: "My sketchbook became [a full collection] in four months.",
      fr: "Mon carnet de croquis est devenu [une collection complète] en quatre mois.",
      nl: "Mijn schetsboek werd in vier maanden [een volledige collectie].",
    },
    asides: [
      { mood: "think", text: {
        en: "He thinks being alone is a good way to understand yourself. Don't worry, he still answers his emails.",
        fr: "Pour lui, être seul est une bonne façon de se comprendre. Rassurez-vous, il répond quand même à ses e-mails.",
        nl: "Volgens hem is alleen zijn een goede manier om jezelf te leren kennen. Geen zorgen, hij beantwoordt nog steeds zijn mails.",
      } },
    ],
  },
  {
    text: {
      en: "I built a website for a new roofing company. Then [the phone started ringing].",
      fr: "J'ai créé le site d'une nouvelle entreprise de toiture. Puis [le téléphone s'est mis à sonner].",
      nl: "Ik heb de website van een nieuw dakwerkbedrijf gebouwd. Toen [begon de telefoon te rinkelen].",
    },
    asides: [],
  },
];

// what the buddy says at the end, next to the button to the work
export const outro: Aside = {
  mood: "happy",
  text: {
    en: "Enough about him. Go check his work out.",
    fr: "Assez parlé de lui. Allez voir son travail.",
    nl: "Genoeg over hem. Ga snel zijn werk bekijken.",
  },
  page: "work",
  label: { en: "See his work", fr: "Voir son travail", nl: "Bekijk zijn werk" },
};
