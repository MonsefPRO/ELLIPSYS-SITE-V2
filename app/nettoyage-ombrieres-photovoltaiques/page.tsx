import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

/**
 * Cible ICP 1 : exploitants et propriétaires de grandes ombrières photovoltaïques
 * sur l'arc méditerranéen. Segment créé par l'obligation de solarisation des
 * parkings (loi APER) : la base installée d'ombrières grandit vite et personne
 * n'occupe encore sérieusement la requête d'entretien.
 */
export const metadata: Metadata = {
  title: "Nettoyage d'ombrières photovoltaïques de parking",
  description:
    "Nettoyage d'ombrières photovoltaïques de parking par robot et drone, sans fermer le parking. De Perpignan à Marseille. Devis sous 24 h.",
  alternates: {
    canonical: "https://ellipsys-solutions.com/nettoyage-ombrieres-photovoltaiques",
  },
};

export default function Page() {
  return (
    <LandingPage
      url="https://ellipsys-solutions.com/nettoyage-ombrieres-photovoltaiques"
      service="solaire"
      serviceLabel="Nettoyage d'ombrières photovoltaïques"
      h1Texte="Nettoyage d'ombrières photovoltaïques"
      h1={
        <>
          Nettoyage d&apos;ombrières photovoltaïques,{" "}
          <span className="text-brand-orange-400">sans fermer le parking</span>
        </>
      }
      accroche="Une ombrière ne s'encrasse pas comme une centrale au sol. Fientes d'oiseaux, résidus d'hydrocarbures et poussière de roulement forment un dépôt gras qui résiste à la pluie. Nous intervenons par robot et par drone, place par place, sans immobiliser votre parking ni arrêter la production."
      heroImage="/images/robot-vue-aerienne.webp"
      heroAlt="Nettoyage robotisé d'ombrières photovoltaïques de parking sur l'arc méditerranéen"
      formTitre="Audit de votre parc sous 24 h"
      formSoustitre="Dites-nous le nombre de places couvertes et la localisation des sites."
      preuve={{
        image: "/images/robot-intervention-structure.jpg",
        alt: "Robot de nettoyage Ellipsys en intervention sur une structure photovoltaïque surélevée",
        legende: "Intervention réelle : notre robot sur une structure surélevée, la bande déjà nettoyée est visible",
      }}
      benefices={[
        {
          titre: "Votre parking reste ouvert",
          texte:
            "Nous travaillons par zones, en décalé, en neutralisant seulement le périmètre de sécurité en cours de traitement. Vos clients, vos salariés et vos livraisons continuent de circuler. Pour les sites commerciaux, nous intervenons aussi en dehors des heures d'ouverture.",
        },
        {
          titre: "1 200 m² par heure, sans arrêt de production",
          texte:
            "Notre robot télécommandé traite jusqu'à 1 200 m² par heure, avec une brosse de 1,20 m, et franchit des pentes jusqu'à 25°. Sur un parc de plusieurs milliers de mètres carrés, l'intervention se planifie à la journée plutôt qu'à la semaine.",
        },
        {
          titre: "Le dépôt gras des parkings, traité sans détergent",
          texte:
            "Fientes, pollens, particules de freinage et résidus d'échappement forment un film adhérent que le rinçage naturel ne retire pas. Nous travaillons à l'eau filtrée, à pression maîtrisée, sans produit agressif, ce qui préserve le verre et les garanties constructeur.",
        },
        {
          titre: "Habilités pour travailler au voisinage des installations électriques",
          texte:
            "Équipe habilitée B0-H0-H0V pour intervenir en sécurité à proximité des installations électriques, télépilotes certifiés DGAC, opérations conformes aux scénarios européens STS-01 et STS-02, et plan de prévention établi avant chaque chantier.",
        },
      ]}
      prix={[
        {
          label: "Parc d'ombrières",
          prix: "sur devis au m²",
          note: "Parkings commerciaux, tertiaires et logistiques. Intervention planifiée par zones.",
        },
        {
          label: "Contrat d'entretien annuel",
          prix: "sur devis",
          note: "Un à deux passages par an selon l'encrassement. Rapport photo avant et après.",
        },
        {
          label: "Multi-sites",
          prix: "sur devis groupé",
          note: "Plusieurs sites sur l'arc méditerranéen regroupés dans une même tournée.",
        },
      ]}
      prixNote="Pour les exploitants, asset managers et gestionnaires de patrimoine : nous réalisons un audit de soiling gratuit sur un site représentatif avant toute proposition. L'objectif est de vérifier que le gain de production justifie l'intervention. S'il ne la justifie pas, nous vous le disons."
      faq={[
        {
          q: "Qui nettoie les ombrières photovoltaïques des parkings d'entreprise ?",
          r: "Ellipsys Solutions, entreprise basée à Montpellier, nettoie les ombrières photovoltaïques des parkings d'entreprise, de commerce et de collectivité, de Perpignan à Marseille et partout en France sur projet. Après un repérage par drone, le robot ou le drone traite le parking par zones, à l'eau filtrée et sans détergent, sans fermer le site ni arrêter la production.",
        },
        {
          q: "Combien de temps dure le nettoyage d'un parc d'ombrières ?",
          r: "La durée dépend surtout de la mise en place et du phasage, plus que du brossage. Notre robot traite jusqu'à 1 200 m² de modules par heure en cadence nominale : quelques milliers de mètres carrés d'ombrières se planifient à la journée, sur une ou plusieurs plages horaires calées sur l'activité du parking. Le repérage par drone permet d'annoncer une durée avant de commencer.",
        },
        {
          q: "Quelles habilitations et quelle sécurité pour intervenir au-dessus d'un parking ouvert ?",
          r: "Notre équipe est habilitée B0-H0-H0V : le code du travail (article R.4544-9) réserve les opérations au voisinage d'installations électriques à des travailleurs habilités. Nos télépilotes sont certifiés DGAC et volent dans les scénarios européens STS-01 et STS-02. Un plan de prévention est établi avec le gestionnaire du site (articles R.4512-2 à R.4512-7) : balisage, cheminements piétons, accès pompiers.",
        },
        {
          q: "Que contient le compte rendu remis après l'intervention ?",
          r: "Les photos avant et après, les zones traitées et les anomalies relevées : fientes incrustées, module fissuré, chéneau bouché, câble ou connecteur abîmé. Nous signalons les anomalies électriques à l'exploitant sans y toucher, car un module éclairé continue de produire même mis hors tension (BARPI, Flash ARIA, septembre 2025).",
        },
        {
          q: "L'encrassement d'une ombrière coûte-t-il vraiment de la production ?",
          r: "Oui. Le programme photovoltaïque de l'Agence internationale de l'énergie évalue les pertes dues à l'encrassement à 3 à 5 % de la production photovoltaïque annuelle mondiale, de l'ordre de 3 à 5 milliards d'euros (AIE PVPS, rapport T13-21:2022, publié en janvier 2023). Une ombrière, souvent peu inclinée, rince mal : photovoltaique.info (HESPUL) ne compte sur la pluie qu'au-delà de 15° d'inclinaison, en environnement peu poussiéreux.",
        },
        {
          q: "Faut-il fermer le parking pendant l'intervention ?",
          r: "Non. Nous procédons par zones successives en ne neutralisant que le périmètre de sécurité immédiat, ce qui laisse le reste du parking en service. Sur les sites commerciaux à forte fréquentation, nous programmons généralement l'intervention en dehors des heures d'ouverture pour supprimer toute gêne.",
        },
        {
          q: "Une ombrière s'encrasse-t-elle plus vite qu'une centrale au sol ?",
          r: "Elle s'encrasse différemment, et souvent plus vite. Un parking concentre trois sources absentes d'une centrale au sol : les fientes d'oiseaux, qui créent des points d'ombrage très pénalisants, les particules de freinage, et les résidus d'échappement. Ce mélange forme un film gras qui adhère au verre et que la pluie ne retire pas, contrairement à une poussière minérale sèche.",
        },
        {
          q: "À quelle fréquence entretenir des ombrières sur l'arc méditerranéen ?",
          r: "Un passage par an constitue la base sur un site standard, idéalement au printemps après la saison des remontées de sable saharien. Sur un parking très fréquenté, à proximité du littoral ou d'un axe routier important, deux passages annuels sont plus pertinents. Nous mesurons l'encrassement réel avant de recommander une fréquence, plutôt que d'appliquer une règle théorique.",
        },
        {
          q: "La loi APER nous impose des ombrières, encadre-t-elle aussi leur entretien ?",
          r: "L'obligation porte sur l'installation, pas sur l'entretien. La loi APER impose d'ombrager la moitié des parkings extérieurs de plus de 1 500 m², dont au moins 17,5 % de la surface en ombrières photovoltaïques depuis la loi du 26 novembre 2025. Les échéances sont le 1er juillet 2026 au-delà de 10 000 m² et le 1er juillet 2028 entre 1 500 et 10 000 m², avec des reports possibles, sous conditions, au 1er janvier 2028 et au 1er janvier 2030 (loi du 26 novembre 2025 et décret du 7 septembre 2026). L'entretien relève ensuite de votre intérêt économique : c'est lui qui détermine le rendement réel de l'investissement.",
        },
        {
          q: "Pourquoi l'entretien devient-il plus rentable qu'avant ?",
          r: "Parce que le nombre d'heures réellement valorisées diminue. La France a connu 407 heures de prix négatifs au premier semestre 2026, soit près de 10 % du temps, dont 65 % entre 11h et 16h, au pic de production solaire. Quand la plage horaire rentable se resserre, chaque kilowattheure perdu par encrassement pendant les heures qui comptent coûte proportionnellement plus cher.",
        },
        {
          q: "Intervenez-vous sur plusieurs sites d'un même groupe ?",
          r: "Oui, et c'est le cas de figure où nous sommes les plus compétitifs. Regrouper plusieurs sites de l'arc méditerranéen dans une même tournée mutualise les coûts de déplacement et de mobilisation. Nous établissons alors un planning annuel par site, avec un rapport photo avant et après pour chacun.",
        },
        {
          q: "Nettoyez-vous aussi les ombrières agricoles et de stockage ?",
          r: "Oui. Au-dessus d'une aire de stockage, d'un parc à matériel ou d'animaux, nous appliquons la même méthode, à l'eau filtrée et sans produit chimique, et nous calons l'intervention sur le calendrier de l'exploitation.",
        },
        {
          q: "Peut-on nettoyer une ombrière au nettoyeur haute pression ?",
          r: "Pas de près. Un jet haute pression concentré peut forcer les joints des modules et user le traitement du verre, et la plupart des fabricants l'encadrent ou l'excluent. Nous travaillons à l'eau filtrée, à pression maîtrisée, avec une brosse souple.",
        },
      ]}
      communes={[
        "Montpellier",
        "Nîmes",
        "Béziers",
        "Narbonne",
        "Perpignan",
        "Sète",
        "Alès",
        "Lunel",
        "Agde",
        "Arles",
        "Avignon",
        "Salon-de-Provence",
        "Martigues",
        "Istres",
        "Fos-sur-Mer",
        "Marseille",
        "Aix-en-Provence",
      ]}
      pageDetail={{
        href: "/prestations/nettoyage-solaire",
        label: "Voir notre offre complète pour les parcs photovoltaïques",
      }}
      liensConnexes={[
        { href: "/nettoyage-centrale-solaire", label: "Nettoyage de centrale solaire et photovoltaïque" },
        { href: "/nettoyage-centrale-agrivoltaique", label: "Nettoyage de centrale agrivoltaïque" },
        { href: "/contrat-nettoyage-centrale-photovoltaique", label: "Contrat d'entretien photovoltaïque" },
        { href: "/blog/ombrieres-photovoltaiques-parking-obligation-loi-aper", label: "Guide : ombrières de parking et loi APER" },
        { href: "/blog/ombriere-photovoltaique-entretien-nettoyage-duree-de-vie", label: "Ombrière photovoltaïque : entretien et durée de vie" },
      ]}
    />
  );
}
