import { VILLES } from "./villes";

/** Secteurs de l'axe Montpellier → Nîmes, d'ouest en est. Les villages viennent de lib/villes. */
const ORDRE = [
  "montpellier", "castelnau-le-lez", "saint-jean-de-vedas", "saint-gely-du-fesc", "lattes",
  "mauguio", "vendargues", "lunel", "sommieres", "aimargues", "nimes",
];

/** Chaque village n'apparaît qu'une fois, dans son secteur le plus proche : Montpellier,
 *  Castelnau et Nîmes, dont les listes sont les plus larges, sont servis en dernier. */
const vus = new Set(ORDRE.map((slug) => VILLES[slug].nom));
const larges = ["castelnau-le-lez", "nimes", "montpellier"];
const parSecteur: Record<string, string[]> = {};
for (const slug of [...ORDRE.filter((s) => !larges.includes(s)), ...larges]) {
  parSecteur[slug] = VILLES[slug].communes.filter((c) => !vus.has(c) && vus.add(c));
}

export const SECTEURS_MONTPELLIER_NIMES = ORDRE.map((slug) => ({
  slug,
  nom: VILLES[slug].nom,
  communes: parSecteur[slug],
}));

/** Nom de commune → page locale, pour rendre cliquables les listes de communes. */
export const PAGE_PAR_COMMUNE: Record<string, string> = Object.fromEntries(
  ORDRE.map((slug) => [VILLES[slug].nom, `/intervention/${slug}`]),
);
