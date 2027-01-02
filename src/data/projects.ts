// Every project on the site lives here. To add one: copy an entry, change the text, drop the images in public/media/<slug>/.
// Only facts Igor gave. Each text is { en, fr, nl }; a missing language falls back to English.
import type { L } from "../i18n";

export type Img = { src: string; alt: L }; // sizes come from src/data/media.json
export type Screen = Img & { frame: "browser" | "phone"; url?: string };
export type Video = { src: string; poster: string; w: number; h: number; label: L };

export type Block =
  | { type: "lead"; line: L; text?: L }
  | { type: "images"; layout: "two" | "three" | "four" | "wide" | "tall-pair" | "flats" | "screens"; items: Img[]; caption?: L; paper?: boolean }
  | { type: "screens"; layout: "one" | "two" | "three" | "pair"; items: Screen[]; caption?: L }
  | { type: "films"; items: Video[]; caption?: L }
  | { type: "youtube"; id: string; title: L; ar?: number; caption?: L } // a YouTube video played on the page
  | { type: "game"; src: string; poster: Img; ar?: number; controls?: L; caption?: L } // a web game, loaded only when the visitor presses Play
  | { type: "colors"; items: { name: L; hex: string }[] }
  | { type: "specimen"; text: string; font: "star"; color?: string }
  | { type: "quote"; text: string }
  | { type: "label"; text: L }
  | { type: "points"; items: { title: L; text: L }[] }
  | { type: "stats"; items: { num: L | string; label: L }[]; note?: L };

export type Project = {
  slug: string;
  name: string;
  kind: "case" | "lab";
  where: L; // one line: what it is
  roles: L; // short list for the index
  result?: L; // one real result, shown on the cards (only a fact Igor gave)
  cover?: Img; // image for lists and previews (none = a typographic tile)
  coverX?: number; // where to keep the cover when a card crops its sides: 0 left, .5 centre (default), 1 right
  coverY?: number; // and when it crops top and bottom: 0 top (default), 1 bottom
  heroWhole?: boolean; // the opening picture is never cropped to fill the screen (boards with text on them)
  coverBg?: string; // the cover's own background colour: it is shown whole on it, in the lab grid and at the top of its page
  preview?: { video?: string; image?: string; stat?: { num: string; label: L } };
  // Case study page
  hero?: { video?: string; poster?: string; image?: Img; nameFont?: "star" };
  tag?: L;
  place?: L;
  year?: string;
  credits?: { role: L; name?: string }[]; // name defaults to Igor
  client?: L;
  links?: { label: L; href: string }[];
  blocks?: Block[];
  end?: L;
  footnote?: L;
  // Lab entries
  link?: { label: "visit" | "watch"; href: string };
  context?: "school" | "case"; // a school project, or a self-initiated case study
  hidden?: boolean; // kept in the code, not shown on the site
};

const IGOR = "Igor Lopes Oliveira";
export const CREDIT_NAME = IGOR;

const i = (src: string, alt: L): Img => ({ src, alt });
const web = (src: string, alt: L, url: string): Screen => ({ src, alt, frame: "browser", url });
const phone = (src: string, alt: L): Screen => ({ src, alt, frame: "phone" });

const BRUSSELS: L = { en: "Brussels", fr: "Bruxelles", nl: "Brussel" };

export const projects: Project[] = [
  {
    slug: "star",
    result: { en: "From the first sketch to the campaign in four months.", fr: "Du premier croquis à la campagne en quatre mois.", nl: "Van de eerste schets tot de campagne in vier maanden." },
    name: "STAR",
    kind: "case",
    where: { en: "Streetwear collection for Soudesune, a YF Agency label.", fr: "Collection streetwear pour Soudesune, un label de YF Agency.", nl: "Streetwearcollectie voor Soudesune, een label van YF Agency." },
    roles: { en: "Direction, identity, typeface, film", fr: "Direction, identité, typographie, film", nl: "Regie, identiteit, lettertype, film" },
    cover: i("star/cover.webp", { en: "The STAR sketchbook held open in front of the face", fr: "Le carnet STAR tenu ouvert devant le visage", nl: "Het STAR-schetsboek open voor het gezicht" }),
    preview: { image: "star/cover.webp" },
    hero: { video: "star/loop.mp4", poster: "star/loop-poster.webp", nameFont: "star" },
    tag: { en: "Creative direction, identity and film", fr: "Direction créative, identité et film", nl: "Creatieve regie, identiteit en film" },
    year: "2025",
    place: { en: "Tokyo", fr: "Tokyo", nl: "Tokio" },
    client: { en: "For Soudesune, a YF Agency label", fr: "Pour Soudesune, un label de YF Agency", nl: "Voor Soudesune, een label van YF Agency" },
    credits: [
      { role: { en: "Creative direction", fr: "Direction créative", nl: "Creatieve regie" } },
      { role: { en: "Identity and logos", fr: "Identité et logos", nl: "Identiteit en logo's" } },
      { role: { en: "Typeface", fr: "Police de caractères", nl: "Lettertype" } },
      { role: { en: "Collection design", fr: "Design de la collection", nl: "Ontwerp van de collectie" } },
      { role: { en: "2D and 3D mockups", fr: "Mockups 2D et 3D", nl: "2D- en 3D-mockups" } },
      { role: { en: "Brand film", fr: "Film de marque", nl: "Merkfilm" } },
      { role: { en: "Photography, Tokyo", fr: "Photographie, Tokyo", nl: "Fotografie, Tokio" } },
      { role: { en: "Campaign visuals, AI-directed", fr: "Visuels de campagne, dirigés avec l'IA", nl: "Campagnebeelden, geregisseerd met AI" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "A streetwear collection born in a sketchbook, in Tokyo.", fr: "Une collection streetwear née dans un carnet, à Tokyo.", nl: "Een streetwearcollectie die begon in een schetsboek, in Tokio." },
        text: { en: "A doctrine, a hand-drawn typeface, a collection and a film, for those who move forward their own way.", fr: "Une doctrine, une police faite main, une collection et un film, pour celles et ceux qui avancent à leur façon.", nl: "Een doctrine, een handgetekend lettertype, een collectie en een film, voor wie op zijn eigen manier vooruitgaat." } },
      { type: "points", items: [
        { title: { en: "The brief", fr: "La demande", nl: "De vraag" }, text: { en: "YF Agency wanted a new collection for Soudesune, its streetwear label. They had seen my sketchbook and wanted those drawings on clothes.", fr: "YF Agency voulait une nouvelle collection pour Soudesune, son label streetwear. L'agence avait vu mon carnet de croquis et voulait ces dessins sur des vêtements.", nl: "YF Agency wilde een nieuwe collectie voor Soudesune, zijn streetwearlabel. Het bureau had mijn schetsboek gezien en wilde die tekeningen op kleding." } },
        { title: { en: "What I made", fr: "Ce que j'ai fait", nl: "Wat ik maakte" }, text: { en: "The creative direction, a hand-drawn typeface, the logos, the collection in 2D and 3D, a brand film and the campaign visuals.", fr: "La direction créative, une police dessinée à la main, les logos, la collection en 2D et en 3D, un film de marque et les visuels de campagne.", nl: "De creatieve regie, een handgetekend lettertype, de logo's, de collectie in 2D en 3D, een merkfilm en de campagnebeelden." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "A complete collection, from the first sketch to the campaign, in four months.", fr: "Une collection complète, du premier croquis à la campagne, en quatre mois.", nl: "Een volledige collectie, van de eerste schets tot de campagne, in vier maanden." } },
      ] },
      { type: "quote", text: "STAR isn't just clothing, it's direction. A symbol for those building in silence and shining on purpose." },
      { type: "specimen", text: "A STAR IS BORN IN TOKYO", font: "star", color: "#DE1F26" },
      { type: "colors", items: [
        { name: { en: "Black", fr: "Noir", nl: "Zwart" }, hex: "#1A1B1B" },
        { name: { en: "Red", fr: "Rouge", nl: "Rood" }, hex: "#DE1F26" },
        { name: { en: "White", fr: "Blanc", nl: "Wit" }, hex: "#F1F2F2" },
      ] },
      { type: "images", layout: "three", paper: true, items: [
        i("star/alphabet.webp", { en: "The STAR alphabet, A to Z and 0 to 9", fr: "L'alphabet STAR, de A à Z et de 0 à 9", nl: "Het STAR-alfabet, van A tot Z en van 0 tot 9" }),
        i("star/assets.webp", { en: "STAR logos and symbols", fr: "Logos et symboles de STAR", nl: "Logo's en symbolen van STAR" }),
        i("star/poster.webp", { en: "STAR poster: the star with teeth in an explosion of red and black stars", fr: "Affiche STAR : l'étoile avec des dents au centre d'une explosion d'étoiles rouges et noires", nl: "STAR-affiche: de ster met tanden in het midden van een explosie van rode en zwarte sterren" }),
      ], caption: { en: "The identity: a hand-drawn alphabet turned into a typeface, symbols and three colours.", fr: "L'identité : un alphabet dessiné à la main devenu police, des symboles et trois couleurs.", nl: "De identiteit: een handgetekend alfabet dat een lettertype werd, symbolen en drie kleuren." } },
      { type: "images", layout: "flats", items: [
        i("star/flat-jersey-black-red-front.webp", { en: "Black and red shirt, front", fr: "Maillot noir et rouge, devant", nl: "Zwart-rood shirt, voorkant" }),
        i("star/flat-jersey-black-red-back.webp", { en: "Black and red shirt, back", fr: "Maillot noir et rouge, dos", nl: "Zwart-rood shirt, achterkant" }),
        i("star/flat-jersey-red-white-front.webp", { en: "Red and white shirt", fr: "Maillot rouge et blanc", nl: "Rood-wit shirt" }),
        i("star/flat-layered-tee-back.webp", { en: "Layered tee, back", fr: "T-shirt superposé, dos", nl: "Gelaagd T-shirt, achterkant" }),
        i("star/flat-layered-tee-front.webp", { en: "Layered tee, front", fr: "T-shirt superposé, devant", nl: "Gelaagd T-shirt, voorkant" }),
        i("star/flat-tee-a-star-is-born.webp", { en: "A Star Is Born In Tokyo tee", fr: "T-shirt A Star Is Born In Tokyo", nl: "T-shirt A Star Is Born In Tokyo" }),
        i("star/flat-tee-tokyo-tower.webp", { en: "Tokyo Tower tee", fr: "T-shirt Tokyo Tower", nl: "T-shirt Tokyo Tower" }),
        i("star/flat-tee-hand.webp", { en: "Hand and star tee", fr: "T-shirt main et étoile", nl: "T-shirt hand en ster" }),
        i("star/flat-tee-star-drip.webp", { en: "STAR tee", fr: "T-shirt STAR", nl: "T-shirt STAR" }),
        i("star/flat-tee-poster-black.webp", { en: "Poster tee", fr: "T-shirt affiche", nl: "T-shirt affiche" }),
        i("star/flat-hoodie-jeans-a-star-is-born.webp", { en: "Hoodie and jeans", fr: "Hoodie et jean", nl: "Hoodie en jeans" }),
        i("star/flat-beanie-red-star.webp", { en: "Star beanie", fr: "Bonnet étoile", nl: "Muts met ster" }),
        i("star/flat-tote.webp", { en: "Tote bag", fr: "Tote bag", nl: "Tote bag" }),
        i("star/flat-belt-buckle-red-star.webp", { en: "STAR belt", fr: "Ceinture STAR", nl: "STAR-riem" }),
      ], caption: { en: "The collection: jerseys, tees, hoodie, jeans, beanie, belt and tote bag.", fr: "La collection : maillots, t-shirts, hoodie, jean, bonnet, ceinture et tote bag.", nl: "De collectie: shirts, T-shirts, hoodie, jeans, muts, riem en tote bag." } },
      { type: "images", layout: "four", items: [
        i("star/tokyo-night.webp", { en: "Tokyo at night, seen from Tokyo Tower", fr: "Tokyo la nuit, vu depuis la tour de Tokyo", nl: "Tokio 's nachts, gezien vanaf de Tokyo Tower" }),
        i("star/tokyo-tower.webp", { en: "Tokyo Tower lit up at night", fr: "La tour de Tokyo illuminée la nuit", nl: "De verlichte Tokyo Tower 's nachts" }),
        i("star/tokyo-shinjuku.webp", { en: "Shinjuku buildings seen from above", fr: "Immeubles de Shinjuku vus d'en haut", nl: "Gebouwen in Shinjuku van bovenaf" }),
        i("star/tokyo-vending.webp", { en: "In front of vending machines at night", fr: "Devant des distributeurs automatiques, la nuit", nl: "Voor drankautomaten, 's nachts" }),
      ], caption: { en: "Tokyo, on foot. My photos, 2025.", fr: "Tokyo, à pied. Mes photos, 2025.", nl: "Tokio, te voet. Mijn foto's, 2025." } },
      { type: "films", items: [
        { src: "star/film.mp4", poster: "star/film-poster.webp", w: 1280, h: 720, label: { en: "Brand film, 16:9", fr: "Film de marque, 16:9", nl: "Merkfilm, 16:9" } },
        { src: "star/social.mp4", poster: "star/social-poster.webp", w: 720, h: 1280, label: { en: "Social cut, 9:16", fr: "Version réseaux, 9:16", nl: "Versie voor sociale media, 9:16" } },
      ], caption: { en: "The brand film, and its cut for social media.", fr: "Le film de marque, et sa version pour les réseaux.", nl: "De merkfilm, en de versie voor sociale media." } },
      { type: "label", text: { en: "Campaign visualised with AI, from the original designs.", fr: "Campagne visualisée avec l'IA, à partir des designs originaux.", nl: "Campagne gevisualiseerd met AI, op basis van de originele ontwerpen." } },
      { type: "images", layout: "wide", items: [ i("star/city-shibuya.webp", { en: "STAR screen at the Shibuya crossing at night", fr: "Écran STAR au carrefour de Shibuya, la nuit", nl: "STAR-scherm aan het kruispunt van Shibuya, 's nachts" }) ] },
      { type: "images", layout: "tall-pair", items: [
        i("star/city-beach.webp", { en: "A girl in the hand and star tee, a guy seen from the back in the STAR hoodie and jeans, by the sea", fr: "Une fille en t-shirt main et étoile, un garçon de dos en hoodie et jean STAR, devant la mer", nl: "Een meisje in het T-shirt met hand en ster, een jongen op de rug in STAR-hoodie en -jeans, voor de zee" }),
        i("star/city-studio.webp", { en: "A guy in a black puffer jacket, red tee and STAR star beanie", fr: "Un garçon en doudoune noire, t-shirt rouge et bonnet étoile STAR", nl: "Een jongen in een zwarte donsjas, rood T-shirt en STAR-muts met ster" }),
      ] },
      { type: "images", layout: "two", items: [
        i("star/city-cage.webp", { en: "Four guys in a mesh cage, in STAR tees and beanie", fr: "Quatre garçons dans une cage grillagée, en t-shirts et bonnet STAR", nl: "Vier jongens in een kooi van gaas, in STAR-T-shirts en -muts" }),
        i("star/city-belt.webp", { en: "STAR belt on jeans, close up", fr: "Ceinture STAR sur un jean, en gros plan", nl: "STAR-riem op een jeans, van dichtbij" }),
      ] },
      { type: "images", layout: "wide", items: [ i("star/city-crossing.webp", { en: "The Shibuya crossing from above, with STAR on the big screen", fr: "Le carrefour de Shibuya vu d'en haut, avec STAR sur le grand écran", nl: "Het kruispunt van Shibuya van bovenaf, met STAR op het grote scherm" }) ] },
    ],
    end: { en: "From a sketchbook to a full collection.", fr: "D'un carnet à une collection complète.", nl: "Van een schetsboek naar een volledige collectie." },
    footnote: { en: "Published with the agreement of YF Agency. Base photos for the campaign: Unsplash, including Timo Volz and Louie Nicolo Nimor.", fr: "Publié avec l'accord de YF Agency. Photos de base de la campagne : Unsplash, dont Timo Volz et Louie Nicolo Nimor.", nl: "Gepubliceerd met akkoord van YF Agency. Basisfoto's van de campagne: Unsplash, onder meer Timo Volz en Louie Nicolo Nimor." },
  },
  {
    slug: "sparx",
    result: { en: "A working prototype that logs every hit by zone.", fr: "Un prototype qui fonctionne et enregistre chaque coup par zone.", nl: "Een werkend prototype dat elke stoot per zone registreert." },
    name: "SPARX",
    kind: "case",
    where: { en: "Smart punching bag. Final-year project.", fr: "Sac de frappe intelligent. Projet de fin d'études.", nl: "Slimme bokszak. Afstudeerproject." },
    roles: { en: "Product, electronics, app, identity", fr: "Produit, électronique, application, identité", nl: "Product, elektronica, app, identiteit" },
    coverX: 0, // keep the SPARX letters on the wall
    cover: i("sparx/gym.webp", { en: "The SPARX bag in the corner of a boxing ring", fr: "Le sac SPARX dans le coin d'un ring de boxe", nl: "De SPARX-zak in de hoek van een boksring" }),
    preview: { image: "sparx/gym.webp" },
    hero: { image: i("sparx/gym.webp", { en: "The SPARX bag in the corner of a boxing ring, the name SPARX painted on the wall", fr: "Le sac SPARX dans le coin d'un ring de boxe, le nom SPARX peint sur le mur", nl: "De SPARX-zak in de hoek van een boksring, de naam SPARX op de muur" }) },
    tag: { en: "Product, app and identity", fr: "Produit, application et identité", nl: "Product, app en identiteit" },
    year: "2025",
    place: BRUSSELS,
    client: { en: "Final-year project, Erasmushogeschool Brussel", fr: "Projet de fin d'études, Erasmushogeschool Brussel", nl: "Afstudeerproject, Erasmushogeschool Brussel" },
    credits: [
      { role: { en: "Product concept", fr: "Concept produit", nl: "Productconcept" } },
      { role: { en: "Electronics: pressure sensors and ESP32", fr: "Électronique : capteurs de pression et ESP32", nl: "Elektronica: druksensoren en ESP32" } },
      { role: { en: "App: Node.js and React, runs locally", fr: "Application : Node.js et React, en local", nl: "App: Node.js en React, lokaal" } },
      { role: { en: "Interface", fr: "Interface", nl: "Interface" } },
      { role: { en: "Identity", fr: "Identité", nl: "Identiteit" } },
      { role: { en: "Magazine", fr: "Magazine", nl: "Magazine" } },
    ],
    links: [ { label: { en: "Watch the demo", fr: "Voir la démo", nl: "Bekijk de demo" }, href: "https://www.youtube.com/watch?v=4uoWzG7pNQU" } ],
    blocks: [
      { type: "lead",
        line: { en: "The training partner hidden in a punching bag.", fr: "Le partenaire d'entraînement caché dans un sac de frappe.", nl: "De trainingspartner verstopt in een bokszak." },
        text: { en: "Born during lockdown, when Igor trained alone with no way to know if his punches landed. A sensor sleeve, an app and a brand, built as a real product.", fr: "Né pendant le confinement, quand Igor s'entraînait seul sans savoir si ses coups touchaient. Une housse à capteurs, une application et une marque, pensées comme un vrai produit.", nl: "Ontstaan tijdens de lockdown, toen Igor alleen trainde zonder te weten of zijn slagen raak waren. Een hoes met sensoren, een app en een merk, bedacht als een echt product." } },
      { type: "points", items: [
        { title: { en: "The brief", fr: "La demande", nl: "De vraag" }, text: { en: "Final-year project: find a problem worth solving in your own field. For me that was boxing, and the lockdown months I spent training alone, with no coach to say if a punch landed.", fr: "Projet de fin d'études : trouver un problème qui vaut la peine d'être résolu dans son propre domaine. Pour moi, c'était la boxe, et les mois de confinement à m'entraîner seul, sans coach pour dire si un coup portait.", nl: "Afstudeerproject: zoek een probleem in je eigen vakgebied dat het oplossen waard is. Voor mij was dat boksen, en de lockdownmaanden waarin ik alleen trainde, zonder coach die zei of een stoot raak was." } },
        { title: { en: "What I made", fr: "Ce que j'ai fait", nl: "Wat ik maakte" }, text: { en: "A sensor sleeve for any punching bag, the electronics inside it, the app that reads every punch, and the brand around it.", fr: "Une housse à capteurs pour n'importe quel sac de frappe, l'électronique à l'intérieur, l'app qui lit chaque coup, et la marque autour.", nl: "Een sensorhoes voor elke bokszak, de elektronica erin, de app die elke stoot leest, en het merk eromheen." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "A working first prototype that logs every hit by zone, tested on a real bag.", fr: "Un premier prototype qui fonctionne et enregistre chaque coup par zone, testé sur un vrai sac.", nl: "Een werkend eerste prototype dat elke stoot per zone registreert, getest op een echte bokszak." } },
      ] },
      { type: "images", layout: "wide", items: [ i("sparx/product.webp", { en: "The black SPARX sleeve with red zones, its strap and its box", fr: "La housse SPARX noire à zones rouges, avec sa sangle et son boîtier", nl: "De zwarte SPARX-hoes met rode zones, met riem en kastje" }) ] },
      { type: "points", items: [
        { title: { en: "See where you hit", fr: "Voir où l'on frappe", nl: "Zien waar je slaat" }, text: { en: "Every punch is logged on the zone it lands on.", fr: "Chaque coup est enregistré sur la zone touchée.", nl: "Elke slag wordt geregistreerd op de zone die je raakt." } },
        { title: { en: "Live count", fr: "Le compte en direct", nl: "Live tellen" }, text: { en: "Punches and pace show up while you train.", fr: "Coups et rythme s'affichent pendant l'effort.", nl: "Slagen en tempo verschijnen terwijl je traint." } },
        { title: { en: "Rounds that run themselves", fr: "Des rounds qui se gèrent seuls", nl: "Rondes die zichzelf regelen" }, text: { en: "Timer and sound cues, your eyes stay on the bag.", fr: "Minuteur et signaux sonores, les yeux restent sur le sac.", nl: "Timer en geluidssignalen, je ogen blijven op de zak." } },
        { title: { en: "No subscription", fr: "Sans abonnement", nl: "Zonder abonnement" }, text: { en: "Everything runs locally, on the phone.", fr: "Tout fonctionne en local, sur le téléphone.", nl: "Alles werkt lokaal, op de telefoon." } },
      ] },
      { type: "images", layout: "screens", items: [
        i("sparx/app-welcome.webp", { en: "App: welcome screen", fr: "Application : écran d'accueil", nl: "App: welkomstscherm" }),
        i("sparx/app-menu.webp", { en: "App: menu with free fight, mini-games and tutorial", fr: "Application : menu avec combat libre, mini-jeux et tutoriel", nl: "App: menu met vrij gevecht, minigames en tutorial" }),
        i("sparx/app-reflex.webp", { en: "App: reflex game asking for an uppercut", fr: "Application : jeu de réflexes qui demande un uppercut", nl: "App: reflexspel dat om een uppercut vraagt" }),
        i("sparx/app-scores.webp", { en: "App: fight scores", fr: "Application : scores du combat", nl: "App: scores van het gevecht" }),
      ], caption: { en: "The app: black and white, big words, readable mid-round.", fr: "L'application : noir et blanc, de gros mots, lisible en plein round.", nl: "De app: zwart-wit, grote woorden, leesbaar midden in een ronde." } },
      { type: "images", layout: "wide", items: [ i("sparx/mark-wordmark.webp", { en: "The SPARX logo", fr: "Le logo SPARX", nl: "Het SPARX-logo" }) ] },
      { type: "colors", items: [
        { name: { en: "Red", fr: "Rouge", nl: "Rood" }, hex: "#ED1C23" },
        { name: { en: "Black", fr: "Noir", nl: "Zwart" }, hex: "#1A1A1A" },
        { name: { en: "Cream", fr: "Crème", nl: "Crème" }, hex: "#FAFAF0" },
      ] },
      { type: "images", layout: "three", items: [
        i("sparx/mag-cover.webp", { en: "Cover of the SPARX magazine", fr: "Couverture du magazine SPARX", nl: "Cover van het SPARX-magazine" }),
        i("sparx/mag-features.webp", { en: "Magazine page: the audience and the features", fr: "Page du magazine : le public et les fonctions", nl: "Pagina uit het magazine: het publiek en de functies" }),
        i("sparx/mag-boxing.webp", { en: "Magazine page: We love boxing", fr: "Page du magazine : We love boxing", nl: "Pagina uit het magazine: We love boxing" }),
      ], caption: { en: "The brand: a name that hits, a boxer, three colours and a 40-page magazine.", fr: "La marque : un nom qui claque, un boxeur, trois couleurs et un magazine de 40 pages.", nl: "Het merk: een naam die knalt, een bokser, drie kleuren en een magazine van 40 pagina's." } },
    ],
    end: { en: "A working prototype, tested in the ring.", fr: "Un prototype qui fonctionne, testé sur le ring.", nl: "Een werkend prototype, getest in de ring." },
  },
  {
    slug: "number-one",
    coverX: 0, // keep the headline on the left of the site when a card crops the sides
    result: { en: "Fully built and working in two months.", fr: "Complet et fonctionnel en deux mois.", nl: "Volledig gebouwd en werkend in twee maanden." },
    name: "Number One",
    kind: "case",
    where: { en: "Express delivery brand of the FB Logistics group.", fr: "Marque de livraison express du groupe FB Logistics.", nl: "Expresleveringsmerk van de FB Logistics-groep." },
    roles: { en: "Website, quote calculator, fleet photography", fr: "Site web, calculateur de devis, photos de la flotte", nl: "Website, offertecalculator, foto's van de vloot" },
    cover: i("numberone/site-home.webp", { en: "Number One website, home page", fr: "Site Number One, page d'accueil", nl: "Website van Number One, homepage" }),
    preview: { image: "numberone/site-home.webp" },
    hero: { image: i("numberone/numberone-1.webp", { en: "FB Logistics trucks at the loading docks", fr: "Camions FB Logistics aux quais de chargement", nl: "Vrachtwagens van FB Logistics aan de laadkaaien" }) },
    tag: { en: "Website, tools and photography", fr: "Site web, outils et photographie", nl: "Website, tools en fotografie" },
    year: "2026",
    place: { en: "Machelen", fr: "Machelen", nl: "Machelen" },
    client: { en: "In-house at the FB Logistics group", fr: "En interne au sein du groupe FB Logistics", nl: "Intern bij de FB Logistics-groep" },
    credits: [
      { role: { en: "Website, FR, NL and EN", fr: "Site web, FR, NL et EN", nl: "Website, FR, NL en EN" } },
      { role: { en: "Quote calculator", fr: "Calculateur de devis", nl: "Offertecalculator" } },
      { role: { en: "Group page for both brands", fr: "Page du groupe pour les deux marques", nl: "Groepspagina voor beide merken" } },
      { role: { en: "Fleet photography", fr: "Photos de la flotte", nl: "Foto's van de vloot" } },
      { role: { en: "Email automation prototype", fr: "Prototype d'automatisation des e-mails", nl: "Prototype voor e-mailautomatisering" } },
      { role: { en: "Driver app prototype", fr: "Prototype d'application pour les chauffeurs", nl: "Prototype van een chauffeursapp" } },
    ],
    links: [ { label: { en: "Visit the site", fr: "Voir le site", nl: "Bekijk de website" }, href: "https://lpsigorr.github.io/numberone_final/desktop.html" } ],
    blocks: [
      { type: "lead",
        line: { en: "From 1 gram to 30 tons.", fr: "De 1 gramme à 30 tonnes.", nl: "Van 1 gram tot 30 ton." },
        text: { en: "Number One is the express delivery brand of the FB Logistics group. As the first member of its new IT and digitalization department, Igor gave the brand a proper digital presence and practical tools for the team and for customers.", fr: "Number One est la marque de livraison express du groupe FB Logistics. Premier membre du nouveau département IT et digitalisation, Igor a donné à la marque une vraie présence en ligne et des outils pratiques pour l'équipe et pour les clients.", nl: "Number One is het expresleveringsmerk van de FB Logistics-groep. Als eerste lid van de nieuwe afdeling IT en digitalisering gaf Igor het merk een echte online aanwezigheid en praktische tools voor het team en voor klanten." } },
      { type: "points", items: [
        { title: { en: "The brief", fr: "La demande", nl: "De vraag" }, text: { en: "The FB Logistics group needed to go digital, and hired me as the first member of its new IT and digitalization department.", fr: "Le groupe FB Logistics devait passer au numérique et m'a engagé comme premier membre de son nouveau département IT et digitalisation.", nl: "De FB Logistics-groep moest digitaliseren en nam mij aan als eerste lid van de nieuwe afdeling IT en digitalisering." } },
        { title: { en: "What I made", fr: "Ce que j'ai fait", nl: "Wat ik maakte" }, text: { en: "A new website for Number One, a freight quote calculator, an email automation system and photos of the real fleet.", fr: "Un nouveau site pour Number One, un calculateur de devis de transport, un système d'automatisation des e-mails et des photos de la vraie flotte.", nl: "Een nieuwe website voor Number One, een offertecalculator voor vracht, een systeem dat e-mails automatiseert en foto's van de echte vloot." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "Everything delivered fully built and working, in two months.", fr: "Tout livré, complet et fonctionnel, en deux mois.", nl: "Alles volledig gebouwd en werkend opgeleverd, in twee maanden." } },
      ] },
      { type: "screens", layout: "pair", items: [
        phone("numberone/mobile-home.webp", { en: "Number One website on a phone", fr: "Le site Number One sur téléphone", nl: "De website van Number One op een telefoon" }),
        web("numberone/site-home.webp", { en: "Number One website, home page", fr: "Site Number One, page d'accueil", nl: "Website van Number One, homepage" }, "lpsigorr.github.io/numberone_final"),
      ], caption: { en: "One site for phone and desktop, in French, Dutch and English.", fr: "Un site pour téléphone et ordinateur, en français, néerlandais et anglais.", nl: "Eén website voor telefoon en computer, in het Frans, Nederlands en Engels." } },
      { type: "screens", layout: "two", items: [
        web("numberone/site-services.webp", { en: "Services section", fr: "Section services", nl: "Sectie diensten" }, "lpsigorr.github.io/numberone_final/#services"),
        web("numberone/site-process.webp", { en: "The process in three steps: reception, preparation, delivery", fr: "Le processus en trois étapes : réception, préparation, livraison", nl: "Het proces in drie stappen: ontvangst, voorbereiding, levering" }, "lpsigorr.github.io/numberone_final/#process"),
      ] },
      { type: "screens", layout: "one", items: [
        web("numberone/site-fleet.webp", { en: "The fleet: pick a vehicle and see what it carries", fr: "La flotte : choisissez un véhicule et voyez ce qu'il transporte", nl: "De vloot: kies een voertuig en zie wat het vervoert" }, "lpsigorr.github.io/numberone_final/#fleet"),
      ] },
      { type: "label", text: { en: "The quote calculator", fr: "Le calculateur de devis", nl: "De offertecalculator" } },
      { type: "screens", layout: "three", items: [
        web("numberone/calc-1.webp", { en: "Calculator step 1: pricing mode", fr: "Calculateur, étape 1 : mode de tarification", nl: "Calculator, stap 1: tariefmodus" }, "lpsigorr.github.io/numberone_final/calc"),
        web("numberone/calc-2.webp", { en: "Calculator step 2: shipment details", fr: "Calculateur, étape 2 : détails de l'envoi", nl: "Calculator, stap 2: details van de zending" }, "lpsigorr.github.io/numberone_final/calc"),
        web("numberone/calc-3.webp", { en: "Calculator step 3: recommended vehicle", fr: "Calculateur, étape 3 : véhicule recommandé", nl: "Calculator, stap 3: aanbevolen voertuig" }, "lpsigorr.github.io/numberone_final/calc"),
        web("numberone/calc-4.webp", { en: "Calculator step 4: operational supplements", fr: "Calculateur, étape 4 : suppléments opérationnels", nl: "Calculator, stap 4: operationele toeslagen" }, "lpsigorr.github.io/numberone_final/calc"),
        web("numberone/calc-5.webp", { en: "Calculator step 5: fuel and VAT", fr: "Calculateur, étape 5 : carburant et TVA", nl: "Calculator, stap 5: brandstof en btw" }, "lpsigorr.github.io/numberone_final/calc"),
        web("numberone/calc-summary.webp", { en: "Calculator: the quote summary", fr: "Calculateur : le récapitulatif du devis", nl: "Calculator: het overzicht van de offerte" }, "lpsigorr.github.io/numberone_final/calc"),
      ], caption: { en: "Five steps from the cargo to a price: the right vehicle is suggested, extras and fuel are added, and the quote can be printed or downloaded.", fr: "Cinq étapes de la marchandise au prix : le bon véhicule est proposé, les suppléments et le carburant s'ajoutent, et le devis s'imprime ou se télécharge.", nl: "Vijf stappen van de lading tot een prijs: het juiste voertuig wordt voorgesteld, toeslagen en brandstof komen erbij, en de offerte kan worden afgedrukt of gedownload." } },
      { type: "images", layout: "two", items: [
        i("numberone/numberone-2.webp", { en: "Number One delivery van", fr: "Camionnette de livraison Number One", nl: "Bestelwagen van Number One" }),
        i("numberone/numberone-3.webp", { en: "Number One truck", fr: "Camion Number One", nl: "Vrachtwagen van Number One" }),
      ], caption: { en: "The fleet and the loading docks, photographed by me.", fr: "La flotte et les quais de chargement, que j'ai photographiés.", nl: "De vloot en de laadkaaien, door mij gefotografeerd." } },
    ],
    end: { en: "A new digital presence, photos of the real fleet, a quote calculator and two prototypes to build on.", fr: "Une nouvelle présence en ligne, des photos de la vraie flotte, un calculateur de devis et deux prototypes sur lesquels construire.", nl: "Een nieuwe online aanwezigheid, foto's van de echte vloot, een offertecalculator en twee prototypes om op verder te bouwen." },
  },
  {
    // FARCO replaced Prolux & Co (switched off in December 2026) on the site, at Igor's request (2026-12-31).
    // Facts from Igor's FARCO notes; screens taken from the farcotoiture.be files.
    slug: "farco",
    coverX: 0, // keep the logo and the headline on the left of the site when a card crops the sides
    name: "FARCO",
    kind: "case",
    where: { en: "Roofer in Brussels.", fr: "Couvreur à Bruxelles.", nl: "Dakwerker in Brussel." },
    roles: { en: "Website FR and NL, Google profile, business cards, social pages", fr: "Site FR et NL, profil Google, cartes de visite, réseaux sociaux", nl: "Website FR en NL, Google-profiel, visitekaartjes, sociale media" },
    result: { en: "Live at farcotoiture.be since December 2026.", fr: "En ligne sur farcotoiture.be depuis décembre 2026.", nl: "Online op farcotoiture.be sinds december 2026." },
    cover: i("farco/site-home-fr.webp", { en: "FARCO website, home page", fr: "Site FARCO, page d'accueil", nl: "Website van FARCO, homepage" }),
    preview: { image: "farco/site-home-fr.webp" },
    tag: { en: "Website, Google profile, print and social", fr: "Site web, profil Google, print et réseaux", nl: "Website, Google-profiel, print en sociale media" },
    year: "2026",
    place: BRUSSELS,
    client: { en: "FARCO SRL", fr: "FARCO SRL", nl: "FARCO SRL" },
    links: [{ label: { en: "farcotoiture.be", fr: "farcotoiture.be", nl: "farcotoiture.be" }, href: "https://farcotoiture.be" }],
    credits: [
      { role: { en: "Website, FR and NL", fr: "Site web, FR et NL", nl: "Website, FR en NL" } },
      { role: { en: "Google Business Profile", fr: "Profil Google Business", nl: "Google Bedrijfsprofiel" } },
      { role: { en: "Business cards", fr: "Cartes de visite", nl: "Visitekaartjes" } },
      { role: { en: "Facebook and Instagram", fr: "Facebook et Instagram", nl: "Facebook en Instagram" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "A roofing problem? Sorted.", fr: "Un problème de toiture ? On s'en occupe.", nl: "Probleem met uw dak? Wij regelen het." },
        text: { en: "A French and Dutch website, the Google profile, business cards and social pages for a roofing company in Brussels. The visitor picks a problem, not a service name, and the phone is one tap away.", fr: "Un site en français et en néerlandais, le profil Google, les cartes de visite et les réseaux sociaux d'une entreprise de toiture à Bruxelles. Le visiteur choisit un problème, pas un nom de service, et le téléphone est à un clic.", nl: "Een website in het Frans en Nederlands, het Google-profiel, visitekaartjes en sociale media voor een dakwerkbedrijf in Brussel. De bezoeker kiest een probleem, geen dienstnaam, en de telefoon is met één tik bereikbaar." } },
      { type: "points", items: [
        { title: { en: "The brief", fr: "La demande", nl: "De vraag" }, text: { en: "A new roofing company in Brussels had to be found on Google, in French and Dutch, and look solid enough to call.", fr: "Une nouvelle entreprise de toiture à Bruxelles devait être trouvée sur Google, en français et en néerlandais, et inspirer assez confiance pour qu'on l'appelle.", nl: "Een nieuw dakwerkbedrijf in Brussel moest gevonden worden op Google, in het Frans en Nederlands, en betrouwbaar genoeg ogen om te bellen." } },
        { title: { en: "What I made", fr: "Ce que j'ai fait", nl: "Wat ik maakte" }, text: { en: "The website in French and Dutch with a page for every job, the Google Business Profile, the business cards and the Facebook and Instagram pages.", fr: "Le site en français et en néerlandais avec une page par type de travaux, le profil Google Business, les cartes de visite et les pages Facebook et Instagram.", nl: "De website in het Frans en Nederlands met een pagina per soort werk, het Google Bedrijfsprofiel, de visitekaartjes en de Facebook- en Instagrampagina's." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "Live at farcotoiture.be since December 2026: a home page, seven service pages and a gallery of real jobs, in each language.", fr: "En ligne sur farcotoiture.be depuis décembre 2026 : une page d'accueil, sept pages de services et une galerie de vrais chantiers, dans chaque langue.", nl: "Online op farcotoiture.be sinds december 2026: een homepage, zeven dienstpagina's en een galerij met echte werven, in elke taal." } },
      ] },
      { type: "screens", layout: "one", items: [
        web("farco/site-home-fr.webp", { en: "FARCO website, home page in French", fr: "Site FARCO, page d'accueil en français", nl: "Website van FARCO, homepage in het Frans" }, "farcotoiture.be"),
      ] },
      { type: "screens", layout: "pair", items: [
        phone("farco/mobile-services.webp", { en: "The problem picker on a phone", fr: "Le choix du problème sur téléphone", nl: "De probleemkeuze op een telefoon" }),
        web("farco/site-services.webp", { en: "Services named as problems: pick your case, the solution shows up", fr: "Les services nommés comme des problèmes : on choisit son cas, la solution s'affiche", nl: "Diensten benoemd als problemen: kies uw geval en de oplossing verschijnt" }, "farcotoiture.be/#services"),
      ], caption: { en: "Pick your problem, get the answer and the number to call right away.", fr: "On choisit son problème, on obtient la solution et le numéro à appeler tout de suite.", nl: "Kies uw probleem en krijg meteen de oplossing en het nummer om te bellen." } },
      { type: "screens", layout: "two", items: [
        web("farco/site-home-nl.webp", { en: "FARCO website, home page in Dutch", fr: "Site FARCO, page d'accueil en néerlandais", nl: "Website van FARCO, homepage in het Nederlands" }, "farcotoiture.be/nl/"),
        web("farco/site-page.webp", { en: "One of the service pages: roof repair", fr: "Une des pages de services : réparation de toiture", nl: "Een van de dienstpagina's: dakreparatie" }, "farcotoiture.be/fr/reparation-toiture.html"),
      ], caption: { en: "A page for every job, in both languages, so Google sees a real site.", fr: "Une page par type de travaux, dans les deux langues, pour que Google voie un vrai site.", nl: "Een pagina per soort werk, in beide talen, zodat Google een echte site ziet." } },
      { type: "screens", layout: "two", items: [
        web("farco/site-work.webp", { en: "Work gallery: real jobs, no stock photos", fr: "Galerie des réalisations : de vrais chantiers, pas de photos de banque d'images", nl: "Galerij van het werk: echte werven, geen stockfoto's" }, "farcotoiture.be/#realisations"),
        web("farco/site-work-2.webp", { en: "Before and after a moss removal", fr: "Avant et après un démoussage", nl: "Voor en na een ontmossing" }, "farcotoiture.be/#realisations"),
      ] },
      { type: "screens", layout: "one", items: [
        web("farco/site-contact.webp", { en: "Contact and free quote request", fr: "Contact et demande de devis gratuit", nl: "Contact en gratis offerteaanvraag" }, "farcotoiture.be/#contact"),
      ] },
      { type: "colors", items: [
        { name: { en: "Paper", fr: "Papier", nl: "Papier" }, hex: "#F1EEE8" },
        { name: { en: "Ink", fr: "Encre", nl: "Inkt" }, hex: "#0E0E0E" },
        { name: { en: "Orange", fr: "Orange", nl: "Oranje" }, hex: "#FC4D02" },
      ] },
      { type: "label", text: { en: "Print and social", fr: "Print et réseaux", nl: "Print en sociale media" } },
      { type: "images", layout: "two", paper: true, items: [
        i("farco/card-front.webp", { en: "FARCO business card, front", fr: "Carte de visite FARCO, recto", nl: "Visitekaartje van FARCO, voorkant" }),
        i("farco/card-back.webp", { en: "FARCO business card, back", fr: "Carte de visite FARCO, verso", nl: "Visitekaartje van FARCO, achterkant" }),
      ] },
      { type: "images", layout: "wide", items: [
        i("farco/facebook-cover.webp", { en: "FARCO Facebook cover", fr: "Couverture Facebook de FARCO", nl: "Facebookomslag van FARCO" }),
      ] },
    ],
    end: { en: "Live in French and Dutch, with a page for every job.", fr: "En ligne en français et en néerlandais, avec une page par type de travaux.", nl: "Online in het Frans en Nederlands, met een pagina per soort werk." },
  },
  {
    slug: "ehb-arcade",
    result: { en: "Selected for the fair, then played in the school hallway.", fr: "Choisie pour le salon, puis jouée dans le couloir de l'école.", nl: "Gekozen voor de beurs, daarna bespeeld in de schoolgang." },
    name: "EHB Arcade",
    kind: "case",
    where: { en: "A working arcade machine with its own game.", fr: "Une vraie borne d'arcade, avec son propre jeu.", nl: "Een werkende arcadekast met een eigen spel." },
    roles: { en: "Cabinet, electronics, game", fr: "Meuble, électronique, jeu", nl: "Kast, elektronica, spel" },
    coverY: 0.22, // the top of the cabinet just under the card's top edge
    cover: i("arcade/cabinet-side.webp", { en: "The arcade cabinet", fr: "La borne d'arcade", nl: "De arcadekast" }),
    preview: { image: "arcade/cabinet-side.webp" },
    hero: { image: i("arcade/cabinet.webp", { en: "The EHB Arcade cabinet", fr: "La borne EHB Arcade", nl: "De EHB Arcade-kast" }) },
    tag: { en: "Cabinet, electronics and game", fr: "Meuble, électronique et jeu", nl: "Kast, elektronica en spel" },
    place: BRUSSELS,
    client: { en: "Erasmushogeschool Brussel", fr: "Erasmushogeschool Brussel", nl: "Erasmushogeschool Brussel" },
    credits: [
      { role: { en: "Cabinet design and build", fr: "Conception et fabrication du meuble", nl: "Ontwerp en bouw van de kast" } },
      { role: { en: "Electronics: joystick and buttons", fr: "Électronique : joystick et boutons", nl: "Elektronica: joystick en knoppen" } },
      { role: { en: "Game, made in Godot", fr: "Jeu, réalisé avec Godot", nl: "Spel, gemaakt in Godot" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "One machine: wood, wires and a game.", fr: "Une machine : du bois, des câbles et un jeu.", nl: "Eén machine: hout, kabels en een spel." },
        text: { en: "A full arcade machine that brings craft, electronics and software together, with a game made for it. The joystick and buttons answer the game the way a classic cabinet should.", fr: "Une borne d'arcade complète qui réunit fabrication, électronique et logiciel, avec un jeu créé pour elle. Le joystick et les boutons répondent au jeu comme sur une vraie borne.", nl: "Een volledige arcadekast die vakmanschap, elektronica en software samenbrengt, met een spel dat ervoor gemaakt is. De joystick en knoppen reageren zoals bij een klassieke kast." } },
      { type: "points", items: [
        { title: { en: "The brief", fr: "La demande", nl: "De vraag" }, text: { en: "Every student built an arcade machine. The best one would stand at the school fair to draw in future students.", fr: "Chaque étudiant construisait une borne d'arcade. La meilleure serait exposée au salon de l'école pour attirer de futurs étudiants.", nl: "Elke student bouwde een arcadekast. De beste zou op de schoolbeurs staan om toekomstige studenten aan te trekken." } },
        { title: { en: "What I made", fr: "Ce que j'ai fait", nl: "Wat ik maakte" }, text: { en: "The cabinet, the electronics and the game made for it.", fr: "La borne, l'électronique et le jeu conçu pour elle.", nl: "De kast, de elektronica en het spel dat ervoor gemaakt is." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "My machine was selected for the fair, then moved to the school hallway, where students could play it any time.", fr: "Ma borne a été choisie pour le salon, puis installée dans le couloir de l'école, où les étudiants pouvaient y jouer à tout moment.", nl: "Mijn kast werd gekozen voor de beurs en kwam daarna in de gang van de school, waar studenten er altijd op konden spelen." } },
      ] },
      { type: "images", layout: "three", items: [
        i("arcade/lettering.webp", { en: "The stencilled lettering on the cabinet", fr: "Le lettrage au pochoir sur la borne", nl: "De gesjabloneerde belettering op de kast" }),
        i("arcade/front.webp", { en: "The cabinet, front", fr: "La borne, de face", nl: "De kast, vooraanzicht" }),
        i("arcade/cabinet-side.webp", { en: "The cabinet, side", fr: "La borne, de côté", nl: "De kast, zijaanzicht" }),
      ] },
    ],
    end: { en: "A working machine, ready to play.", fr: "Une machine qui fonctionne, prête à jouer.", nl: "Een werkende machine, klaar om te spelen." },
  },
  {
    slug: "dead-woods",
    name: "Dead Woods",
    kind: "case",
    where: { en: "A zombie platformer you can play in the browser.", fr: "Un jeu de plateforme avec des zombies, jouable dans le navigateur.", nl: "Een platformgame met zombies, speelbaar in de browser." },
    roles: { en: "Game design, direction, Godot", fr: "Game design, direction, Godot", nl: "Gamedesign, regie, Godot" },
    cover: i("deadwoods/cover.webp", { en: "The survivor shooting as zombies close in, in the misty forest", fr: "Le survivant tire alors que des zombies approchent, dans la forêt brumeuse", nl: "De overlevende schiet terwijl zombies naderen, in het mistige bos" }),
    preview: { video: "deadwoods/loop.mp4", image: "deadwoods/cover.webp" },
    hero: { video: "deadwoods/loop.mp4", poster: "deadwoods/loop-poster.webp" },
    tag: { en: "Browser game, made in Godot", fr: "Jeu pour navigateur, réalisé avec Godot", nl: "Browsergame, gemaakt in Godot" },
    year: "2026",
    place: BRUSSELS,
    credits: [
      { role: { en: "Concept and game design", fr: "Concept et game design", nl: "Concept en gamedesign" } },
      { role: { en: "Direction: art, levels and game feel", fr: "Direction : graphismes, niveaux et sensations de jeu", nl: "Regie: beeld, levels en speelgevoel" } },
      { role: { en: "Code and pixel art, AI-directed", fr: "Code et pixel art, dirigés avec l'IA", nl: "Code en pixel art, geregisseerd met AI" } },
      { role: { en: "Web version", fr: "Version web", nl: "Webversie" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "Three levels. Three lives. Don't get bitten.", fr: "Trois niveaux. Trois vies. Ne vous faites pas mordre.", nl: "Drie levels. Drie levens. Laat je niet bijten." },
        text: { en: "A side-scrolling zombie game, from the forest floor up into the treetops and down into an old bunker. Run, jump and shoot your way to the end, find the supply cans, and maybe the vault opens.", fr: "Un jeu de zombies à défilement horizontal, du sol de la forêt jusqu'à la cime des arbres, puis dans un vieux bunker. Courez, sautez et tirez jusqu'à la sortie, trouvez les boîtes de ravitaillement, et le coffre s'ouvrira peut-être.", nl: "Een zijwaarts scrollende zombiegame, van de bosbodem tot in de boomtoppen en diep in een oude bunker. Ren, spring en schiet je een weg naar het einde, vind de voorraadblikken en misschien gaat de kluis open." } },
      { type: "game", src: "/play/dead-woods/index.html",
        poster: i("deadwoods/title.webp", { en: "The Dead Woods title screen", fr: "L'écran titre de Dead Woods", nl: "Het titelscherm van Dead Woods" }),
        controls: { en: "Arrow keys to move, Space to jump (hold it to jump higher), J or click to shoot, Esc to pause.", fr: "Flèches pour bouger, Espace pour sauter (maintenez pour sauter plus haut), J ou clic pour tirer, Échap pour la pause.", nl: "Pijltjes om te bewegen, spatie om te springen (ingedrukt houden springt hoger), J of klikken om te schieten, Esc om te pauzeren." } },
      { type: "points", items: [
        { title: { en: "The idea", fr: "L'idée", nl: "Het idee" }, text: { en: "A short, tight zombie game: from start to finish with three lives, dodging and shooting, in a misty pixel-art forest.", fr: "Un jeu de zombies court et nerveux : du début à la fin avec trois vies, en esquivant et en tirant, dans une forêt brumeuse en pixel art.", nl: "Een korte, strakke zombiegame: van begin tot einde met drie levens, ontwijken en schieten, in een mistig pixelartbos." } },
        { title: { en: "How it was made", fr: "Comment il a été fait", nl: "Hoe het gemaakt is" }, text: { en: "I wrote the game design and directed the art, the levels and the feel. The code and the pixel art were made with AI, in Godot.", fr: "J'ai écrit le game design et dirigé les graphismes, les niveaux et les sensations de jeu. Le code et le pixel art ont été réalisés avec l'IA, dans Godot.", nl: "Ik schreef het gamedesign en regisseerde het beeld, de levels en het speelgevoel. De code en de pixel art werden met AI gemaakt, in Godot." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "Three worlds, two kinds of zombie, nine supply cans and a secret ending, playable right here in the browser.", fr: "Trois mondes, deux types de zombies, neuf boîtes de ravitaillement et une fin secrète, jouable ici, dans le navigateur.", nl: "Drie werelden, twee soorten zombies, negen voorraadblikken en een geheim einde, hier te spelen in de browser." } },
      ] },
      { type: "images", layout: "wide", items: [ i("deadwoods/cover.webp", { en: "The woods: the survivor shooting as two zombies close in", fr: "La forêt : le survivant tire alors que deux zombies approchent", nl: "Het bos: de overlevende schiet terwijl twee zombies naderen" }) ] },
      { type: "images", layout: "two", items: [
        i("deadwoods/treetops.webp", { en: "The treetops: jumping between log platforms", fr: "La cime des arbres : sauter d'une plateforme à l'autre", nl: "De boomtoppen: springen tussen houten platforms" }),
        i("deadwoods/bunker.webp", { en: "The bunker: a runner charges past the spikes", fr: "Le bunker : un coureur fonce entre les piques", nl: "De bunker: een sprinter stormt langs de pinnen" }),
      ], caption: { en: "From the forest floor to the treetops, then down into the bunker.", fr: "Du sol de la forêt à la cime des arbres, puis dans le bunker.", nl: "Van de bosbodem naar de boomtoppen, en dan de bunker in." } },
      { type: "images", layout: "wide", items: [ i("deadwoods/cast.webp", { en: "The survivor facing five walkers and a runner", fr: "Le survivant face à cinq zombies lents et un sprinteur", nl: "De overlevende tegenover vijf trage zombies en een sprinter" }) ],
        caption: { en: "The survivor, five walkers and the runner.", fr: "Le survivant, cinq zombies lents et le sprinteur.", nl: "De overlevende, vijf trage zombies en de sprinter." } },
    ],
    end: { en: "Find all nine cans.", fr: "Trouvez les neuf boîtes.", nl: "Vind alle negen blikken." },
    footnote: { en: "Zombie models and interface elements adapted from free asset packs. Font: Pixelify Sans.", fr: "Modèles de zombies et éléments d'interface adaptés de packs de ressources gratuits. Police : Pixelify Sans.", nl: "Zombiemodellen en interface-elementen aangepast uit gratis assetpacks. Lettertype: Pixelify Sans." },
  },
  {
    slug: "world-without-bees",
    name: "World Without Bees",
    kind: "case",
    where: { en: "Interactive installation about pollinators.", fr: "Installation interactive sur les pollinisateurs.", nl: "Interactieve installatie over bestuivers." },
    roles: { en: "Installation, interaction, video editing", fr: "Installation, interaction, montage vidéo", nl: "Installatie, interactie, videomontage" },
    cover: i("bees/scene-4.webp", { en: "The landscape on screen at its fullest, all green", fr: "Le paysage à l'écran au plus vivant, tout vert", nl: "Het landschap op het scherm op zijn levendigst, helemaal groen" }),
    preview: { image: "bees/scene-4.webp" },
    hero: { image: i("bees/scene-4.webp", { en: "The landscape on screen at its fullest, all green", fr: "Le paysage à l'écran au plus vivant, tout vert", nl: "Het landschap op het scherm op zijn levendigst, helemaal groen" }) },
    tag: { en: "Installation and interaction", fr: "Installation et interaction", nl: "Installatie en interactie" },
    place: BRUSSELS,
    client: { en: "School project", fr: "Projet d'école", nl: "Schoolproject" },
    credits: [
      { role: { en: "Concept", fr: "Concept", nl: "Concept" } },
      { role: { en: "Installation", fr: "Installation", nl: "Installatie" } },
      { role: { en: "Interaction", fr: "Interaction", nl: "Interactie" } },
      { role: { en: "Landscape and video editing", fr: "Paysage et montage vidéo", nl: "Landschap en videomontage" } },
    ],
    links: [ { label: { en: "Watch it work", fr: "La voir fonctionner", nl: "Bekijk hoe het werkt" }, href: "https://www.youtube.com/shorts/DXmuA5xHnmI" } ],
    blocks: [
      { type: "lead",
        line: { en: "Take the bees away, and the world goes grey.", fr: "Retirez les abeilles, et le monde devient gris.", nl: "Haal de bijen weg, en de wereld wordt grijs." },
        text: { en: "Bees pollinate around 70 of the 100 crop species that feed 90% of the world. Remove the bees from the hive and the landscape on screen empties and turns grey. Put them back and it comes alive again. Each bee carries a magnet: an Arduino reads which bees are home and sends the values to TouchDesigner, where the landscape is generated live.", fr: "Les abeilles pollinisent environ 70 des 100 espèces cultivées qui nourrissent 90 % de la planète. Retirez les abeilles de la ruche et le paysage à l'écran se vide et devient gris. Remettez-les et il reprend vie. Chaque abeille porte un aimant : un Arduino détecte les abeilles présentes et envoie les valeurs à TouchDesigner, qui génère le paysage en direct.", nl: "Bijen bestuiven ongeveer 70 van de 100 gewassen die 90% van de wereld voeden. Haal de bijen uit de bijenkorf en het landschap op het scherm loopt leeg en wordt grijs. Zet ze terug en het komt weer tot leven. Elke bij draagt een magneet: een Arduino leest welke bijen thuis zijn en stuurt de waarden naar TouchDesigner, dat het landschap live genereert." } },
      { type: "points", items: [
        { title: { en: "The brief", fr: "La demande", nl: "De vraag" }, text: { en: "Use an interactive installation to make people aware of a global issue.", fr: "Utiliser une installation interactive pour sensibiliser à un problème mondial.", nl: "Gebruik een interactieve installatie om mensen bewust te maken van een wereldwijd probleem." } },
        { title: { en: "What I made", fr: "Ce que j'ai fait", nl: "Wat ik maakte" }, text: { en: "A hive with magnetic bees, the electronics that read them, and a landscape generated live in TouchDesigner.", fr: "Une ruche avec des abeilles aimantées, l'électronique qui les détecte, et un paysage généré en direct dans TouchDesigner.", nl: "Een bijenkorf met magnetische bijen, de elektronica die ze leest, en een landschap dat live in TouchDesigner wordt gegenereerd." } },
        { title: { en: "The result", fr: "Le résultat", nl: "Het resultaat" }, text: { en: "A message you understand in one gesture: take the bees away, and the world on screen dies.", fr: "Un message qui se comprend en un geste : retirez les abeilles, et le monde à l'écran meurt.", nl: "Een boodschap die je in één gebaar begrijpt: haal de bijen weg, en de wereld op het scherm sterft." } },
      ] },
      { type: "images", layout: "two", items: [
        i("bees/hive-side.webp", { en: "The hive: yellow arcs on a black base, with copper bees between them", fr: "La ruche : des arcs jaunes sur un socle noir, avec des abeilles cuivrées entre eux", nl: "De bijenkorf: gele bogen op een zwarte sokkel, met koperen bijen ertussen" }),
        i("bees/hive-top.webp", { en: "The hive seen from above", fr: "La ruche vue du dessus", nl: "De bijenkorf van bovenaf" }),
      ], caption: { en: "The hive, where the bees sit.", fr: "La ruche, où se posent les abeilles.", nl: "De bijenkorf, waar de bijen op zitten." } },
      { type: "images", layout: "four", items: [
        i("bees/scene-0.webp", { en: "The landscape on screen, flat and dark blue", fr: "Le paysage à l'écran, plat et bleu foncé", nl: "Het landschap op het scherm, vlak en donkerblauw" }),
        i("bees/scene-1.webp", { en: "The landscape on screen, starting to rise, blue and olive", fr: "Le paysage à l'écran qui commence à se soulever, bleu et olive", nl: "Het landschap op het scherm dat begint te rijzen, blauw en olijfgroen" }),
        i("bees/scene-2.webp", { en: "The landscape on screen, hills forming", fr: "Le paysage à l'écran, des collines se forment", nl: "Het landschap op het scherm, er vormen zich heuvels" }),
        i("bees/scene-3.webp", { en: "The landscape on screen, full of relief, yellow and olive", fr: "Le paysage à l'écran, plein de relief, jaune et olive", nl: "Het landschap op het scherm, vol reliëf, geel en olijfgroen" }),
      ], caption: { en: "The landscape on screen, changing with the bees.", fr: "Le paysage à l'écran, qui change avec les abeilles.", nl: "Het landschap op het scherm, dat verandert met de bijen." } },
    ],
    end: { en: "A simple gesture with a heavy message.", fr: "Un geste simple pour un message lourd.", nl: "Een eenvoudig gebaar met een zware boodschap." },
  },

  // Lab
  { slug: "mordida", name: "Mordida Records", kind: "lab", context: "case", heroWhole: true,
    where: { en: "A small-batch hot sauce and chili crisp brand, dressed like a record shop.", fr: "Une marque de sauce piquante et de chili crisp en petites séries, habillée comme un disquaire.", nl: "Een merk van hete saus en chili crisp in kleine oplages, gekleed als een platenzaak." },
    roles: { en: "Identity, packaging", fr: "Identité, emballage", nl: "Identiteit, verpakking" }, cover: i("lab/mordida-cover.webp", { en: "The Double Release mailer, open, with both jars inside", fr: "La boîte Double Release ouverte, avec les deux pots", nl: "De Double Release-verzenddoos, open, met beide potjes" }), coverBg: "#302016",
    hero: { image: i("lab/mordida.webp", { en: "The mordida wordmark, Flavor. On repeat., and the cobalt record emblem", fr: "Le logotype mordida, Flavor. On repeat., et l'emblème disque cobalt", nl: "Het mordida-woordmerk, Flavor. On repeat., en het kobaltblauwe platenembleem" }) },
    tag: { en: "Brand concept and identity system", fr: "Concept de marque et système d'identité", nl: "Merkconcept en identiteitssysteem" },
    credits: [
      { role: { en: "Concept and name", fr: "Concept et nom", nl: "Concept en naam" } },
      { role: { en: "Wordmark and record emblem", fr: "Logotype et emblème disque", nl: "Woordmerk en platenembleem" } },
      { role: { en: "Palette and typography", fr: "Palette et typographie", nl: "Palet en typografie" } },
      { role: { en: "Labels and tear seals", fr: "Étiquettes et scellés", nl: "Etiketten en scheurzegels" } },
      { role: { en: "Mailer and e-commerce hero", fr: "Boîte d'envoi et visuel e-commerce", nl: "Verzenddoos en e-commerce-hero" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "A record shop for hot sauce.", fr: "Un disquaire pour la sauce piquante.", nl: "Een platenzaak voor hete saus." },
        text: { en: "Mordida, Spanish for bite, is a small-batch brand of fermented hot sauce and roasted chili crisp. It turns away from macho novelty sauces and sterile wellness jars alike, and borrows the ritual, the liner-note detail and the collectible energy of a vintage record shop instead. Every flavour is a release, and every jar is made to stay out on the table and get passed around.", fr: "Mordida, « morsure » en espagnol, est une marque de sauce piquante fermentée et de chili crisp grillé, en petites séries. Elle tourne le dos autant aux sauces gadget au ton macho qu'aux bocaux bien-être aseptisés, et emprunte plutôt le rituel, le détail des notes de pochette et l'esprit de collection d'un disquaire vintage. Chaque saveur est une sortie, et chaque pot est fait pour rester sur la table et passer de main en main.", nl: "Mordida, Spaans voor beet, is een merk van gefermenteerde hete saus en geroosterde chili crisp in kleine oplages. Het keert zich af van macho gimmicksauzen en van steriele wellnesspotjes, en leent in plaats daarvan het ritueel, de hoesnotities en de verzamelwoede van een vintage platenzaak. Elke smaak is een release, en elk potje is gemaakt om op tafel te blijven staan en rond te gaan." } },
      { type: "images", layout: "wide", items: [ i("lab/mordida-palette.webp", { en: "The five colours, Cacao, Turmeric, Sleeve, Cobalt and Vermilion, and the type: Fraunces Black Italic, DM Mono and Inter", fr: "Les cinq couleurs, Cacao, Turmeric, Sleeve, Cobalt et Vermilion, et la typographie : Fraunces Black Italic, DM Mono et Inter", nl: "De vijf kleuren, Cacao, Turmeric, Sleeve, Cobalt en Vermilion, en de letters: Fraunces Black Italic, DM Mono en Inter" }) ],
        caption: { en: "Record-shop warmth with a cobalt interruption. Fraunces Black Italic for the wordmark, DM Mono for the liner notes.", fr: "La chaleur d'un disquaire, interrompue par du cobalt. Fraunces Black Italic pour le logotype, DM Mono pour les notes de pochette.", nl: "De warmte van een platenzaak, onderbroken door kobaltblauw. Fraunces Black Italic voor het woordmerk, DM Mono voor de hoesnotities." } },
      { type: "images", layout: "wide", items: [ i("lab/mordida-pack.webp", { en: "Side A, Smoked Pineapple Habanero, and Side B, Black Garlic Chili Crisp, with their wrap labels and tear seals", fr: "Face A, Smoked Pineapple Habanero, et face B, Black Garlic Chili Crisp, avec leurs étiquettes et scellés", nl: "Kant A, Smoked Pineapple Habanero, en kant B, Black Garlic Chili Crisp, met hun etiketten en scheurzegels" }) ],
        caption: { en: "The first pressing: two flavours, two sides. Each label has a track list, a pairing and a five-dot heat meter, closed by a cobalt tear seal.", fr: "Le premier pressage : deux saveurs, deux faces. Chaque étiquette porte une liste des titres, un accord et une jauge de piquant à cinq points, fermée par un scellé cobalt.", nl: "De eerste persing: twee smaken, twee kanten. Elk etiket heeft een tracklist, een combinatie en een hittemeter met vijf bolletjes, afgesloten met een kobaltblauwe scheurzegel." } },
      { type: "images", layout: "two", items: [
        i("lab/mordida-bottles.webp", { en: "The hot sauce bottle and the chili crisp jar on a wooden table", fr: "La bouteille de sauce piquante et le pot de chili crisp sur une table en bois", nl: "De fles hete saus en het potje chili crisp op een houten tafel" }),
        i("lab/mordida-box.webp", { en: "The Double Release mailer, open, with both jars inside", fr: "La boîte Double Release ouverte, avec les deux pots", nl: "De Double Release-verzenddoos, open, met beide potjes" }),
      ], caption: { en: "AI-generated images, made as mockups.", fr: "Images générées par IA, réalisées comme maquettes.", nl: "AI-gegenereerde beelden, gemaakt als mockups." } },
      { type: "images", layout: "wide", items: [ i("lab/mordida-mailer.webp", { en: "The two-tone mailer, The deep cuts., and the e-commerce hero, Put a little soul on it.", fr: "La boîte d'envoi bicolore, The deep cuts., et le visuel e-commerce, Put a little soul on it.", nl: "De tweekleurige verzenddoos, The deep cuts., en de e-commerce-hero, Put a little soul on it." }) ],
        caption: { en: "The Double Release mailer and the shop: Fermented heat. Roasted crunch.", fr: "La boîte Double Release et la boutique : Fermented heat. Roasted crunch.", nl: "De Double Release-verzenddoos en de webshop: Fermented heat. Roasted crunch." } },
    ],
    end: { en: "Flavour. On repeat.", fr: "La saveur, en boucle.", nl: "Smaak. Op repeat." } },
  { slug: "silo", name: "Silo", kind: "lab", context: "case", heroWhole: true,
    where: { en: "A distraction-free desktop workspace for deep solo work: identity and product concept.", fr: "Un espace de travail sans distraction pour le travail en solo : identité et concept produit.", nl: "Een werkplek zonder afleiding voor diep solowerk: identiteit en productconcept." },
    roles: { en: "Identity, product", fr: "Identité, produit", nl: "Identiteit, product" }, cover: i("lab/silo-cover.webp", { en: "The Silo workspace on a laptop", fr: "L'espace de travail Silo sur un ordinateur portable", nl: "De Silo-werkplek op een laptop" }),
    hero: { image: i("lab/silo.webp", { en: "The Silo symbol, the line A quieter place to work, and the four colours", fr: "Le symbole Silo, la phrase A quieter place to work et les quatre couleurs", nl: "Het Silo-symbool, de zin A quieter place to work en de vier kleuren" }) },
    tag: { en: "Brand identity and product concept", fr: "Identité de marque et concept produit", nl: "Merkidentiteit en productconcept" },
    credits: [
      { role: { en: "Concept", fr: "Concept", nl: "Concept" } },
      { role: { en: "Symbol system and app icon", fr: "Système de symboles et icône d'app", nl: "Symboolsysteem en app-icoon" } },
      { role: { en: "Palette and typography", fr: "Palette et typographie", nl: "Palet en typografie" } },
      { role: { en: "Desktop interface", fr: "Interface desktop", nl: "Desktopinterface" } },
      { role: { en: "Stationery", fr: "Papeterie", nl: "Drukwerk" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "A quiet room with good light.", fr: "Une pièce calme, avec une bonne lumière.", nl: "Een stille kamer met goed licht." },
        text: { en: "A desktop workspace for writers, researchers and founders who spend hours in dense PDFs, articles and notes, and turn them into clear writing. Most tools are either sterile spreadsheets or noisy AI workspaces full of notifications. Silo strips the clutter away, so it feels closer to a wooden desk with heavy paper and a sharp pencil.", fr: "Un espace de travail pour les auteurs, chercheurs et fondateurs qui passent des heures dans des PDF denses, des articles et des notes, et en tirent un texte clair. La plupart des outils sont soit des tableurs stériles, soit des espaces IA bruyants, pleins de notifications. Silo retire tout le superflu, pour se rapprocher d'un bureau en bois, d'un papier épais et d'un crayon bien taillé.", nl: "Een werkplek voor schrijvers, onderzoekers en oprichters die urenlang in dichte pdf's, artikels en notities zitten en er heldere tekst van maken. De meeste tools zijn ofwel steriele spreadsheets, ofwel drukke AI-werkplekken vol meldingen. Silo haalt alle ruis weg, zodat het aanvoelt als een houten bureau met dik papier en een scherp potlood." } },
      { type: "images", layout: "wide", items: [ i("lab/silo-desk.webp", { en: "The Silo workspace on a laptop", fr: "L'espace de travail Silo sur un ordinateur portable", nl: "De Silo-werkplek op een laptop" }) ],
        caption: { en: "Warm paper tones and soft charcoal instead of harsh black and white, with Focus Blue for the one thing that matters. AI-generated image, made as a mockup.", fr: "Des tons de papier chaud et un charbon doux au lieu d'un noir et blanc agressif, avec le Focus Blue pour la seule chose qui compte. Image générée par IA, réalisée comme maquette.", nl: "Warme papiertinten en zacht antraciet in plaats van hard zwart-wit, met Focus Blue voor het enige dat telt. AI-gegenereerd beeld, gemaakt als mockup." } },
      { type: "images", layout: "two", items: [
        i("lab/silo-product.webp", { en: "The Silo interface: notes on the left, one note open on the right, a focus session at the bottom", fr: "L'interface Silo : les notes à gauche, une note ouverte à droite, une session de concentration en bas", nl: "De Silo-interface: notities links, één open notitie rechts, een focussessie onderaan" }),
        i("lab/silo-symbol.webp", { en: "The Silo app icon and the clear space around the symbol", fr: "L'icône d'app Silo et l'espace libre autour du symbole", nl: "Het Silo-app-icoon en de vrije ruimte rond het symbool" }),
      ], caption: { en: "An aperture motif: a quiet room opening onto clear space.", fr: "Un motif d'ouverture : une pièce calme qui s'ouvre sur un espace dégagé.", nl: "Een diafragmamotief: een stille kamer die opengaat naar vrije ruimte." } },
      { type: "images", layout: "two", items: [
        i("lab/silo-type.webp", { en: "Typography: Work in peace, set in Inter", fr: "Typographie : Work in peace, en Inter", nl: "Typografie: Work in peace, in Inter" }),
        i("lab/silo-pattern.webp", { en: "The symbol repeated as a pattern, and the line Find your quiet", fr: "Le symbole répété en motif, et la phrase Find your quiet", nl: "Het symbool herhaald als patroon, en de zin Find your quiet" }),
      ], caption: { en: "Inter on a Swiss-inspired grid, with short, calm messages.", fr: "Inter sur une grille d'inspiration suisse, avec des messages courts et calmes.", nl: "Inter op een Zwitsers geïnspireerd raster, met korte, rustige boodschappen." } },
      { type: "images", layout: "wide", items: [ i("lab/silo-world.webp", { en: "Silo cards and a badge on a charcoal background", fr: "Des cartes Silo et un badge sur fond charbon", nl: "Silo-kaarten en een badge op een antraciet achtergrond" }) ] },
    ],
    end: { en: "Less noise. More focus.", fr: "Moins de bruit. Plus de concentration.", nl: "Minder ruis. Meer focus." } },
  { slug: "tame-impala", name: "Tame Impala Experience", kind: "lab", context: "school", heroWhole: true,
    where: { en: "An interactive billboard that answers hand signs with the dates of a Tame Impala concert.", fr: "Un panneau interactif qui répond aux signes de la main avec les dates d'un concert de Tame Impala.", nl: "Een interactief reclamebord dat op handgebaren antwoordt met de data van een Tame Impala-concert." },
    roles: { en: "Interaction, video editing", fr: "Interaction, montage vidéo", nl: "Interactie, videomontage" }, cover: i("lab/tame-impala.webp", { en: "A red eye on black, with the concert date and place", fr: "Un œil rouge sur fond noir, avec la date et le lieu du concert", nl: "Een rood oog op zwart, met de datum en plaats van het concert" }), coverBg: "#000000",
    hero: { image: i("lab/tame-impala.webp", { en: "A red eye on black, with the concert date and place", fr: "Un œil rouge sur fond noir, avec la date et le lieu du concert", nl: "Een rood oog op zwart, met de datum en plaats van het concert" }) },
    tag: { en: "Interactive video", fr: "Vidéo interactive", nl: "Interactieve video" },
    credits: [
      { role: { en: "Concept", fr: "Concept", nl: "Concept" } },
      { role: { en: "Hand tracking", fr: "Suivi des mains", nl: "Handtracking" } },
      { role: { en: "Video editing and visuals", fr: "Montage vidéo et visuels", nl: "Videomontage en beelden" } },
    ],
    links: [ { label: { en: "Watch on YouTube", fr: "Voir sur YouTube", nl: "Bekijk op YouTube" }, href: "https://youtu.be/DjtYefWe8LY" } ],
    blocks: [
      { type: "lead",
        line: { en: "A billboard that looks back.", fr: "Un panneau qui vous regarde.", nl: "Een reclamebord dat terugkijkt." },
        text: { en: "A vertical billboard for a live show, made to be played with as you walk past. A camera follows your hands: the eye on screen follows them, and depending on the hand sign, text appears and the visuals intensify until the concert details are there: Tame Impala, 31/08, Parc du Cinquantenaire, 21h. The eye and the trip are a nod to psychedelic rock. Built in TouchDesigner, with MediaPipe for the hand tracking.", fr: "Un panneau vertical pour un concert, fait pour qu'on joue avec en passant devant. Une caméra suit vos mains : l'œil à l'écran les suit, et selon le signe de la main, du texte apparaît et les visuels s'intensifient jusqu'à révéler le concert : Tame Impala, 31/08, Parc du Cinquantenaire, 21h. L'œil et le trip sont un clin d'œil au rock psychédélique. Construit dans TouchDesigner, avec MediaPipe pour le suivi des mains.", nl: "Een verticaal reclamebord voor een concert, gemaakt om mee te spelen terwijl je voorbijloopt. Een camera volgt je handen: het oog op het scherm volgt ze, en afhankelijk van het handgebaar verschijnt er tekst en worden de beelden intenser, tot de concertgegevens er staan: Tame Impala, 31/08, Parc du Cinquantenaire, 21h. Het oog en de trip knipogen naar psychedelische rock. Gebouwd in TouchDesigner, met MediaPipe voor de handtracking." } },
      { type: "youtube", id: "DjtYefWe8LY", title: { en: "Tame Impala interactive video", fr: "Tame Impala, vidéo interactive", nl: "Tame Impala, interactieve video" },
        caption: { en: "The billboard reacting to hand signs.", fr: "Le panneau qui réagit aux signes de la main.", nl: "Het reclamebord dat reageert op handgebaren." } },
    ],
    end: { en: "Walk past, raise a hand, and the show starts.", fr: "Passez, levez la main, et le concert commence.", nl: "Loop voorbij, steek je hand op, en de show begint." } },
  { slug: "infinite-corridor", name: "The Infinite Corridor", kind: "lab", hidden: true,
    where: { en: "An endless corridor of doors, each opening onto a small surreal world.", fr: "Un couloir sans fin, dont chaque porte ouvre sur un petit monde surréaliste.", nl: "Een eindeloze gang vol deuren, die elk openen op een kleine surrealistische wereld." },
    roles: { en: "Web", fr: "Web", nl: "Web" }, cover: i("lab/corridor.webp", { en: "The Infinite Corridor", fr: "The Infinite Corridor", nl: "The Infinite Corridor" }), link: { label: "visit", href: "https://lpsigorr.github.io/corridor/" } },
  { slug: "forgotten-ideas", name: "The Internet Museum of Forgotten Ideas", kind: "lab", hidden: true,
    where: { en: "A museum of inventions humanity almost built, each with its own small experiment.", fr: "Un musée des inventions que l'humanité a failli construire, chacune avec sa petite expérience.", nl: "Een museum van uitvindingen die de mensheid bijna bouwde, elk met een eigen klein experiment." },
    roles: { en: "Web", fr: "Web", nl: "Web" }, cover: i("lab/forgotten-ideas.webp", { en: "The Internet Museum of Forgotten Ideas", fr: "The Internet Museum of Forgotten Ideas", nl: "The Internet Museum of Forgotten Ideas" }), link: { label: "visit", href: "https://lpsigorr.github.io/forgottenideas/" } },
  { slug: "accumulation-room", name: "The Accumulation Room", kind: "lab", hidden: true,
    where: { en: "A gallery that fills as you scroll, until you are asked to clear it.", fr: "Une galerie qui se remplit à mesure qu'on défile, jusqu'à ce qu'on vous propose de la vider.", nl: "Een galerij die zich vult terwijl je scrolt, tot je gevraagd wordt om ze leeg te maken." },
    roles: { en: "Web", fr: "Web", nl: "Web" }, cover: i("lab/accumulation-room.webp", { en: "The Accumulation Room", fr: "The Accumulation Room", nl: "The Accumulation Room" }), link: { label: "visit", href: "https://lpsigorr.github.io/artgallery/" } },
  { slug: "road-to-utopia", name: "Road to Utopia", kind: "lab", context: "school",
    where: { en: "A video on Travis Scott's road to Utopia.", fr: "Une vidéo sur la route de Travis Scott vers Utopia.", nl: "Een video over Travis Scotts weg naar Utopia." },
    roles: { en: "Video editing", fr: "Montage vidéo", nl: "Videomontage" }, cover: i("lab/utopia.webp", { en: "TRAVIS SCOTT in melting white letters on black", fr: "TRAVIS SCOTT en lettres blanches fondues sur fond noir", nl: "TRAVIS SCOTT in smeltende witte letters op zwart" }), link: { label: "watch", href: "https://www.youtube.com/watch?v=KibzqZZqBv4" } },
  { slug: "mbdtf", name: "MBDTF, how it was born", kind: "lab", context: "school",
    where: { en: "A paper cutout collage animation on how an album was born.", fr: "Une animation en collage de papier découpé sur la naissance d'un album.", nl: "Een collageanimatie van uitgeknipt papier over hoe een album ontstond." },
    roles: { en: "Collage", fr: "Collage", nl: "Collage" }, cover: i("lab/mbdtf.webp", { en: "Collage animation frame", fr: "Image de l'animation en collage", nl: "Beeld uit de collageanimatie" }), link: { label: "watch", href: "https://youtu.be/hAqJbdYw_u8" } },
  { slug: "cigusic", name: "Cigusic", kind: "lab", context: "school", heroWhole: true, hidden: true,
    where: { en: "An electric cigarette holder that plays music matched to the brand you smoke.", fr: "Un fume-cigarette électrique qui joue une musique assortie à la marque fumée.", nl: "Een elektrisch sigarettenpijpje dat muziek speelt die past bij het merk dat je rookt." },
    roles: { en: "Product concept, visuals", fr: "Concept produit, visuels", nl: "Productconcept, beelden" }, cover: i("lab/cigusic-cover.webp", { en: "The Cigusic logo above the cigarette holders", fr: "Le logo Cigusic au-dessus des fume-cigarettes", nl: "Het Cigusic-logo boven de sigarettenpijpjes" }), coverBg: "#111111",
    hero: { image: i("lab/cigusic.webp", { en: "The Cigusic poster: the logo above three cigarette holders", fr: "L'affiche Cigusic : le logo au-dessus de trois fume-cigarettes", nl: "De Cigusic-affiche: het logo boven drie sigarettenpijpjes" }) },
    tag: { en: "Product concept", fr: "Concept produit", nl: "Productconcept" },
    credits: [
      { role: { en: "Concept", fr: "Concept", nl: "Concept" } },
      { role: { en: "Product design", fr: "Design produit", nl: "Productontwerp" } },
      { role: { en: "Poster and visuals", fr: "Affiche et visuels", nl: "Affiche en beelden" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "Every brand has its own playlist.", fr: "Chaque marque a sa playlist.", nl: "Elk merk heeft zijn eigen playlist." },
        text: { en: "Cigusic is an electric cigarette holder that detects the brand of cigarette being smoked and plays a matching playlist through a built-in speaker. Each brand triggers its own set of songs, for a smoking experience that feels personal: technology and style, with a musical twist on a classic habit.", fr: "Cigusic est un fume-cigarette électrique qui reconnaît la marque de la cigarette fumée et joue une playlist assortie grâce à un haut-parleur intégré. Chaque marque déclenche sa propre sélection de morceaux, pour une expérience qui devient personnelle : de la technologie et du style, avec une touche musicale sur une vieille habitude.", nl: "Cigusic is een elektrisch sigarettenpijpje dat herkent welk merk sigaret er gerookt wordt en via een ingebouwde speaker een passende playlist afspeelt. Elk merk start zijn eigen selectie nummers, voor een ervaring die persoonlijk aanvoelt: technologie en stijl, met een muzikale twist aan een oude gewoonte." } },
      { type: "images", layout: "three", items: [
        i("lab/cigusic-blue.webp", { en: "A blue pack beside the holder, with its playlist above", fr: "Un paquet bleu à côté du fume-cigarette, avec sa playlist au-dessus", nl: "Een blauw pakje naast het pijpje, met de playlist erboven" }),
        i("lab/cigusic-beige.webp", { en: "A yellow pack beside the holder, with its playlist above", fr: "Un paquet jaune à côté du fume-cigarette, avec sa playlist au-dessus", nl: "Een geel pakje naast het pijpje, met de playlist erboven" }),
        i("lab/cigusic-red.webp", { en: "A red pack beside the holder, with its playlist above", fr: "Un paquet rouge à côté du fume-cigarette, avec sa playlist au-dessus", nl: "Een rood pakje naast het pijpje, met de playlist erboven" }),
      ], caption: { en: "Three brands, three playlists.", fr: "Trois marques, trois playlists.", nl: "Drie merken, drie playlists." } },
      { type: "images", layout: "wide", items: [ i("lab/cigusic-news.webp", { en: "A fake magazine page about Cigusic, made for the concept", fr: "Une fausse page de magazine sur Cigusic, réalisée pour le concept", nl: "Een nep-tijdschriftpagina over Cigusic, gemaakt voor het concept" }) ],
        caption: { en: "A fake news page, made only for the concept. The story is invented, Johnny Depp has no link to Cigusic, and no money was made from it.", fr: "Une fausse page d'actualité, réalisée uniquement pour le concept. L'histoire est inventée, Johnny Depp n'a aucun lien avec Cigusic, et aucun argent n'en a été tiré.", nl: "Een nepnieuwspagina, enkel gemaakt voor het concept. Het verhaal is verzonnen, Johnny Depp heeft niets met Cigusic te maken, en er is geen geld mee verdiend." } },
    ],
    end: { en: "A musical twist on a classic habit.", fr: "Une touche musicale sur une vieille habitude.", nl: "Een muzikale twist aan een oude gewoonte." } },
  { slug: "eregum", name: "Eregum", kind: "lab", context: "school", hidden: true,
    where: { en: "A fictional chewing gum brand: name, logo, packaging and posters.", fr: "Une marque fictive de chewing-gum : nom, logo, emballage et affiches.", nl: "Een fictief kauwgommerk: naam, logo, verpakking en affiches." },
    roles: { en: "Identity, packaging", fr: "Identité, emballage", nl: "Identiteit, verpakking" }, cover: i("lab/eregum.webp", { en: "The Eregum logo", fr: "Le logo Eregum", nl: "Het Eregum-logo" }), coverBg: "#000000",
    // a lab entry with blocks gets its own page (same template as a case study) and is clickable in the lab
    hero: { image: i("lab/eregum.webp", { en: "The Eregum logo", fr: "Le logo Eregum", nl: "Het Eregum-logo" }) },
    tag: { en: "Brand identity and packaging", fr: "Identité de marque et emballage", nl: "Merkidentiteit en verpakking" },
    credits: [
      { role: { en: "Concept and name", fr: "Concept et nom", nl: "Concept en naam" } },
      { role: { en: "Logo", fr: "Logo", nl: "Logo" } },
      { role: { en: "Packaging", fr: "Emballage", nl: "Verpakking" } },
      { role: { en: "Posters and Instagram visuals", fr: "Affiches et visuels Instagram", nl: "Affiches en Instagram-beelden" } },
    ],
    blocks: [
      { type: "lead",
        line: { en: "A chewing gum brand, invented from scratch.", fr: "Une marque de chewing-gum, inventée de A à Z.", nl: "Een kauwgommerk, van nul bedacht." },
        text: { en: "A fictional brand built from nothing: name, concept, logo, packaging and promotional material. Of several directions, the most provocative one won: EREGUM, a gum designed to improve sexual performance, directly inspired by Viagra. That one idea gave every design decision a clear direction.", fr: "Une marque fictive partie de rien : nom, concept, logo, emballage et supports promotionnels. Parmi plusieurs pistes, la plus provocante l'a emporté : EREGUM, un chewing-gum conçu pour améliorer les performances sexuelles, directement inspiré du Viagra. Cette seule idée a donné une direction claire à chaque choix de design.", nl: "Een fictief merk, opgebouwd vanuit het niets: naam, concept, logo, verpakking en promotiemateriaal. Van de verschillende richtingen won de meest provocerende: EREGUM, een kauwgom die seksuele prestaties moet verbeteren, rechtstreeks geïnspireerd op Viagra. Dat ene idee gaf elke ontwerpkeuze een duidelijke richting." } },
      { type: "images", layout: "two", items: [
        i("lab/eregum-box.webp", { en: "The Eregum box with one sachet", fr: "La boîte Eregum avec un sachet", nl: "De Eregum-doos met één zakje" }),
        i("lab/eregum-pack.webp", { en: "The packaging laid flat", fr: "L'emballage à plat", nl: "De verpakking, uitgevouwen" }),
      ], caption: { en: "The packaging takes its cue from condom boxes. The gum comes in small sachets of ten pieces.", fr: "L'emballage s'inspire des boîtes de préservatifs. Les chewing-gums sont glissés dans de petits sachets de dix pièces.", nl: "De verpakking is geïnspireerd op condoomdoosjes. De kauwgom zit in kleine zakjes van tien stuks." } },
    ],
    end: { en: "A fictional product, a complete brand.", fr: "Un produit fictif, une marque complète.", nl: "Een fictief product, een compleet merk." } },
  { slug: "soldias", name: "SOLDIAS", kind: "lab", hidden: true,
    where: { en: "A brand and its site, built on endurance and loyalty.", fr: "Une marque et son site, bâtis sur l'endurance et la loyauté.", nl: "Een merk en zijn website, gebouwd op uithouding en loyaliteit." },
    roles: { en: "Identity, web", fr: "Identité, web", nl: "Identiteit, web" }, cover: i("lab/soldias.webp", { en: "The SOLDIAS website", fr: "Le site SOLDIAS", nl: "De SOLDIAS-website" }), link: { label: "visit", href: "https://lpsigorr.github.io/soldias/#/" } },
  { slug: "roast-and-ritual", name: "Roast and Ritual", kind: "lab", hidden: true,
    where: { en: "A website for a coffee shop concept.", fr: "Un site pour un concept de coffee shop.", nl: "Een website voor een koffiebarconcept." },
    roles: { en: "Web design", fr: "Webdesign", nl: "Webdesign" }, cover: i("lab/roast-and-ritual.webp", { en: "The Roast and Ritual website", fr: "Le site Roast and Ritual", nl: "De Roast and Ritual-website" }), link: { label: "visit", href: "https://lpsigorr.github.io/coffee/" } },
];

export const cases = projects.filter((p) => p.kind === "case");
export const lab = projects.filter((p) => p.kind === "lab" && !p.hidden);
/** Every project that has its own page: the case studies, and lab entries that have blocks. */
export const pages = projects.filter((p) => !p.hidden && (p.kind === "case" || p.blocks));

export function nextCase(slug: string): Project {
  const idx = cases.findIndex((p) => p.slug === slug);
  return cases[(idx + 1) % cases.length];
}
