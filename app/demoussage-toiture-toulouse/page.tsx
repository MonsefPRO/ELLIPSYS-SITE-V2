import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/**
 * Page SEO cachée (absente du menu et du footer), cible « démoussage toiture
 * Toulouse » et « nettoyage toiture drone Toulouse ». Maillée uniquement avec
 * les autres pages cachées. Aucun chantier de démoussage inventé à Toulouse :
 * la preuve visuelle est un chantier réel du Gard, présenté comme tel.
 */
const URL = "https://ellipsys-solutions.com/demoussage-toiture-toulouse";

export const metadata: Metadata = {
  title: "Démoussage de toiture par drone à Toulouse",
  description:
    "Démoussage et nettoyage de toiture par drone à Toulouse : tuiles canal préservées, personne sur le toit, aucune haute pression. Hydrofuge en option. Devis 24 h.",
  alternates: { canonical: URL },
};

export default function Page() {
  return (
    <LandingPage
      url={URL}
      service="toiture"
      serviceLabel="Démoussage de toiture"
      h1Texte="Démoussage de toiture par drone à Toulouse"
      h1={
        <>
          Démoussage de toiture par drone à Toulouse,{" "}
          <span className="text-brand-orange-400">sans marcher sur vos tuiles canal</span>
        </>
      }
      accroche="Le climat toulousain, plus humide que celui du littoral, favorise les mousses sur les versants nord. Nous les traitons par drone, depuis le sol, sans échafaudage et sans que personne ne circule sur vos tuiles canal."
      heroImage="/images/drone-toiture-intervention.webp"
      heroAlt="Drone de traitement au-dessus d'une toiture en tuiles canal"
      badgeZone="Toulouse · Haute-Garonne · Occitanie"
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
        legende: "Chantier réel de démoussage à Aimargues (Gard). La même méthode est appliquée à Toulouse.",
        badges: ["AVANT", "APRÈS"],
      }}
      benefices={[
        {
          titre: "La tuile canal ne supporte pas le piétinement",
          texte:
            "Posée à sec ou simplement scellée, la tuile canal se déplace et se casse sous le pied. Le drone traite sans aucun contact avec la couverture : rien ne bouge, rien ne casse.",
        },
        {
          titre: "La brique foraine reste à l'abri",
          texte:
            "Souches de cheminée, génoises et pignons en brique foraine sont très poreux. Nous limitons la pulvérisation à la couverture et ne dépassons jamais la basse pression.",
        },
        {
          titre: "Le vent d'autan, nous l'attendons au sol",
          texte:
            "Les jours d'autan, les rafales dépassent vite les limites de vol et dispersent le produit. Nous ne volons pas : la date est simplement déplacée, sans frais.",
        },
        {
          titre: "Hydrofuge en option, pas par principe",
          texte:
            "Sur un versant nord humide, l'hydrofuge espace nettement les entretiens. Sur un pan bien exposé et ventilé, il est souvent inutile. Nous vous le disons avant le devis.",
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
          note: "Grandes surfaces, intervention sans emprise prolongée au sol.",
        },
      ]}
      prixNote="Envoyez une photo de votre toiture avec la demande : nous chiffrons plus vite et plus juste. Pour situer un devis, consultez les prix constatés sur le marché."
      faq={[
        {
          q: "Quand démousser sa toiture à Toulouse ?",
          r: "De préférence à la fin de l'été ou au début de l'automne, par temps sec et sans vent, avant les pluies d'hiver qui relancent la pousse des mousses sur les versants nord. Le produit agit ensuite pendant plusieurs semaines.",
        },
        {
          q: "Quel délai pour une intervention à Toulouse ?",
          r: "Le devis vous parvient sous 24 h. Notre base est à Montpellier, à environ deux heures et demie de route : nous regroupons les chantiers toulousains. Comptez en général au moins deux semaines entre l'accord sur le devis et l'intervention, le temps des démarches et de l'organisation.",
        },
        {
          q: "Le drone peut-il voler partout à Toulouse ?",
          r: "Non. Les abords de l'aéroport de Toulouse-Blagnac et d'autres zones réglementées limitent ou interdisent le vol. Selon la zone, une déclaration préalable en préfecture peut aussi être nécessaire. Nous vérifions votre adresse avant de confirmer le devis et nous chargeons des démarches.",
        },
        {
          q: "Le démoussage par drone abîme-t-il la toiture ?",
          r: "Non. Le drone ne se pose pas sur la couverture et nous pulvérisons à pression contrôlée, jamais à haute pression. Le produit est un biocide autorisé, appliqué par des applicateurs certifiés Certibiocide.",
        },
        {
          q: "Intervenez-vous autour de Toulouse ?",
          r: "Oui, à Toulouse et dans l'agglomération : Blagnac, Colomiers, Tournefeuille, Balma, Ramonville-Saint-Agne, Labège, Cugnaux, Saint-Orens-de-Gameville, L'Union, Muret et au-delà en Haute-Garonne.",
        },
      ]}
      communes={[
        "Toulouse",
        "Blagnac",
        "Colomiers",
        "Tournefeuille",
        "Balma",
        "Ramonville-Saint-Agne",
        "Labège",
        "Cugnaux",
        "Saint-Orens-de-Gameville",
        "L'Union",
        "Muret",
        "Plaisance-du-Touch",
        "Castanet-Tolosan",
        "Portet-sur-Garonne",
      ]}
      areaServed={[
        { "@type": "City", name: "Toulouse" },
        { "@type": "AdministrativeArea", name: "Haute-Garonne" },
      ]}
      pageDetail={{
        href: "/prestations/traitement-toiture",
        label: "Voir le détail de notre méthode de démoussage",
      }}
      liensConnexes={[
        { href: "/prix-demoussage-toiture-drone", label: "Prix d'un démoussage par drone" },
        { href: "/reglementation-demoussage-drone", label: "Réglementation du démoussage par drone" },
        { href: "/demoussage-toiture-perpignan", label: "Démoussage de toiture à Perpignan" },
        { href: "/demoussage-toiture-montpellier", label: "Démoussage de toiture à Montpellier" },
      ]}
    />
  );
}
