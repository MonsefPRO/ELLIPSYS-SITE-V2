import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/**
 * Page SEO cachée (absente du menu et du footer), cible « démoussage toiture
 * Perpignan » et « nettoyage toiture drone Perpignan ». Maillée uniquement
 * avec les autres pages cachées. Aucun chantier de démoussage inventé dans le
 * 66 : la preuve visuelle est un chantier réel du Gard, présenté comme tel.
 */
const URL = "https://ellipsys-solutions.com/demoussage-toiture-perpignan";

export const metadata: Metadata = {
  title: "Démoussage de toiture par drone à Perpignan",
  description:
    "Démoussage et nettoyage de toiture par drone à Perpignan et dans le Roussillon : tuiles préservées, personne sur le toit. Hydrofuge en option. Devis 24 h.",
  alternates: { canonical: URL },
};

export default function Page() {
  return (
    <LandingPage
      url={URL}
      service="toiture"
      serviceLabel="Démoussage de toiture"
      h1Texte="Démoussage de toiture par drone à Perpignan"
      h1={
        <>
          Démoussage de toiture par drone à Perpignan,{" "}
          <span className="text-brand-orange-400">sans monter sur vos tuiles</span>
        </>
      }
      accroche="Dans le Roussillon, la toiture vieillit sous la tramontane, le sel du littoral et les dépôts de sable saharien. Nous la démoussons et la nettoyons par drone, depuis le sol, sans échafaudage et sans que personne ne circule sur les tuiles."
      heroImage="/images/drone-toiture-intervention.webp"
      heroAlt="Drone de traitement au-dessus d'une toiture en tuiles dans le Roussillon"
      badgeZone="Perpignan · Pyrénées-Orientales · Occitanie"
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
        legende: "Chantier réel de démoussage à Aimargues (Gard). La même méthode est appliquée à Perpignan.",
        badges: ["AVANT", "APRÈS"],
      }}
      benefices={[
        {
          titre: "La tramontane décide de la date",
          texte:
            "Elle souffle fort et souvent. Par vent fort, le produit se disperse et le vol n'est plus sûr : nous attendons une journée calme, et la date est déplacée sans frais.",
        },
        {
          titre: "Sel et sable saharien",
          texte:
            "Près de Canet ou d'Argelès, le sel marin se dépose sur les tuiles. Après un épisode de sable saharien, une pellicule de poussière se fixe sur la couverture. Nous en tenons compte dans le choix du produit et du moment.",
        },
        {
          titre: "Aucune tuile cassée, aucun risque de chute",
          texte:
            "Tuiles canal et catalanes se fêlent sous le pied. Le drone travaille sans contact avec la couverture, à pression contrôlée, jamais à haute pression.",
        },
        {
          titre: "Hydrofuge en option, pas par principe",
          texte:
            "Sous un climat sec et ensoleillé, beaucoup de pans n'en ont pas besoin. Sur un versant nord ou ombragé, il espace les entretiens. Nous vous le disons avant le devis.",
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
          label: "Mas, copropriété et tertiaire",
          prix: "sur devis",
          note: "Grandes toitures, intervention sans emprise prolongée au sol.",
        },
      ]}
      prixNote="Envoyez une photo de votre toiture avec la demande : nous chiffrons plus vite et plus juste. Pour situer un devis, consultez les prix constatés sur le marché."
      faq={[
        {
          q: "Quand démousser sa toiture à Perpignan ?",
          r: "Par temps sec et sans tramontane, de préférence en automne, avant les pluies d'hiver qui relancent la pousse des mousses et des lichens sur les pans ombragés. Après un épisode de sable saharien, mieux vaut attendre une pluie ou prévoir un rinçage.",
        },
        {
          q: "Quel délai pour une intervention à Perpignan ?",
          r: "Le devis vous parvient sous 24 h. Notre base est à Montpellier, à moins de deux heures de route : nous regroupons les chantiers du Roussillon. Comptez en général au moins deux semaines entre l'accord sur le devis et l'intervention, le temps des démarches et de l'organisation.",
        },
        {
          q: "Le drone peut-il voler partout autour de Perpignan ?",
          r: "Non. Les abords de l'aéroport de Perpignan-Rivesaltes et d'autres zones réglementées limitent ou interdisent le vol. Selon la zone, une déclaration préalable en préfecture peut aussi être nécessaire. Nous vérifions votre adresse avant de confirmer le devis et nous chargeons des démarches.",
        },
        {
          q: "Le démoussage par drone abîme-t-il la toiture ?",
          r: "Non. Le drone ne se pose pas sur la couverture et nous pulvérisons à pression contrôlée, jamais à haute pression. Le produit est un biocide autorisé, appliqué par des applicateurs certifiés Certibiocide.",
        },
        {
          q: "Intervenez-vous autour de Perpignan ?",
          r: "Oui, à Perpignan et dans les communes voisines : Cabestany, Canet-en-Roussillon, Saint-Estève, Rivesaltes, Le Soler, Toulouges, Bompas, Thuir, Elne, Argelès-sur-Mer et au-delà dans les Pyrénées-Orientales.",
        },
      ]}
      communes={[
        "Perpignan",
        "Cabestany",
        "Canet-en-Roussillon",
        "Saint-Estève",
        "Rivesaltes",
        "Le Soler",
        "Toulouges",
        "Pollestres",
        "Bompas",
        "Saleilles",
        "Villeneuve-de-la-Raho",
        "Thuir",
        "Elne",
        "Argelès-sur-Mer",
      ]}
      areaServed={[
        { "@type": "City", name: "Perpignan" },
        { "@type": "AdministrativeArea", name: "Pyrénées-Orientales" },
      ]}
      pageDetail={{
        href: "/prestations/traitement-toiture",
        label: "Voir le détail de notre méthode de démoussage",
      }}
      liensConnexes={[
        { href: "/prix-demoussage-toiture-drone", label: "Prix d'un démoussage par drone" },
        { href: "/reglementation-demoussage-drone", label: "Réglementation du démoussage par drone" },
        { href: "/demoussage-toiture-beziers", label: "Démoussage de toiture à Béziers" },
        { href: "/demoussage-toiture-toulouse", label: "Démoussage de toiture à Toulouse" },
      ]}
    />
  );
}
