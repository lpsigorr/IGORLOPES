import { DEFAULT_LANG, LANGS, type Lang } from "./config";

/** A piece of text in each language. English is required; French and Dutch fall back to English until translated. */
export type L = { en: string; fr?: string; nl?: string };

export function tx(text: L | string | undefined, lang: Lang): string {
  if (!text) return "";
  if (typeof text === "string") return text;
  return text[lang] ?? text.en;
}

export function isLang(v: string | undefined): v is Lang {
  return !!v && (LANGS as readonly string[]).includes(v);
}

export function langPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

// Interface text. Translations for FR and NL come after the look is picked.
const ui = {
  "skip": { en: "Skip to content", fr: "Aller au contenu", nl: "Naar de inhoud" },
  "nav.work": { en: "Work", fr: "Projets", nl: "Projecten" },
  "nav.lab": { en: "Lab", fr: "Lab", nl: "Lab" },
  "nav.services": { en: "Services", fr: "Services", nl: "Diensten" },
  "nav.about": { en: "About", fr: "À propos", nl: "Over mij" },
  "nav.contact": { en: "Contact", fr: "Contact", nl: "Contact" },
  "nav.home": { en: "Igor Lopes, home", fr: "Igor Lopes, accueil", nl: "Igor Lopes, home" },
  "nav.lang": { en: "Language", fr: "Langue", nl: "Taal" },
  "nav.menu": { en: "Menu", fr: "Menu", nl: "Menu" },

  "meta.home": {
    en: "Igor Lopes Oliveira, product designer and developer in Brussels. Brands, websites and visuals for small businesses, from the first idea to launch.",
    fr: "Igor Lopes Oliveira, designer et développeur produit à Bruxelles. Marques, sites web et visuels pour les petites entreprises, de la première idée au lancement.",
    nl: "Igor Lopes Oliveira, productontwerper en -ontwikkelaar in Brussel. Merken, websites en beelden voor kleine bedrijven, van het eerste idee tot de lancering.",
  },

  "hero.line": {
    en: "Brands, websites and visuals for small businesses. One person, from the first idea to launch.",
    fr: "Des marques, des sites et des visuels pour les petites entreprises. Une seule personne, de la première idée au lancement.",
    nl: "Merken, websites en beelden voor kleine bedrijven. Eén persoon, van het eerste idee tot de lancering.",
  },
  "hero.scroll": { en: "Scroll down", fr: "Faites défiler", nl: "Scroll naar beneden" },
  "hero.keep": { en: "Keep scrolling", fr: "Continuez à défiler", nl: "Blijf scrollen" },
  "hero.langs": {
    en: "Works in French, Dutch, English and Portuguese",
    fr: "Travaille en français, en néerlandais, en anglais et en portugais",
    nl: "Werkt in het Frans, Nederlands, Engels en Portugees",
  },
  "hero.title": { en: "Product Designer & Developer", fr: "Designer & développeur produit", nl: "Productontwerper & -ontwikkelaar" },
  "hero.play": { en: "Spin it. Poke it.", fr: "Faites-le tourner. Touchez-le.", nl: "Draai eraan. Prik erin." },
  "hero.down": { en: "See the work", fr: "Voir les projets", nl: "Bekijk het werk" },
  "loading": { en: "Loading", fr: "Chargement", nl: "Laden" },
  "buddy.see": { en: "See", fr: "Voir", nl: "Bekijk" },
  "buddy.ask": { en: "Talk to the little guy", fr: "Parler au petit personnage", nl: "Praat met het mannetje" },
  "hero.tap1": { en: "Click to meet me", fr: "Cliquez pour me rencontrer", nl: "Klik om mij te ontmoeten" },
  "hero.tap2": { en: "Keep clicking", fr: "Continuez", nl: "Blijf klikken" },
  "hero.tap4": { en: "One more", fr: "Encore une fois", nl: "Nog één keer" },
  "hero.tapAria": { en: "Click to meet me: each click shows something I love, the last one shows me", fr: "Cliquez pour me rencontrer : chaque clic montre une chose que j'aime, le dernier me montre", nl: "Klik om mij te ontmoeten: elke klik toont iets waar ik van hou, de laatste toont mij" },
  // the hero cube turns into the things Igor loves, one per click, each with his reason (from what he said about each)
  "like.0.t": { en: "Green", fr: "Le vert", nl: "Groen" },
  "like.0.r": { en: "My favourite colour, as if it wasn't obvious.", fr: "Ma couleur préférée, comme si ce n'était pas évident.", nl: "Mijn lievelingskleur, alsof dat nog niet duidelijk was." },
  "like.1.t": { en: "Boxing", fr: "La boxe", nl: "Boksen" },
  "like.1.r": { en: "My passion. Over five years of boxing, so I might be missing a few brain cells.", fr: "Ma passion. Plus de cinq ans de boxe, alors il me manque peut-être quelques neurones.", nl: "Mijn passie. Al meer dan vijf jaar boksen, dus misschien mis ik een paar hersencellen." },
  "like.2.t": { en: "Chess", fr: "Les échecs", nl: "Schaken" },
  "like.2.r": { en: "I picked it up recently, and I enjoy it.", fr: "Je m'y suis mis récemment, et ça me plaît.", nl: "Ik ben er onlangs mee begonnen, en ik vind het leuk." },
  "like.3.t": { en: "Art", fr: "L'art", nl: "Kunst" },
  "like.3.r": { en: "I've loved art since I was little, and I was always busy making things that mean something.", fr: "J'aime l'art depuis tout petit, et j'ai toujours été occupé à créer des choses qui ont du sens.", nl: "Ik hou al van kunst sinds ik klein was, en ik was altijd bezig met dingen maken die iets betekenen." },
  "like.4.t": { en: "Travel", fr: "Les voyages", nl: "Reizen" },
  "like.4.r": { en: "I love travelling: discovering new cultures, seeing new places.", fr: "J'adore voyager : découvrir de nouvelles cultures, voir de nouveaux endroits.", nl: "Ik hou van reizen: nieuwe culturen ontdekken, nieuwe plekken zien." },
  "like.5.t": { en: "Food", fr: "La bonne bouffe", nl: "Eten" },
  "like.5.r": { en: "And wherever I go, I eat. Trying the food of every place is half the fun.", fr: "Et partout où je vais, je mange. Goûter la cuisine de chaque endroit, c'est la moitié du plaisir.", nl: "En waar ik ook kom, ik eet. Het eten van elke plek proeven is de helft van de pret." },
  "like.me": { en: "And this is me.", fr: "Et ça, c'est moi.", nl: "En dit ben ik." },
  "hero.skip": { en: "Skip to the work", fr: "Passer aux projets", nl: "Naar het werk" },
  "story.title": { en: "Who I am", fr: "Qui je suis", nl: "Wie ik ben" },
  "work.lead": {
    en: "Brands, websites, products, games and installations. Each one taken from the idea to the finished thing.",
    fr: "Marques, sites web, produits, jeux et installations. Chacun mené de l'idée au résultat final.",
    nl: "Merken, websites, producten, games en installaties. Telkens van idee tot eindresultaat.",
  },
  "services.title": { en: "Services", fr: "Services", nl: "Diensten" },
  "services.lead": {
    en: "Everything is on demand. Tell me what you need and I'll come back to you with a plan and a quote.",
    fr: "Tout se fait sur demande. Dites-moi ce dont vous avez besoin et je vous envoie un plan et un devis.",
    nl: "Alles gebeurt op aanvraag. Vertel me wat u nodig hebt, dan stuur ik u een plan en een offerte.",
  },
  "services.examples": { en: "Examples:", fr: "Exemples :", nl: "Voorbeelden:" },
  "services.ask": { en: "Ask for a quote", fr: "Demander un devis", nl: "Offerte aanvragen" },
  "services.unsure": { en: "Not sure what you need? Write anyway, we'll figure it out together.", fr: "Vous ne savez pas encore ce qu'il vous faut ? Écrivez-moi quand même, on trouvera la solution ensemble.", nl: "Weet u nog niet wat u nodig hebt? Schrijf me toch, dan zoeken we het samen uit." },
  "end.see": { en: "See my work", fr: "Voir mes projets", nl: "Bekijk mijn werk" },
  "feat.open": { en: "See the project", fr: "Voir le projet", nl: "Bekijk het project" },
  "picks.title": { en: "Brands and websites for small businesses.", fr: "Des marques et des sites pour les petites entreprises.", nl: "Merken en websites voor kleine bedrijven." },
  "picks.line": { en: "A few projects, and what came out of them.", fr: "Quelques projets, et ce qu'ils ont donné.", nl: "Een paar projecten, en wat ze opleverden." },
  "picks.all": { en: "See all the work", fr: "Voir tous les projets", nl: "Bekijk al het werk" },
  "sound.title": { en: "Turn the music and sounds on or off", fr: "Activer ou couper la musique et les sons", nl: "Muziek en geluiden aan- of uitzetten" },
  "foot.time": { en: "Brussels time", fr: "Heure de Bruxelles", nl: "Tijd in Brussel" },
  "faq.title": { en: "Good to know", fr: "Bon à savoir", nl: "Goed om te weten" },
  "sound.label": { en: "Sound", fr: "Son", nl: "Geluid" },
  "end.line": { en: "Your idea could be next.", fr: "Votre idée pourrait être la prochaine.", nl: "Uw idee kan de volgende zijn." },
  "foot.email": { en: "Email", fr: "E-mail", nl: "E-mail" },
  "foot.d.identity": { en: "Design and identity", fr: "Design et identité", nl: "Design en identiteit" },
  "foot.d.film": { en: "Video", fr: "Vidéo", nl: "Video" },
  "foot.d.code": { en: "Code and websites", fr: "Code et sites web", nl: "Code en websites" },
  "foot.d.product": { en: "Product and electronics", fr: "Produit et électronique", nl: "Product en elektronica" },
  "foot.d.games": { en: "Games", fr: "Jeux", nl: "Games" },
  "foot.d.installations": { en: "Installations", fr: "Installations", nl: "Installaties" },
  "foot.d.interaction": { en: "Interaction", fr: "Interaction", nl: "Interactie" },
  "foot.d.packaging": { en: "Packaging", fr: "Emballage", nl: "Verpakking" },
  "lab.all": { en: "Open the Lab", fr: "Ouvrir le Lab", nl: "Open het Lab" },
  "lab.drag": { en: "Drag", fr: "Faites glisser", nl: "Sleep" },
  "lab.pause": { en: "Pause", fr: "Pause", nl: "Pauzeren" },
  "lab.play": { en: "Play", fr: "Lecture", nl: "Afspelen" },
  "lab.pauseAria": { en: "the moving rows", fr: "le défilement des rangées", nl: "de bewegende rijen" },
  "me.hint": { en: "Move through him", fr: "Passez à travers", nl: "Beweeg erdoorheen" },
  "city": { en: "Brussels", fr: "Bruxelles", nl: "Brussel" },

  "words": { en: "Direction|Identity|Code|Film|Objects", fr: "Direction|Identité|Code|Film|Objets", nl: "Regie|Identiteit|Code|Film|Objecten" },
  "outro.title": { en: "A studio of one.", fr: "Un studio à une personne.", nl: "Een studio van één." },
  "outro.text": {
    en: "Direction, identity, code, film and objects. One person behind every credit on this site.",
    fr: "Direction, identité, code, film et objets. Une seule personne derrière chaque crédit de ce site.",
    nl: "Regie, identiteit, code, film en objecten. Eén persoon achter elke credit op deze site.",
  },

  "work.title": { en: "Selected work", fr: "Projets sélectionnés", nl: "Geselecteerde projecten" },
  "work.count": { en: "{n} projects", fr: "{n} projets", nl: "{n} projecten" },
  "work.open": { en: "Open", fr: "Ouvrir", nl: "Open" },
  "work.all": { en: "All work", fr: "Tous les projets", nl: "Alle projecten" },

  "lab.title": { en: "Lab", fr: "Lab", nl: "Lab" },
  "lab.lead": {
    en: "School projects and concept projects: brands, objects, video and interaction.",
    fr: "Projets d'école et projets conceptuels : marques, objets, vidéo et interaction.",
    nl: "Schoolprojecten en conceptprojecten: merken, objecten, video en interactie.",
  },
  "lab.visit": { en: "Visit", fr: "Voir", nl: "Bekijk" },
  "context.school": { en: "School project", fr: "Projet d'école", nl: "Schoolproject" },
  "context.case": { en: "Concept project", fr: "Projet conceptuel", nl: "Conceptproject" },
  "lab.channel": { en: "More video work on YouTube", fr: "Plus de vidéos sur YouTube", nl: "Meer videowerk op YouTube" },
  "case.by": { en: "All by", fr: "Entièrement réalisé par", nl: "Volledig gemaakt door" },
  "lab.watch": { en: "Watch", fr: "Regarder", nl: "Bekijken" },

  "about.title": { en: "About", fr: "À propos", nl: "Over mij" },
  "about.short1": {
    en: "Igor Lopes Oliveira, product designer and developer. Born and raised in Brussels.",
    fr: "Igor Lopes Oliveira, designer et développeur produit. Né et grandi à Bruxelles.",
    nl: "Igor Lopes Oliveira, productontwerper en -ontwikkelaar. Geboren en getogen in Brussel.",
  },
  "about.short2": {
    en: "Design, code, video, prototypes and products, from concept to launch, in one pair of hands. Nothing gets lost between the idea and the result.",
    fr: "Design, code, vidéo, prototypes et produits, du concept au lancement, entre les mêmes mains. Rien ne se perd entre l'idée et le résultat.",
    nl: "Design, code, video, prototypes en producten, van concept tot lancering, in één paar handen. Er gaat niets verloren tussen het idee en het resultaat.",
  },
  "about.more": { en: "More about Igor", fr: "En savoir plus sur Igor", nl: "Meer over Igor" },

  "cta.text": {
    en: "Working on something that needs design, code, video or a physical object? Start a project.",
    fr: "Un projet qui demande du design, du code, de la vidéo ou un objet physique ? Lancez un projet.",
    nl: "Werkt u aan iets dat design, code, video of een fysiek object nodig heeft? Start een project.",
  },
  "cta.button": { en: "Start a project", fr: "Lancer un projet", nl: "Start een project" },

  "case.made": { en: "What I did", fr: "Ce que j'ai fait", nl: "Wat ik deed" },
  "case.pics": { en: "In pictures", fr: "En images", nl: "In beeld" },
  "deck.prev": { en: "Previous picture", fr: "Image précédente", nl: "Vorige afbeelding" },
  "deck.next": { en: "Next picture", fr: "Image suivante", nl: "Volgende afbeelding" },
  "deck.hint": { en: "Drag, tap or use the arrows", fr: "Faites glisser, touchez ou utilisez les flèches", nl: "Sleep, tik of gebruik de pijltjes" },
  "buddy.more": { en: "A bit more about {name}:", fr: "Un peu plus sur {name} :", nl: "Iets meer over {name}:" },
  "case.brief": { en: "The brief", fr: "Le brief", nl: "De briefing" },
  "case.credits": { en: "Credits", fr: "Crédits", nl: "Credits" },
  "case.client": { en: "Client", fr: "Client", nl: "Klant" },
  "case.next": { en: "Next project", fr: "Projet suivant", nl: "Volgend project" },
  "case.visit": { en: "Visit the site", fr: "Voir le site", nl: "Bekijk de website" },
  "case.watch": { en: "Watch the film", fr: "Voir le film", nl: "Bekijk de film" },
  "game.play": { en: "Play", fr: "Jouer", nl: "Spelen" },
  "game.full": { en: "Full screen", fr: "Plein écran", nl: "Volledig scherm" },
  "game.tab": { en: "Open in its own tab", fr: "Ouvrir dans un onglet", nl: "Openen in een nieuw tabblad" },
  "game.desktop": { en: "Made for a keyboard: play it on a computer.", fr: "Pensé pour le clavier : à jouer sur ordinateur.", nl: "Gemaakt voor een toetsenbord: speel het op een computer." },

  "contact.title": { en: "Start a project", fr: "Lancer un projet", nl: "Start een project" },
  "contact.or": { en: "Or write directly to", fr: "Ou écrivez directement à", nl: "Of mail rechtstreeks naar" },
  "contact.lead": {
    en: "A few lines are enough. I answer personally, in French, Dutch, English or Portuguese.",
    fr: "Quelques lignes suffisent. Je vous réponds personnellement, en français, en néerlandais, en anglais ou en portugais.",
    nl: "Een paar regels volstaan. Ik antwoord zelf, in het Frans, Nederlands, Engels of Portugees.",
  },
  "f.name": { en: "Your name", fr: "Votre nom", nl: "Uw naam" },
  "f.email": { en: "Email", fr: "E-mail", nl: "E-mail" },
  "f.company": { en: "Studio or company (optional)", fr: "Studio ou entreprise (facultatif)", nl: "Studio of bedrijf (optioneel)" },
  "f.topic": { en: "What is it about?", fr: "De quoi s'agit-il ?", nl: "Waarover gaat het?" },
  "f.topic.design": { en: "Design: logo, branding, posters", fr: "Design : logo, identité de marque, affiches", nl: "Design: logo, branding, affiches" },
  "f.topic.web": { en: "Development: website or app", fr: "Développement : site web ou application", nl: "Ontwikkeling: website of app" },
  "f.topic.film": { en: "Video", fr: "Vidéo", nl: "Video" },
  "f.topic.objects": { en: "Physical installations and products", fr: "Installations et produits physiques", nl: "Fysieke installaties en producten" },
  "f.topic.full": { en: "The whole project, from concept to launch", fr: "Tout le projet, du concept au lancement", nl: "Het hele project, van concept tot lancering" },
  "f.topic.unsure": { en: "Not sure yet", fr: "Je ne sais pas encore", nl: "Weet ik nog niet" },
  "f.message": { en: "Your project", fr: "Votre projet", nl: "Uw project" },
  "f.send": { en: "Send", fr: "Envoyer", nl: "Versturen" },
  "f.privacy": {
    en: "Your details are only used to answer you.",
    fr: "Vos informations servent uniquement à vous répondre.",
    nl: "Uw gegevens worden alleen gebruikt om u te antwoorden.",
  },
  "status.sending": { en: "Sending...", fr: "Envoi en cours...", nl: "Bezig met verzenden..." },
  "status.ok": { en: "Thank you. I'll get back to you soon.", fr: "Merci ! Je vous réponds très vite.", nl: "Bedankt. Ik antwoord u zo snel mogelijk." },
  "status.error": {
    en: "The message did not go through. Please try again in a moment.",
    fr: "Le message n'est pas parti. Réessayez dans un instant.",
    nl: "Het bericht is niet verzonden. Probeer het zo meteen opnieuw.",
  },
  "status.notready": { en: "The form is not connected yet.", fr: "Le formulaire n'est pas encore connecté.", nl: "Het formulier is nog niet gekoppeld." },

  "footer.where": { en: "Igor Lopes Oliveira, Brussels", fr: "Igor Lopes Oliveira, Bruxelles", nl: "Igor Lopes Oliveira, Brussel" },
  "footer.top": { en: "Back to top", fr: "Haut de page", nl: "Naar boven" },
  "notfound.title": { en: "Nothing here.", fr: "Rien ici.", nl: "Hier is niets." },
  "notfound.back": { en: "Back home", fr: "Retour à l'accueil", nl: "Terug naar home" },

  // the one page: the work carousel, the services, About, Good to know and the games window (Jan 2027)
  "work.hint": { en: "Drag, swipe or use the arrows. Click the middle one to open it.", fr: "Faites glisser ou utilisez les flèches. Cliquez sur celui du milieu pour l'ouvrir.", nl: "Sleep, swipe of gebruik de pijltjes. Klik op de middelste om hem te openen." },
  "work.keys": { en: "Left and right arrow keys move through the projects, Enter opens the one in the middle, Escape closes it.", fr: "Les flèches gauche et droite font défiler les projets, Entrée ouvre celui du milieu, Échap le referme.", nl: "Met de pijltjes links en rechts blader je door de projecten, Enter opent de middelste, Escape sluit hem." },
  "work.role": { en: "carousel", fr: "carrousel", nl: "carrousel" },
  "work.drag": { en: "Drag", fr: "Glissez", nl: "Sleep" },
  "work.prev": { en: "Previous project", fr: "Projet précédent", nl: "Vorig project" },
  "work.next": { en: "Next project", fr: "Projet suivant", nl: "Volgend project" },
  "work.close": { en: "Close", fr: "Fermer", nl: "Sluiten" },
  "work.did": { en: "What I did", fr: "Ce que j'ai fait", nl: "Wat ik deed" },
  "work.play": { en: "Play it", fr: "Y jouer", nl: "Spelen" },
  "work.watch": { en: "Watch it", fr: "Regarder", nl: "Bekijken" },
  "work.visit": { en: "Visit it", fr: "Voir le site", nl: "Bekijk het" },
  "work.kind.client": { en: "Client", fr: "Client", nl: "Klant" },
  "work.kind.school": { en: "School", fr: "École", nl: "School" },
  "work.kind.own": { en: "Own project", fr: "Projet perso", nl: "Eigen project" },
  "about.hint": { en: "Move around me. Click to scatter me.", fr: "Tournez autour de moi. Cliquez pour m'éparpiller.", nl: "Beweeg rond mij. Klik om me te verspreiden." },
  "about.poke": { en: "Scatter Igor's head into points", fr: "Éparpiller la tête d'Igor en points", nl: "Igors hoofd in puntjes uiteen laten spatten" },
  "about.click": { en: "Click", fr: "Cliquez", nl: "Klik" },
  "faq.lead": { en: "The things people ask me. Pick one.", fr: "Ce qu'on me demande souvent. Choisissez une question.", nl: "Wat mensen me vaak vragen. Kies er een." },
  "faq.pick": { en: "Questions you can ask", fr: "Les questions à poser", nl: "Vragen die u kunt stellen" },
  "faq.online": { en: "Usually answers within the week", fr: "Répond en général dans la semaine", nl: "Antwoordt meestal binnen de week" },
  "faq.typing": { en: "typing...", fr: "écrit...", nl: "typt..." },
  "faq.done": { en: "That's all I usually get asked. Anything else? Write to me just below.", fr: "C'est tout ce qu'on me demande d'habitude. Autre chose ? Écrivez-moi juste en dessous.", nl: "Dat is alles wat ik meestal gevraagd word. Nog iets anders? Schrijf me hieronder." },
  "faq.chess.q": { en: "Fancy a game of chess?", fr: "Une partie d'échecs ?", nl: "Zin in een partijtje schaak?" },
  "faq.chess.a": { en: "Only if you feel like it: there's a beginner level and a hint button.", fr: "Seulement si ça vous tente : il y a un niveau débutant et un bouton d'indice.", nl: "Alleen als u zin hebt: er is een beginnersniveau en een hintknop." },
  "faq.chess.play": { en: "Play chess", fr: "Jouer aux échecs", nl: "Schaak spelen" },
  "play.title": { en: "Chess", fr: "Échecs", nl: "Schaken" },
  "play.stop": { en: "Stop playing", fr: "Arrêter la partie", nl: "Stoppen met spelen" },
  "play.win.t": { en: "Checkmate. You won!", fr: "Échec et mat. Vous avez gagné !", nl: "Schaakmat. U hebt gewonnen!" },
  "play.win.r": { en: "Well played, congratulations.", fr: "Bien joué, félicitations.", nl: "Goed gespeeld, proficiat." },
  "play.win.ok": { en: "Thanks", fr: "Merci", nl: "Bedankt" },
  "about.k.disciplines": { en: "Disciplines", fr: "Disciplines", nl: "Disciplines" },
  "about.v.disciplines": {
    en: "Creative direction, brand identity, graphic design, UX/UI design, web development, product design, video, physical prototyping",
    fr: "Direction créative, identité de marque, design graphique, design UX/UI, développement web, design produit, vidéo, prototypage physique",
    nl: "Creatieve regie, merkidentiteit, grafisch ontwerp, UX/UI-design, webontwikkeling, productontwerp, video, fysieke prototyping",
  },
  "about.k.tools": { en: "Tools", fr: "Outils", nl: "Tools" },
  "about.k.languages": { en: "Languages", fr: "Langues", nl: "Talen" },
  "about.v.languages": {
    en: "Portuguese, French, Dutch, English.",
    fr: "Portugais, français, néerlandais, anglais.",
    nl: "Portugees, Frans, Nederlands, Engels.",
  },
  "about.k.education": { en: "Education", fr: "Formation", nl: "Opleiding" },
  "about.v.education": {
    en: "Multimedia and Creative Technology, Erasmushogeschool Brussel",
    fr: "Multimedia and Creative Technology, Erasmushogeschool Brussel",
    nl: "Multimedia and Creative Technology, Erasmushogeschool Brussel",
  },
  "about.k.based": { en: "Based in", fr: "Basé à", nl: "Gevestigd in" },
  "about.v.based": { en: "Brussels, Belgium", fr: "Bruxelles, Belgique", nl: "Brussel, België" },
} satisfies Record<string, L>;

export type UIKey = keyof typeof ui;

export function t(lang: Lang, key: UIKey, vars?: Record<string, string | number>): string {
  let s = tx(ui[key], lang);
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace("{" + k + "}", String(v));
  return s;
}

export const LANG_NAMES: Record<Lang, string> = { en: "EN", fr: "FR", nl: "NL" };
export { DEFAULT_LANG };
