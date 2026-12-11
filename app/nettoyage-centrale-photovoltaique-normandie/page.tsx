import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/**
 * Page SEO cachée (absente du menu et du footer), cible « nettoyage centrale
 * photovoltaïque Normandie / Eure ». Matériel basé dans le sud de
 * l'Eure (aucune adresse publiée). Maillée uniquement avec les autres pages
 * cachées et avec /intervention/verneuil-sur-avre.
 */
const URL = "https://ellipsys-solutions.com/nettoyage-centrale-photovoltaique-normandie";
const TITRE = "Nettoyage centrale photovoltaïque en Normandie";
const DESCRIPTION =
  "Nettoyage de centrales, hangars et toitures photovoltaïques en Normandie par robot et drone, équipe sur place dans l'Eure. Sans arrêt. Devis sous 24 h.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Ellipsys Solutions",
    title: TITRE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/images/robot-centrale-sol.jpg", alt: "Robot de nettoyage sur les rangées d'une centrale photovoltaïque au sol" }],
  },
};

export default function Page() {
  return (
    <LandingPage
      url={URL}
      service="solaire"
      serviceLabel="Nettoyage de centrale photovoltaïque"
      h1Texte="Nettoyage de centrale photovoltaïque en Normandie"
      h1={
        <>
          Nettoyage de centrale photovoltaïque en Normandie,{" "}
          <span className="text-brand-orange-400">équipe sur place dans l&apos;Eure</span>
        </>
      }
      accroche="La Normandie n'a pas l'ensoleillement du Sud, mais ses panneaux s'encrassent autrement : pluie fine qui ne rince pas, mousses, poussières de moisson, pollens et fientes autour des bâtiments agricoles. Notre équipe s'installe dans le sud de l'Eure par séjours de trois semaines à un mois pour enchaîner les centrales, sans arrêter la production."
      heroImage="/images/robot-centrale-sol.jpg"
      heroAlt="Robot de nettoyage Ellipsys sur les rangées d'une centrale photovoltaïque au sol"
      badgeZone="Normandie · Matériel basé autour de Verneuil-sur-Avre"
      pointsCles={[
        "Équipe sur place 3 semaines à 1 mois",
        "Robot et drone, sans arrêt de production",
        "Équipe habilitée B0-H0-H0V",
        "Devis gratuit sous 24 h",
      ]}
      formTitre="Chiffrage de votre centrale sous 24 h"
      formSoustitre="Indiquez la puissance ou la surface du site et sa commune."
      preuve={{
        image: "/images/avant-apres-montchanin.jpg",
        alt: "Avant et après nettoyage de la centrale photovoltaïque au sol de Montchanin",
        legende: "Chantier réel en Saône-et-Loire : centrale de Montchanin (22 000 m²), enchaînée avec celle de Vitry dans la même tournée",
        badges: ["AVANT", "APRÈS"],
      }}
      benefices={[
        {
          titre: "Un encrassement de climat océanique",
          texte:
            "Les pluies normandes sont fréquentes mais fines : elles humidifient les dépôts sans les rincer. Pollens, fientes, poussières agricoles et film gras restent sur le verre, et les mousses gagnent les cadres des modules et les toitures voisines.",
        },
        {
          titre: "Un parc régional en croissance",
          texte:
            "La Normandie comptait environ 0,6 GW de solaire installé fin 2025 et sa production solaire a progressé de 41 % sur l'année, selon RTE. Centrales au sol, hangars agricoles, toitures industrielles : chaque installation doit être entretenue pour tenir sa production attendue.",
        },
        {
          titre: "Une équipe qui s'installe sur place",
          texte:
            "Notre robot, nos drones et notre camion sont basés dans le sud de l'Eure, autour de Verneuil-sur-Avre. L'équipe s'y installe par séjours de trois semaines à un mois et regroupe les centrales normandes et d'Eure-et-Loir dans une même tournée, ce qui partage la mobilisation entre les sites.",
        },
        {
          titre: "La centrale continue de produire",
          texte:
            "Toutes les centrales sont nettoyées au robot, rangée par rangée, pendant que le reste du site injecte. Seul le périmètre de sécurité immédiat est neutralisé, en coordination avec votre exploitant et votre mainteneur.",
        },
        {
          titre: "Hangars agricoles : personne sur la couverture",
          texte:
            "Sur les hangars, stabulations et bâtiments de stockage, le robot travaille jusqu'à 25° de pente et le drone prend le relais au-delà. Eau filtrée, sans détergent ni produit chimique au-dessus des animaux et des récoltes, passage calé après les moissons.",
        },
        {
          titre: "Brossage doux, garanties préservées",
          texte:
            "Brosses rotatives souples, aucun détergent ni haute pression : le verre n'est pas rayé et l'intervention reste compatible avec les garanties des fabricants de modules.",
        },
        {
          titre: "Habilités, préparés, assurés",
          texte:
            "Équipe habilitée B0-H0-H0V, télépilotes certifiés DGAC, plan de prévention établi avec l'exploitant avant chaque chantier, RC professionnelle et RC aéronautique.",
        },
      ]}
      prix={[
        {
          label: "Centrale au sol",
          prix: "sur devis au m²",
          note: "Selon la surface, l'accès entre les rangées, l'eau disponible et le niveau d'encrassement.",
        },
        {
          label: "Hangar et toiture agricole",
          prix: "sur devis",
          note: "Selon la surface, la pente, la nature de la couverture et l'accès au bâtiment.",
        },
        {
          label: "Plusieurs sites en Normandie",
          prix: "sur devis groupé",
          note: "Centrales et hangars regroupés dans la même tournée, pendant le séjour de l'équipe.",
        },
      ]}
      prixNote="Nous partons de vos données de production pour vérifier que l'intervention se justifie. Si elle ne se justifie pas, nous vous le disons."
      faq={[
        {
          q: "Faut-il nettoyer des panneaux solaires en Normandie, où il pleut souvent ?",
          r: "Oui, quand les données de production le justifient. La pluie normande est fréquente mais fine : elle retire une partie de la poussière sèche, pas les fientes, les pollens collants, le film des zones agricoles ni les mousses qui gagnent les bords des modules. Nous partons de l'écart entre production attendue et production réelle pour recommander, ou non, un passage.",
        },
        {
          q: "Dans quels départements normands intervenez-vous ?",
          r: "Dans l'Eure, l'Orne, le Calvados, la Manche et la Seine-Maritime, ainsi qu'en Eure-et-Loir voisin. Notre matériel étant basé dans le sud de l'Eure, autour de Verneuil-sur-Avre, les sites de l'Eure, de l'Orne et de l'Eure-et-Loir s'intègrent le plus simplement à une tournée ; les autres sont planifiés sur projet.",
        },
        {
          q: "Combien de temps votre équipe reste-t-elle en Normandie ?",
          r: "Elle s'installe dans le sud de l'Eure, où son camion, son robot et ses drones sont basés, par séjours de trois semaines à un mois. Pendant ce temps, elle enchaîne centrales au sol, hangars agricoles et toitures dans un rayon d'une soixantaine de kilomètres autour de Verneuil-sur-Avre : L'Aigle, Évreux, Dreux, Chartres, Bernay, Mortagne-au-Perche, Breteuil, Rugles. Les autres départements normands sont planifiés sur projet.",
        },
        {
          q: "Faut-il arrêter la centrale pendant le nettoyage ?",
          r: "Non. Le robot travaille rangée par rangée et seul le périmètre de sécurité immédiat est neutralisé. Le reste de la centrale continue d'injecter pendant toute l'intervention.",
        },
        {
          q: "Nettoyez-vous les panneaux solaires des hangars agricoles normands ?",
          r: "Oui. Personne ne monte sur la couverture : le robot travaille jusqu'à 25° de pente et le drone prend le relais au-delà. L'eau est filtrée, sans détergent ni produit chimique, et le passage est calé avec l'exploitation, après les moissons et hors des périodes de chantier.",
        },
        {
          q: "Quand nettoyer une centrale en Normandie ?",
          r: "Le plus souvent au printemps, avant les mois de forte production, et après les moissons, quand les poussières de récolte sont retombées. Le bon rythme se lit dans l'écart entre production attendue et production réelle plutôt que dans un calendrier fixe.",
        },
        {
          q: "Avez-vous déjà nettoyé des centrales en Normandie ?",
          r: "Nos chantiers documentés se trouvent en Haute-Garonne (Miremont, 60 000 m² ; Lapeyrouse-Fossat, 30 000 m²) et en Saône-et-Loire (Vitry, 31 000 m² ; Montchanin, 22 000 m²). En Normandie, nous intervenons sur projet, avec la même méthode, le même robot et les mêmes pilotes.",
        },
      ]}
      zonesTitre="Nous intervenons dans toute la Normandie et en Eure-et-Loir"
      communes={[
        "Eure",
        "Orne",
        "Calvados",
        "Manche",
        "Seine-Maritime",
        "Eure-et-Loir",
      ]}
      areaServed={[{ "@type": "AdministrativeArea", name: "Normandie" }, { "@type": "AdministrativeArea", name: "Eure" }, { "@type": "AdministrativeArea", name: "Orne" }, { "@type": "AdministrativeArea", name: "Calvados" }, { "@type": "AdministrativeArea", name: "Manche" }, { "@type": "AdministrativeArea", name: "Seine-Maritime" }, { "@type": "AdministrativeArea", name: "Eure-et-Loir" }]}
      pageDetail={{
        href: "/prestations/nettoyage-solaire",
        label: "Voir notre offre complète de nettoyage solaire",
      }}
      liensConnexes={[
        { href: "/intervention/verneuil-sur-avre", label: "Intervention à Verneuil-sur-Avre" },
        { href: "/nettoyage-panneaux-solaires-hangar-agricole", label: "Panneaux solaires sur hangar agricole" },
        { href: "/nettoyage-centrale-solaire", label: "Nettoyage de centrale solaire" },
        { href: "/contrat-nettoyage-centrale-photovoltaique", label: "Contrat de nettoyage de centrale" },
      ]}
    />
  );
}
