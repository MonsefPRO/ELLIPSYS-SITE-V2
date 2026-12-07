import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/**
 * Page SEO cachée (absente du menu et du footer), cible « démoussage toiture
 * Marseille » et « nettoyage toiture drone Marseille ». Maillée uniquement avec
 * les autres pages cachées. Aucun chantier de démoussage inventé à Marseille :
 * la preuve visuelle est un chantier réel du Gard, présenté comme tel.
 */
const URL = "https://ellipsys-solutions.com/demoussage-toiture-marseille";

export const metadata: Metadata = {
  title: "Démoussage de toiture par drone à Marseille",
  description:
    "Démoussage et nettoyage de toiture par drone à Marseille : tuiles romanes préservées, sans échafaudage dans les rues en pente. Hydrofuge en option. Devis 24 h.",
  alternates: { canonical: URL },
};

export default function Page() {
  return (
    <LandingPage
      url={URL}
      service="toiture"
      serviceLabel="Démoussage de toiture"
      h1Texte="Démoussage de toiture par drone à Marseille"
      h1={
        <>
          Démoussage de toiture par drone à Marseille,{" "}
          <span className="text-brand-orange-400">sans échafaudage dans la rue</span>
        </>
      }
      accroche="Rues en pente, voies étroites, immeubles mitoyens : à Marseille, monter un échafaudage pour démousser un toit coûte cher et bloque la rue. Le drone traite vos tuiles romanes depuis le sol, sans que personne ne monte sur la couverture."
      heroImage="/images/Toiture.webp"
      heroAlt="Toiture en tuiles traitée par drone, sans échafaudage"
      badgeZone="Marseille · Bouches-du-Rhône · Provence"
      pointsCles={[
        "Sans échafaudage ni nacelle",
        "Personne ne marche sur les tuiles",
        "Applicateurs certifiés Certibiocide",
        "Devis gratuit sous 24 h",
      ]}
      formTitre="Votre devis gratuit sous 24 h"
      formSoustitre="Indiquez l'adresse et, si possible, une photo de la toiture."
      preuve={{
        image: "/images/demoussage-toiture-eimargues.webp",
        alt: "Avant après d'un démoussage de toiture en tuiles par drone, chantier réel dans le Gard",
        legende: "Chantier réel de démoussage à Aimargues (Gard). La même méthode est appliquée à Marseille.",
        badges: ["AVANT", "APRÈS"],
      }}
      benefices={[
        {
          titre: "Pensé pour les rues marseillaises",
          texte:
            "Endoume, Roucas Blanc, quartiers sur les collines : la nacelle n'y passe pas et l'échafaudage occupe la voie des jours entiers. Le drone ne demande qu'une zone balisée le temps du vol.",
        },
        {
          titre: "Les tuiles romanes restent en place",
          texte:
            "Personne ne circule sur la couverture : pas de tuile fêlée ni déplacée. Nous pulvérisons à pression contrôlée, jamais à haute pression, qui use la surface de la tuile.",
        },
        {
          titre: "Embruns et mistral pris en compte",
          texte:
            "Près de la mer, le sel s'ajoute aux salissures et le mistral souffle souvent fort. Nous ne volons pas par vent fort : la date est déplacée sans frais, pour un traitement homogène.",
        },
        {
          titre: "Hydrofuge en option, pas par principe",
          texte:
            "Sur un versant nord ou ombragé, l'hydrofuge espace les entretiens. Sur un pan sec et ensoleillé, il est souvent inutile. Nous vous le disons avant le devis.",
        },
      ]}
      prix={[
        {
          label: "Maison individuelle",
          prix: "sur devis",
          note: "Selon la surface, la pente, l'accès et l'état de la couverture.",
        },
        {
          label: "Démoussage + hydrofuge",
          prix: "sur devis",
          note: "Le traitement complet, quand l'exposition le justifie.",
        },
        {
          label: "Copropriété et tertiaire",
          prix: "sur devis",
          note: "Immeubles mitoyens, toitures difficiles d'accès.",
        },
      ]}
      prixNote="Envoyez une photo de votre toiture avec la demande : nous chiffrons plus vite et plus juste. Pour situer un devis, consultez les prix constatés sur le marché."
      faq={[
        {
          q: "Quand démousser sa toiture à Marseille ?",
          r: "Par temps sec et calme, de préférence entre la fin de l'été et l'automne, avant les pluies qui relancent la pousse des mousses et des lichens sur les pans ombragés. Les jours de mistral, nous ne volons pas.",
        },
        {
          q: "Quel délai pour une intervention à Marseille ?",
          r: "Le devis vous parvient sous 24 h. Notre base est à Montpellier, à environ deux heures de route : nous regroupons les chantiers marseillais. Comptez en général au moins deux semaines entre l'accord sur le devis et l'intervention, le temps des démarches et de l'organisation.",
        },
        {
          q: "Le drone peut-il voler partout à Marseille ?",
          r: "Non. Les abords de l'aéroport de Marseille-Provence, à Marignane, et d'autres zones réglementées limitent ou interdisent le vol. Selon la zone, une déclaration préalable en préfecture peut aussi être nécessaire. Nous vérifions votre adresse avant de confirmer le devis et nous chargeons des démarches.",
        },
        {
          q: "Le démoussage par drone abîme-t-il la toiture ?",
          r: "Non. Le drone ne se pose pas sur la couverture et nous pulvérisons à pression contrôlée, jamais à haute pression. Le produit est un biocide autorisé, appliqué par des applicateurs certifiés Certibiocide.",
        },
        {
          q: "Intervenez-vous autour de Marseille ?",
          r: "Oui, à Marseille et dans les communes voisines : Aubagne, Aix-en-Provence, Allauch, Plan-de-Cuques, Les Pennes-Mirabeau, Septèmes-les-Vallons, Gardanne, La Ciotat, Cassis et au-delà dans les Bouches-du-Rhône.",
        },
      ]}
      communes={[
        "Marseille",
        "Aubagne",
        "Aix-en-Provence",
        "Allauch",
        "Plan-de-Cuques",
        "Les Pennes-Mirabeau",
        "Septèmes-les-Vallons",
        "Gardanne",
        "La Ciotat",
        "Cassis",
        "Vitrolles",
        "Marignane",
      ]}
      areaServed={[
        { "@type": "City", name: "Marseille" },
        { "@type": "AdministrativeArea", name: "Bouches-du-Rhône" },
      ]}
      pageDetail={{
        href: "/prestations/traitement-toiture",
        label: "Voir le détail de notre méthode de démoussage",
      }}
      liensConnexes={[
        { href: "/prix-demoussage-toiture-drone", label: "Prix d'un démoussage par drone" },
        { href: "/reglementation-demoussage-drone", label: "Réglementation du démoussage par drone" },
        { href: "/demoussage-toiture-nimes", label: "Démoussage de toiture à Nîmes" },
        { href: "/demoussage-toiture-montpellier", label: "Démoussage de toiture à Montpellier" },
      ]}
    />
  );
}
