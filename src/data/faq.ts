// "Good to know" on the home page (a chat, components/Faq.astro): the questions people ask, answered with Igor's own facts (Dec 2026).
// No prices: everything is discussed after a first contact. Questions are the visitor's voice (FR "vous",
// NL "je" to Igor); answers are Igor's (FR "vous", NL "u" to the visitor). French puts a non-breaking space
// before ? ! : ;
import type { L } from "../i18n";

export const faq: { q: L; a: L }[] = [
  {
    q: { en: "What kind of projects do you work on?", fr: "Sur quels projets travaillez-vous ?", nl: "Aan wat voor projecten werk je?" },
    a: {
      en: "Websites and apps, brands and logos, posters, video, and physical things like installations and prototypes. Often several of them in one project, from the first idea to launch.",
      fr: "Des sites et des applications, des marques et des logos, des affiches, de la vidéo, et des objets physiques comme des installations et des prototypes. Souvent plusieurs dans un même projet, de la première idée au lancement.",
      nl: "Websites en apps, merken en logo's, affiches, video, en fysieke dingen zoals installaties en prototypes. Vaak meerdere tegelijk in één project, van het eerste idee tot de lancering.",
    },
  },
  {
    q: { en: "Do you work with clients outside Belgium?", fr: "Travaillez-vous avec des clients hors de Belgique ?", nl: "Werk je ook met klanten buiten België?" },
    a: {
      en: "Yes. Even if we never meet in person, we can make it work, as long as language isn't a barrier. I speak English, French, Dutch and Portuguese.",
      fr: "Oui. Même si on ne se rencontre jamais en personne, on peut y arriver, tant que la langue n'est pas un obstacle. Je parle anglais, français, néerlandais et portugais.",
      nl: "Ja. Ook als we elkaar nooit in het echt ontmoeten, krijgen we het voor elkaar, zolang taal geen drempel is. Ik spreek Engels, Frans, Nederlands en Portugees.",
    },
  },
  {
    q: { en: "Do you build websites too?", fr: "Créez-vous aussi des sites web ?", nl: "Maak je ook websites?" },
    a: {
      en: "Yes. I design them and code them myself, from the first sketch to the live site, including what helps people find you on Google.",
      fr: "Oui. Je les conçois et je les code moi-même, du premier croquis au site en ligne, y compris ce qui aide les gens à vous trouver sur Google.",
      nl: "Ja. Ik ontwerp en codeer ze zelf, van de eerste schets tot de live site, inclusief wat mensen helpt om u op Google te vinden.",
    },
  },
  {
    q: { en: "How does the process work?", fr: "Comment se passe un projet ?", nl: "Hoe verloopt het proces?" },
    a: {
      en: "Four steps: I listen, I think, I build and I ship. It always starts with a conversation about your idea and what it should do.",
      fr: "Quatre étapes : j'écoute, je réfléchis, je construis et je livre. Tout commence toujours par une conversation sur votre idée et ce qu'elle doit accomplir.",
      nl: "Vier stappen: ik luister, ik denk na, ik bouw en ik lever op. Het begint altijd met een gesprek over uw idee en wat het moet doen.",
    },
  },
  {
    q: { en: "How can we start a project?", fr: "Comment démarrer un projet ?", nl: "Hoe starten we een project?" },
    a: {
      en: "Send a message with the form at the bottom of this page, or by email. A few lines about your idea are enough. I reply within the week.",
      fr: "Envoyez un message avec le formulaire en bas de cette page, ou par e-mail. Quelques lignes sur votre idée suffisent. Je réponds dans la semaine.",
      nl: "Stuur een bericht met het formulier onderaan deze pagina, of per e-mail. Een paar regels over uw idee volstaan. Ik antwoord binnen de week.",
    },
  },
  {
    q: { en: "Are you open to job offers and collaborations?", fr: "Êtes-vous ouvert aux offres d'emploi et aux collaborations ?", nl: "Sta je open voor jobaanbiedingen en samenwerkingen?" },
    a: { en: "Yes! Send me a message.", fr: "Oui ! Envoyez-moi un message.", nl: "Ja! Stuur me een bericht." },
  },
  {
    q: { en: "How much does a project cost, and how long does it take?", fr: "Combien coûte un projet, et combien de temps faut-il ?", nl: "Wat kost een project, en hoe lang duurt het?" },
    a: {
      en: "It depends on the project, so there are no fixed prices here: everything is discussed after a first contact. To give an idea of time, the Number One website took two months, the STAR collection four.",
      fr: "Ça dépend du projet, il n'y a donc pas de prix fixes ici : tout se discute après un premier contact. Pour donner une idée de la durée, le site de Number One a pris deux mois, la collection STAR quatre.",
      nl: "Dat hangt af van het project, dus er staan hier geen vaste prijzen: alles wordt besproken na een eerste contact. Om een idee van de duur te geven: de website van Number One duurde twee maanden, de STAR-collectie vier.",
    },
  },
];
