import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/**
 * Page locale « nettoyage façade Nîmes » (demande de Monsef, 30/12/2026).
 * Patrimoine : Ville de Nîmes, secteur sauvegardé créé le 15 mars 1985, devenu
 * site patrimonial remarquable en 2016, périmètre étendu par arrêté du 4 septembre 2023.
 */
const URL = "https://ellipsys-solutions.com/nettoyage-facade-nimes";

export const metadata: Metadata = {
  title: "Nettoyage de façade à Nîmes, sans échafaudage",
  description:
    "Nettoyage de façade par drone à Nîmes et dans les villages du Gard : pierre calcaire, enduit, crépi, bardage. Basse pression, sans échafaudage. Devis 24 h.",
  alternates: { canonical: URL },
};

export default function Page() {
  return (
    <LandingPage
      url={URL}
      service="facade"
      serviceLabel="Nettoyage de façade"
      h1Texte="Nettoyage de façade à Nîmes"
      h1={
        <>
          Nettoyage de façade à Nîmes,{" "}
          <span className="text-brand-orange-400">sans échafaudage ni décapage</span>
        </>
      }
      accroche="Le calcaire nîmois noircit, les crépis des villages verdissent au nord. Nous les nettoyons par drone, à la pression que le support accepte, en une à deux journées le plus souvent."
      heroImage="/images/nimes.webp"
      heroAlt="Nîmes, nettoyage de façade par drone"
      badgeZone="Nîmes · Gard · Occitanie"
      pointsCles={[
        "Sans échafaudage ni nacelle",
        "Basse pression sur la pierre calcaire",
        "Essai localisé avant de commencer",
        "Devis gratuit sous 24 h",
      ]}
      formTitre="Votre devis gratuit sous 24 h"
      formSoustitre="Une adresse et deux photos de la façade suffisent."
      preuve={{
        image: "/images/SCUTUMFACADE.webp",
        alt: "Avant après nettoyage de façade par drone à Montpellier",
        legende: "Chantier réel à Montpellier : façade nettoyée par drone. La même équipe intervient à Nîmes.",
        badges: ["AVANT", "APRÈS"],
      }}
      benefices={[
        {
          titre: "La pierre de Nîmes ne se décape pas",
          texte:
            "C'est un calcaire tendre et poreux. Un jet puissant arrache sa surface, ouvre les pores et la fait noircir plus vite. Nous travaillons à basse pression, par passes progressives, après un essai sur une petite zone.",
        },
        {
          titre: "Compatible avec le centre protégé",
          texte:
            "Nîmes a son secteur sauvegardé depuis 1985, devenu site patrimonial remarquable et agrandi en 2023. Un nettoyage d'entretien garde la teinte et l'aspect du mur. Pour un ravalement, une déclaration préalable est nécessaire : nous vous le signalons dès le devis.",
        },
        {
          titre: "Des rues qui restent ouvertes",
          texte:
            "Dans l'Écusson, un échafaudage occupe la rue pendant des semaines. Le drone demande une zone balisée le temps du vol, et repart le soir.",
        },
        {
          titre: "Maisons, copropriétés, bâtiments d'activité",
          texte:
            "Crépi d'une villa de la périphérie, façade enduite d'une résidence ou bardage d'un entrepôt : le produit et la pression changent, l'équipe reste la même. Le syndic reçoit un rapport photo avant et après.",
        },
      ]}
      prix={[
        { label: "Façade de maison", prix: "sur devis", note: "Selon le support, la surface et l'encrassement." },
        { label: "Copropriété", prix: "sur devis", note: "Rapport photo fourni pour l'assemblée générale." },
        { label: "Bâtiment d'activité", prix: "sur devis", note: "Bardage, vitrages, grande hauteur, sans arrêt d'activité." },
      ]}
      prixNote="Le support et la hauteur changent tout : nous chiffrons sur photos, gratuitement et sans engagement, sous 24 h."
      faq={[
        {
          q: "Faut-il une autorisation pour nettoyer sa façade à Nîmes ?",
          r: "Pour un simple nettoyage qui ne change ni la teinte ni l'aspect, en général non. Un ravalement relève en revanche d'une déclaration préalable, et de l'avis de l'Architecte des Bâtiments de France dans le site patrimonial remarquable. En cas de doute, le service urbanisme de la Ville vous répond.",
        },
        {
          q: "La Ville de Nîmes aide-t-elle à refaire les façades ?",
          r: "Elle a mis en place des aides au ravalement dans certains périmètres du site patrimonial remarquable, sous conditions. Elles concernent les ravalements, pas forcément un nettoyage seul. Renseignez-vous auprès de la Ville avant de signer un devis : les demandes se déposent avant les travaux.",
        },
        {
          q: "Peut-on enlever les croûtes noires sur le calcaire ?",
          r: "Les traces récentes partent bien. Les croûtes anciennes, formées par la pollution, demandent plusieurs passes et ne disparaissent pas toujours entièrement sans abîmer la pierre. Nous vous montrons le résultat sur une zone d'essai avant de continuer.",
        },
        {
          q: "Nettoyage ou ravalement : comment choisir ?",
          r: "Si l'enduit tient et que seule la couleur a changé, un nettoyage suffit souvent et repousse le ravalement. S'il se décolle, se fissure ou sonne creux, il faut un façadier. Nous vous le disons dès que nous voyons les photos.",
        },
        {
          q: "Intervenez-vous dans les villages autour de Nîmes ?",
          r: "Oui : Caissargues, Milhaud, Bernis, Uchaud, Vergèze, Marguerittes, Saint-Gilles, la Vaunage et la Petite Camargue jusqu'à Aimargues, où se trouve notre siège.",
        },
      ]}
      communes={["Nîmes", "Caissargues", "Milhaud", "Bouillargues", "Marguerittes", "Manduel", "Garons", "Saint-Gilles", "Bernis", "Uchaud", "Vergèze", "Vauvert", "Aimargues", "Calvisson", "Clarensac", "Caveirac", "Langlade", "Sommières"]}
      pageDetail={{ href: "/prestations/nettoyage-facade", label: "Voir le détail de notre méthode de nettoyage de façade" }}
      liensConnexes={[
        { href: "/demoussage-toiture-nimes", label: "Démoussage de toiture à Nîmes" },
        { href: "/hydrofuge-toiture-nimes", label: "Hydrofuge de toiture à Nîmes" },
        { href: "/nettoyage-facade-montpellier", label: "Nettoyage de façade à Montpellier" },
        { href: "/nettoyage-facade-vitree-drone", label: "Nettoyage de façade vitrée" },
      ]}
    />
  );
}
