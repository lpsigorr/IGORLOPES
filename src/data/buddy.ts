// What the buddy says outside the home page (the home page's lines are in story.ts).
// Two kinds: tips about the page you are on (useful), and true things about Igor, told in the "he" form and
// a little exaggerated (fun). Each line has a mood, which the buddy acts out (see scripts/fx/buddy.ts):
// happy, wow, cool, think, laugh, sad, dizzy.
// A line can link to a project (slug), a page (page) or a place on the page (hash).
import type { L } from "../i18n";

export type Mood = "happy" | "wow" | "cool" | "think" | "laugh" | "sad" | "dizzy";
export type BuddyLine = { text: L; mood: Mood; slug?: string; page?: string; hash?: string; label?: L };

// about Igor, said on any page
export const fun: BuddyLine[] = [
  { mood: "cool", text: {
    en: "He answers in French, Dutch, English or Portuguese. Pick one, he won't even blink.",
    fr: "Il répond en français, en néerlandais, en anglais ou en portugais. Choisissez, il ne bronchera pas.",
    nl: "Hij antwoordt in het Nederlands, Frans, Engels of Portugees. Kies maar, hij verpinkt niet.",
  } },
  { mood: "dizzy", text: {
    en: "He boxes three or four times a week. His ideas hit even harder than his jab.",
    fr: "Il boxe trois à quatre fois par semaine. Ses idées frappent encore plus fort que son jab.",
    nl: "Hij bokst drie à vier keer per week. Zijn ideeën komen nog harder aan dan zijn jab.",
  } },
  { mood: "think", text: {
    en: "He writes every idea down. If you have one, he has probably written down three more already.",
    fr: "Il note toutes ses idées. Si vous en avez une, il en a sûrement déjà noté trois de plus.",
    nl: "Hij schrijft al zijn ideeën op. Heb jij er één, dan heeft hij er waarschijnlijk al drie meer genoteerd.",
  } },
  { mood: "sad", text: {
    en: "He once bought a coffee he hates, just because it matched his jacket. Don't tell anyone.",
    fr: "Un jour, il a acheté un café qu'il déteste, juste parce qu'il était assorti à sa veste. Ne le répétez pas.",
    nl: "Hij kocht ooit een koffie die hij vreselijk vindt, gewoon omdat die bij zijn jas paste. Niet verder vertellen.",
  } },
  { mood: "wow", slug: "star", label: { en: "See STAR", fr: "Voir STAR", nl: "Bekijk STAR" }, text: {
    en: "He did an internship in Tokyo and came back with a whole brand: STAR.",
    fr: "Il a fait un stage à Tokyo et il en est revenu avec une marque entière : STAR.",
    nl: "Hij liep stage in Tokio en kwam terug met een volledig merk: STAR.",
  } },
  { mood: "cool", text: {
    en: "His motto: stop barking, start biting. And he means it.",
    fr: "Sa devise : arrêter d'aboyer, commencer à mordre. Et il ne plaisante pas.",
    nl: "Zijn motto: stop met blaffen, begin met bijten. En hij meent het.",
  } },
];

// tips for the page you are on, said first
export const tips: Record<"work" | "case" | "services" | "about" | "contact", BuddyLine[]> = {
  work: [
    { mood: "wow", text: {
      en: "Every card starts frosted and clears in a wave of pixels as it comes into view.",
      fr: "Chaque carte commence givrée et se dévoile dans une vague de pixels quand elle arrive à l'écran.",
      nl: "Elke kaart begint mat en wordt helder in een golf van pixels zodra ze in beeld komt.",
    } },
    { mood: "think", hash: "lab", label: { en: "Go to the Lab", fr: "Aller au Lab", nl: "Naar het Lab" }, text: {
      en: "Further down is the Lab: school projects and experiments. You can drag the rows, or pause them.",
      fr: "Plus bas, il y a le Lab : projets d'école et expériences. Les rangées se font glisser, ou se mettent en pause.",
      nl: "Verderop staat het Lab: schoolprojecten en experimenten. Je kunt de rijen verslepen of pauzeren.",
    } },
    { mood: "laugh", text: {
      en: "Every project ends with the next one. Good luck stopping.",
      fr: "Chaque projet se termine sur le suivant. Bon courage pour vous arrêter.",
      nl: "Elk project eindigt met het volgende. Succes met stoppen.",
    } },
  ],
  case: [
    { mood: "cool", text: {
      en: "Everything on this page was done by one person. Him. I checked.",
      fr: "Tout ce que vous voyez sur cette page, c'est une seule personne. Lui. J'ai vérifié.",
      nl: "Alles op deze pagina is het werk van één persoon. Hij. Ik heb het nagekeken.",
    } },
    { mood: "happy", text: {
      en: "Keep scrolling, the next project is waiting at the bottom.",
      fr: "Continuez à défiler, le projet suivant vous attend en bas.",
      nl: "Blijf scrollen, het volgende project wacht onderaan.",
    } },
    { mood: "wow", page: "contact", label: { en: "Start a project", fr: "Lancer un projet", nl: "Start een project" }, text: {
      en: "Like what you see? He can make one for you.",
      fr: "Ça vous plaît ? Il peut faire la même chose pour vous.",
      nl: "Bevalt het je? Hij maakt er ook één voor jou.",
    } },
  ],
  services: [
    { mood: "think", text: {
      en: "Not sure which one you need? Pick “From concept to launch” and he'll sort out the rest.",
      fr: "Vous hésitez ? Choisissez « Du concept au lancement », il s'occupe du reste.",
      nl: "Twijfel je welke je nodig hebt? Kies ‘Van concept tot lancering’, hij regelt de rest.",
    } },
    { mood: "happy", text: {
      en: "Every “Ask for a quote” button fills in the contact form for you. Less typing, more doing.",
      fr: "Chaque bouton « Demander un devis » remplit le formulaire de contact à votre place. Moins de texte, plus d'action.",
      nl: "Elke knop ‘Offerte aanvragen’ vult het contactformulier al voor je in. Minder typen, meer doen.",
    } },
    { mood: "cool", text: {
      en: "No prices here, on purpose: every project is different, so every quote is too.",
      fr: "Pas de prix ici, et c'est voulu : chaque projet est différent, chaque devis aussi.",
      nl: "Geen prijzen hier, en dat is bewust: elk project is anders, dus elke offerte ook.",
    } },
  ],
  about: [
    { mood: "cool", text: {
      en: "Four languages, one brain. Pick yours at the top of the page.",
      fr: "Quatre langues, un seul cerveau. Choisissez la vôtre en haut de la page.",
      nl: "Vier talen, één brein. Kies de jouwe bovenaan de pagina.",
    } },
    { mood: "laugh", text: {
      en: "That list of tools? He really uses all of them. Sometimes on the same day.",
      fr: "Cette liste d'outils ? Il les utilise vraiment tous. Parfois le même jour.",
      nl: "Die lijst met tools? Hij gebruikt ze echt allemaal. Soms op dezelfde dag.",
    } },
  ],
  contact: [
    { mood: "happy", text: {
      en: "A few lines are enough. You don't need a perfect plan, that's his job.",
      fr: "Quelques lignes suffisent. Pas besoin d'un projet tout ficelé, c'est son travail.",
      nl: "Een paar regels volstaan. Je hebt geen perfect plan nodig, dat is zijn werk.",
    } },
    { mood: "think", text: {
      en: "Rather send an email? The address is right there too.",
      fr: "Vous préférez un e-mail ? L'adresse est juste là aussi.",
      nl: "Liever een e-mail? Het adres staat er ook gewoon bij.",
    } },
  ],
};
