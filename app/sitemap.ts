import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blogPosts";
// Dates de dernière modification réelle par page, recalculées depuis git par
// scripts/maj-dates-sitemap.mjs (à relancer après chaque modification de page).
import DATES from "@/lib/sitemap-dates.json";

const BASE = "https://ellipsys-solutions.com";
const DATE_PAR_DEFAUT = "2026-10-26";

// Parse les dates FR du blog ("14 Avril 2026") → Date
const MOIS: Record<string, number> = {
  janvier: 0, fevrier: 1, février: 1, mars: 2, avril: 3, mai: 4, juin: 5,
  juillet: 6, aout: 7, août: 7, septembre: 8, octobre: 9, novembre: 10,
  decembre: 11, décembre: 11,
};
function parseFrDate(str: string): Date {
  const m = str.trim().toLowerCase().match(/(\d{1,2})\s+([a-zéû]+)\s+(\d{4})/);
  if (m && MOIS[m[2]] !== undefined) {
    return new Date(Number(m[3]), MOIS[m[2]], Number(m[1]));
  }
  // Texte illisible : date fixe, pour ne pas changer le lastmod à chaque build.
  return new Date(DATE_PAR_DEFAUT);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // ── Pages principales ──
  const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/devis", priority: 0.5, changeFrequency: "monthly" },
    { path: "/tarifs", priority: 0.7, changeFrequency: "monthly" },
    { path: "/nettoyage-panneaux-photovoltaiques", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-ombrieres-photovoltaiques", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-centrale-solaire", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-centrale-photovoltaique-occitanie", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-centrale-photovoltaique-paca", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-centrale-photovoltaique-normandie", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-robotise-centrale-photovoltaique", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contrat-nettoyage-centrale-photovoltaique", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-centrale-agrivoltaique", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-serres-photovoltaiques", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-panneaux-solaires-toiture-industrielle", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-bardage-industriel", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-panneaux-solaires-hangar-agricole", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-toiture-agricole", priority: 0.7, changeFrequency: "monthly" },
    { path: "/thermographie-panneaux-photovoltaiques-drone", priority: 0.9, changeFrequency: "monthly" },
    // Guides publics démoussage et façade par drone (facteurs de prix, réglementation)
    { path: "/prix-demoussage-toiture-drone", priority: 0.9, changeFrequency: "monthly" },
    { path: "/reglementation-demoussage-drone", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-facade-drone", priority: 0.9, changeFrequency: "monthly" },

    // Prestations
    { path: "/prestations", priority: 0.7, changeFrequency: "monthly" },
    { path: "/prestations/nettoyage-solaire", priority: 0.9, changeFrequency: "monthly" },
    { path: "/prestations/traitement-toiture", priority: 0.9, changeFrequency: "monthly" },
    { path: "/prestations/nettoyage-facade", priority: 0.9, changeFrequency: "monthly" },
    { path: "/prestations/thermographie", priority: 0.7, changeFrequency: "monthly" },
    { path: "/prestations/nuisibles", priority: 0.7, changeFrequency: "monthly" },
    { path: "/prestations/prises-de-vues", priority: 0.7, changeFrequency: "monthly" },
    { path: "/prestations/patrimoine", priority: 0.7, changeFrequency: "monthly" },

    // Entreprise
    { path: "/expertise", priority: 0.5, changeFrequency: "monthly" },
    { path: "/realisations", priority: 0.7, changeFrequency: "monthly" },
    { path: "/a-propos", priority: 0.5, changeFrequency: "monthly" },
    { path: "/methode", priority: 0.5, changeFrequency: "monthly" },
    { path: "/valeurs", priority: 0.5, changeFrequency: "monthly" },
    { path: "/partenaires", priority: 0.5, changeFrequency: "monthly" },
    { path: "/politique-confidentialite", priority: 0.2, changeFrequency: "yearly" },
    { path: "/mentions-legales", priority: 0.2, changeFrequency: "yearly" },

    // Landing pages transactionnelles locales (aussi utilisées en Google Ads).
    // Contenu local + FAQ propres : elles servent en SEO même hors campagne.
    { path: "/demoussage-toiture-montpellier", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-facade-nimes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/hydrofuge-toiture-nimes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/hydrofuge-toiture-montpellier", priority: 0.9, changeFrequency: "monthly" },
    { path: "/demoussage-toiture-nimes", priority: 0.9, changeFrequency: "monthly" },
    { path: "/demoussage-toiture-beziers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/demoussage-toiture-toulouse", priority: 0.7, changeFrequency: "monthly" },
    { path: "/demoussage-toiture-marseille", priority: 0.7, changeFrequency: "monthly" },
    { path: "/demoussage-toiture-perpignan", priority: 0.7, changeFrequency: "monthly" },
    { path: "/nettoyage-facade-vitree-drone", priority: 0.7, changeFrequency: "monthly" },
    { path: "/inspection-toiture-drone-montpellier", priority: 0.7, changeFrequency: "monthly" },
    { path: "/nettoyage-panneaux-solaires-montpellier", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nettoyage-facade-montpellier", priority: 0.9, changeFrequency: "monthly" },

    // Secteurs
    { path: "/domaines", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/energie-solaire", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/industrie-logistique", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/immobilier-syndics", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/monuments-historiques", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/haute-exigence", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/maritime-plaisance", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/collectivites", priority: 0.7, changeFrequency: "monthly" },
    { path: "/secteurs/particuliers", priority: 0.7, changeFrequency: "monthly" },

    // SEO local
    { path: "/zone-intervention", priority: 0.7, changeFrequency: "monthly" },
    // Villes à contenu local enrichi (climat, bâti, communes, FAQ propres)
    { path: "/intervention/montpellier", priority: 0.8, changeFrequency: "monthly" },
    // Axe Montpellier → Nîmes (30/12/2026)
    { path: "/intervention/mauguio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/lattes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/saint-jean-de-vedas", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/saint-gely-du-fesc", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/vendargues", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/aimargues", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/sommieres", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intervention/castelnau-le-lez", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/lunel", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/nimes", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/beziers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/sete", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/perpignan", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/narbonne", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/ales", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/toulouse", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/marseille", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/avignon", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/aix-en-provence", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/toulon", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/nice", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/carcassonne", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/agde", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/verneuil-sur-avre", priority: 0.7, changeFrequency: "monthly" },
    { path: "/intervention/herault-34", priority: 0.8, changeFrequency: "monthly" },
    // Paris et Lyon : hors zone, en noindex et hors sitemap.

    // Blog (index)
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  ];

  // Photos réelles de chantier associées aux pages : déclarées dans le sitemap
  // pour être découvertes par Google Images (seconde porte d'entrée vers le site).
  const IMAGES: Record<string, string[]> = {
    "": ["/images/accueil.webp"],
    "/realisations": ["/images/centrale-solaire-miremont.webp", "/images/avant-apres-fossat.webp", "/images/avant-apres-montchanin.webp", "/images/SCUTUMFACADE.webp", "/images/demoussage-toiture-eimargues.webp"],
    "/nettoyage-centrale-solaire": ["/images/avant-apres-fossat.webp", "/images/robot-franchissement.jpg"],
    "/nettoyage-centrale-photovoltaique-occitanie": ["/images/avant-apres-fossat.webp", "/images/robot-centrale-sol.webp"],
    "/nettoyage-centrale-photovoltaique-paca": ["/images/robot-vue-aerienne.webp"],
    "/nettoyage-centrale-photovoltaique-normandie": ["/images/robot-centrale-sol.webp"],
    "/nettoyage-robotise-centrale-photovoltaique": ["/images/robot-produit.webp", "/images/robot-franchissement.jpg"],
    "/contrat-nettoyage-centrale-photovoltaique": ["/images/avant-apres-montchanin.webp", "/images/robot-vue-aerienne.webp"],
    "/nettoyage-ombrieres-photovoltaiques": ["/images/robot-intervention-structure.jpg"],
    "/nettoyage-bardage-industriel": ["/images/Bardage-facades.webp", "/images/nettoyage-vitrages-scutum-montpellier.webp"],
    "/nettoyage-facade-vitree-drone": ["/images/SCUTUMFACADE.webp"],
    "/demoussage-toiture-montpellier": ["/images/demoussage-toiture-eimargues.webp"],
    "/demoussage-toiture-nimes": ["/images/demoussage-toiture-eimargues.webp"],
    "/nettoyage-panneaux-solaires-montpellier": ["/images/robot-centrale-sol.jpg", "/images/avant-apres-panneaux.jpg"],
    "/nettoyage-facade-montpellier": ["/images/apres facade.webp"],
    "/hydrofuge-toiture-montpellier": ["/images/hydrofuge.jpg"],
    "/inspection-toiture-drone-montpellier": ["/images/Drone.webp", "/images/toitsale.webp"],
    "/intervention/montpellier": ["/images/montpellier.webp"],
  };
  const imagesOf = (path: string) =>
    IMAGES[path]?.map((src) => `${BASE}${encodeURI(src)}`);

  const staticEntries: MetadataRoute.Sitemap = pages.map((p) => ({
    url: `${BASE}${p.path}`,
    // Le blog change à chaque nouvel article : sa date est celle de l'article le plus récent.
    lastModified:
      p.path === "/blog"
        ? new Date(Math.min(Math.max(...blogPosts.map((b) => parseFrDate(b.date).getTime())), now.getTime()))
        : new Date((DATES as Record<string, string>)[p.path] ?? DATE_PAR_DEFAUT),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
    ...(imagesOf(p.path) ? { images: imagesOf(p.path) } : {}),
  }));

  // ── Articles de blog (ajoutés automatiquement depuis lib/blogPosts.ts) ──
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    // Les articles peuvent être datés en avance (calendrier éditorial). On plafonne
    // la date de modification à aujourd'hui pour ne jamais envoyer un lastmod futur.
    lastModified: new Date(Math.min(parseFrDate(post.contenuModifie ?? post.updated ?? post.date).getTime(), now.getTime())),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${BASE}${encodeURI(post.image)}`],
  }));

  return [...staticEntries, ...blogEntries];
}
