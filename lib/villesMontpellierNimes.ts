/**
 * Pages locales de l'axe Montpellier → Nîmes (demande de Monsef, 30/12/2026) :
 * démoussage de toiture, hydrofuge et nettoyage de façade, villages compris.
 *
 * Une page par secteur, jamais une page par village : des pages identiques où seul
 * le nom change sont des « doorway pages » pour Google (déjà fermées en juillet 2026).
 * Tous les villages sont cités dans « communes » de la page de leur secteur.
 *
 * Populations : INSEE, recensement 2023. Patrimoine : base Mérimée, mairies, DREAL.
 */
import type { VilleData } from "./villes";

const DECLARATION =
  "pour un vol de drone en zone habitée, ajoutez la déclaration en préfecture, au moins 10 jours ouvrés avant";

export const VILLES_MONTPELLIER_NIMES: Record<string, VilleData> = {
  mauguio: {
    slug: "mauguio",
    nom: "Mauguio",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Village rond, Carnon et étang de l'Or : toitures et façades nettoyées par drone.",
    titreSeo: "Démoussage toiture et façade à Mauguio-Carnon",
    descriptionSeo:
      "Mauguio, Carnon, Pérols, Saint-Aunès : démoussage de toiture, hydrofuge et nettoyage de façade par drone, sans échafaudage. Devis gratuit sous 24 h.",
    image: "/images/Toiture.webp",
    axe: "montpellier",
    intro: [
      "Mauguio, ce sont trois paysages sur une seule commune de 16 522 habitants (INSEE, 2023) : un vieux village rond, la station balnéaire de Carnon et une plaine agricole ouverte jusqu'à l'étang de l'Or. Une toiture n'y vieillit pas de la même façon selon qu'elle regarde le clocher, la mer ou les champs.",
      "Le centre ancien s'est enroulé autour de la motte féodale des comtes de Melgueil, élevée vers l'an 960 et protégée au titre des monuments historiques avec son jardin. Les maisons y sont serrées, les rues courbes et étroites : poser un échafaudage y bloque vite le passage. Le drone, lui, n'a besoin que d'une petite zone de décollage et d'un périmètre balisé le temps du vol.",
      "À Carnon et autour de l'étang, l'humidité et les embruns prennent le relais. Les façades claires se voilent, les tuiles exposées au nord sèchent mal et les lichens s'installent. Un démoussage suivi, si la tuile est poreuse, d'un hydrofuge ralentit nettement leur retour.",
      "Une particularité compte ici : l'aéroport Montpellier-Méditerranée se trouve sur la commune. La hauteur de vol peut être limitée, et certains secteurs demandent l'accord du contrôle aérien. Nous vérifions chaque adresse avant de confirmer une date, et nous vous disons franchement si le drone n'est pas la bonne solution.",
    ],
    facteurs: [
      { titre: "Embruns à Carnon", texte: "Le sel porté par le vent marin se dépose sur les façades et les tuiles, retient l'humidité et laisse un voile blanchâtre sur les enduits. Un nettoyage à basse pression le retire sans décaper le support." },
      { titre: "Humidité de l'étang de l'Or", texte: "Près de l'étang, les matins humides laissent les versants nord mouillés plus longtemps. C'est le terrain préféré des mousses et des lichens, même sur une toiture encore jeune." },
      { titre: "Poussières de la plaine", texte: "Labours et récoltes soulèvent des poussières fines qui se collent aux façades et nourrissent les mousses entre les tuiles. Les lotissements en lisière de champs sont les premiers touchés." },
    ],
    typologies: ["Maisons de village autour de la motte", "Villas et lotissements en tuile", "Résidences de bord de mer à Carnon", "Mas et bâtiments agricoles de la plaine", "Commerces et bureaux du secteur de l'aéroport"],
    quartiers: ["Centre ancien", "Carnon", "Vauguières", "le secteur de l'aéroport"],
    communes: ["Carnon", "Pérols", "Saint-Aunès", "Candillargues", "Lansargues", "Mudaison", "Valergues", "Palavas-les-Flots", "La Grande-Motte"],
    faq: [
      { q: "Peut-on démousser une toiture par drone à Mauguio, si près de l'aéroport ?", r: "Souvent oui, mais jamais sans vérification. L'aéroport Montpellier-Méditerranée est sur la commune : la hauteur de vol peut être réduite et l'accord du contrôle aérien nécessaire. Nous contrôlons votre adresse avant le devis définitif. Si le vol n'est pas possible, nous vous le disons." },
      { q: "L'air marin de Carnon abîme-t-il les toitures et les façades ?", r: "Il les encrasse plus vite. Le sel retient l'humidité, ce qui favorise les lichens sur les tuiles et les voiles blancs sur les enduits. Un rinçage à basse pression et un démoussage régulier suffisent le plus souvent ; l'hydrofuge est utile sur les tuiles devenues poreuses." },
      { q: "Faut-il une autorisation près de la motte de Mauguio ?", r: "La motte et son jardin sont protégés au titre des monuments historiques. Un simple nettoyage ne change en principe pas l'aspect du bâtiment. Un ravalement ou un hydrofuge coloré, si : dans ce cas, renseignez-vous auprès du service urbanisme de la mairie avant les travaux." },
      { q: "Quel délai pour une intervention à Mauguio ou à Carnon ?", r: `Notre base est à Montpellier, à une dizaine de kilomètres. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. Le devis est gratuit et établi sous 24 h.` },
    ],
  },

  lattes: {
    slug: "lattes",
    nom: "Lattes",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Entre le Lez et l'étang du Méjean : toitures et façades nettoyées par drone.",
    titreSeo: "Démoussage toiture et façade par drone à Lattes",
    descriptionSeo:
      "Lattes, Maurin, Boirargues, Villeneuve-lès-Maguelone : démoussage de toiture, hydrofuge et nettoyage de façade par drone. Devis gratuit sous 24 h.",
    image: "/images/drone-toiture-intervention.webp",
    axe: "montpellier",
    intro: [
      "Lattes vit avec l'eau. Le Lez traverse sa plaine avant de rejoindre la mer à Palavas, et l'étang du Méjean borde la commune au sud, sur un site protégé du Conservatoire du littoral. Pour une toiture, cela veut dire des nuits humides, un air chargé de sel et des versants nord qui sèchent lentement.",
      "Les 17 351 habitants (INSEE, 2023) se répartissent entre plusieurs secteurs bien distincts : Lattes-Centre et Boirargues sur la rive gauche du Lez, Maurin sur la rive droite, et les résidences de Port Ariane au bord de l'eau. On passe de la maison individuelle en tuile à la copropriété aux façades enduites : la surface, la hauteur et le support changent, donc la méthode aussi.",
      "Sur une maison, le drone pulvérise un produit biocide autorisé sans que personne ne marche sur les tuiles. Les mousses meurent, puis se détachent au fil des pluies. Sur une copropriété, il nettoie les façades enduites sans nacelle devant les entrées ni échafaudage pendant des semaines, et le syndic reçoit un rapport photo avant et après.",
      "L'étang, les canaux et le Lez imposent aussi de la prudence : nous traitons par temps sec, sans vent fort, à la dose prévue par l'étiquette du produit, en évitant tout ruissellement vers l'eau.",
    ],
    facteurs: [
      { titre: "Humidité du Lez et des étangs", texte: "Au ras de la plaine, l'air reste humide une bonne partie de la nuit. Les tuiles des versants nord ne sèchent jamais complètement en hiver, et la mousse y revient en premier." },
      { titre: "Sel et vent de mer", texte: "Les entrées maritimes déposent un film salin sur les façades exposées au sud et sur les vitrages. Il ternit les enduits clairs et retient les poussières." },
      { titre: "Circulation et zones commerciales", texte: "Le long des grands axes vers la mer et des zones commerciales, les façades grisent sous les particules. Un nettoyage à basse pression leur rend leur teinte sans refaire l'enduit." },
    ],
    typologies: ["Maisons individuelles en tuile", "Copropriétés et résidences de Port Ariane", "Façades enduites de deux à quatre étages", "Commerces et bureaux", "Mas de la plaine du Lez"],
    quartiers: ["Lattes-Centre", "Maurin", "Boirargues", "Port Ariane"],
    communes: ["Maurin", "Boirargues", "Pérols", "Palavas-les-Flots", "Villeneuve-lès-Maguelone", "Mireval", "Vic-la-Gardiole"],
    faq: [
      { q: "Qui démousse les toitures par drone à Lattes ?", r: "Ellipsys Solutions, basée au 159 rue de Thor à Montpellier. Le télépilote reste au sol, le drone pulvérise un produit biocide autorisé et des applicateurs certifiés Certibiocide choisissent le produit selon votre toiture. Aucun poids sur les tuiles, aucun échafaudage." },
      { q: "Le traitement est-il compatible avec la proximité de l'étang du Méjean ?", r: "Oui, à condition de respecter les conditions d'emploi du produit. Nous intervenons par temps sec et sans vent fort, à la dose de l'étiquette, et nous évitons tout ruissellement vers le Lez, les canaux ou l'étang. La fiche du produit vous est remise avant l'intervention." },
      { q: "Nettoyez-vous les façades de copropriété à Port Ariane ou à Maurin ?", r: "Oui. Le drone nettoie les façades enduites, les bardages et les vitrages en hauteur, sans nacelle devant la résidence. Nous calons la date avec le syndic, nous balisons la zone et nous remettons un rapport photo utile pour l'assemblée générale." },
      { q: "Un hydrofuge est-il utile sur une toiture à Lattes ?", r: "Souvent, si la tuile est poreuse ou le versant orienté au nord, parce que l'air y est humide. L'hydrofuge s'applique après le démoussage, sur une toiture propre et sèche, et protège 5 à 8 ans selon l'exposition. Nous vous disons aussi quand il ne sert à rien." },
    ],
  },

  "saint-jean-de-vedas": {
    slug: "saint-jean-de-vedas",
    nom: "Saint-Jean-de-Védas",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Vieux village de pierre et quartiers neufs : toitures et façades nettoyées par drone.",
    titreSeo: "Démoussage toiture, façade : St-Jean-de-Védas",
    descriptionSeo:
      "Saint-Jean-de-Védas, Juvignac, Pignan, Fabrègues, Lavérune : démoussage de toiture, hydrofuge et nettoyage de façade par drone. Devis sous 24 h.",
    image: "/images/Toiture.webp",
    axe: "montpellier",
    intro: [
      "À Saint-Jean-de-Védas, la pierre est une affaire locale. Le village a compté trois carrières, dont la pierre, réputée pour sa dureté, a servi à bâtir l'aqueduc des Arceaux à Montpellier et les belles demeures du bourg. Ces façades-là se nettoient, elles ne se décapent pas.",
      "Autour du vieux village vigneron, la commune a beaucoup construit : elle compte 13 328 habitants (INSEE, 2023) et reste l'une de celles qui grandissent le plus vite du département. Les maisons de pierre et de tuile canal côtoient des lotissements et des résidences récentes aux enduits clairs, jusqu'au terminus de la ligne 2 du tramway.",
      "Deux besoins reviennent donc. Sur les toitures anciennes, un démoussage qui ne casse pas les tuiles : le drone n'y pose aucun poids. Sur les immeubles récents, des façades qui verdissent au nord et grisent côté rue : une ou deux journées de nettoyage suffisent le plus souvent, sans échafaudage.",
      "Nous couvrons depuis notre base tout l'ouest de Montpellier, de Juvignac à Cournonterral, avec la même équipe et le même devis gratuit sous 24 h.",
    ],
    facteurs: [
      { titre: "Vallée de la Mosson", texte: "Près de la rivière et de ses arbres, l'ombre et l'humidité durent. Les façades verdissent en pied de mur et les tuiles se couvrent de mousse sur les pans les moins ensoleillés." },
      { titre: "Garrigue de la Lauze", texte: "Au sud, le vent apporte des poussières de garrigue et des pollens de pins. Ils se glissent entre les tuiles, retiennent l'eau et servent de terreau aux mousses." },
      { titre: "Pierre et enduits côte à côte", texte: "Une pierre dure, un enduit à la chaux et un crépi récent n'acceptent pas la même pression ni le même produit. Nous testons sur une petite zone avant de traiter une façade sensible." },
    ],
    typologies: ["Maisons vigneronnes en pierre du vieux village", "Toitures en tuile canal", "Lotissements des dernières décennies", "Résidences récentes aux enduits clairs", "Bâtiments d'activité et entrepôts"],
    quartiers: ["Vieux village", "La Lauze", "Le Terral"],
    communes: ["Juvignac", "Lavérune", "Pignan", "Saussan", "Fabrègues", "Cournonterral", "Cournonsec", "Saint-Georges-d'Orques", "Murviel-lès-Montpellier", "Gigean"],
    faq: [
      { q: "Peut-on nettoyer une façade en pierre de Saint-Jean-de-Védas par drone ?", r: "Oui, à basse pression et après un essai sur une petite zone. Même dure, une pierre ancienne garde des joints fragiles qu'un jet trop puissant creuse. Le drone travaille à distance constante, sans appui sur le mur." },
      { q: "Ma résidence est récente : faut-il déjà nettoyer la façade ?", r: "Les enduits clairs marquent vite, surtout au nord et sous les appuis de fenêtre. Un nettoyage doux au bon moment évite que les algues s'incrustent et repousse le ravalement. Nous vous disons sur photos si cela vaut la peine d'attendre." },
      { q: "Intervenez-vous à Pignan, Fabrègues ou Cournonterral ?", r: "Oui, tout l'ouest de Montpellier est desservi depuis notre base : Juvignac, Lavérune, Saussan, Pignan, Fabrègues, Cournonsec, Cournonterral et Saint-Georges-d'Orques. Des voisins peuvent regrouper leurs chantiers le même jour." },
      { q: "Combien de temps dure un démoussage de toiture ?", r: `Pour une maison, le traitement par drone prend le plus souvent moins d'une journée. Le résultat vient ensuite : les mousses meurent puis partent avec les pluies, en quelques semaines. Comptez aussi le délai administratif (${DECLARATION}).` },
    ],
  },

  "saint-gely-du-fesc": {
    slug: "saint-gely-du-fesc",
    nom: "Saint-Gély-du-Fesc",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Villas sous les pins, au nord de Montpellier : démoussage de toiture par drone.",
    titreSeo: "Démoussage toiture par drone : St-Gély-du-Fesc",
    descriptionSeo:
      "Saint-Gély-du-Fesc, Saint-Clément-de-Rivière, Grabels, Les Matelles : démoussage de toiture, hydrofuge et façades par drone. Devis sous 24 h.",
    image: "/images/drone-toiture-intervention.webp",
    axe: "montpellier",
    intro: [
      "Au nord de Montpellier, Saint-Gély-du-Fesc ouvre la porte du Grand Pic Saint-Loup : des villas avec jardin, des pins, de la garrigue. C'est un cadre agréable à vivre et difficile pour une toiture. Les aiguilles s'accumulent dans les noues et les gouttières, l'ombre garde l'humidité, et la mousse fait le reste.",
      "Ici, la demande est d'abord celle de propriétaires de maisons. Beaucoup hésitent à monter eux-mêmes, et ils ont raison : une tuile mouillée glisse, une tuile vieillie casse sous le pied. Avec le drone, personne ne monte. Le télépilote reste au sol, et vous recevez les photos avant et après.",
      "L'hydrofuge a souvent du sens dans ce secteur, parce que les arbres ne bougeront pas : une toiture ombragée se resalit plus vite qu'une toiture dégagée. Il s'applique après le démoussage, une fois la couverture propre et sèche. Sur un pan plein sud et sans arbre, nous vous dirons plutôt de vous en passer.",
      "Nous desservons de la même façon les villages voisins, de Grabels à Saint-Mathieu-de-Tréviers, en regroupant les chantiers proches quand c'est possible.",
    ],
    facteurs: [
      { titre: "Aiguilles de pin", texte: "Elles bouchent les gouttières, se tassent entre les tuiles et retiennent l'eau comme une éponge. Avant tout traitement, nous repérons ces amas par drone pour savoir ce qu'il faut dégager." },
      { titre: "Ombre des grands arbres", texte: "Un pan à l'ombre toute la journée sèche mal. La mousse y revient plus vite qu'ailleurs : la surveillance se fait à l'œil, tous les deux ou trois ans." },
      { titre: "Orages d'automne", texte: "Les pluies intenses poussent mousses et débris vers les gouttières. Une couverture nettoyée avant l'automne évacue l'eau normalement, au lieu de la laisser passer sous les tuiles." },
    ],
    typologies: ["Villas avec jardin", "Lotissements en tuile mécanique ou canal", "Maisons de village", "Mas isolés de garrigue", "Petites résidences"],
    quartiers: ["Centre du village", "Puech de Brissac"],
    communes: ["Saint-Clément-de-Rivière", "Grabels", "Montferrier-sur-Lez", "Prades-le-Lez", "Combaillaux", "Vailhauquès", "Les Matelles", "Le Triadou", "Saint-Vincent-de-Barbeyrargues", "Assas", "Guzargues", "Saint-Mathieu-de-Tréviers"],
    faq: [
      { q: "Ma maison est entourée de pins, le drone peut-il passer ?", r: "Dans la plupart des cas, oui. Le drone approche par le côté dégagé et travaille à distance de la couverture. Si des branches touchent le toit, une partie peut demander un élagage avant ou une autre méthode. Quelques photos de la maison suffisent pour vous répondre." },
      { q: "Tous les combien faut-il démousser une toiture sous les arbres ?", r: "Plutôt tous les 3 ans que tous les 5. L'ombre et les aiguilles accélèrent le retour des mousses. Un hydrofuge sur une toiture propre et sèche espace ces passages : il protège 5 à 8 ans selon l'exposition." },
      { q: "Le produit est-il dangereux pour le jardin ou les animaux ?", r: "Nous utilisons un produit biocide autorisé, à la dose de son étiquette, appliqué par des personnes certifiées Certibiocide. Par précaution, rentrez les animaux pendant l'intervention et jusqu'au séchage, et signalez-nous avant la date un bassin à poissons, un potager ou une cuve d'eau de pluie. La fiche du produit vous est remise avant l'intervention." },
      { q: "Intervenez-vous dans les villages du Pic Saint-Loup ?", r: `Oui : Les Matelles, Le Triadou, Combaillaux, Assas, Guzargues, Saint-Mathieu-de-Tréviers et les communes voisines. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h.` },
    ],
  },

  vendargues: {
    slug: "vendargues",
    nom: "Vendargues",
    departement: "Hérault",
    codeDept: "34",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "De Vendargues à Castries : maisons, copropriétés et entrepôts nettoyés par drone.",
    titreSeo: "Démoussage toiture, façade : Vendargues, Castries",
    descriptionSeo:
      "Vendargues, Castries, Le Crès, Jacou, Baillargues, Saint-Brès : démoussage de toiture, hydrofuge et façades nettoyées par drone. Devis sous 24 h.",
    image: "/images/Bardage-facades.webp",
    axe: "montpellier",
    intro: [
      "Vendargues tient sur moins de 9 km², avec 7 262 habitants (INSEE, 2023) et une grande zone d'activité. Maisons et entrepôts s'y touchent presque : c'est l'un des rares endroits où nous pouvons traiter dans la même tournée une toiture de villa, une façade de commerce et un bardage de logistique.",
      "À quelques minutes, Castries raconte une autre histoire : celle de la pierre calcaire qu'on y a longtemps extraite et qui habille tant de maisons de l'est montpelliérain. Cette pierre claire est poreuse. Elle boit l'humidité, verdit au nord, noircit sous les corniches. La haute pression l'abîme ; un nettoyage doux, par passes progressives, lui rend sa couleur.",
      "Dans les villages alentour, de Jacou à Saint-Drézéry, l'essentiel du parc est fait de maisons en tuile. Le démoussage par drone évite d'y marcher, et l'hydrofuge se décide ensuite, au vu de l'état réel des tuiles.",
      "Pour une entreprise, l'intérêt est ailleurs : pas de nacelle sur le parking, pas de quai fermé, un plan de prévention établi avec vous et un rapport photo à la fin.",
    ],
    facteurs: [
      { titre: "Pierre calcaire poreuse", texte: "La pierre locale absorbe l'eau et garde les traces. Coulures vertes et noires se traitent en douceur, jamais en force : une surface décapée se resalit encore plus vite." },
      { titre: "Poussières minérales", texte: "Le sol calcaire et les chantiers donnent une poussière fine. Elle se dépose sur les toitures et les façades, et durcit avec la rosée du matin." },
      { titre: "Trafic de la zone d'activité", texte: "Les poids lourds et la route laissent un film gras sur les bardages et les enseignes. À l'eau seule il résiste : nous adaptons le produit au revêtement." },
    ],
    typologies: ["Maisons de village en pierre calcaire", "Lotissements en tuile", "Entrepôts et bardages métalliques", "Commerces et bureaux", "Petites copropriétés"],
    quartiers: ["Centre de Vendargues", "la zone d'activité"],
    communes: ["Castries", "Le Crès", "Jacou", "Teyran", "Baillargues", "Saint-Brès", "Saint-Aunès", "Sussargues", "Saint-Drézéry", "Saint-Geniès-des-Mourgues", "Beaulieu", "Restinclières", "Montaud"],
    faq: [
      { q: "Comment nettoyer une façade en pierre de Castries sans l'abîmer ?", r: "À basse pression, avec un produit adapté au calcaire et un essai localisé avant de commencer. La haute pression arrache la surface de la pierre et ouvre ses pores : elle se resalit alors plus vite. Les traces noires anciennes demandent parfois plusieurs passes." },
      { q: "Pouvez-vous nettoyer un entrepôt sans arrêter l'activité ?", r: "Oui, dans la plupart des cas. Nous balisons façade par façade, en laissant les quais libres selon vos horaires. Le bardage et la toiture peuvent être traités lors du même passage." },
      { q: "Quels villages desservez-vous autour de Castries ?", r: "Le Crès, Jacou, Teyran, Baillargues, Saint-Brès, Sussargues, Saint-Drézéry, Saint-Geniès-des-Mourgues, Beaulieu, Restinclières et Montaud. Tous sont à portée directe de notre base montpelliéraine." },
      { q: "Démoussage seul ou démoussage et hydrofuge ?", r: "Le démoussage suffit sur une toiture saine et bien exposée. L'hydrofuge se justifie quand la tuile est devenue poreuse ou que le versant reste humide. Nous regardons d'abord les photos de votre toit, puis nous vous conseillons l'un ou l'autre dans le devis." },
    ],
  },

  aimargues: {
    slug: "aimargues",
    nom: "Aimargues",
    departement: "Gard",
    codeDept: "30",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Notre siège, et un chantier de toiture réel : démoussage par drone en Petite Camargue.",
    titreSeo: "Démoussage toiture par drone à Aimargues, Vauvert",
    descriptionSeo:
      "Aimargues, Vauvert, Vergèze, Aigues-Mortes : démoussage de toiture, hydrofuge et nettoyage de façade par drone, entre Montpellier et Nîmes. Devis 24 h.",
    image: "/images/demoussage-toiture-eimargues.webp",
    axe: "nimes",
    intro: [
      "Aimargues, c'est chez nous : le siège social d'Ellipsys Solutions s'y trouve, placette de la Lucque. C'est aussi là que nous avons démoussé, en une seule journée, la toiture en tuiles canal d'une maison de particulier, avec un produit biocide autorisé appliqué à basse pression. La photo en haut de cette page vient de ce chantier.",
      "La commune compte 5 705 habitants (INSEE, 2023) et s'étend au bord du Vidourle, dans la plaine de la Petite Camargue, à mi-chemin entre Montpellier et Nîmes. Le terrain est plat, l'eau n'est jamais loin, et le mistral alterne avec les entrées maritimes. Une toiture y passe du sec au trempé plusieurs fois par saison.",
      "Les maisons de village en tuile canal dominent. C'est précisément la tuile qui supporte le moins qu'on lui marche dessus : elle glisse et se fend sous le pied. Le drone règle la question, puisqu'il ne touche jamais la couverture.",
      "Depuis Aimargues et notre base de Montpellier, nous desservons Vauvert, Le Cailar, Vergèze, Gallargues, Aigues-Mortes et les villages jusqu'aux portes de Nîmes. Mas, caves et hangars compris.",
    ],
    facteurs: [
      { titre: "Plaine humide du Vidourle", texte: "La plaine est basse et le Vidourle tout proche. En hiver, les tuiles des pans nord peuvent rester mouillées des journées entières, ce qui suffit à installer mousses et lichens." },
      { titre: "Mistral et poussières", texte: "Le vent sec pousse terre et sable contre les murs exposés au nord. La poussière s'incruste dans les crépis à gros grain, que la pluie seule ne nettoie pas." },
      { titre: "Sel vers Aigues-Mortes", texte: "Plus on descend vers la mer, plus l'air est salé. Les façades y ternissent plus vite et les pièces métalliques demandent un rinçage à l'eau filtrée." },
    ],
    typologies: ["Maisons de village en tuile canal", "Mas camarguais", "Lotissements récents", "Caves et hangars agricoles", "Commerces et bâtiments d'activité"],
    quartiers: ["Centre du village", "les lotissements périphériques"],
    communes: ["Vauvert", "Le Cailar", "Saint-Laurent-d'Aigouze", "Aigues-Mortes", "Le Grau-du-Roi", "Gallargues-le-Montueux", "Aigues-Vives", "Mus", "Codognan", "Vergèze", "Vestric-et-Candiac", "Uchaud", "Aubord", "Beauvoisin", "Marsillargues"],
    faq: [
      { q: "Avez-vous déjà démoussé une toiture à Aimargues ?", r: "Oui, celle d'une maison de particulier en tuiles canal, traitée en une journée par drone, à basse pression et sans que personne ne monte sur le toit. Le avant/après est visible sur notre page réalisations." },
      { q: "Le mistral empêche-t-il de voler ?", r: "Certains jours, oui. Au-delà des limites du constructeur, nous reportons sans frais. Nous choisissons la date avec la météo et vous prévenons dès que le créneau est confirmé." },
      { q: "Intervenez-vous sur les mas et les bâtiments agricoles ?", r: "Oui : mas, caves, hangars et stabulations. Sur des plaques en fibres-ciment, personne ne doit marcher, et un repérage de l'amiante est demandé avant travaux si le permis de construire date d'avant le 1er juillet 1997." },
      { q: "Couvrez-vous Vergèze, Vauvert et Aigues-Mortes ?", r: `Oui, ainsi que tous les villages entre Lunel et Nîmes. Pour une toiture ou une façade traitée au drone, la date est fixée avec vous, une fois le vol déclaré en préfecture (au moins 10 jours ouvrés avant en zone habitée) et selon la météo. Pour nettoyer des panneaux solaires au robot, nous mobilisons une équipe sous 24 h. À Aigues-Mortes, près des remparts, toute modification d'aspect passe par la mairie.` },
    ],
  },

  sommieres: {
    slug: "sommieres",
    nom: "Sommières",
    departement: "Gard",
    codeDept: "30",
    region: "Occitanie",
    delai: "Sous 24 h",
    accroche: "Cité médiévale au bord du Vidourle : toitures et façades nettoyées en douceur, par drone.",
    titreSeo: "Démoussage toiture et façade par drone, Sommières",
    descriptionSeo:
      "Sommières, Calvisson, Villevieille, Aubais, Congénies : démoussage de toiture, hydrofuge et façades en pierre nettoyées par drone. Devis sous 24 h.",
    image: "/images/Toiture.webp",
    axe: "nimes",
    intro: [
      "Sommières a grandi autour de son pont romain, au point de l'avaler : sur la vingtaine d'arches d'origine, une partie est aujourd'hui cachée sous les maisons. Dans une ville pareille, où les murs s'appuient les uns sur les autres et où la place du Marché vit sous les arcades, un échafaudage n'est jamais un détail.",
      "Le centre est protégé depuis la création de son secteur sauvegardé, le 9 mars 2000, avec un plan de sauvegarde et de mise en valeur approuvé en 2007. Concrètement, pour une façade ou une toiture visible, la méthode compte autant que le résultat. Nous travaillons à basse pression, sans abrasif et sans changer la teinte des matériaux.",
      "Le Vidourle est l'autre donnée du lieu. L'inondation est le risque naturel majeur de la commune, et l'humidité qu'il laisse remonte dans les pieds de mur et s'attarde sur les toits du fond de vallée. Les mousses y sont plus tenaces que sur les hauteurs de Villevieille.",
      "La commune compte 5 073 habitants (INSEE, 2023), mais nous venons aussi pour les villages de la Vaunage et du Sommiérois, de Calvisson à Clarensac : maisons de pierre, mas et lotissements, à peu près à égale distance de Montpellier et de Nîmes.",
    ],
    facteurs: [
      { titre: "Crues et humidité du Vidourle", texte: "Après une montée des eaux, les murs mettent des mois à sécher. Il faut attendre ce séchage avant de nettoyer, et plus encore avant d'appliquer un hydrofuge, qui enfermerait l'eau." },
      { titre: "Rues étroites et murs mitoyens", texte: "Dans les ruelles, l'air et le soleil passent peu. Les façades nord verdissent, les toits imbriqués gardent leurs mousses, et l'accès classique y est compliqué." },
      { titre: "Pierre tendre", texte: "Le calcaire des villages se creuse sous un jet puissant. Basse pression, essai localisé et patience donnent un meilleur résultat qu'un décapage." },
    ],
    typologies: ["Maisons médiévales du centre", "Immeubles à arcades", "Maisons de village en pierre", "Mas de la Vaunage", "Lotissements en tuile"],
    quartiers: ["Centre médiéval", "place du Marché"],
    communes: ["Villevieille", "Junas", "Aujargues", "Aubais", "Congénies", "Calvisson", "Boissières", "Nages-et-Solorgues", "Saint-Dionisy", "Langlade", "Clarensac", "Caveirac", "Souvignargues", "Salinelles", "Boisseron"],
    faq: [
      { q: "Faut-il une autorisation pour nettoyer une façade dans le centre de Sommières ?", r: "Le centre dispose d'un plan de sauvegarde et de mise en valeur. Un nettoyage d'entretien qui ne change pas l'aspect ne pose en général pas de difficulté, mais un ravalement, une nouvelle teinte ou un hydrofuge coloré passent par l'avis de l'Architecte des Bâtiments de France. Demandez au service urbanisme avant de fixer une date." },
      { q: "Ma maison a été inondée : quand traiter la façade ou la toiture ?", r: "Pour les murs, attendez un séchage complet, qui peut prendre plusieurs mois. La toiture peut être inspectée tout de suite par drone pour repérer les tuiles déplacées. Le démoussage se fait par temps sec, et l'hydrofuge uniquement sur un support propre et sec." },
      { q: "Le drone peut-il voler dans les ruelles du centre ?", r: `Il travaille surtout par le dessus, à partir d'une cour, d'une place ou d'une terrasse. Le vol en zone habitée se déclare (${DECLARATION}) et un passage peut être fermé quelques heures avec l'accord de la mairie. Certaines cours trop étroites demandent une autre méthode.` },
      { q: "Venez-vous à Calvisson et dans la Vaunage ?", r: "Oui : Calvisson, Congénies, Nages-et-Solorgues, Saint-Dionisy, Langlade, Clarensac et Caveirac font partie de notre secteur, tout comme Aubais, Junas et Aujargues." },
    ],
  },
};
