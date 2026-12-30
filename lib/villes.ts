/**
 * Données locales réelles par ville, utilisées par app/intervention/[ville]/page.tsx
 *
 * Objectif SEO : sortir du contenu « template » (même page × N villes = doorway pages,
 * pénalisées par Google). Chaque ville doit avoir un contenu factuellement unique :
 * climat local, typologie du bâti, communes réellement desservies, FAQ locale.
 *
 * Règle de rédaction : que du factuel vérifiable (géographie, climat, matériaux de
 * construction locaux). Aucune référence client inventée, aucun chiffre non sourcé.
 */

export type Facteur = { titre: string; texte: string };
export type FaqLocale = { q: string; r: string };

export type VilleData = {
  slug: string;
  nom: string;
  /** Article + nom pour les tournures « intervention à Montpellier » */
  departement: string;
  codeDept: string;
  region: string;
  /** Délai de mobilisation depuis Montpellier. Pages avec « axe » : délai du photovoltaïque
   *  au robot uniquement (Monsef, 30/12/2026), jamais une promesse pour le drone. */
  delai: string;
  /** Accroche courte pour la meta description (150 car. max une fois assemblée) */
  accroche: string;
  /** Title Google calé sur la requête qui amène réellement des impressions (GSC).
   *  50 caractères max : le gabarit du layout ajoute « | Ellipsys » (10 car.). */
  titreSeo?: string;
  /** Meta description complète (140-155 car.), prioritaire sur l'assemblage
   *  « Ville (dept) : accroche Devis sous 24 h. » */
  descriptionSeo?: string;
  /** 2 paragraphes uniques, le cœur du contenu local */
  intro: string[];
  /** Ce qui dégrade spécifiquement les bâtiments ici */
  facteurs: Facteur[];
  /** Typologie du bâti local */
  typologies: string[];
  /** Quartiers cités dans le texte, longue traîne */
  quartiers: string[];
  /** Communes réellement desservies depuis cette base */
  communes: string[];
  /** 3 questions locales, alimentent aussi le JSON-LD FAQPage */
  faq: FaqLocale[];
  /** Photo d'en-tête (sinon : table cityImages du gabarit) */
  image?: string;
  /** Axe Montpellier → Nîmes : titre et liens centrés sur toiture, hydrofuge et façade */
  axe?: "montpellier" | "nimes";
};

import { VILLES_MONTPELLIER_NIMES } from "./villesMontpellierNimes";

export const VILLES: Record<string, VilleData> = {
  ...VILLES_MONTPELLIER_NIMES,
  // ────────────────────────────────────────────────────────────────────────
  montpellier: {
    slug: "montpellier",
    axe: "montpellier",
    nom: "Montpellier",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Base opérationnelle Ellipsys. Devis sous 24 h sur Montpellier et les 31 communes de la Métropole.",
    titreSeo: "Nettoyage toiture, façade, solaire à Montpellier",
    descriptionSeo:
      "Montpellier (34), notre base : démoussage de toiture, nettoyage de façade et de panneaux solaires par drone, sans échafaudage. Devis sous 24 h.",
    intro: [
      "Montpellier est notre base opérationnelle : nos drones et notre robot de nettoyage partent du 159 rue de Thor, ce qui nous permet d'intervenir sur toute la Métropole sans frais de déplacement. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Montpellier est aussi la ville où nous connaissons le mieux le bâti, et ses points faibles.",
      "Le parc immobilier montpelliérain pose trois problèmes très concrets. Les toitures en tuile canal des villas des années 1970-1990, majoritaires de Grabels à Vendargues, sont fragiles : elles ne supportent ni la circulation d'un couvreur ni le nettoyage haute pression. Les façades en béton architectonique d'Antigone et les résidences récentes de Port Marianne s'encrassent vite sous l'effet combiné de la pollution urbaine et des vents de sud-est. Enfin, l'Occitanie est la première région photovoltaïque de France : la densité d'installations résidentielles et de centrales au sol autour de Montpellier est telle que la perte de rendement liée à l'encrassement représente un manque à gagner mesurable dès la première année.",
    ],
    facteurs: [
      {
        titre: "Épisodes de sable saharien",
        texte: "Plusieurs fois par an, des remontées de poussière saharienne déposent un film minéral sur les panneaux solaires et les façades claires. Sur du photovoltaïque, c'est le facteur de perte de rendement le plus brutal et le plus rapide de la région.",
      },
      {
        titre: "Vent marin et proximité de l'étang",
        texte: "À moins de 10 km du littoral, l'air chargé en sel accélère l'encrassement des surfaces vitrées et l'apparition de voiles blanchâtres sur les enduits, en particulier sur Lattes, Pérols et Villeneuve-lès-Maguelone.",
      },
      {
        titre: "Alternance sécheresse / pluies intenses",
        texte: "Les fortes pluies d'automne après des mois secs sont le déclencheur classique des mousses et lichens sur les tuiles canal, surtout sur les versants nord peu ensoleillés du croissant nord de la métropole.",
      },
    ],
    typologies: [
      "Villas des années 1970-1990 en tuile canal",
      "Résidences récentes de Port Marianne et du Millénaire",
      "Béton architectonique du quartier Antigone",
      "Mas et bâti ancien du nord de la métropole",
      "Copropriétés des années 1960-1970",
      "Entrepôts et bâtiments logistiques de Garosud et Odysseum",
    ],
    quartiers: [
      "Écusson", "Antigone", "Port Marianne", "Les Beaux-Arts", "Hôpitaux-Facultés",
      "Aiguelongue", "Croix d'Argent", "Odysseum", "Millénaire",
    ],
    communes: [
      "Castelnau-le-Lez", "Lattes", "Pérols", "Jacou", "Clapiers", "Le Crès",
      "Montferrier-sur-Lez", "Saint-Clément-de-Rivière", "Saint-Gély-du-Fesc", "Assas",
      "Grabels", "Juvignac", "Saint-Jean-de-Védas", "Lavérune", "Pignan", "Fabrègues",
      "Vendargues", "Teyran", "Prades-le-Lez", "Baillargues", "Saussan", "Villeneuve-lès-Maguelone",
    ],
    faq: [
      {
        q: "Intervenez-vous en centre-ville de Montpellier, dans l'Écusson ?",
        r: "Oui. L'Écusson est un secteur dense, avec des rues étroites où l'installation d'un échafaudage est souvent impossible ou très coûteuse en autorisation de voirie. C'est exactement le cas d'usage du drone : nous intervenons depuis un point de décollage réduit, sans emprise au sol, sans arrêté de circulation. Les vols en zone peuplée sont couverts par nos scénarios STS-01 / STS-02 et déclarés à la DGAC.",
      },
      {
        q: "À quelle fréquence faut-il nettoyer des panneaux solaires à Montpellier ?",
        r: "Un nettoyage par an suffit dans la plupart des cas, idéalement au printemps après la saison des remontées sahariennes. Sur une installation proche d'une zone agricole, d'un axe routier ou du littoral, deux passages annuels sont plus pertinents. Nous mesurons l'encrassement avant intervention plutôt que d'appliquer une fréquence théorique.",
      },
      {
        q: "Combien coûte un démoussage de toiture à Montpellier ?",
        r: "Le prix dépend de la surface, de la pente, de l'état d'encrassement et du traitement retenu (démoussage seul ou démoussage + hydrofuge). Nous établissons un devis gratuit sous 24 h. Sur Montpellier et la Métropole, il n'y a pas de frais de déplacement puisque nous partons de notre base.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  nimes: {
    slug: "nimes",
    axe: "nimes",
    nom: "Nîmes",
    departement: "Gard",
    codeDept: "30",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Pierre calcaire, secteur sauvegardé, épisodes cévenols : un nettoyage doux, sans échafaudage.",
    titreSeo: "Nettoyage par drone à Nîmes, façades et toitures",
    descriptionSeo:
      "Nîmes (30) : façades en pierre calcaire et toitures en tuile romane nettoyées par drone, sans haute pression, même en secteur sauvegardé. Devis 24 h.",
    intro: [
      "Nîmes est à 50 minutes de notre base montpelliéraine : nous y intervenons régulièrement, avec une contrainte que peu de villes imposent aussi fortement, la pierre. Le calcaire nîmois, extrait historiquement des carrières de Barutel et de Lens, constitue l'essentiel du bâti ancien intra-muros. C'est un matériau tendre et poreux, incompatible avec tout nettoyage haute pression.",
      "L'autre spécificité nîmoise est réglementaire. Une grande partie du centre est en secteur sauvegardé et relève de l'avis des Architectes des Bâtiments de France. Les méthodes agressives y sont proscrites, et l'installation d'un échafaudage sur une rue étroite du quartier de l'Écusson relève souvent du parcours du combattant administratif. Un nettoyage par drone, sans emprise au sol et sans contact abrasif, répond aux deux contraintes en même temps.",
    ],
    facteurs: [
      {
        titre: "Croûtes noires sur la pierre calcaire",
        texte: "La pollution atmosphérique réagit chimiquement avec le calcaire et forme des croûtes gypseuses noires, très visibles sur les hôtels particuliers de l'Écusson. Elles se traitent par nettoyage doux à basse pression, jamais par abrasion.",
      },
      {
        titre: "Épisodes cévenols",
        texte: "Les pluies violentes d'automne, caractéristiques du Gard, saturent les toitures d'eau en quelques heures. C'est le déclencheur principal des développements de mousses sur les tuiles romanes des versants nord.",
      },
      {
        titre: "Poussières calcaires de garrigue",
        texte: "Le vent qui descend de la garrigue nîmoise transporte des particules calcaires très fines qui se déposent sur les panneaux solaires et forment, avec l'humidité matinale, un dépôt adhérent difficile à éliminer par la pluie seule.",
      },
    ],
    typologies: [
      "Hôtels particuliers en pierre calcaire de l'Écusson",
      "Mas gardois et bâti rural en périphérie",
      "Toitures en tuile romane",
      "Immeubles de rapport du XIXᵉ siècle",
      "Zones d'activité de la Ville Active et de Grézan",
      "Bâtiments agricoles et caves des Costières",
    ],
    quartiers: [
      "Écusson", "Ville Active", "Chemin Bas d'Avignon", "Costières",
      "Mas de Mingue", "Route d'Alès", "Camplanier",
    ],
    communes: [
      "Caissargues", "Milhaud", "Bouillargues", "Marguerittes", "Saint-Gilles",
      "Manduel", "Redessan", "Garons", "Rodilhan", "Poulx", "Bernis", "Générac",
      "Nages-et-Solorgues", "Bezouce", "Saint-Césaire",
    ],
    faq: [
      {
        q: "Peut-on nettoyer une façade en pierre nîmoise sans l'abîmer ?",
        r: "Oui, à condition de bannir la haute pression. Le calcaire de Barutel est tendre : un jet puissant arrache la couche superficielle, ouvre la porosité et accélère le réencrassement. Nous travaillons à basse pression avec de l'eau filtrée, sans additif abrasif, une méthode compatible avec les prescriptions des Architectes des Bâtiments de France.",
      },
      {
        q: "Faut-il une autorisation pour un nettoyage en secteur sauvegardé à Nîmes ?",
        r: "Pour un nettoyage d'entretien sans modification d'aspect, il n'y a généralement pas de déclaration préalable à déposer. En revanche, dès qu'un traitement modifie la teinte ou l'aspect de la façade (hydrofuge coloré, ravalement), l'avis de l'ABF est requis. Nous vous indiquons le cas dans lequel vous vous trouvez avant d'établir le devis.",
      },
      {
        q: "Intervenez-vous sur les bâtiments agricoles des Costières ?",
        r: "Oui, c'est même l'un de nos terrains les plus fréquents dans le Gard : toitures de caves, hangars, bâtiments d'exploitation, et surtout les installations photovoltaïques posées sur ces grandes surfaces. Notre robot traite jusqu'à 1 200 m² par heure sur du panneau, ce qui rend l'intervention rentable même sur de très grandes toitures.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  beziers: {
    slug: "beziers",
    nom: "Béziers",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 72 h",
    accroche: "Tuile canal du centre, caves et hangars du Biterrois : toitures, façades et panneaux solaires nettoyés par drone et robot.",
    titreSeo: "Démoussage toiture et panneaux solaires à Béziers",
    descriptionSeo:
      "Béziers (34) : démoussage de toiture en tuile canal par drone, panneaux solaires de hangars et de caves au robot, sans échafaudage. Devis sous 24 h.",
    intro: [
      "Béziers a deux mondes de toitures. Le centre historique est un site patrimonial remarquable de 288 ha, que la Ville présente comme l'un des plus grands de France : la tuile canal en terre cuite y domine, le plan de sauvegarde exécutoire depuis février 2026 l'impose sur les immeubles protégés, et les travaux extérieurs y sont soumis à l'avis conforme de l'Architecte des Bâtiments de France. Autour, plus de la moitié des résidences principales datent de 1946 à 1990, selon l'INSEE ; plus loin, l'arrière-pays viticole aligne caves, chais et hangars agricoles aux très grandes toitures.",
      "Sur une tuile canal ancienne, le démoussage ne se fait ni au nettoyeur haute pression, qui arrache la surface de la tuile, ni en marchant sur une couverture posée en courant et en couvert, où les tuiles cassent sous le pied. Notre drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide : mousses et lichens meurent, puis se détachent avec les pluies, au fil des semaines. L'hydrofuge, en option, s'applique sur une toiture propre et sèche et la protège 5 à 8 ans selon l'exposition.",
      "Le climat biterrois est sec, 555 mm de pluie par an à la station de Béziers-Vias, mais les pluies arrivent en épisodes violents : octobre est le mois le plus arrosé, et la commune a connu dix-neuf arrêtés de catastrophe naturelle pour inondations depuis 1982. Le marin, vent de sud-est humide, accompagne ces épisodes ; la tramontane, appelée cers quand elle vient de l'ouest, souffle fort, avec près de 78 jours par an de rafales à 58 km/h ou plus. Les versants nord, à l'abri du soleil, restent humides et se couvrent de mousses.",
      "Sur les hangars agricoles, les caves coopératives et les bâtiments d'activité du Biterrois, nous nettoyons les panneaux solaires au robot jusqu'à 25° de pente, au drone au-delà, à l'eau filtrée et sans détergent. Dans le centre historique, le plan de sauvegarde n'admet les panneaux que sur les versants non visibles de l'espace public : là où il y en a, le drone les nettoie sans passer sur la tuile.",
      "Nous partons de Montpellier, à environ 1 h de route, et mobilisons une équipe sous 72 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant). Le devis est gratuit et établi sous 24 h.",
    ],
    facteurs: [
      {
        titre: "Épisodes méditerranéens d'automne",
        texte: "Octobre est le mois le plus arrosé à la station de Béziers-Vias, qui a relevé 174 mm en une seule journée en septembre 2005. Ces pluies détrempent les toitures ; une couverture qui sèche mal se colonise vite de mousses.",
      },
      {
        titre: "Tuile canal ancienne et versants nord",
        texte: "La tuile canal en terre cuite est poreuse. Sur les versants à l'ombre, elle garde l'humidité et se couvre de mousses et de lichens, qui retiennent l'eau et gagnent peu à peu toute la couverture.",
      },
      {
        titre: "Sécheresses et argiles",
        texte: "Cinq arrêtés de catastrophe naturelle pour sécheresse ont été pris depuis 2016, et l'exposition au retrait-gonflement des argiles est moyenne sur la plus grande partie de la commune. Les mouvements du sol peuvent fissurer les façades : une inspection par drone les repère avant un nettoyage.",
      },
      {
        titre: "Poussières agricoles et viticoles",
        texte: "Les travaux de vigne et les périodes de récolte remettent en suspension des particules terreuses qui se fixent sur les panneaux photovoltaïques et les bardages des bâtiments d'exploitation.",
      },
    ],
    typologies: [
      "Immeubles et hôtels particuliers du centre historique, en tuile canal",
      "Maisons et immeubles construits de 1946 à 1990",
      "Maisons de maître vigneronnes",
      "Caves coopératives et chais de grande surface",
      "Hangars agricoles équipés en photovoltaïque",
      "Bâtiments d'activité et zones commerciales",
    ],
    quartiers: ["Centre historique", "Faubourg", "La Devèze", "Iranget-Grangette", "Hauts de Badones-Montimas", "Montimaran", "Champ de Mars", "La Crouzette"],
    communes: [
      "Villeneuve-lès-Béziers", "Boujan-sur-Libron", "Sérignan", "Valras-Plage",
      "Sauvian", "Cers", "Corneilhan", "Lignan-sur-Orb", "Maraussan", "Bassan",
      "Espondeilhan", "Servian", "Vendres", "Portiragnes",
    ],
    faq: [
      {
        q: "Peut-on démousser une toiture en tuile canal dans le centre historique de Béziers ?",
        r: "Oui. Le centre est un site patrimonial remarquable : les travaux extérieurs y sont soumis à l'avis conforme de l'Architecte des Bâtiments de France, et le plan de sauvegarde impose la tuile canal sur les immeubles protégés. Il ne fixe pas de règle particulière pour le démoussage, et un simple nettoyage ne change en principe pas l'aspect de la toiture ; renseignez-vous tout de même auprès du service urbanisme de la Ville avant l'intervention. Le drone traite la couverture sans que personne ne marche sur les tuiles.",
      },
      {
        q: "Pourquoi ne pas démousser au nettoyeur haute pression ?",
        r: "Parce qu'il arrache la surface de la tuile canal et la rend plus poreuse : les mousses reviennent plus vite. Il oblige aussi à marcher sur la toiture, où des tuiles anciennes cassent. Le drone pulvérise un produit biocide autorisé qui tue mousses et lichens ; ils se détachent ensuite avec les pluies, au fil des semaines.",
      },
      {
        q: "Quand démousser sa toiture à Béziers ?",
        r: "Par temps sec et sans vent fort, de préférence au printemps ou au début de l'automne, avant les épisodes de pluie d'octobre. En zone habitée, le vol de drone se déclare en préfecture au moins 10 jours ouvrés avant : mieux vaut demander le devis quelques semaines à l'avance.",
      },
      {
        q: "Pouvez-vous nettoyer la toiture photovoltaïque d'un hangar agricole ?",
        r: "Oui, c'est un de nos cas d'usage principaux dans le Biterrois. Notre robot de nettoyage traite jusqu'à 1 200 m² par heure et franchit des pentes jusqu'à 25°, avec une brosse de 1,20 m qui évacue les particules vers le bas sans les redéposer. Sur un hangar de plusieurs milliers de mètres carrés, l'intervention se fait en une journée, sans arrêt d'exploitation.",
      },
      {
        q: "Quel délai pour intervenir à Béziers ?",
        r: "Nous partons de Montpellier, à environ 1 h de route. Nous mobilisons une équipe sous 72 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant), et le devis est établi gratuitement sous 24 h après votre demande.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  sete: {
    slug: "sete",
    nom: "Sète",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 48 h",
    accroche: "Quartier Haut, Mont Saint-Clair et front de mer : toitures et façades nettoyées par drone, sans échafaudage ni nacelle.",
    titreSeo: "Démoussage toiture et façade par drone à Sète",
    descriptionSeo:
      "Sète (34) : démoussage de toiture en tuile canal et façades de copropriété nettoyées par drone, du Quartier Haut au Mont Saint-Clair. Devis sous 24 h.",
    intro: [
      "Sète est une ville de copropriétés : plus de huit logements sur dix sont des appartements, et une résidence sur cinq est secondaire, selon l'INSEE. Un tiers des résidences principales datent des années 1971 à 1990. Entre la mer et l'étang de Thau, les immeubles du centre, du Quartier Haut et de la Corniche, comme les villas accrochées au Mont Saint-Clair, posent la même question : comment entretenir une toiture ou une façade quand la rue est étroite, la pente forte et la nacelle difficile à installer ? Le drone y répond, sans échafaudage.",
      "Le cœur historique est couvert par un site patrimonial remarquable, étendu au Mont Saint-Clair, à la Corniche, au port, aux canaux et à la Pointe Courte. Les fiches de l'Architecte des Bâtiments de France diffusées par la Ville présentent la tuile canal en terre cuite comme la couverture du bâti ancien, avec un faîtage maçonné à la chaux et le réemploi des tuiles anciennes. L'église Saint-Louis est classée monument historique ; le théâtre Molière, le phare du Mont Saint-Clair et les anciens entrepôts Dubonnet, toitures comprises, sont inscrits. Sur ces couvertures, on ne démousse ni au nettoyeur haute pression, qui arrache la surface de la tuile, ni en marchant dessus.",
      "Notre drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide : mousses et lichens meurent, puis se détachent avec les pluies, au fil des semaines. Ces pluies sont rares à Sète, 543 mm par an à la station Météo-France de la ville, et concentrées en automne : octobre est le mois le plus arrosé. Sur les versants nord et à l'ombre, l'humidité qu'elles laissent suffit aux mousses. L'hydrofuge, en option, s'applique sur une toiture propre et sèche et la protège 5 à 8 ans selon l'exposition.",
      "Depuis notre base de Montpellier, nous mobilisons une équipe sous 48 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant). Le devis est gratuit et établi sous 24 h.",
    ],
    facteurs: [
      {
        titre: "Sel et vent de mer",
        texte: "Le sel déposé par le vent de mer forme un voile sur les façades claires et les vitrages, retient l'humidité et fixe les poussières. Les menuiseries et les fixations métalliques exposées se corrodent.",
      },
      {
        titre: "Coups de mer",
        texte: "Sète a fait l'objet d'arrêtés de catastrophe naturelle pour chocs de vagues en 1997 et en 2014, et son plan de prévention des risques intègre la submersion marine. Après un coup de mer, une inspection par drone vérifie toitures et façades exposées sans monter dessus.",
      },
      {
        titre: "Pluies d'automne et versants nord",
        texte: "Octobre est le mois le plus arrosé à la station de Sète. Une couverture qui sèche mal, à l'ombre ou orientée au nord, se colonise de mousses et de lichens.",
      },
      {
        titre: "Accès contraints du Mont Saint-Clair",
        texte: "Les fortes pentes et les voies étroites du Quartier Haut et de la Corniche rendent la nacelle difficile à installer et l'échafaudage disproportionné. Le drone décolle depuis un point réduit et travaille sans emprise au sol.",
      },
    ],
    typologies: [
      "Immeubles anciens du centre et du Quartier Haut, en tuile canal",
      "Copropriétés des années 1970 et 1980",
      "Villas en forte pente du Mont Saint-Clair",
      "Immeubles de front de mer et de la Corniche",
      "Mas conchylicoles du bassin de Thau",
      "Bâtiments portuaires",
    ],
    quartiers: ["Quartier Haut", "Mont Saint-Clair", "La Corniche", "Pointe Courte", "Île de Thau", "Barrou", "Villeroy"],
    communes: [
      "Frontignan", "Balaruc-les-Bains", "Balaruc-le-Vieux", "Marseillan", "Mèze",
      "Bouzigues", "Poussan", "Gigean", "Vic-la-Gardiole", "Loupian", "Villeveyrac",
    ],
    faq: [
      {
        q: "Peut-on démousser une toiture en tuile canal dans le centre ancien de Sète ?",
        r: "Oui. Le cœur historique est dans un site patrimonial remarquable : les travaux qui modifient l'aspect extérieur y passent par l'avis de l'Architecte des Bâtiments de France. Un simple nettoyage ne change en principe pas l'aspect de la toiture ; renseignez-vous tout de même auprès du service urbanisme de la Ville. Le drone traite la couverture sans que personne ne marche sur les tuiles, avec un produit biocide autorisé appliqué par des applicateurs certifiés Certibiocide.",
      },
      {
        q: "Un nettoyage suffit-il à protéger une façade exposée aux embruns ?",
        r: "Le nettoyage seul retire le dépôt existant mais ne ralentit pas le suivant. Sur le front de mer sétois, nous recommandons d'associer le nettoyage à un traitement hydrofuge : il réduit la porosité du support, limite la fixation du sel et espace les entretiens suivants.",
      },
      {
        q: "Peut-on faire voler un drone au-dessus du port de Sète ?",
        r: "Certaines zones, comme les abords d'aérodromes, comportent des restrictions. Nous vérifions le statut de la zone avant chaque intervention et, en zone habitée, déclarons le vol en préfecture via AlphaTango au moins 10 jours ouvrés avant. Ces démarches font partie de la prestation : vous n'avez aucune formalité à gérer.",
      },
      {
        q: "Les aides aux copropriétés du centre ancien couvrent-elles l'entretien de la toiture ?",
        r: "L'opération programmée d'amélioration de l'habitat des quartiers anciens de Sète, menée de 2022 à 2027 par l'agglomération, l'Anah et la Ville, accompagne des travaux sur les toitures et les façades des copropriétés. Un démoussage ou un nettoyage seul n'en relève pas forcément : renseignez-vous auprès de la Maison de l'Habitat de l'agglomération avant de lancer les travaux.",
      },
      {
        q: "À quelle fréquence entretenir un bâtiment en bord de mer à Sète ?",
        r: "Plus souvent qu'à l'intérieur des terres, sans règle fixe : tout dépend de l'exposition au vent de mer et à l'ombre. Nous en jugeons sur place, photos à l'appui. Pour les panneaux solaires, un à deux passages par an suffisent en général, selon l'encrassement.",
      },
      {
        q: "Quel délai pour une intervention à Sète ?",
        r: "Depuis notre base de Montpellier, nous mobilisons une équipe sous 48 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant), avec un devis gratuit établi sous 24 h.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  perpignan: {
    slug: "perpignan",
    nom: "Perpignan",
    departement: "Pyrénées-Orientales",
    codeDept: "66",
    region: "Occitanie",
    delai: "Sous 72 h",
    accroche: "Tramontane, ensoleillement record et parc photovoltaïque dense : nettoyage drone et robot dans le 66.",
    titreSeo: "Nettoyage de panneaux solaires à Perpignan",
    descriptionSeo:
      "Perpignan (66) : nettoyage de panneaux solaires et photovoltaïques par robot et drone, des toitures aux centrales au sol. Devis sous 24 h.",
    intro: [
      "Ellipsys Solutions nettoie les panneaux solaires des professionnels à Perpignan et dans les Pyrénées-Orientales : centrales au sol au robot, serres, hangars et ombrières par robot ou par drone, à l'eau filtrée et sans détergent, sans arrêt de production. L'équipe, habilitée B0-H0-H0V, part de Montpellier et se mobilise sous 72 h (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant) ; chaque intervention donne lieu à un compte rendu photo avant et après.",
      "Perpignan cumule deux caractéristiques qui en font un terrain particulier : le département des Pyrénées-Orientales est l'un des plus ensoleillés de France, et l'un des plus ventés. Cet ensoleillement a fait du Roussillon un territoire à très forte densité photovoltaïque, des toitures résidentielles aux grandes centrales au sol du secteur de Rivesaltes et des Corbières.",
      "La tramontane, elle, est un facteur d'encrassement largement sous-estimé. Elle souffle fort et souvent, et transporte en permanence des particules fines : poussières de garrigue, sables, résidus agricoles. Sur un panneau photovoltaïque, cela signifie un réencrassement rapide entre deux pluies, et dans un département où les précipitations sont rares, la pluie ne joue pratiquement pas son rôle de nettoyage naturel. C'est le contexte où l'écart de rendement entre un parc entretenu et un parc laissé en l'état est le plus élevé.",
      "Sur les panneaux solaires du Roussillon, trois sources d'encrassement se cumulent. La tramontane d'abord, qui charge les modules en poussières de la plaine, des vignes et des vergers. Les épisodes de sable saharien ensuite, plusieurs fois par an : leur argile forme avec une pluie faible une pellicule adhérente que l'averse suivante ne rince pas. L'environnement agricole enfin, avec les serres photovoltaïques et les hangars équipés de la plaine maraîchère et arboricole, exposés aux poussières de travail du sol, aux pollens et aux fientes. Nous nettoyons ces installations par robot ou par drone, à l'eau filtrée et sans détergent, sans que personne ne marche sur la couverture, une précaution indispensable sur une serre ou sur un hangar aux plaques fragiles.",
      "Pour les professionnels du 66, le nettoyage de panneaux solaires porte sur trois familles d'installations. Les centrales au sol, que nous nettoyons toutes au robot. Les serres et hangars photovoltaïques de la plaine du Roussillon. Les projets agrivoltaïques enfin, au-dessus de vignes, de vergers ou de prairies, où aucun produit ne doit retomber sur les cultures ni sur les animaux. Sur la bande littorale, de Canet-en-Roussillon à Argelès-sur-Mer, s'ajoute le sel marin porté par les vents de mer : un dépôt fin qui retient l'humidité et la poussière, et qu'une eau peu minéralisée retire sans laisser de traces. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; dans les Pyrénées-Orientales, nous intervenons sur projet, avec la même méthode et les mêmes pilotes.",
    ],
    facteurs: [
      {
        titre: "Tramontane et particules en suspension",
        texte: "Un vent fort et fréquent maintient en permanence des poussières en suspension. Sur du photovoltaïque, le dépôt se reforme en quelques semaines après un nettoyage, d'où l'importance de raisonner en rendement mesuré plutôt qu'en fréquence théorique.",
      },
      {
        titre: "Déficit pluviométrique",
        texte: "Les Pyrénées-Orientales connaissent un déficit de précipitations marqué. Sans pluie régulière, aucun rinçage naturel : les dépôts s'accumulent et se cimentent, ce qui rend le nettoyage tardif nettement plus difficile.",
      },
      {
        titre: "Chaleur estivale extrême",
        texte: "Les fortes chaleurs cuisent littéralement les salissures sur le verre des panneaux et sur les enduits de façade. Un dépôt laissé une saison entière adhère beaucoup plus fortement qu'un dépôt récent.",
      },
      {
        titre: "Sel marin sur le littoral",
        texte: "De Canet-en-Roussillon à Argelès-sur-Mer, les vents de mer déposent un voile salin sur les modules. Il retient l'humidité et la poussière, et forme avec le sable un film que la pluie rare ne rince pas. Un rinçage à l'eau peu minéralisée le retire sans laisser de traces.",
      },
    ],
    typologies: [
      "Centrales photovoltaïques au sol du secteur de Rivesaltes",
      "Serres et hangars agricoles photovoltaïques de la plaine du Roussillon",
      "Installations agrivoltaïques au-dessus de vignes, de vergers ou de prairies",
      "Toitures en tuile catalane",
      "Mas catalans et bâti rural du Roussillon",
      "Façades enduites du centre historique",
      "Bâtiments logistiques de la zone Saint-Charles",
      "Résidences et immeubles du Moulin à Vent",
    ],
    quartiers: [
      "Centre historique", "Saint-Jacques", "Le Vernet", "Moulin à Vent",
      "Las Cobas", "Saint-Martin", "Saint-Charles",
    ],
    communes: [
      "Cabestany", "Canet-en-Roussillon", "Saint-Estève", "Rivesaltes", "Le Soler",
      "Toulouges", "Pollestres", "Bompas", "Saleilles", "Villeneuve-de-la-Raho",
      "Thuir", "Elne", "Argelès-sur-Mer",
    ],
    faq: [
      {
        q: "Qui nettoie les centrales solaires et les panneaux des professionnels à Perpignan ?",
        r: "Ellipsys Solutions, basée à Montpellier, intervient dans les Pyrénées-Orientales : centrales au sol, serres et hangars photovoltaïques, installations agrivoltaïques, toitures d'entreprises. Toutes les centrales sont nettoyées au robot, les toitures et les serres par robot ou par drone, à l'eau filtrée et sans détergent. Nos chantiers documentés, 143 000 m² de centrales au sol, sont présentés sur notre page réalisations.",
      },
      {
        q: "Comment se déroule le nettoyage de panneaux solaires d'un site professionnel à Perpignan ?",
        r: "En quatre temps : repérage par drone (accès, pente, point d'eau), plan de prévention avec l'exploitant, nettoyage par une équipe habilitée B0-H0-H0V, puis compte rendu avec photos avant et après et anomalies relevées. L'installation continue de produire : seul le périmètre de sécurité est neutralisé. Dans le 66, nous calons les vols de drone sur les fenêtres sans forte tramontane.",
      },
      {
        q: "Nettoyez-vous les ombrières de parking à Perpignan ?",
        r: "Oui, sur les parkings d'entreprise, de commerce et de collectivité du Perpignanais. Nous travaillons par zones : seules la travée en cours et sa zone de ruissellement sont neutralisées, le reste du parking reste ouvert. Avec des pluies rares, le dépôt gras des parkings (fientes, particules de freinage, résidus d'échappement) s'accumule sans être rincé ; l'eau filtrée et une brosse souple le retirent sans abîmer le verre.",
      },
      {
        q: "Le nettoyage d'une centrale photovoltaïque est-il rentable dans le 66 ?",
        r: "C'est précisément le département où il l'est le plus, pour une raison simple : le déficit de pluie. Ailleurs, une partie du dépôt part naturellement. Ici, non, il s'accumule. L'écart de production entre un parc entretenu et un parc négligé y est donc plus élevé que la moyenne nationale. Nous quantifions ce gain avant intervention plutôt que d'annoncer un pourcentage générique.",
      },
      {
        q: "La tramontane empêche-t-elle de faire voler les drones ?",
        r: "Elle impose une planification, pas un renoncement. Nos appareils sont exploités dans une plage de vent définie par le constructeur et par nos procédures. Concrètement, nous positionnons les interventions perpignanaises sur les fenêtres météo favorables, et sur les grandes surfaces planes, notre robot de nettoyage n'est de toute façon pas sensible au vent.",
      },
      {
        q: "Intervenez-vous sur les grandes centrales au sol ?",
        r: "Oui. C'est le domaine du robot plutôt que du drone : jusqu'à 1 200 m² par heure, brosse de 1,20 m, franchissement de pentes jusqu'à 25°. Sur une centrale de plusieurs hectares, nous établissons un planning par tables et un rapport photo avant / après.",
      },
      {
        q: "Le sel marin pose-t-il problème aux panneaux solaires en bord de mer ?",
        r: "Il encrasse plus vite. Le voile salin déposé par les vents de mer retient l'humidité et la poussière, et forme un film que la pluie, rare dans le 66, ne rince pas. Nous le retirons à l'eau peu minéralisée, avec une brosse souple, sans détergent ni haute pression. Si nous relevons des traces de corrosion sur un cadre ou un connecteur, nous les signalons à l'exploitant sans y toucher.",
      },
      {
        q: "Comment nettoyer une installation agrivoltaïque dans les Pyrénées-Orientales ?",
        r: "Sans aucun produit chimique, puisque l'eau retombe sur les vignes, les vergers ou les prairies. Nous travaillons à l'eau filtrée, par robot ou par drone selon la hauteur et la structure, et nous calons le passage avec l'exploitant : hors traitements, hors vendanges ou récoltes, troupeau déplacé si besoin.",
      },
      {
        q: "Comment nettoyer des panneaux solaires à Perpignan après un épisode de sable saharien ?",
        r: "Sans attendre la pluie, qui dans le 66 est rare et ne fait souvent que cimenter le dépôt d'argile. Nous travaillons à l'eau filtrée, avec une brosse rotative souple, sans détergent ni haute pression, ce qui retire la pellicule sans rayer le verre. Nous vérifions l'encrassement réel avant de recommander une intervention, plutôt que de nettoyer par principe après chaque épisode.",
      },
      {
        q: "Nettoyez-vous les panneaux des serres et des hangars agricoles du Roussillon ?",
        r: "Oui. Sur une serre photovoltaïque comme sur un hangar, personne ne monte sur la couverture : nous intervenons par robot ou par drone selon la pente et la structure, à l'eau filtrée et sans produit chimique. L'intervention est calée avec l'exploitant, hors récoltes et traitements, et plusieurs exploitations voisines peuvent être regroupées dans une même tournée.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  toulouse: {
    slug: "toulouse",
    nom: "Toulouse",
    departement: "Haute-Garonne",
    codeDept: "31",
    region: "Occitanie",
    delai: "Sous 5 jours ouvrés",
    accroche: "Brique foraine poreuse et humidité de la Garonne : un nettoyage sans pression, adapté au bâti toulousain.",
    titreSeo: "Nettoyage façade, toiture et panneaux solaires à Toulouse",
    descriptionSeo:
      "Toulouse (31) : nettoyage de panneaux solaires pour les professionnels, au robot comme à Miremont, façades en brique et toitures par drone. Devis 24 h.",
    intro: [
      "Ellipsys Solutions nettoie les panneaux solaires des professionnels à Toulouse et en Haute-Garonne : centrales au sol au robot, comme à Miremont (60 000 m²) et à Lapeyrouse-Fossat (30 000 m²), toitures d'entrepôts et de hangars, ombrières de parking. Eau filtrée, sans détergent ni haute pression, sans arrêt de production. Nous y traitons aussi les façades en brique foraine et les toitures, par drone.",
      "Toulouse impose une contrainte matériau que l'on ne rencontre nulle part ailleurs en Occitanie : la brique foraine. Cette brique de terre cuite plate, qui donne à la ville sa couleur, est extrêmement poreuse. Un nettoyage haute pression la décape en surface, ouvre ses pores et garantit un réencrassement plus rapide qu'avant l'intervention, c'est l'erreur la plus fréquente et la plus coûteuse sur le bâti toulousain.",
      "Le climat toulousain, plus humide et moins venté que celui du littoral méditerranéen, aggrave le problème. L'humidité entretenue par la Garonne et les précipitations plus régulières favorisent nettement les développements de mousses et d'algues, en particulier sur les toitures en tuile canal des versants nord et sur les soubassements de façade. Sur le plan professionnel, le bassin toulousain concentre par ailleurs un tissu aéronautique et logistique dense, Blagnac, Colomiers, Labège, dont les bardages et toitures de très grande surface relèvent typiquement de notre méthode.",
      "En Haute-Garonne, nous avons nettoyé au robot deux centrales photovoltaïques au sol : Lapeyrouse-Fossat (30 000 m², septembre 2026) et Miremont (60 000 m², octobre 2026), avec deux pilotes sur site, une brosse rotative souple et de l'eau filtrée, sans détergent.",
      "Pour les professionnels, le nettoyage de panneaux solaires autour de Toulouse concerne trois types d'installations. Les centrales au sol d'abord, que nous nettoyons toutes au robot, comme à Lapeyrouse-Fossat et à Miremont. Les toitures agricoles et industrielles ensuite : hangars du Lauragais et du nord toulousain, entrepôts et bâtiments d'activité de la périphérie. Personne ne marche sur les modules : le robot travaille sur le champ de panneaux jusqu'à 25° de pente, le drone prend le relais au-delà. Les ombrières de parking enfin, nettoyées par zones sans fermer le parking. Partout, l'eau est filtrée, sans détergent ni haute pression, et l'installation continue de produire pendant l'intervention.",
    ],
    facteurs: [
      {
        titre: "Porosité de la brique foraine",
        texte: "Matériau tendre et absorbant, la brique toulousaine ne supporte aucun nettoyage abrasif. Elle exige une basse pression et un produit compatible, sous peine d'une dégradation irréversible de la couche de surface.",
      },
      {
        titre: "Humidité de la vallée de la Garonne",
        texte: "Un taux d'humidité nettement supérieur à celui du littoral méditerranéen, qui accélère la colonisation biologique des toitures et des façades exposées au nord.",
      },
      {
        titre: "Pollens et pollution urbaine",
        texte: "Les alignements de platanes et le trafic du périphérique produisent un dépôt organique et particulaire qui s'incruste dans la porosité de la brique et des enduits.",
      },
      {
        titre: "Vent d'autan et poussières agricoles",
        texte: "Le vent d'autan, sec et souvent fort, souffle du sud-est sur le Lauragais et l'agglomération. Il dépose sur les panneaux solaires les poussières des terres cultivées, surtout après les moissons et les travaux du sol. Sur les hangars et les centrales, ce film s'ajoute aux pollens et aux fientes.",
      },
    ],
    typologies: [
      "Façades en brique foraine du centre-ville",
      "Toitures en tuile canal des faubourgs",
      "Immeubles de rapport du XIXᵉ siècle",
      "Bâtiments aéronautiques de Blagnac et Colomiers",
      "Parcs d'activité et bureaux de Labège et Basso Cambo",
      "Résidences et copropriétés de Rangueil et des Minimes",
      "Centrales photovoltaïques au sol du sud toulousain",
      "Hangars agricoles photovoltaïques du Lauragais et du nord toulousain",
      "Toitures photovoltaïques d'entrepôts et de bâtiments logistiques",
      "Ombrières photovoltaïques de parkings d'entreprises",
    ],
    quartiers: [
      "Capitole", "Saint-Cyprien", "Les Minimes", "Rangueil", "Purpan",
      "Compans-Caffarelli", "Saint-Michel", "Croix-Daurade",
    ],
    communes: [
      "Blagnac", "Colomiers", "Tournefeuille", "Balma", "Ramonville-Saint-Agne",
      "Labège", "Cugnaux", "Saint-Orens-de-Gameville", "L'Union", "Muret",
      "Plaisance-du-Touch", "Castanet-Tolosan", "Portet-sur-Garonne",
    ],
    faq: [
      {
        q: "Qui nettoie les panneaux solaires des professionnels à Toulouse ?",
        r: "Ellipsys Solutions, basée à Montpellier, nettoie les panneaux solaires des professionnels en Haute-Garonne : centrales au sol, toitures agricoles et industrielles, ombrières de parking. Toutes les centrales sont nettoyées au robot, les toitures par robot ou par drone, à l'eau filtrée et sans détergent. Nos références dans le département : Lapeyrouse-Fossat (30 000 m², septembre 2026) et Miremont (60 000 m², octobre 2026).",
      },
      {
        q: "Comment se déroule le nettoyage de panneaux solaires d'un site professionnel près de Toulouse ?",
        r: "En quatre temps : repérage par drone (accès, pente, point d'eau), plan de prévention avec l'exploitant, nettoyage au robot par une équipe habilitée B0-H0-H0V, puis compte rendu avec photos avant et après et anomalies relevées. L'installation continue de produire : seul le périmètre de sécurité est neutralisé. La mobilisation depuis Montpellier est de l'ordre de 5 jours ouvrés.",
      },
      {
        q: "À quelle fréquence nettoyer des panneaux solaires professionnels en Haute-Garonne ?",
        r: "Il n'existe pas de fréquence universelle : photovoltaique.info (HESPUL) conseille d'observer l'encrassement pendant deux ans avant de fixer une périodicité. Autour de Toulouse, les poussières de moisson portées par le vent d'autan et les pollens rendent souvent utile un passage après l'été sur les hangars et les centrales en zone agricole. Nous comparons la production à ensoleillement comparable avant de recommander une fréquence.",
      },
      {
        q: "Nettoyez-vous des centrales solaires autour de Toulouse ?",
        r: "Oui. En Haute-Garonne, nous avons nettoyé la centrale au sol de Lapeyrouse-Fossat (30 000 m², septembre 2026) puis celle de Miremont (60 000 m², octobre 2026), à chaque fois avec deux pilotes et notre robot à brosses souples, sans détergent. Les photos de ces chantiers sont sur notre page réalisations.",
      },
      {
        q: "Comment nettoyez-vous les panneaux d'un hangar agricole ou d'un entrepôt en Haute-Garonne ?",
        r: "Sans que personne ne marche sur les modules ni sur la couverture. Le robot travaille directement sur le champ de panneaux jusqu'à 25° de pente ; au-delà, ou sur les pans difficiles d'accès, nous passons par drone. L'eau est filtrée, sans détergent ni haute pression. Sur une exploitation, nous calons le passage après les moissons et hors des périodes de traitement.",
      },
      {
        q: "Nettoyez-vous les ombrières photovoltaïques de parking autour de Toulouse ?",
        r: "Oui. Nous travaillons par zones successives : seule la zone en cours est neutralisée et le reste du parking reste ouvert. Les fientes, les particules de freinage et les résidus d'échappement forment un dépôt gras que la pluie ne retire pas ; une brosse souple et de l'eau filtrée le retirent sans abîmer le verre.",
      },
      {
        q: "Peut-on nettoyer une façade en brique foraine sans la dégrader ?",
        r: "Oui, mais uniquement à basse pression. La brique foraine est poreuse : un karcher retire la croûte de surface, met à nu une matière plus absorbante et provoque un réencrassement accéléré. Nous travaillons à l'eau filtrée basse pression, sans abrasion mécanique du support.",
      },
      {
        q: "Intervenez-vous sur les sites industriels de Blagnac et Colomiers ?",
        r: "Oui. Bardages de grande hauteur, toitures d'entrepôts, verrières, groupes froids en toiture : ce sont des surfaces où l'échafaudage et la nacelle imposent un arrêt d'exploitation. Notre méthode s'exécute sans emprise au sol et sans interruption d'activité, avec un plan de prévention en amont.",
      },
      {
        q: "Toulouse est à quelle distance de vos équipes ?",
        r: "Environ 2 h 20 de notre base montpelliéraine. Nous y intervenons sur projets planifiés, avec un délai de mobilisation de l'ordre de 5 jours ouvrés. Pour les chantiers de taille significative, nous regroupons les interventions sur la zone afin d'optimiser le coût de déplacement.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  marseille: {
    slug: "marseille",
    nom: "Marseille",
    departement: "Bouches-du-Rhône",
    codeDept: "13",
    region: "Provence-Alpes-Côte d'Azur",
    delai: "Sous 5 jours ouvrés",
    accroche: "Pierre calcaire, mistral et pollution portuaire : croûtes noires et accès difficiles, traités par drone.",
    titreSeo: "Nettoyage de façade à Marseille, par drone",
    descriptionSeo:
      "Marseille (13) : croûtes noires sur pierre calcaire, immeubles en pente, entrepôts de Vitrolles. Façades nettoyées par drone, sans nacelle. Devis 24 h.",
    intro: [
      "Marseille présente une combinaison de facteurs de dégradation rarement réunie ailleurs : la pierre calcaire du bâti ancien, la pollution atmosphérique d'une grande métropole portuaire et industrielle, et une exposition marine directe. Le résultat est bien connu des propriétaires marseillais : les fameuses croûtes noires qui recouvrent les façades en pierre du centre et du Panier.",
      "Ces croûtes ne sont pas de la saleté déposée, mais le produit d'une réaction chimique entre les polluants soufrés et le calcaire. Elles ne partent ni au jet d'eau simple ni à la brosse, et un nettoyage trop agressif emporte avec elles une partie de la pierre. La topographie marseillaise ajoute sa propre difficulté : les immeubles accrochés aux pentes d'Endoume, du Roucas Blanc ou des quartiers surplombant les calanques sont souvent inaccessibles à une nacelle. C'est là que le drone devient non pas une alternative, mais la seule option raisonnable.",
    ],
    facteurs: [
      {
        titre: "Croûtes noires sur pierre calcaire",
        texte: "Réaction chimique entre polluants atmosphériques et calcaire, formant une couche gypseuse noire adhérente. Elle exige un nettoyage doux et progressif, toute abrasion emporte le parement.",
      },
      {
        titre: "Mistral et embruns combinés",
        texte: "Le mistral projette sur les façades exposées un mélange de sel marin et de particules, qui s'incruste dans les enduits et accélère la corrosion des éléments métalliques.",
      },
      {
        titre: "Topographie et accès",
        texte: "Fortes pentes, voies étroites, immeubles en surplomb : sur une grande partie du territoire marseillais, la nacelle est impossible et l'échafaudage disproportionné en coût comme en délai d'autorisation.",
      },
    ],
    typologies: [
      "Immeubles en pierre calcaire du centre et du Panier",
      "Bâti haussmannien de la Canebière et du Prado",
      "Résidences des années 1960-1970",
      "Toitures en tuile provençale",
      "Zones logistiques de Vitrolles, Marignane et Fos",
      "Bâti en forte pente d'Endoume et du Roucas Blanc",
    ],
    quartiers: [
      "Le Panier", "Vieux-Port", "La Joliette", "Le Prado", "Endoume",
      "Roucas Blanc", "Saint-Barnabé", "La Valentine",
    ],
    communes: [
      "Aubagne", "Aix-en-Provence", "Vitrolles", "Marignane", "La Ciotat", "Cassis",
      "Allauch", "Plan-de-Cuques", "Les Pennes-Mirabeau", "Gardanne", "Septèmes-les-Vallons",
    ],
    faq: [
      {
        q: "Comment traiter les croûtes noires d'une façade marseillaise ?",
        r: "Par un nettoyage progressif à basse pression, éventuellement en plusieurs passes. L'objectif n'est pas de tout retirer d'un coup, c'est le meilleur moyen d'emporter la pierre avec la croûte, mais de dissoudre et évacuer la couche gypseuse en préservant le parement. Nous établissons systématiquement un essai sur zone témoin avant de traiter l'ensemble.",
      },
      {
        q: "Peut-on intervenir sur un immeuble en forte pente sans nacelle ?",
        r: "Oui, c'est même la raison d'être de notre méthode. Le drone décolle depuis un point réduit, une terrasse, une portion de voie, une cour, et travaille sur toute la hauteur sans emprise au sol, sans autorisation de voirie, sans immobiliser la rue.",
      },
      {
        q: "Intervenez-vous sur les plateformes logistiques de Vitrolles et Fos ?",
        r: "Oui. Toitures d'entrepôts, bardages, verrières, installations photovoltaïques en toiture : ce sont des surfaces où notre robot et nos drones travaillent sans arrêt d'exploitation, avec plan de prévention et rapport photographique de fin de chantier.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  avignon: {
    slug: "avignon",
    nom: "Avignon",
    departement: "Vaucluse",
    codeDept: "84",
    region: "Provence-Alpes-Côte d'Azur",
    delai: "Sous 5 jours ouvrés",
    accroche: "Intra-muros classé, pierre calcaire et mistral : nettoyage doux sans échafaudage ni emprise au sol.",
    titreSeo: "Nettoyage de façade à Avignon, sans échafaudage",
    descriptionSeo:
      "Avignon (84) : façades en pierre calcaire de l'intra-muros nettoyées par drone, à basse pression et à l'eau filtrée, sans emprise au sol. Devis 24 h.",
    intro: [
      "Avignon pose un problème que la plupart des villes n'ont pas à cette échelle : la quasi-totalité du centre est intra-muros, classé, et soumise à l'avis des Architectes des Bâtiments de France. Les rues y sont étroites, souvent piétonnes, et l'implantation d'un échafaudage suppose une autorisation de voirie longue à obtenir et coûteuse à occuper.",
      "Le bâti avignonnais est majoritairement en pierre calcaire, avec un grand nombre d'hôtels particuliers et de façades anciennes qui ne tolèrent aucun nettoyage abrasif. À cela s'ajoute le mistral, qui souffle ici avec une constance particulière et transporte poussières et particules jusque dans les cours intérieures. Notre approche, drone, basse pression, eau filtrée, zéro emprise au sol, répond simultanément à la contrainte patrimoniale, à la contrainte matériau et à la contrainte d'accès.",
    ],
    facteurs: [
      {
        titre: "Contrainte patrimoniale intra-muros",
        texte: "Secteur classé et avis ABF : les méthodes agressives sont proscrites et toute modification d'aspect est encadrée. Le nettoyage d'entretien doux est la seule voie réellement praticable.",
      },
      {
        titre: "Mistral et dépôts particulaires",
        texte: "Un vent dominant fort et régulier qui charge l'air de poussières et les dépose jusque dans les cours et sur les façades abritées, y compris celles qui ne reçoivent jamais la pluie.",
      },
      {
        titre: "Humidité de la vallée du Rhône",
        texte: "La proximité du Rhône et de la Durance entretient une humidité de fond qui favorise mousses et lichens sur les toitures anciennes et les soubassements en pierre.",
      },
    ],
    typologies: [
      "Hôtels particuliers intra-muros en pierre calcaire",
      "Remparts et bâti classé",
      "Toitures en tuile romane ancienne",
      "Immeubles de rapport du centre",
      "Mas provençaux de la ceinture verte",
      "Zones d'activité du Pontet et de Courtine",
    ],
    quartiers: [
      "Intra-muros", "Montfavet", "Saint-Chamand", "La Barbière",
      "Courtine", "Monclar",
    ],
    communes: [
      "Le Pontet", "Morières-lès-Avignon", "Villeneuve-lès-Avignon", "Sorgues",
      "Vedène", "Entraigues-sur-la-Sorgue", "Châteauneuf-de-Gadagne", "Caumont-sur-Durance",
      "Les Angles", "Rochefort-du-Gard", "Saint-Saturnin-lès-Avignon",
    ],
    faq: [
      {
        q: "Peut-on nettoyer une façade classée à Avignon ?",
        r: "Un nettoyage d'entretien qui ne modifie pas l'aspect du bâtiment ne relève généralement pas d'une autorisation préalable. Dès qu'un traitement change la teinte ou l'aspect, hydrofuge coloré, ravalement, l'avis de l'ABF devient nécessaire. Nous qualifions votre situation avant le devis pour éviter toute mauvaise surprise.",
      },
      {
        q: "Le drone est-il autorisé au-dessus de l'intra-muros ?",
        r: "Le survol de zone peuplée est encadré par les scénarios européens STS-01 et STS-02, pour lesquels nos pilotes sont qualifiés. Nous déposons les déclarations DGAC et vérifions les restrictions locales avant chaque intervention. Ces démarches sont incluses dans la prestation.",
      },
      {
        q: "Combien de temps dure une intervention sur une façade avignonnaise ?",
        r: "Sur un hôtel particulier ou un immeuble de centre-ville, comptez généralement une à deux journées, contre plusieurs semaines avec un échafaudage, délai de montage et d'autorisation de voirie compris. C'est précisément là que l'écart de coût global se creuse.",
      },
    ],
  },
  // ────────────────────────────────────────────────────────────────────────
  narbonne: {
    slug: "narbonne",
    nom: "Narbonne",
    departement: "Aude",
    codeDept: "11",
    region: "Occitanie",
    delai: "Sous 72 h",
    accroche: "Vent parmi les plus forts de France, vignoble des Corbières et zone logistique : nettoyage drone et robot dans l'Aude.",
    titreSeo: "Nettoyage panneaux solaires et façade à Narbonne",
    descriptionSeo:
      "Narbonne (11) : nettoyage en hauteur de panneaux solaires, façades et hangars viticoles par drone et robot, sans échafaudage. Devis sous 24 h.",
    intro: [
      "Narbonne se trouve dans l'un des couloirs de vent les plus constants de France : le cers et la tramontane, qui soufflent depuis le golfe du Lion, justifient d'ailleurs la forte densité de parcs éoliens sur les communes voisines. Cette même exposition explique pourquoi les toitures et les panneaux solaires du Narbonnais s'encrassent différemment du reste de l'Hérault, un dépôt de poussières fines et de sel remis en suspension en permanence, plutôt qu'un encrassement lent et régulier.",
      "L'arrière-pays narbonnais est aussi un vignoble à grande échelle, les Corbières et le massif de la Clape produisent une poussière calcaire et organique qui se dépose sur les hangars viticoles et les installations photovoltaïques posées sur leurs toitures. À cela s'ajoute la zone logistique du plateau de Montredon, au croisement des autoroutes A9 et A61, qui concentre des entrepôts de grande surface aux toitures et bardages typiquement adaptés à notre méthode robot.",
      "À Narbonne, le nettoyage en hauteur concerne surtout trois familles de bâtiments. Les façades en pierre et en enduit du centre-ville, du Bourg et de la Cité, bordées de rues où un échafaudage suppose une autorisation de voirie et plusieurs semaines d'emprise. Les caves coopératives et les hangars viticoles, aux murs hauts et aux toitures souvent couvertes de plaques fragiles, sur lesquelles personne ne doit marcher. Enfin les bâtiments agricoles et les entrepôts logistiques du plateau de Montredon, dont les bardages et les toitures s'étendent sur des centaines de mètres. Sur ces trois cas, le drone nettoie façades, bardages et toitures depuis les airs, avec une pression et un produit réglés selon le matériau, et le robot prend en charge les panneaux solaires posés sur les grandes toitures. Aucune nacelle devant les quais ou dans la cour de la cave, aucun intervenant sur la couverture.",
    ],
    facteurs: [
      {
        titre: "Cers et tramontane quasi permanents",
        texte: "Le golfe du Lion connaît l'un des régimes de vent les plus soutenus de France. Il maintient des particules en suspension en continu, ce qui accélère le réencrassement des panneaux solaires entre deux pluies et sollicite fortement les fixations de toiture.",
      },
      {
        titre: "Salinité des étangs littoraux",
        texte: "La proximité des étangs de Bages-Sigean et de Gruissan expose les bâtiments à un air chargé en sel, en particulier sur les communes situées entre Narbonne et le littoral, avec un effet cumulatif proche de celui observé à Sète.",
      },
      {
        titre: "Poussières viticoles des Corbières",
        texte: "Les travaux de vigne et la garrigue du massif de la Clape libèrent une poussière calcaire fine qui se fixe sur les toitures photovoltaïques des exploitations, un phénomène comparable à celui du Biterrois mais renforcé par le vent narbonnais.",
      },
    ],
    typologies: [
      "Hangars viticoles des Corbières équipés en photovoltaïque",
      "Entrepôts logistiques du plateau de Montredon",
      "Bâti ancien en pierre du quartier de la Cité",
      "Maisons vigneronnes et caves coopératives",
      "Résidences et immeubles du centre-ville",
      "Bâtiments portuaires et conchylicoles autour des étangs",
    ],
    quartiers: [
      "Le Bourg", "La Cité", "Saint-Just", "Razimbaud", "Plateau de Montredon",
    ],
    communes: [
      "Gruissan", "Bages", "Peyriac-de-Mer", "Sigean", "Coursan", "Cuxac-d'Aude",
      "Ouveillan", "Bize-Minervois", "Fleury-d'Aude", "Salles-d'Aude", "Armissan", "Vinassan",
    ],
    faq: [
      {
        q: "Le nettoyage de panneaux solaires est-il rentable sur une exploitation viticole narbonnaise ?",
        r: "Oui, et souvent plus qu'ailleurs : la combinaison vent fort + poussière calcaire des Corbières produit un encrassement rapide sur les hangars viticoles équipés en toiture photovoltaïque. Notre robot traite jusqu'à 1 200 m² par heure, adapté aux grandes toitures d'exploitation sans arrêt d'activité.",
      },
      {
        q: "La tramontane empêche-t-elle d'intervenir à Narbonne ?",
        r: "Elle impose une planification plus fine qu'ailleurs, pas un renoncement. Le golfe du Lion est l'une des zones les plus ventées de France, nos vols sont donc positionnés sur les fenêtres météo favorables. Sur les grandes surfaces planes, notre robot de nettoyage n'est de toute façon pas sensible au vent.",
      },
      {
        q: "Comment se passe un nettoyage de façade à Narbonne ?",
        r: "Par drone, sans échafaudage ni emprise sur la voirie : l'appareil décolle d'un point réduit et traite la façade depuis les airs. La méthode est choisie selon le matériau, et la pierre comme les enduits anciens du centre-ville sont nettoyés sans haute pression. Les vols en zone peuplée relèvent des scénarios STS-01 et STS-02, pour lesquels nos télépilotes sont certifiés, et sont déclarés à la DGAC.",
      },
      {
        q: "Faites-vous du nettoyage en hauteur à Narbonne sur les caves et les hangars viticoles ?",
        r: "Oui. Façades, bardages et toitures de caves coopératives, de hangars viticoles et de bâtiments agricoles sont traités par drone, sans nacelle ni échafaudage, et sans que personne ne monte sur des couvertures souvent fragiles. Nous calons l'intervention avec l'exploitation, en dehors des vendanges et des périodes où la cour est la plus occupée.",
      },
      {
        q: "Nettoyage de panneaux solaires à Narbonne : robot ou drone ?",
        r: "Cela dépend de l'installation. Sur les grandes toitures d'entrepôts et de hangars, c'est le robot : brosse rotative souple, eau filtrée, sans détergent, jusqu'à 1 200 m² par heure. Le drone prend le relais sur les toitures pentues ou difficiles d'accès. Dans les deux cas, personne ne marche sur les modules, et les vols sont planifiés sur les fenêtres où le cers et la tramontane le permettent.",
      },
      {
        q: "Quel délai pour intervenir à Narbonne ?",
        r: "Nous partons de Montpellier, à un peu plus d'une heure de route. Nous mobilisons une équipe sous 72 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant), devis gratuit établi sous 24 h après votre demande.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  ales: {
    slug: "ales",
    nom: "Alès",
    departement: "Gard",
    codeDept: "30",
    region: "Occitanie",
    delai: "Sous 72 h",
    accroche: "Bassin industriel en reconversion, contreforts cévenols et pluies intenses : nettoyage drone et robot dans le Gard.",
    intro: [
      "Alès est la porte des Cévennes, et cette position change la donne par rapport au reste du Gard : le massif cévenol, à quelques kilomètres, concentre certains des cumuls de pluie les plus élevés de France métropolitaine lors des épisodes cévenols d'automne. Sur les toitures orientées nord de la vallée du Gardon, la conséquence est un développement de mousses et de lichens nettement plus rapide qu'à Nîmes, pourtant dans le même département.",
      "L'ancien bassin minier alésien ajoute une seconde spécificité, industrielle cette fois. D'anciens sites d'extraction et friches industrielles ont été reconvertis en zones d'activité, entrepôts logistiques et, de plus en plus, en toitures équipées de photovoltaïque sur de très grandes surfaces. Ce sont typiquement des chantiers où l'échafaudage devient économiquement absurde et où notre robot, capable de traiter 1 200 m² par heure, change l'équation.",
    ],
    facteurs: [
      {
        titre: "Épisodes cévenols intenses",
        texte: "La proximité du massif cévenol, l'un des secteurs les plus arrosés de France en automne, sature rapidement les toitures. Sur les versants nord de la vallée du Gardon, c'est le facteur numéro un de développement des mousses.",
      },
      {
        titre: "Grandes toitures industrielles de reconversion",
        texte: "D'anciens sites miniers et industriels du bassin alésien accueillent aujourd'hui entrepôts et centrales photovoltaïques en toiture. Ces surfaces, souvent de plusieurs milliers de mètres carrés, s'encrassent de façon homogène et se prêtent particulièrement bien au nettoyage robotisé.",
      },
      {
        titre: "Humidité de fond de vallée",
        texte: "Encaissée entre plusieurs vallées cévenoles, Alès conserve une humidité plus élevée qu'en plaine gardoise, en particulier en automne et en hiver, ce qui favorise mousses et algues sur les toitures peu ensoleillées.",
      },
    ],
    typologies: [
      "Anciens sites miniers et industriels reconvertis",
      "Entrepôts logistiques et centrales photovoltaïques en toiture",
      "Corons et logements ouvriers historiques",
      "Mas cévenols en schiste des contreforts",
      "Toitures en tuile romane du centre-ville",
      "Zones d'activité de Saint-Christol-lès-Alès et Salindres",
    ],
    quartiers: [
      "Centre-ville", "Rochebelle", "Clavières", "Bruèges", "Tamaris",
    ],
    communes: [
      "Saint-Christol-lès-Alès", "Anduze", "Saint-Hilaire-de-Brethmas", "Saint-Martin-de-Valgalgues",
      "Salindres", "Rousson", "Méjannes-lès-Alès", "Vézénobres", "Saint-Privat-des-Vieux",
    ],
    faq: [
      {
        q: "Intervenez-vous sur les anciens sites industriels reconvertis en photovoltaïque ?",
        r: "Oui, c'est même l'un de nos cas d'usage les plus fréquents dans le bassin alésien. Ces toitures de reconversion sont souvent très étendues et difficiles d'accès pour un échafaudage. Notre robot, brosse de 1,20 m, franchissement de pentes jusqu'à 25°, traite ces grandes surfaces en une intervention planifiée, sans arrêt d'exploitation.",
      },
      {
        q: "Les pluies cévenoles justifient-elles un entretien plus fréquent à Alès ?",
        r: "Oui. La proximité du massif cévenol expose les toitures nord de la vallée du Gardon à une humidité nettement supérieure à celle de Nîmes, pourtant à moins d'une heure. Nous recommandons généralement un passage annuel, voire semestriel sur les versants les plus exposés, contre 3 à 5 ans en plaine gardoise.",
      },
      {
        q: "Quel délai pour intervenir à Alès depuis votre base ?",
        r: "Environ 1 h 10 de route depuis Montpellier. Nous mobilisons une équipe sous 72 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant), avec un devis gratuit établi sous 24 h après votre demande.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  "aix-en-provence": {
    slug: "aix-en-provence",
    nom: "Aix-en-Provence",
    departement: "Bouches-du-Rhône",
    codeDept: "13",
    region: "Provence-Alpes-Côte d'Azur",
    delai: "Sous 5 jours ouvrés",
    accroche: "Mistral, pierre de Bibémus et pôle d'activités des Milles : panneaux solaires, toitures et façades nettoyés par robot et drone.",
    titreSeo: "Nettoyage panneaux solaires à Aix-en-Provence",
    descriptionSeo:
      "Aix-en-Provence (13) : nettoyage de panneaux solaires au robot, démoussage de toiture et façades en pierre par drone, sans échafaudage. Devis sous 24 h.",
    intro: [
      "Aix-en-Provence n'a ni le sel de Marseille ni le port de Fos, mais elle a ses propres contraintes. Le centre ancien, couvert par un plan de sauvegarde et de mise en valeur, est bâti en grande partie en molasse : la pierre de Bibémus, d'un ocre naturel, orne de nombreux hôtels particuliers des XVIIe et XVIIIe siècles, et la pierre de Rognes, jaune doré, lui a succédé. Ce sont des calcaires tendres, faciles à tailler, et tout aussi faciles à abîmer : un jet haute pression creuse la surface et la rend plus absorbante qu'avant.",
      "Loin de la mer, le climat aixois est plus contrasté que sur le littoral : plus chaud l'été, plus frais l'hiver, avec un mistral qui balaie le bassin. Ce vent sec dépose sur les toitures et les panneaux solaires les poussières des terres agricoles et des chantiers, et les épisodes de sable saharien s'y ajoutent plusieurs fois par an. Au printemps, les cyprès et les platanes, du cours Mirabeau aux haies des campagnes, couvrent les surfaces d'un voile de pollen.",
      "Pour les professionnels, le nettoyage de panneaux solaires autour d'Aix porte sur trois familles d'installations. Les centrales au sol du Pays d'Aix, comme celles de Mallemort, sur une ancienne friche industrielle, ou de La Fare-les-Oliviers, que nous nettoyons toutes au robot, sans arrêt de production. Les toitures photovoltaïques des entrepôts et des bâtiments d'activité, nombreuses sur le pôle d'activités d'Aix-en-Provence, l'une des plus grandes zones économiques du département, et autour de Rousset et de Gardanne. Les ombrières de parking enfin, nettoyées par zones sans fermer le parking. Le robot travaille sur le champ de panneaux jusqu'à 25° de pente, le drone prend le relais au-delà ; l'eau est filtrée, sans détergent ni haute pression.",
      "Côté toitures et façades, nous démoussons par drone les tuiles canal des bastides et des lotissements du Pays d'Aix, sans que personne ne marche sur la couverture, et nous nettoyons à basse pression les façades enduites et les bardages des bâtiments tertiaires. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; à Aix-en-Provence, nous intervenons sur projet, avec la même méthode et les mêmes pilotes.",
    ],
    facteurs: [
      {
        titre: "Mistral et poussières de l'intérieur des terres",
        texte: "Loin du littoral, le mistral ne porte pas de sel mais des poussières sèches : terres agricoles de la vallée de l'Arc et de la Durance, carrières, chantiers. Elles se déposent en film régulier sur les modules et sur les rives basses des toitures, là où la pluie s'écoule mal.",
      },
      {
        titre: "Molasse tendre du centre ancien",
        texte: "La pierre de Bibémus et la pierre de Rognes sont des calcaires tendres. Un nettoyage abrasif ou à haute pression emporte la couche de surface et accélère le réencrassement. Elles se nettoient à basse pression, après un essai sur une zone témoin.",
      },
      {
        titre: "Pollens de cyprès et de platane",
        texte: "Le Pays d'Aix est planté de haies de cyprès et d'alignements de platanes. Leurs pollens, au début du printemps, forment avec la poussière un dépôt collant sur les panneaux solaires et les verrières, que les rares pluies de saison ne retirent pas.",
      },
      {
        titre: "Écarts de température marqués",
        texte: "Étés très chauds et nuits d'hiver froides : les dépôts cuisent sur le verre en été, et les pans de toiture au nord gardent l'humidité en hiver, ce qui favorise mousses et lichens sur les tuiles canal.",
      },
    ],
    typologies: [
      "Hôtels particuliers en pierre de Bibémus et de Rognes du centre ancien",
      "Bastides et mas du Pays d'Aix en tuile canal",
      "Lotissements et villas de Puyricard, Luynes et Les Milles",
      "Entrepôts et bâtiments d'activité du pôle d'activités d'Aix-en-Provence",
      "Toitures photovoltaïques de bâtiments industriels autour de Rousset et Gardanne",
      "Centrales photovoltaïques au sol du Pays d'Aix",
      "Ombrières photovoltaïques de parkings tertiaires et commerciaux",
    ],
    quartiers: ["Centre ancien", "Quartier Mazarin", "Jas de Bouffan", "Encagnane", "Pont de l'Arc", "Les Milles", "Luynes", "Puyricard"],
    communes: ["Le Tholonet", "Meyreuil", "Gardanne", "Bouc-Bel-Air", "Cabriès", "Venelles", "Éguilles", "Saint-Cannat", "Lambesc", "Rousset", "Trets", "Fuveau", "Pertuis", "La Fare-les-Oliviers"],
    faq: [
      {
        q: "Qui nettoie les panneaux solaires des professionnels à Aix-en-Provence ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, intervient dans le Pays d'Aix sur les centrales au sol, les toitures d'entrepôts et de bâtiments d'activité et les ombrières de parking. Toutes les centrales sont nettoyées au robot, les toitures par robot ou par drone, à l'eau filtrée et sans détergent. Nos chantiers documentés, en Haute-Garonne et en Saône-et-Loire, sont présentés sur notre page réalisations ; dans les Bouches-du-Rhône, nous intervenons sur projet.",
      },
      {
        q: "Nettoyez-vous les centrales photovoltaïques au sol dans les Bouches-du-Rhône ?",
        r: "Oui, toujours au robot : brosse rotative souple, eau filtrée, sans détergent ni haute pression, pendant que la centrale continue de produire. Un repérage par drone précède l'intervention. Plusieurs sites du département peuvent être regroupés dans une même tournée, ce qui réduit le coût par site. Le tarif dépend de la surface et de l'accès : il est établi sur devis.",
      },
      {
        q: "Peut-on démousser une toiture par drone à Aix-en-Provence ?",
        r: "Oui. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, à pression contrôlée et sans que personne ne monte sur les tuiles canal. Le vol est préparé selon le scénario STS-01 et déclaré à la DGAC. La meilleure période est la fin de l'été ou l'automne, par temps sec et sans mistral.",
      },
      {
        q: "Comment nettoyer une façade en pierre de Bibémus ou de Rognes ?",
        r: "À basse pression, sans abrasion, après un essai sur une zone témoin. Ces molasses sont tendres : un nettoyage agressif emporte la surface et la rend plus absorbante. Dans le secteur sauvegardé, un nettoyage d'entretien qui ne change pas l'aspect de la façade se distingue d'un ravalement, qui relève d'une autorisation : nous qualifions votre cas avant le devis.",
      },
      {
        q: "Le mistral empêche-t-il d'intervenir à Aix ?",
        r: "Il impose de choisir les jours, pas de renoncer. Les vols de drone sont positionnés sur les fenêtres de vent favorables. Sur une centrale au sol ou une grande toiture plane, le robot n'est pas sensible au vent.",
      },
      {
        q: "Quel délai pour une intervention à Aix-en-Provence ?",
        r: "Aix est à environ 1 h 45 de route de Montpellier. Nous y intervenons sur projet planifié, avec une mobilisation de l'ordre de 5 jours ouvrés et un devis gratuit sous 24 h. Pour les démarches drone en zone peuplée, comptez un délai supplémentaire.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  toulon: {
    slug: "toulon",
    nom: "Toulon",
    departement: "Var",
    codeDept: "83",
    region: "Provence-Alpes-Côte d'Azur",
    delai: "Sous 5 jours ouvrés",
    accroche: "Mistral sur la rade, embruns et parcs solaires du Var : centrales au robot, toitures et façades par drone, sans échafaudage.",
    titreSeo: "Nettoyage panneaux solaires et façade à Toulon",
    descriptionSeo:
      "Toulon (83) : nettoyage de centrales solaires au robot, de toitures et façades par drone, embruns et mistral pris en compte, sans échafaudage. Devis 24 h.",
    intro: [
      "Toulon cumule deux expositions que peu de villes réunissent : le mistral, qui s'engouffre dans la rade avec des rafales fortes et fréquentes, et la mer, qui borde la ville sur toute sa longueur. Le mistral remet en suspension les poussières de l'arrière-pays et porte les embruns loin dans les quartiers ; sur un panneau solaire comme sur une façade, cela donne un film de sel et de particules fines qui retient l'humidité et que la pluie, rare l'été, ne rince pas.",
      "Le bâti toulonnais est contrasté. La vieille ville et la haute ville du XIXe siècle alignent des immeubles enduits et des façades en pierre dans des rues étroites, souvent en pente au pied du Faron, où un échafaudage suppose une autorisation de voirie et plusieurs semaines d'emprise. Le Mourillon, Cap Brun et les collines du littoral concentrent des villas en tuile canal exposées au sel. Le long de l'A57 et autour de La Garde, de La Valette-du-Var et de La Seyne, les zones d'activité ajoutent les toitures et les bardages de grande surface, typiquement adaptés au robot et au drone.",
      "Le Var est, après les Bouches-du-Rhône, le département d'Occitanie et de PACA qui compte le plus de puissance photovoltaïque en grandes unités : au 31 août 2026, le registre national y recense 74 installations d'au moins 1 MW, pour 431,8 MW. Ce sont souvent des centrales au sol en zone de garrigue et de forêt, comme celles de Mazaugues ou du Val, où les pins couvrent les modules de pollen jaune au printemps et où le débroussaillement encadre l'accès au site. Nous les nettoyons toutes au robot, à l'eau filtrée, sans détergent ni haute pression, pendant que la centrale produit.",
      "Pour les toitures d'entreprises, les hangars et les ombrières de parking, personne ne marche sur les modules : le robot travaille jusqu'à 25° de pente, le drone prend le relais au-delà. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; dans le Var, nous intervenons sur projet, avec la même méthode et les mêmes pilotes.",
    ],
    facteurs: [
      {
        titre: "Mistral dans la rade",
        texte: "Le mistral souffle fort et souvent sur Toulon. Il dépose un mélange de poussières et de sel sur les surfaces exposées au nord-ouest, et sollicite les fixations des panneaux et des tuiles. Les vols de drone sont calés sur les fenêtres de vent favorables.",
      },
      {
        titre: "Embruns et corrosion",
        texte: "Du port au Mourillon et à La Seyne, l'air salin laisse un voile blanchâtre sur les enduits et un film sur les modules. Nous le retirons à l'eau peu minéralisée, et nous signalons à l'exploitant les traces de corrosion sur les cadres ou les fixations sans y toucher.",
      },
      {
        titre: "Pollen de pin et garrigue",
        texte: "Les forêts de pins de l'arrière-pays varois couvrent au printemps toutes les surfaces d'une fine couche jaune. Sur les centrales au sol en zone boisée, ce dépôt s'ajoute aux poussières de garrigue soulevées par le vent.",
      },
      {
        titre: "Sable saharien",
        texte: "Plusieurs épisodes par an déposent une argile fine qui forme avec une pluie faible une pellicule adhérente. Mieux vaut vérifier la production avant de nettoyer, plutôt que de nettoyer par principe après chaque épisode.",
      },
    ],
    typologies: [
      "Immeubles enduits de la vieille ville et de la haute ville",
      "Villas en tuile canal du Mourillon, de Cap Brun et des collines",
      "Résidences et copropriétés du littoral exposées aux embruns",
      "Entrepôts et bâtiments d'activité de La Garde, La Valette-du-Var et La Seyne",
      "Centrales photovoltaïques au sol du Var, en zone de garrigue et de forêt",
      "Toitures photovoltaïques de hangars et de bâtiments agricoles du Var intérieur",
      "Ombrières photovoltaïques de parkings commerciaux",
    ],
    quartiers: ["Haute ville", "Basse ville", "Le Mourillon", "Cap Brun", "Saint-Jean-du-Var", "Pont-du-Las", "La Serinette", "Les Routes"],
    communes: ["La Seyne-sur-Mer", "La Garde", "La Valette-du-Var", "Le Pradet", "Six-Fours-les-Plages", "Sanary-sur-Mer", "Ollioules", "Hyères", "La Crau", "Le Revest-les-Eaux", "Solliès-Pont", "Carqueiranne", "Bandol", "Saint-Mandrier-sur-Mer"],
    faq: [
      {
        q: "Qui nettoie les panneaux solaires des professionnels à Toulon ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, intervient dans le Var sur les centrales au sol, les toitures d'entrepôts et de hangars et les ombrières de parking. Toutes les centrales sont nettoyées au robot, les toitures par robot ou par drone, à l'eau filtrée et sans détergent. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; dans le Var, nous intervenons sur projet.",
      },
      {
        q: "Comment nettoyez-vous une centrale photovoltaïque au sol dans le Var ?",
        r: "Au robot, avec une brosse rotative souple et de l'eau filtrée, sans détergent ni haute pression, pendant que la centrale continue de produire. Un repérage par drone précède l'intervention. En zone de garrigue, nous calons le passage avec l'exploitant en tenant compte du débroussaillement et des périodes à risque d'incendie. Le prix dépend de la surface et de l'accès : il est établi sur devis.",
      },
      {
        q: "Le sel de la rade abîme-t-il les panneaux solaires ?",
        r: "Il les encrasse plus vite : le voile salin retient l'humidité et la poussière, et forme un film que la pluie ne rince pas l'été. Nous le retirons à l'eau peu minéralisée et à la brosse souple. Si nous relevons des traces de corrosion sur un cadre ou un connecteur, nous les signalons à l'exploitant sans y toucher.",
      },
      {
        q: "Peut-on démousser une toiture par drone à Toulon ?",
        r: "Oui. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, à pression contrôlée, sans que personne ne marche sur les tuiles. Les vols en zone peuplée relèvent du scénario STS-01, déclaré à la DGAC, et les abords du port et des emprises militaires font l'objet de restrictions que nous vérifions avant chaque intervention.",
      },
      {
        q: "Nettoyez-vous les façades de la haute ville sans échafaudage ?",
        r: "Oui. Le drone décolle d'un point réduit et traite la façade sur toute sa hauteur, sans emprise sur la voirie. Pierre et enduits anciens sont nettoyés à basse pression, après un essai sur une zone témoin.",
      },
      {
        q: "Quel délai pour une intervention à Toulon ?",
        r: "Toulon est à environ 2 h 30 de route de Montpellier. Nous y intervenons sur projet planifié, avec une mobilisation de l'ordre de 5 jours ouvrés, et nous regroupons les sites varois dans une même tournée. Le devis est gratuit, établi sous 24 h.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  nice: {
    slug: "nice",
    nom: "Nice",
    departement: "Alpes-Maritimes",
    codeDept: "06",
    region: "Provence-Alpes-Côte d'Azur",
    delai: "Sous 10 jours ouvrés",
    accroche: "Embruns, sable saharien et façades enduites à la chaux : toitures, façades et panneaux solaires nettoyés par drone et robot.",
    titreSeo: "Nettoyage panneaux solaires et façade à Nice",
    descriptionSeo:
      "Nice (06) : façades enduites et toitures nettoyées par drone, panneaux solaires et ombrières par robot, sans échafaudage ni haute pression. Devis 24 h.",
    intro: [
      "Nice ne ressemble à aucune autre ville de notre zone. Le relief tombe directement dans la mer : collines de Cimiez, du mont Boron et de Saint-Pancrace, ruelles du Vieux-Nice, immeubles serrés le long de la Promenade. Les façades y sont pour la plupart enduites, à la chaux teintée aux ocres dans le centre ancien, en ciments colorés sur les immeubles Art déco, et la Ville encadre leur restauration par un guide du ravalement. Une eau sous haute pression décape ces enduits et fait virer leurs teintes : ils se nettoient à basse pression, avec un essai préalable.",
      "Le climat niçois est plus doux et moins venté que celui de Toulon ou de Marseille, mais il encrasse autrement. Les embruns de la baie des Anges déposent un voile salin sur les façades et les toitures du front de mer. Les épisodes de sable saharien, fréquents sur la Côte d'Azur, laissent une argile orangée qui colle au verre. Les pluies sont rares l'été et violentes à l'automne : entre deux, rien ne rince les surfaces, puis l'humidité relance mousses et algues sur les pans de toiture au nord et les murs à l'ombre.",
      "Les Alpes-Maritimes comptent peu de grandes installations photovoltaïques : au 31 août 2026, le registre national n'y recense que 13 installations d'au moins 1 MW, pour 90,6 MW. Le photovoltaïque des professionnels se trouve surtout sur les toitures d'entrepôts et de bâtiments d'activité de la plaine du Var et de Carros, sur les ombrières de parking et sur les bâtiments tertiaires jusqu'à Sophia Antipolis. Nous nettoyons ces installations par robot jusqu'à 25° de pente et par drone au-delà, à l'eau filtrée, sans détergent ni haute pression ; les centrales au sol, elles, sont toutes nettoyées au robot.",
      "Nice est à plus de trois heures de route de notre base de Montpellier : nous y intervenons sur projet planifié, en regroupant les chantiers de la Côte d'Azur. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; dans les Alpes-Maritimes, nous intervenons sur projet, avec la même méthode et les mêmes pilotes.",
    ],
    facteurs: [
      {
        titre: "Embruns de la baie des Anges",
        texte: "Sur le front de mer et les premières collines, le sel se dépose en voile sur les enduits, les menuiseries et les modules. Il retient l'humidité et fixe la poussière. Un rinçage à l'eau peu minéralisée le retire sans laisser de traces.",
      },
      {
        titre: "Sable saharien",
        texte: "La Côte d'Azur reçoit régulièrement des poussières du Sahara. Avec une pluie faible, elles forment une pellicule d'argile adhérente sur les panneaux solaires et les façades claires, que l'averse suivante ne retire pas.",
      },
      {
        titre: "Enduits à la chaux et ciments colorés",
        texte: "Les façades du Vieux-Nice, teintées aux ocres, et les ciments colorés des immeubles Art déco sont sensibles à l'abrasion. Un nettoyage trop fort efface la teinte et la texture : il faut une basse pression et un essai sur une zone témoin.",
      },
      {
        titre: "Pluies d'automne après l'été sec",
        texte: "Les épisodes méditerranéens d'automne succèdent à des mois sans pluie. L'humidité soudaine relance mousses, lichens et algues sur les pans de toiture au nord et sur les murs des rues étroites, qui sèchent mal.",
      },
    ],
    typologies: [
      "Immeubles enduits à la chaux et teintés aux ocres du Vieux-Nice",
      "Immeubles Belle Époque et Art déco de Cimiez et du centre",
      "Villas et résidences en tuile canal des collines",
      "Résidences du front de mer exposées aux embruns",
      "Entrepôts et bâtiments d'activité de la plaine du Var et de Carros",
      "Bâtiments tertiaires de l'Arénas et de Sophia Antipolis",
      "Ombrières photovoltaïques de parkings commerciaux et de covoiturage",
    ],
    quartiers: ["Vieux-Nice", "Port", "Cimiez", "Libération", "Mont Boron", "Saint-Roch", "Arénas", "Saint-Isidore"],
    communes: ["Saint-Laurent-du-Var", "Cagnes-sur-Mer", "Villefranche-sur-Mer", "Saint-Jean-Cap-Ferrat", "Beaulieu-sur-Mer", "La Trinité", "Saint-André-de-la-Roche", "Carros", "La Gaude", "Saint-Jeannet", "Vence", "Antibes", "Valbonne"],
    faq: [
      {
        q: "Qui nettoie les panneaux solaires des professionnels à Nice ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, intervient dans les Alpes-Maritimes sur projet planifié : toitures d'entrepôts et de bâtiments d'activité, ombrières de parking, bâtiments tertiaires, et centrales au sol, toujours nettoyées au robot. Les toitures sont traitées par robot ou par drone, à l'eau filtrée et sans détergent. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire.",
      },
      {
        q: "Peut-on faire voler un drone près de l'aéroport Nice-Côte d'Azur ?",
        r: "Les abords d'un aéroport sont soumis à des restrictions de hauteur, voire à une interdiction de vol sans autorisation. Une partie de la plaine du Var et du littoral est concernée. Nous vérifions la zone sur la carte officielle des restrictions avant chaque devis, et nous demandons les autorisations nécessaires ; ces démarches font partie de la prestation et allongent le délai.",
      },
      {
        q: "Peut-on démousser une toiture par drone à Nice ?",
        r: "Oui. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, à pression contrôlée et sans que personne ne monte sur la couverture. Le vol en zone peuplée relève du scénario STS-01, déclaré à la DGAC. Nous intervenons par temps sec et calme, de préférence entre la fin de l'été et l'automne.",
      },
      {
        q: "Comment nettoyer une façade enduite du Vieux-Nice sans l'abîmer ?",
        r: "À basse pression, sans abrasion, après un essai sur une zone témoin. Un enduit à la chaux teinté aux ocres perd sa couleur sous un jet trop fort. Un nettoyage d'entretien se distingue d'un ravalement, qui suit les règles de la Ville et peut demander une autorisation : nous qualifions votre cas avant le devis.",
      },
      {
        q: "Faut-il nettoyer ses panneaux solaires après un épisode de sable saharien ?",
        r: "Pas systématiquement. Nous comparons d'abord la production réelle à la production attendue. Si le dépôt pèse sur le rendement, nous le retirons à l'eau filtrée, avec une brosse rotative souple, sans détergent ni haute pression, ce qui ne raye pas le verre.",
      },
      {
        q: "Quel délai pour une intervention à Nice ?",
        r: "Nice est à plus de trois heures de route de Montpellier. Nous y intervenons sur projet planifié, avec une mobilisation de l'ordre de 10 jours ouvrés, et davantage si une autorisation de vol est nécessaire près de l'aéroport. Le devis est gratuit, établi sous 24 h.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  carcassonne: {
    slug: "carcassonne",
    nom: "Carcassonne",
    departement: "Aude",
    codeDept: "11",
    region: "Occitanie",
    delai: "Sous 72 h",
    accroche: "Cers, humidité de l'ouest audois et parcs solaires de l'Aude : centrales au robot, toitures démoussées par drone, sans échafaudage.",
    titreSeo: "Nettoyage panneaux solaires à Carcassonne",
    descriptionSeo:
      "Carcassonne (11) : nettoyage de centrales et de panneaux solaires au robot, démoussage de toiture et façades par drone, sans échafaudage. Devis 24 h.",
    intro: [
      "Carcassonne se trouve sur le couloir par lequel l'air atlantique rejoint la Méditerranée, entre la Montagne Noire et les Pyrénées. C'est ce qui lui donne son climat de transition : plus de jours de pluie et plus d'humidité qu'à Narbonne ou à Béziers, avec un vent d'ouest, le cers, canalisé et fréquent, et un vent marin humide venu de l'est. Pour les bâtiments, la conséquence est nette : les mousses et les lichens s'installent sur les toitures plus vite que sur le littoral, alors que le vent continue d'apporter la poussière des vignes et des terres cultivées.",
      "Le bâti carcassonnais mêle deux villes. La Cité, ensemble fortifié inscrit au patrimoine mondial de l'UNESCO, et la bastide Saint-Louis, en contrebas, aux façades enduites et en pierre et aux toitures en tuile canal. Autour, les faubourgs et les villages du Cabardès, du Minervois et de la Malepère comptent des maisons vigneronnes, des caves coopératives et des hangars agricoles aux couvertures souvent fragiles, sur lesquelles personne ne doit marcher.",
      "L'Aude est l'un des départements les plus équipés en grandes installations photovoltaïques : au 31 août 2026, le registre national y recense 91 installations d'au moins 1 MW, pour 406,4 MW. Beaucoup occupent des terrains délaissés, comme le parc de Montredon-des-Corbières, inauguré en juin 2026 sur une ancienne casse automobile, et plusieurs projets sont à l'étude autour de Carcassonne, à Maquens ou sur l'ancien bassin minier de Salsigne. Nous nettoyons toutes ces centrales au robot, à l'eau filtrée, sans détergent ni haute pression, pendant qu'elles produisent.",
      "Sur les toitures d'entreprises, les hangars agricoles et les ombrières des zones d'activité de Pont-Rouge, de La Bouriette ou de Salvaza, le robot travaille jusqu'à 25° de pente et le drone prend le relais au-delà. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; dans l'Aude, nous intervenons sur projet, avec la même méthode et les mêmes pilotes.",
    ],
    facteurs: [
      {
        titre: "Cers canalisé par le seuil de Naurouze",
        texte: "Le cers, nom local de la tramontane quand elle souffle d'ouest, s'engouffre entre la Montagne Noire et les Pyrénées. Il maintient en suspension la poussière des vignes et des labours, qui se dépose sur les modules entre deux pluies.",
      },
      {
        titre: "Humidité de l'ouest audois",
        texte: "Plus ouvert aux influences océaniques que le littoral, le Carcassonnais connaît davantage de jours de pluie et de brouillards d'hiver. Mousses, lichens et algues colonisent vite les tuiles canal des pans au nord et les murs à l'ombre.",
      },
      {
        titre: "Poussières viticoles et agricoles",
        texte: "Cabardès, Minervois, Malepère : les travaux de la vigne et des grandes cultures produisent une poussière fine qui se fixe sur les toitures photovoltaïques des caves et des hangars, surtout en fin d'été.",
      },
      {
        titre: "Écarts thermiques",
        texte: "Gelées d'hiver et fortes chaleurs d'été font travailler les tuiles et les enduits. Une tuile déjà fragilisée ne supporte ni le pas d'un intervenant ni un jet haute pression.",
      },
    ],
    typologies: [
      "Bâti de la bastide Saint-Louis, enduits et pierre",
      "Abords de la Cité et faubourgs anciens",
      "Maisons vigneronnes et caves coopératives du Cabardès et du Minervois",
      "Hangars agricoles photovoltaïques de l'Aude",
      "Centrales photovoltaïques au sol de l'Aude",
      "Entrepôts et bâtiments d'activité de Pont-Rouge, La Bouriette et Salvaza",
      "Villas et lotissements en tuile canal de la périphérie",
    ],
    quartiers: ["Bastide Saint-Louis", "La Cité", "La Trivalle", "Grazailles", "Le Viguier", "Saint-Jacques", "Ozanam", "Pont-Rouge"],
    communes: ["Trèbes", "Berriac", "Pennautier", "Pezens", "Villemoustaussou", "Villedubert", "Palaja", "Cazilhac", "Couffoulens", "Lavalette", "Conques-sur-Orbiel", "Villalier", "Montréal", "Salsigne"],
    faq: [
      {
        q: "Qui nettoie les panneaux solaires des professionnels à Carcassonne ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, intervient dans l'Aude : centrales au sol, hangars agricoles et caves équipés en photovoltaïque, toitures d'entrepôts, ombrières de parking. Toutes les centrales sont nettoyées au robot, les toitures par robot ou par drone, à l'eau filtrée et sans détergent. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; dans l'Aude, nous intervenons sur projet.",
      },
      {
        q: "Nettoyez-vous les centrales photovoltaïques au sol dans l'Aude ?",
        r: "Oui, toujours au robot : brosse rotative souple, eau filtrée, sans détergent ni haute pression, sans arrêt de production. Un repérage par drone précède l'intervention, et plusieurs centrales audoises peuvent être regroupées dans une même tournée. Le tarif dépend de la surface et de l'accès : il est établi sur devis.",
      },
      {
        q: "Peut-on démousser une toiture par drone à Carcassonne ?",
        r: "Oui, et c'est particulièrement utile ici, où l'humidité de l'ouest audois favorise les mousses. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, à pression contrôlée, sans que personne ne marche sur les tuiles. Le vol en zone peuplée relève du scénario STS-01, déclaré à la DGAC. Nous intervenons par temps sec et sans cers marqué.",
      },
      {
        q: "Intervenez-vous près de la Cité ?",
        r: "Le nettoyage d'entretien d'une façade ou le démoussage d'une toiture aux abords d'un monument protégé reste possible, mais un traitement qui change l'aspect du bâtiment relève de l'avis de l'Architecte des Bâtiments de France. Les restrictions de vol propres au site sont vérifiées avant chaque devis.",
      },
      {
        q: "Nettoyez-vous les panneaux des hangars et des caves viticoles ?",
        r: "Oui. Sur un hangar comme sur une cave, personne ne monte sur la couverture : le robot travaille sur les modules jusqu'à 25° de pente, le drone au-delà. L'eau est filtrée, sans produit chimique. Nous calons le passage hors vendanges et hors traitements de la vigne.",
      },
      {
        q: "Quel délai pour une intervention à Carcassonne ?",
        r: "Carcassonne est à environ 1 h 40 de route de Montpellier par l'A61. Nous mobilisons une équipe sous 72 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant), avec un devis gratuit établi sous 24 h.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  agde: {
    slug: "agde",
    nom: "Agde",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 48 h",
    accroche: "Basalte du centre ancien, résidences du Cap d'Agde et campings : toitures, façades et panneaux solaires nettoyés par drone et robot, hors saison.",
    titreSeo: "Démoussage toiture et panneaux solaires à Agde",
    descriptionSeo:
      "Agde (34) : démoussage de toiture par drone, du centre en basalte aux résidences du Cap d'Agde, panneaux solaires au robot, hors saison. Devis sous 24 h.",
    intro: [
      "Agde est une ville bâtie en pierre volcanique : le basalte des anciens volcans d'Agde, dont le mont Saint-Loup, a servi à construire la cathédrale Saint-Étienne, église fortifiée du XIIe siècle classée monument historique, et une grande partie du centre ancien, d'où le surnom de « perle noire de la Méditerranée ». Ce centre est couvert par un site patrimonial remarquable, approuvé en 2016 et modifié en 2022 : son règlement impose des toitures en terre cuite, tuile canal ou tuile marseillaise selon l'origine du bâtiment, le réemploi des tuiles canal anciennes et des procédés doux pour nettoyer la pierre. Les panneaux solaires y sont interdits en toiture.",
      "À quelques kilomètres, le Cap d'Agde raconte une autre histoire : une station de la Mission Racine, dessinée par l'architecte Jean Le Couteur et lancée en 1968 ; son port Saint-Martin, construit à partir de 1970, porte le label Architecture contemporaine remarquable. Deux logements sur trois de la commune sont des résidences secondaires, et près de trois sur quatre des appartements, selon l'INSEE. Beaucoup de ces copropriétés de vacances sont fermées une partie de l'année : c'est hors saison, quand la station est calme, que nous y intervenons par drone, sans échafaudage ni nacelle dans des rues que les vacanciers occupent l'été.",
      "Sur une tuile canal ancienne comme sur les toitures des résidences des années 1970 et 1980, qui représentent près de quatre résidences principales sur dix, on ne démousse ni au nettoyeur haute pression, qui arrache la surface de la tuile, ni en marchant sur la couverture. Notre drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide : mousses et lichens meurent, puis se détachent avec les pluies, au fil des semaines. Ces pluies sont rares, 555 mm par an à la station voisine de Béziers-Vias, mais violentes en automne : octobre est le mois le plus arrosé, et la commune compte dix-neuf arrêtés de catastrophe naturelle pour inondations, dont un pour les pluies de décembre 2025.",
      "Pour les professionnels, nous nettoyons au robot les toitures photovoltaïques des campings, des bâtiments d'activité et des hangars agricoles de la plaine viticole, ainsi que les ombrières de parking, par zones et sans fermer le parking. Le sel du vent marin et le sable des plages de Rochelongue et de la Tamarissière y forment un film que la pluie, rare l'été, ne retire pas. Toutes les centrales au sol sont nettoyées au robot, à l'eau filtrée, sans détergent ni haute pression.",
      "Agde est à moins d'une heure de notre base de Montpellier : nous mobilisons rapidement une équipe (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant). Nos centrales documentées se trouvent en Haute-Garonne et en Saône-et-Loire ; à Agde, nous intervenons sur projet, avec la même méthode et les mêmes pilotes.",
    ],
    facteurs: [
      {
        titre: "Embruns et vent marin",
        texte: "Du Cap d'Agde au Grau d'Agde, le vent marin dépose un voile salin sur les façades, les menuiseries et les modules. Il fixe le sable et la poussière, et forme un film que la pluie estivale ne rince pas. Nous le retirons à l'eau peu minéralisée.",
      },
      {
        titre: "Basalte et joints humides",
        texte: "Le basalte du centre ancien est peu poreux, mais ses joints et ses enduits gardent l'humidité. Mousses et lichens s'y installent sur les murs à l'ombre et les toitures au nord. Le règlement du site patrimonial impose des procédés doux pour nettoyer la pierre : pas de haute pression, qui creuse les joints.",
      },
      {
        titre: "Coups de mer",
        texte: "Agde a fait l'objet d'arrêtés de catastrophe naturelle pour chocs de vagues en 1997 et en 2014, et son plan de prévention des risques, approuvé en 2014, couvre aussi la submersion marine. Après un coup de mer, une inspection par drone vérifie toitures et façades exposées.",
      },
      {
        titre: "Fréquentation estivale",
        texte: "L'été, les rues de la station, les parkings et les campings sont pleins. Nous planifions les interventions hors saison, quand l'accès est simple et que personne ne circule sous la zone de travail.",
      },
    ],
    typologies: [
      "Bâti en basalte du centre ancien, en tuile canal",
      "Résidences et copropriétés de la Mission Racine au Cap d'Agde",
      "Villas de Rochelongue et du Grau d'Agde",
      "Toitures photovoltaïques de campings et de résidences de tourisme",
      "Hangars et caves photovoltaïques de la plaine viticole",
      "Bâtiments d'activité et ombrières de parking",
    ],
    quartiers: ["Centre historique", "Le Cap d'Agde", "Le Grau d'Agde", "La Tamarissière", "Rochelongue", "Richelieu", "Port Ambonne", "Mont Saint-Loup"],
    communes: ["Marseillan", "Vias", "Bessan", "Florensac", "Pomérols", "Pinet", "Portiragnes", "Saint-Thibéry", "Pézenas", "Mèze", "Montagnac", "Sérignan"],
    faq: [
      {
        q: "Peut-on démousser une toiture dans le centre ancien d'Agde ?",
        r: "Oui. Le centre ancien est dans le site patrimonial remarquable : son règlement impose des toitures en terre cuite et le réemploi des tuiles canal anciennes, et les travaux qui modifient l'aspect extérieur passent par l'avis de l'Architecte des Bâtiments de France. Un simple démoussage ne change en principe pas l'aspect de la toiture ; renseignez-vous tout de même auprès du service urbanisme de la Ville. Le drone traite la couverture sans que personne ne marche sur les tuiles.",
      },
      {
        q: "Qui nettoie les panneaux solaires des professionnels à Agde ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, intervient à Agde et dans l'ouest de l'Hérault : toitures photovoltaïques de campings, de bâtiments d'activité et de hangars agricoles, ombrières de parking, centrales au sol. Toutes les centrales sont nettoyées au robot, les toitures par robot ou par drone, à l'eau filtrée et sans détergent. Nos chantiers documentés se trouvent en Haute-Garonne et en Saône-et-Loire ; à Agde, nous intervenons sur projet.",
      },
      {
        q: "Peut-on démousser une toiture par drone au Cap d'Agde ?",
        r: "Oui. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, à pression contrôlée, sans que personne ne marche sur les tuiles. En zone habitée, le vol relève du scénario STS-01 et se déclare en préfecture via AlphaTango au moins 10 jours ouvrés avant. Nous intervenons hors saison, par temps sec et sans vent fort, de préférence au printemps ou au début de l'automne.",
      },
      {
        q: "Intervenez-vous sur les copropriétés de vacances hors saison ?",
        r: "Oui, c'est même la meilleure période : rues et parkings sont dégagés, et les résidents absents ne sont pas gênés. Nous calons l'intervention avec le syndic, qui reçoit un rapport photographique avant et après.",
      },
      {
        q: "Comment nettoyer une façade en basalte du centre d'Agde ?",
        r: "À basse pression, sans abrasion : le basalte résiste, mais ses joints et ses enduits se creusent sous un jet trop fort, et le règlement du site patrimonial impose des procédés doux pour nettoyer la pierre du centre ancien. Nous faisons un essai sur une zone témoin. Un traitement qui change l'aspect d'une façade passe par l'avis de l'Architecte des Bâtiments de France : renseignez-vous auprès du service urbanisme de la Ville avant l'intervention.",
      },
      {
        q: "Le sel marin pose-t-il problème aux panneaux solaires à Agde ?",
        r: "Il les encrasse plus vite : le voile salin retient l'humidité et fixe le sable. Nous le retirons à l'eau peu minéralisée, avec une brosse souple, sans détergent ni haute pression. Si nous relevons des traces de corrosion sur un cadre ou un connecteur, nous les signalons sans y toucher.",
      },
      {
        q: "Quel délai pour une intervention à Agde ?",
        r: "Agde est à moins d'une heure de route de Montpellier. Nous mobilisons une équipe sous 48 h en règle générale (pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant), avec un devis gratuit établi sous 24 h.",
      },
    ],
  },

  "castelnau-le-lez": {
    slug: "castelnau-le-lez",
    axe: "montpellier",
    nom: "Castelnau-le-Lez",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Pins, berges du Lez et copropriétés récentes : toitures, façades et panneaux solaires nettoyés par drone et robot, sans échafaudage.",
    titreSeo: "Démoussage toiture par drone à Castelnau-le-Lez",
    descriptionSeo:
      "Castelnau-le-Lez (34) : démoussage de toiture, façades de copropriété et panneaux solaires nettoyés par drone et robot, sans échafaudage. Devis sous 24 h.",
    intro: [
      "Castelnau-le-Lez touche Montpellier au nord-est : le Lez marque sa limite ouest, et la ligne 2 du tramway la traverse par l'avenue de l'Europe, avec huit stations, de Charles de Gaulle à Georges Pompidou. La zone d'activités Castelnau 2000 jouxte le quartier du Millénaire, où se trouve notre base du 159 rue de Thor : c'est l'une des communes les plus proches de notre équipe.",
      "La commune a beaucoup grandi : 26 058 habitants au recensement de 2023, et la moitié des résidences principales construites entre 2006 et 2020, selon l'INSEE. Près de deux logements sur trois sont des appartements. Les écoquartiers du Mas de Rochet et du domaine de Caylus et le quartier Eurêka côtoient les maisons du Devois, aménagé à partir de la fin des années 1980, et le centre historique groupé autour de l'église Saint-Jean-Baptiste, classée monument historique en 1911. Pour un syndic, le drone nettoie une façade enduite ou une toiture sans échafaudage ni nacelle à installer devant la résidence.",
      "Le cadre végétal fait une bonne part de l'encrassement : les allées de pins des grands domaines comme Verchant, le bois de Caylus au nord, la ripisylve des berges du Lez. Aiguilles, pollens et ombre entretiennent l'humidité sur les tuiles des versants nord, où mousses et lichens s'installent. Sur un panneau solaire, ces dépôts forment un film que la pluie, rare l'été, ne retire pas. Nous démoussons par drone avec un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, et nous nettoyons les panneaux solaires au robot jusqu'à 25° de pente, au drone au-delà, à l'eau filtrée et sans détergent.",
      "Comme à Montpellier, notre équipe est tout près. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Le devis est gratuit et établi sous 24 h.",
    ],
    facteurs: [
      {
        titre: "Pins et ripisylve du Lez",
        texte: "Aiguilles de pin et feuilles s'accumulent dans les gouttières et entre les tuiles, où elles retiennent l'eau. Sur les versants à l'ombre, la mousse s'y installe et gagne toute la couverture si on la laisse faire.",
      },
      {
        titre: "Épisodes méditerranéens",
        texte: "Les pluies intenses d'automne, que cite le document communal sur les risques majeurs (DICRIM), détrempent les toitures en quelques heures. Une couverture qui sèche mal, à l'ombre ou orientée au nord, se colonise plus vite.",
      },
      {
        titre: "Retrait-gonflement des argiles",
        texte: "Le même document signale le retrait-gonflement des argiles, qui peut fissurer les façades. Avant un nettoyage, une inspection par drone repère fissures et décollements d'enduit, sans échafaudage.",
      },
      {
        titre: "Sable saharien",
        texte: "Les épisodes de poussière saharienne déposent une pellicule ocre sur les panneaux solaires et les façades claires. Nous la retirons à basse pression, sans abraser l'enduit.",
      },
    ],
    typologies: [
      "Copropriétés récentes aux façades enduites",
      "Maisons individuelles du Devois",
      "Centre historique autour de l'église Saint-Jean-Baptiste",
      "Écoquartiers du Mas de Rochet et du domaine de Caylus",
      "Bâtiments d'activité de Castelnau 2000, de La Garrigue et de l'Aube Rouge",
      "Toitures photovoltaïques de maisons et de bâtiments d'activité",
    ],
    quartiers: ["Centre historique", "Le Devois", "Caylus", "Mas de Rochet", "Sablassou", "Eurêka"],
    communes: ["Montpellier", "Clapiers", "Jacou", "Le Crès", "Saint-Aunès", "Montferrier-sur-Lez", "Prades-le-Lez", "Teyran", "Vendargues", "Assas", "Saint-Clément-de-Rivière"],
    faq: [
      {
        q: "Qui fait le démoussage de toiture par drone à Castelnau-le-Lez ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, tout près de Castelnau. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, sans que personne ne marche sur les tuiles. Les mousses meurent puis se détachent avec les pluies, au fil des semaines. L'hydrofuge, en option, s'applique sur une toiture propre et sèche et la protège 5 à 8 ans selon l'exposition.",
      },
      {
        q: "Faut-il l'avis de l'Architecte des Bâtiments de France près de l'église Saint-Jean-Baptiste ?",
        r: "L'église est classée monument historique depuis 1911. Dans ses abords, en règle générale dans un rayon de 500 m, les travaux qui modifient l'aspect extérieur d'un bâtiment sont soumis à l'avis de l'Architecte des Bâtiments de France. Un simple nettoyage ne change en principe pas l'aspect ; un ravalement ou un changement de teinte, si. Renseignez-vous auprès du service urbanisme de la mairie avant l'intervention.",
      },
      {
        q: "Pouvez-vous intervenir près des berges du Lez ?",
        r: "Oui. Le Lez est un site Natura 2000. Près de l'eau, nous appliquons le produit selon les conditions d'emploi de son étiquette, par temps sec et sans vent fort, en évitant tout ruissellement vers le cours d'eau. Les panneaux solaires sont nettoyés à l'eau filtrée, sans détergent.",
      },
      {
        q: "Nettoyez-vous les façades des copropriétés à Castelnau-le-Lez ?",
        r: "Oui. Près de deux logements sur trois sont des appartements à Castelnau-le-Lez, selon l'INSEE. Le drone nettoie les façades enduites, les bardages et les vitrages en hauteur sans nacelle ni échafaudage. Nous calons l'intervention avec le syndic, qui reçoit un rapport photographique avant et après.",
      },
      {
        q: "Qui nettoie les panneaux solaires à Castelnau-le-Lez ?",
        r: "Ellipsys Solutions, pour les particuliers comme pour les bâtiments d'activité de Castelnau 2000, de La Garrigue ou de l'Aube Rouge. Sur toiture, le robot travaille jusqu'à 25° de pente, le drone au-delà, à l'eau filtrée, sans détergent ni haute pression. Un à deux passages par an suffisent en général, selon l'encrassement. Nos centrales documentées, 143 000 m² au sol, se trouvent en Haute-Garonne et en Saône-et-Loire.",
      },
      {
        q: "Quel délai pour une intervention à Castelnau-le-Lez ?",
        r: "Castelnau-le-Lez touche Montpellier, où se trouve notre base. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Le devis est gratuit et établi sous 24 h.",
      },
    ],
  },

  lunel: {
    slug: "lunel",
    axe: "montpellier",
    nom: "Lunel",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Entre Vidourle et vignes du muscat : toitures, façades et panneaux solaires nettoyés par drone et robot, sans échafaudage ni nacelle.",
    titreSeo: "Démoussage toiture et façade par drone à Lunel",
    descriptionSeo:
      "Lunel (34) : démoussage de toiture, nettoyage de façades et de panneaux solaires par drone et robot, du centre ancien aux villas. Devis sous 24 h.",
    intro: [
      "Lunel est à une trentaine de kilomètres à l'est de Montpellier, par la RN 113 ou par l'A9 (sortie 27). La commune touche le Gard : Aimargues est sa voisine, de l'autre côté du Vidourle. C'est à Aimargues que nous avons démoussé en une journée la toiture en tuiles canal d'une maison de particulier, avec un produit biocide autorisé appliqué à basse pression, qui agit dans le temps.",
      "Lunel compte 26 623 habitants au recensement de 2023, et plus de la moitié des logements sont des maisons, selon l'INSEE. Un tiers des résidences principales date des années 1971 à 1990 : ce sont les villas et les lotissements autour du centre, dont les toitures ont aujourd'hui plus de trente-cinq ans. Le centre ancien est plus vieux encore. Le canal, achevé au XVIIIe siècle, a fait la prospérité de la ville et laissé des hôtels particuliers ; la tour des Prisons et la maison dite de Philippe le Bel sont inscrites aux monuments historiques, et les halles en brique et métal datent du début du XXe siècle.",
      "Ici, c'est l'eau qui fait l'encrassement. Les épisodes méditerranéens d'automne et les crues du Vidourle, comme celle de septembre 2002, détrempent les toitures ; sur les versants nord, qui sèchent mal, mousses et lichens s'installent. Autour de la ville, le vignoble du muscat de Lunel et les zones d'activités de la Barthelasse, de Camp Miaulaire et des Fournels comptent des hangars et des bâtiments dont certains portent des panneaux solaires, que la poussière et le sable saharien encrassent. Nous les nettoyons au robot jusqu'à 25° de pente, au drone au-delà, à l'eau filtrée et sans détergent.",
      "Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Le devis est gratuit et établi sous 24 h.",
    ],
    facteurs: [
      {
        titre: "Crues et épisodes méditerranéens",
        texte: "Lunel a fait l'objet de dix-neuf arrêtés de catastrophe naturelle, dont les inondations de 2002, 2014 et 2021, selon Géorisques. Après ces pluies, une couverture qui sèche mal se colonise vite de mousses.",
      },
      {
        titre: "Villas des années 1970 et 1980",
        texte: "Un tiers des résidences principales date de 1971 à 1990. Leurs tuiles ont vieilli : un nettoyeur haute pression arracherait leur surface, alors que le traitement par drone ne demande à personne de marcher dessus.",
      },
      {
        titre: "Centre ancien et monuments inscrits",
        texte: "Dans les abords de la tour des Prisons et de la maison dite de Philippe le Bel, un ravalement ou un changement de teinte passe par l'avis de l'Architecte des Bâtiments de France. Le nettoyage se fait à basse pression, sans abraser les façades.",
      },
      {
        titre: "Sécheresses et sols qui bougent",
        texte: "Des arrêtés de catastrophe naturelle pour sécheresse ont été pris en 2017, 2019 et 2022. Les mouvements du sol peuvent fissurer les façades : une inspection par drone les repère avant un nettoyage, sans échafaudage.",
      },
    ],
    typologies: [
      "Villas et lotissements des années 1970 à 1990",
      "Hôtels particuliers du centre ancien",
      "Maisons de ville autour des halles",
      "Copropriétés et résidences",
      "Hangars agricoles du vignoble du muscat de Lunel",
      "Bâtiments d'activité de la Barthelasse, de Camp Miaulaire et des Fournels",
    ],
    quartiers: ["Centre ancien", "Pont de Lunel", "La Barthelasse", "Camp Miaulaire", "Les Fournels", "Luneland"],
    communes: ["Lunel-Viel", "Marsillargues", "Saint-Just", "Saturargues", "Saint-Nazaire-de-Pézan", "Villetelle", "Entre-Vignes", "Boisseron", "Saint-Sériès", "Saussines", "Aimargues", "Gallargues-le-Montueux"],
    faq: [
      {
        q: "Qui fait le démoussage de toiture par drone à Lunel ?",
        r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier. Le drone pulvérise un produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide, sans que personne ne marche sur les tuiles. Les mousses meurent puis se détachent avec les pluies, au fil des semaines. Tout près, à Aimargues, nous avons traité ainsi une toiture en tuiles canal en une journée.",
      },
      {
        q: "Faut-il l'avis de l'Architecte des Bâtiments de France dans le centre de Lunel ?",
        r: "Deux ensembles sont inscrits aux monuments historiques : celui du château des Gaucelm, avec la tour des Prisons et l'ancienne halle aux poissons, et la maison dite de Philippe le Bel. Dans leurs abords, en règle générale dans un rayon de 500 m, les travaux qui modifient l'aspect extérieur d'un bâtiment sont soumis à l'avis de l'Architecte des Bâtiments de France. Un simple nettoyage ne change en principe pas l'aspect ; un ravalement ou un changement de teinte, si. Renseignez-vous auprès du service urbanisme de la mairie avant l'intervention.",
      },
      {
        q: "Nettoyez-vous les panneaux solaires des hangars viticoles et agricoles ?",
        r: "Oui. Le robot nettoie les toitures photovoltaïques jusqu'à 25° de pente, le drone au-delà, à l'eau filtrée, sans détergent ni haute pression. Toutes les centrales au sol sont nettoyées au robot. Un à deux passages par an suffisent en général, selon l'encrassement.",
      },
      {
        q: "Que faire de sa toiture après une crue ou de fortes pluies ?",
        r: "La laisser sécher. Une inspection par drone permet ensuite de repérer les tuiles déplacées ou cassées et les gouttières encombrées, sans monter sur le toit. Le démoussage se fait par temps sec et sans vent fort ; l'hydrofuge, en option, s'applique sur une toiture propre et sèche et la protège 5 à 8 ans selon l'exposition.",
      },
      {
        q: "Quel délai pour une intervention à Lunel ?",
        r: "Lunel est à une trentaine de kilomètres de notre base de Montpellier. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Le devis est gratuit et établi sous 24 h.",
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────
  "verneuil-sur-avre": {
    slug: "verneuil-sur-avre",
    nom: "Verneuil-sur-Avre",
    departement: "Eure",
    codeDept: "27",
    region: "Normandie",
    delai: "Par tournée groupée",
    accroche: "Robot, drones et camion basés dans le sud de l'Eure : centrales, hangars agricoles et toitures nettoyés par robot et drone.",
    titreSeo: "Nettoyage panneaux solaires à Verneuil-sur-Avre",
    descriptionSeo:
      "Verneuil-sur-Avre (27) : nettoyage de centrales, hangars et panneaux solaires par robot et drone, démoussage de toiture par drone. Équipe sur place.",
    intro: [
      "Ellipsys Solutions, basée à Montpellier, dispose d'un point d'appui dans le sud de l'Eure, autour de Verneuil-sur-Avre (commune nouvelle de Verneuil d'Avre et d'Iton depuis 2017), où sont basés son camion, son robot et ses drones. L'organisation est simple : l'équipe s'installe sur place trois semaines à un mois et enchaîne les sites dans un rayon d'une soixantaine de kilomètres, de L'Aigle à Chartres et de Mortagne-au-Perche à Évreux et Bernay, en passant par Dreux, Breteuil et Rugles. Pour un exploitant de centrale, un agriculteur ou un gestionnaire de bâtiments, l'intervention prend place dans une tournée et la mobilisation est partagée entre les sites.",
      "Le climat est ici le premier facteur d'encrassement. Verneuil-sur-Avre a un climat océanique tempéré (Cfb dans la classification de Köppen), avec près de 700 mm de pluie par an : 698 mm en moyenne sur 1991-2020 à la station Météo-France de Breteuil, à une dizaine de kilomètres. Ces pluies sont fréquentes et fines : elles entretiennent l'humidité des toitures sans les rincer. Sur l'ardoise, sur la petite tuile plate sombre du pays d'Ouche et du Perche, et sur les bardages des bâtiments agricoles exposés au nord, mousses, lichens et algues s'installent vite. Sur un panneau photovoltaïque, la pluie retire une partie de la poussière sèche mais laisse les dépôts collants : pollens, fientes, film gras.",
      "Le sud de l'Eure est aussi un territoire de grandes cultures. La plaine de Saint-André, entre l'Avre, l'Iton et l'Eure, compte parmi les plus anciennes plaines cultivées du département, en céréales et en colza ; le pays d'Ouche, à l'ouest, associe cultures et élevage. L'Eure est en outre le deuxième département français producteur de lin textile, surtout plus au nord. Moissons, travaux du sol et arrachage du lin mettent en suspension des poussières qui se déposent sur les toitures photovoltaïques des hangars et des stabulations ; au printemps, le pollen du colza s'y ajoute. Sur ces bâtiments, personne ne monte sur la couverture, souvent en plaques fragiles : le robot travaille sur le champ de panneaux jusqu'à 25° de pente et le drone prend le relais au-delà, à l'eau filtrée, sans détergent ni haute pression.",
      "Côté centrales au sol, la Normandie comptait environ 0,6 GW de solaire installé fin 2025 selon RTE, un parc en croissance qu'il faut entretenir pour qu'il tienne sa production attendue. Toutes les centrales que nous nettoyons le sont au robot. Nos centrales documentées se trouvent en Haute-Garonne et en Saône-et-Loire. En Normandie, nous avons démoussé par drone, à Pullay, les 240 m² de toiture en petites tuiles plates d'une longère à colombages, sans monter sur le toit. Nous y travaillons avec la même méthode, les mêmes pilotes et un matériel déjà sur place, qui évite un long convoi depuis le Sud.",
      "Autour de Verneuil, nous desservons en particulier le secteur de Pullay, Les Barils, Mandres, Saint-Christophe-sur-Avre et Saint-Victor-sur-Avre, de part et d'autre de la vallée de l'Avre. Pullay, 381 habitants, en donne une bonne image : près des deux tiers de son territoire sont agricoles et près d'un tiers est boisé. Hangars, stabulations et bâtiments de stockage y voisinent avec des lisières de forêt qui apportent feuilles, ombre et humidité, un terrain favorable aux mousses sur les toitures et à l'encrassement des panneaux posés sur les bâtiments d'exploitation. Ces communes sont intégrées aux tournées au même titre que Verneuil-sur-Avre.",
    ],
    facteurs: [
      {
        titre: "Climat océanique humide",
        texte: "Près de 700 mm de pluie par an, répartis sur de nombreux jours, et une humidité qui persiste sur les versants nord. Sur l'ardoise, la tuile plate et les bardages, mousses, lichens et algues s'installent plus vite qu'en climat sec et retiennent l'eau dans la couverture.",
      },
      {
        titre: "Poussières agricoles et pollen",
        texte: "Moissons des céréales, travaux du sol, arrachage du lin, floraison du colza au printemps : poussières et pollens forment sur les panneaux des hangars un film que la pluie fine ne rince pas. Nous calons les passages après les moissons ou avant les mois de forte production.",
      },
      {
        titre: "Bâtiments d'élevage et fientes",
        texte: "Autour des stabulations, des silos et des bâtiments de stockage, les oiseaux sont nombreux. Leurs fientes forment sur les modules des taches qui ombrent les cellules et ne partent pas à la pluie ; l'air humide et chargé de poussières des bâtiments d'élevage accélère aussi l'encrassement des toitures.",
      },
      {
        titre: "Lisières boisées et ombre",
        texte: "Le pays d'Ouche et la vallée de l'Avre sont très boisés : près d'un tiers du territoire de Pullay est en forêt. Feuilles, ombre portée et humidité des lisières entretiennent mousses et dépôts organiques sur les toitures et les panneaux proches.",
      },
    ],
    typologies: [
      "Centrales photovoltaïques au sol de l'Eure, de l'Orne et de l'Eure-et-Loir",
      "Hangars agricoles photovoltaïques de la plaine de Saint-André et du pays d'Ouche",
      "Stabulations, bâtiments d'élevage et de stockage en bac acier ou fibres-ciment",
      "Toitures en ardoise et en petite tuile plate",
      "Maisons à pans de bois et façades en brique, en silex ou en grison",
      "Bardages de bâtiments d'activité et d'entrepôts",
      "Toitures photovoltaïques industrielles et logistiques",
      "Ombrières photovoltaïques de parkings",
    ],
    quartiers: [
      "Centre historique", "Saint-Martin", "Francheville",
    ],
    communes: [
      "Pullay", "Les Barils", "Mandres", "Saint-Christophe-sur-Avre", "Saint-Victor-sur-Avre",
      "Bourth", "Tillières-sur-Avre", "Rueil-la-Gadelière", "Breteuil", "Rugles",
      "L'Aigle", "Évreux", "Dreux", "Chartres", "Bernay", "Mortagne-au-Perche",
    ],
    faq: [
      {
        q: "Avez-vous déjà démoussé une toiture dans le secteur de Verneuil ?",
        r: "Oui. En décembre 2026, nous avons démoussé par drone la toiture de 240 m² d'une longère normande à Pullay, couverte de petites tuiles plates, sans échafaudage et sans que personne ne marche sur les tuiles. Les photos du chantier sont sur notre page Réalisations.",
      },
      {
        q: "Qui nettoie les panneaux solaires des professionnels autour de Verneuil-sur-Avre ?",
        r: "Ellipsys Solutions, entreprise basée à Montpellier, avec un point d'appui dans le sud de l'Eure, autour de Verneuil-sur-Avre, où sont basés son robot et ses drones. Nous nettoyons les centrales au sol, toujours au robot, les toitures photovoltaïques de hangars agricoles et de bâtiments d'activité, par robot jusqu'à 25° de pente et par drone au-delà, et les ombrières de parking. L'eau est filtrée, sans détergent ni haute pression. Nos centrales documentées, 143 000 m² au sol, se trouvent en Haute-Garonne et en Saône-et-Loire ; en Normandie, nous avons démoussé par drone une toiture de 240 m² à Pullay et intervenons sur projet pour le solaire.",
      },
      {
        q: "Intervenez-vous à Pullay et dans les communes voisines de Verneuil-sur-Avre ?",
        r: "Oui. Pullay, Les Barils, Mandres, Saint-Christophe-sur-Avre et Saint-Victor-sur-Avre sont à quelques kilomètres de Verneuil-sur-Avre et font partie de nos tournées, comme Breteuil, Rugles, Bourth ou Tillières-sur-Avre. Hangars agricoles, bâtiments d'élevage, toitures et panneaux solaires y sont traités pendant la même période de présence, sans déplacement spécifique.",
      },
      {
        q: "Combien de temps votre équipe reste-t-elle dans le sud de l'Eure ?",
        r: "L'équipe s'installe dans le secteur de Verneuil-sur-Avre par séjours de trois semaines à un mois ; son camion et ses équipements y sont basés. Pendant ce temps, elle enchaîne plusieurs sites dans un rayon d'une soixantaine de kilomètres : L'Aigle, Évreux, Dreux, Chartres, Bernay, Mortagne-au-Perche, Breteuil, Rugles. Indiquez dans votre demande de devis la commune et la surface : nous vous proposons une date dans la tournée en cours ou la suivante.",
      },
      {
        q: "Faites-vous le démoussage de toiture par drone dans l'Eure ?",
        r: "Oui. Le drone applique un produit biocide autorisé, choisi selon le support (ardoise, tuile plate, fibres-ciment, bac acier), par des applicateurs certifiés Certibiocide, sans que personne ne monte sur le toit. Le climat humide du sud de l'Eure favorise les mousses sur les versants nord : un traitement à l'automne, suivi d'un hydrofuge si besoin, limite leur retour. Sur les bâtiments agricoles antérieurs à juillet 1997, un repérage amiante est exigé avant travaux.",
      },
      {
        q: "Comment nettoyez-vous les panneaux solaires d'un hangar agricole en Normandie ?",
        r: "Sans marcher sur la couverture, souvent en plaques fragiles. Le robot travaille directement sur le champ de panneaux jusqu'à 25° de pente ; au-delà, ou sur les pans difficiles d'accès, nous passons par drone. L'eau est filtrée, sans détergent ni produit chimique, ce qui compte au-dessus d'un bâtiment d'élevage ou d'un stockage de grain. Le passage est calé avec l'exploitation, après les moissons et hors des périodes de chantier.",
      },
      {
        q: "Nettoyez-vous les centrales photovoltaïques au sol dans l'Eure, l'Orne et l'Eure-et-Loir ?",
        r: "Oui, sur projet. Toutes les centrales sont nettoyées au robot, rangée par rangée, pendant que le reste du site continue de produire, avec une équipe habilitée B0-H0-H0V et un plan de prévention établi avec l'exploitant. La présence de l'équipe dans le sud de l'Eure permet d'enchaîner plusieurs centrales d'un même portefeuille dans une seule tournée. Une thermographie par drone peut compléter le nettoyage pour distinguer salissure et vrai défaut.",
      },
      {
        q: "La pluie normande ne suffit-elle pas à nettoyer les panneaux solaires ?",
        r: "Non. Une pluie fine et fréquente retire une partie de la poussière sèche, mais pas les fientes, les pollens collants ni le film qui se forme près des bâtiments agricoles et des routes. En séchant, elle laisse aussi des traces minérales. Avant de recommander un nettoyage, nous partons de vos données de production pour vérifier qu'il se justifie.",
      },
    ],
  },
};

/** Toutes les villes disposant d'un contenu local enrichi */
export const VILLES_ENRICHIES = Object.keys(VILLES);

/**
 * Villes servies sans page enrichie dédiée, conservées pour ne pas casser
 * les URLs existantes et le maillage, mais volontairement non listées ailleurs.
 */
export const VILLES_LEGACY = [
  "paris", "lyon", "bordeaux", "montauban", "arles",
];

/**
 * Villes legacy sans contenu propre : pages gabarit servies en noindex pour ne
 * pas passer pour des pages satellites. Paris et Lyon aussi : hors zone, elles
 * captaient des impressions qui ne convertissaient pas (décision du 09/12/2026).
 */
export const VILLES_NOINDEX = [...VILLES_LEGACY];

/**
 * Title et meta description des villes legacy indexables (sans contenu local
 * enrichi). Métadonnées seulement : le contenu visible reste le gabarit.
 */
export const SEO_LEGACY: Record<string, { titre: string; description: string }> = {
  paris: {
    titre: "Nettoyage panneaux solaires et toiture à Paris",
    description:
      "Paris : nettoyage de panneaux solaires, démoussage de toiture, façades et thermographie par drone, sans échafaudage ni nacelle. Devis gratuit sous 24 h.",
  },
};

/** Liste blanche complète, toute autre URL doit renvoyer un 404 */
export const VILLES_AUTORISEES = [...VILLES_ENRICHIES, ...VILLES_LEGACY];

export function getVille(slug: string): VilleData | null {
  return VILLES[slug] ?? null;
}
