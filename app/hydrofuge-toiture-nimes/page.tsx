import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/** Page locale « hydrofuge toiture Nîmes » (demande de Monsef, 30/12/2026). */
const URL = "https://ellipsys-solutions.com/hydrofuge-toiture-nimes";

export const metadata: Metadata = {
  title: "Hydrofuge de toiture à Nîmes, par drone",
  description:
    "Hydrofuge de toiture à Nîmes et dans le Gard, appliqué par drone après démoussage : tuiles romanes et canal protégées 5 à 8 ans selon l'exposition. Devis 24 h.",
  alternates: { canonical: URL },
};

export default function Page() {
  return (
    <LandingPage
      url={URL}
      service="toiture"
      serviceLabel="Hydrofuge de toiture"
      h1Texte="Hydrofuge de toiture à Nîmes"
      h1={
        <>
          Hydrofuge de toiture à Nîmes :{" "}
          <span className="text-brand-orange-400">avant les pluies cévenoles</span>
        </>
      }
      accroche="Dans le Gard, une toiture reçoit en quelques heures d'automne l'eau de plusieurs semaines. L'hydrofuge aide une tuile poreuse à la laisser glisser au lieu de la boire. Nous l'appliquons par drone, sur une couverture propre et sèche."
      heroImage="/images/hydrofuge.jpg"
      heroAlt="Toiture en tuiles protégée par un hydrofuge"
      badgeZone="Nîmes · Gard · Occitanie"
      pointsCles={["Toujours après un démoussage", "Personne ne marche sur les tuiles", "Conseil honnête : utile ou non", "Devis gratuit sous 24 h"]}
      formTitre="Votre devis gratuit sous 24 h"
      formSoustitre="Indiquez l'adresse et, si possible, l'âge de la toiture."
      preuve={{
        image: "/images/demoussage-toiture-eimargues.webp",
        alt: "Avant après démoussage de toiture à Aimargues dans le Gard",
        legende: "Le démoussage vient toujours en premier : ici, un chantier réel à Aimargues (30)",
        badges: ["AVANT", "APRÈS"],
      }}
      benefices={[
        {
          titre: "Le bon moment : fin d'été",
          texte:
            "Le support doit être sec et le temps stable. Dans le Gard, la fenêtre idéale va de la fin de l'été au début de l'automne, avant les épisodes cévenols. Le printemps convient aussi.",
        },
        {
          titre: "Pour les tuiles qui boivent",
          texte:
            "Versez un peu d'eau sur une tuile tombée ou de rechange : si elle fonce aussitôt, elle est poreuse et l'hydrofuge a du sens. Si l'eau perle, un démoussage seul suffit sans doute.",
        },
        {
          titre: "La tuile romane garde sa couleur",
          texte:
            "Nous recommandons un hydrofuge incolore, qui ne modifie pas la teinte de la terre cuite. C'est important dans les secteurs protégés, où un produit coloré demanderait l'avis de l'Architecte des Bâtiments de France.",
        },
        {
          titre: "Un traitement, pas une réparation",
          texte:
            "Un hydrofuge ne bouche ni une tuile fendue ni une noue percée. Nous repérons les défauts par drone avant le traitement et nous vous les signalons, photos à l'appui.",
        },
      ]}
      prix={[
        { label: "Démoussage + hydrofuge", prix: "sur devis", note: "Le traitement complet, en deux temps." },
        { label: "Toiture déjà propre", prix: "sur devis", note: "Après contrôle de l'état de la couverture." },
        { label: "Copropriété, mas, hangar", prix: "sur devis", note: "Grandes surfaces, sans échafaudage." },
      ]}
      prixNote="Le prix dépend de la surface, de la pente et de l'état des tuiles. Devis gratuit, ferme et sans engagement."
      faq={[
        {
          q: "L'hydrofuge arrête-t-il une fuite de toiture ?",
          r: "Non. Il réduit l'absorption d'eau par la tuile, il ne répare pas une tuile cassée, un solin ou une noue. En cas de fuite, faites d'abord intervenir un couvreur. Notre inspection par drone peut aider à localiser le défaut.",
        },
        {
          q: "Combien de temps après le démoussage applique-t-on l'hydrofuge ?",
          r: "Quand la toiture est propre et sèche. Le produit anti-mousse agit avec les pluies pendant plusieurs semaines : l'hydrofuge vient donc le plus souvent lors d'un second passage, que nous fixons selon la météo et l'état des tuiles.",
        },
        {
          q: "Combien de temps dure la protection dans le Gard ?",
          r: "Comptez 5 à 8 ans selon l'exposition. Un versant nord près du Vidourle ou sous des arbres s'use plus vite qu'un pan plein sud sur les hauteurs de Nîmes.",
        },
        {
          q: "Est-ce utile sur une toiture récente ?",
          r: "Rarement. Des tuiles récentes absorbent peu d'eau. Mieux vaut garder la toiture propre et refaire le point au bout de quelques années. Nous vous le dirons plutôt que de vous vendre un traitement inutile.",
        },
      ]}
      communes={["Nîmes", "Caissargues", "Milhaud", "Bouillargues", "Marguerittes", "Manduel", "Garons", "Saint-Gilles", "Bernis", "Uchaud", "Vergèze", "Vauvert", "Aimargues", "Calvisson", "Clarensac", "Caveirac", "Sommières"]}
      pageDetail={{ href: "/prestations/traitement-toiture", label: "Voir notre offre complète de traitement de toiture" }}
      liensConnexes={[
        { href: "/demoussage-toiture-nimes", label: "Démoussage de toiture à Nîmes" },
        { href: "/nettoyage-facade-nimes", label: "Nettoyage de façade à Nîmes" },
        { href: "/hydrofuge-toiture-montpellier", label: "Hydrofuge de toiture à Montpellier" },
      ]}
    />
  );
}
