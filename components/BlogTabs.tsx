"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Instagram, Facebook, Linkedin, Music2, ExternalLink } from "lucide-react";

const articles = [
  {
    image: "/images/robot-franchissement.jpg",
    category: "Énergie Solaire",
    date: "27 Octobre 2026",
    readTime: "8 min",
    title: "Agrivoltaïsme : définition, loi APER, règles du décret de 2024 et entretien des panneaux",
    excerpt: "Définition légale, seuil de 90 %, zone témoin, taux de couverture de 40 %, contrôles, puis comment entretenir les panneaux sans pénaliser cultures ni animaux.",
    href: "/blog/agrivoltaisme-definition-loi-aper-entretien",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/robot-intervention-structure.jpg",
    category: "Énergie Solaire",
    date: "27 Octobre 2026",
    readTime: "7 min",
    title: "Ombrières photovoltaïques sur parking : ce qu'impose la loi APER, les reports possibles et l'entretien",
    excerpt: "Parkings de plus de 1 500 m², 17,5 % d'ombrières, reports jusqu'en 2028 et 2030 : le point sur l'obligation, puis sur l'entretien sans fermer le parking.",
    href: "/blog/ombrieres-photovoltaiques-parking-obligation-loi-aper",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/Bardage-facades.webp",
    category: "Façades & Bardages",
    date: "26 Octobre 2026",
    readTime: "7 min",
    title: "Nettoyage en hauteur par drone : plus rapide et plus sûr qu'un échafaudage ou une nacelle",
    excerpt: "La chute reste le premier risque du travail en hauteur. Avec le drone, personne ne monte : ce que dit le Code du travail, où se gagne le temps, et les limites à connaître.",
    href: "/blog/nettoyage-en-hauteur-drone",
    badge: "bg-emerald-50 text-emerald-600",
  },
  {
    image: "/images/robot-franchissement.jpg",
    category: "Énergie Solaire",
    date: "12 Octobre 2026",
    readTime: "5 min",
    title: "Le MWh solaire à 61 € : ce que la baisse des appels d'offres change pour un exploitant",
    excerpt: "Prix moyen du PV au sol à 61,33 €/MWh, en baisse de 23 %. Quand le MWh rapporte moins, chaque MWh perdu à l'encrassement pèse plus lourd.",
    href: "/blog/prix-mwh-solaire-baisse-appel-offres-2026",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/avant-apres-panneaux-2.jpg",
    category: "Énergie Solaire",
    date: "28 Septembre 2026",
    readTime: "7 min",
    title: "APSAD D20 : ce que le nouveau référentiel change pour l'assurance photovoltaïque",
    excerpt: "Applicable depuis le 1er septembre 2026, le référentiel APSAD D20 change la façon dont les assureurs analysent une installation photovoltaïque : thermographie, contrôle Q20 et documentation.",
    href: "/blog/apsad-d20-assurance-photovoltaique-ce-qui-change",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/robot-vue-aerienne.webp",
    category: "Énergie Solaire",
    date: "22 Septembre 2026",
    readTime: "7 min",
    title: "Prix négatifs : ce qui change pour votre centrale au 1er décembre",
    excerpt: "407 heures de prix négatifs au premier semestre 2026, soit près de 10 % du temps. Le seuil d'arrêt obligatoire descend à 5 MWc en décembre, puis à 1 MWc en mars 2027.",
    href: "/blog/prix-negatifs-electricite-seuil-arret-centrale-photovoltaique",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/robot-centrale-sol.jpg",
    category: "Énergie Solaire",
    date: "16 Septembre 2026",
    readTime: "6 min",
    title: "Panneaux solaires : combien de rendement avez-vous perdu cet été ?",
    excerpt: "Un été sec et des mois d'accumulation de poussière et de pollen : la perte de rendement est invisible au quotidien, mais elle se lit sur votre production. Comment la mesurer et la récupérer avant l'hiver.",
    href: "/blog/panneaux-solaires-rendement-perdu-apres-ete",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/nosvaleurs.webp",
    category: "Vie de l'entreprise",
    date: "10 Septembre 2026",
    readTime: "5 min",
    title: "Ellipsys Solutions rejoint le Pacte Mondial des Nations Unies",
    excerpt: "Participants du UN Global Compact depuis le 27 juillet 2026. Ce que cet engagement signifie concrètement, avec des chiffres publics et vérifiables : zéro accident, économie d'eau, score de gouvernance publié.",
    href: "/blog/ellipsys-adhesion-pacte-mondial-nations-unies",
    badge: "bg-emerald-50 text-emerald-600",
  },
  {
    image: "/images/bardagetoit.webp",
    category: "Façades & Bardages",
    date: "12 Septembre 2026",
    readTime: "7 min",
    title: "Usines et entrepôts : nettoyez bardage et panneaux solaires en une seule intervention",
    excerpt: "Un bardage qui s'encrasse et des panneaux solaires en toiture qui perdent du rendement : deux problèmes que la plupart des sites industriels traitent séparément. Voici pourquoi les régler en une seule intervention par drone et robot est la bonne approche, un déplacement, un prestataire.",
    href: "/blog/nettoyage-bardage-panneaux-solaires-usine-2-en-1",
    badge: "bg-blue-50 text-blue-600",
  },
  {
    image: "/images/avant-apres-montchanin.jpg",
    category: "Nettoyage & Entretien",
    date: "4 Septembre 2026",
    readTime: "4 min",
    title: "Nettoyer deux centrales solaires au sol en une seule tournée : comment on s'organise",
    excerpt: "Récemment, notre équipe s'est déplacée en Saône-et-Loire pour nettoyer deux centrales photovoltaïques au sol pour le compte d'un exploitant solaire, plus de 50 000 m² de panneaux au total. Retour sur ce déplacement.",
    href: "/blog/nettoyage-centrale-solaire-saone-et-loire",
    badge: "bg-orange-50 text-orange-600",
  },
  {
    image: "/images/Frelondrone.webp",
    category: "Nuisibles & Sécurité",
    date: "5 Septembre 2026",
    readTime: "6 min",
    title: "Nid de frelons asiatiques en hauteur : pourquoi septembre est le mois le plus dangereux",
    excerpt: "En septembre-octobre, les nids de frelons asiatiques atteignent leur taille maximale et la colonie devient bien plus agressive. Pourquoi il faut agir vite, mais jamais soi-même, et comment un drone détruit un nid en grande hauteur sans aucun risque.",
    href: "/blog/frelon-asiatique-septembre-mois-dangereux",
    badge: "bg-red-50 text-red-600",
  },
  {
    image: "/images/drone-toiture-intervention.webp",
    category: "Toiture & Traitement",
    date: "8 Septembre 2026",
    readTime: "6 min",
    title: "Démoussage de toiture : pourquoi l'automne est le meilleur moment pour agir",
    excerpt: "Les premières pluies d'automne réveillent mousses et lichens sur les tuiles. Attendre l'hiver, c'est risquer les infiltrations. Pourquoi agir maintenant, et comment on démousse par drone sans jamais monter sur votre toit.",
    href: "/blog/demoussage-toiture-automne-bon-moment",
    badge: "bg-slate-100 text-slate-700",
  },
  {
    image: "/images/drone-toiture-intervention.webp",
    category: "Toiture & Traitement",
    date: "14 Avril 2026",
    readTime: "5 min",
    title: "Démoussage de toiture : pourquoi le karcher haute pression est une erreur coûteuse",
    excerpt: "Le nettoyage haute pression fragilise les tuiles et annule les garanties fabricant. Découvrez pourquoi nous appliquons, sans pression, un produit biocide autorisé, par des applicateurs certifiés Certibiocide.",
    href: "/blog/demoussage-toiture-karcher-erreur",
    badge: "bg-slate-100 text-slate-700",
  },
  {
    image: "/images/solairebanner.webp",
    category: "Énergie Solaire",
    date: "10 Avril 2026",
    readTime: "6 min",
    title: "Pluies de sable saharien : quel impact réel sur le rendement de vos panneaux solaires ?",
    excerpt: "Les épisodes de sable saharien peuvent réduire la production d'un parc photovoltaïque de 8 à 15%. Nous analysons les données et expliquons comment un nettoyage professionnel adapté restaure le rendement nominal.",
    href: "/blog/sable-saharien-panneaux-solaires-rendement",
    badge: "bg-amber-50 text-amber-600",
  },
  {
    image: "/images/thermographie-banner.webp",
    category: "Thermographie",
    date: "5 Avril 2026",
    readTime: "7 min",
    title: "Décret Tertiaire : comment la thermographie drone vous aide à atteindre vos objectifs de -40%",
    excerpt: "Le Décret Tertiaire impose une réduction de 40% de la consommation énergétique des bâtiments de plus de 1000m² d'ici 2030. La thermographie par drone est l'outil de diagnostic le plus rapide et le plus précis.",
    href: "/blog/thermographie-drone-decret-tertiaire",
    badge: "bg-blue-50 text-blue-600",
  },
  {
    image: "/images/bannerfrelons.webp",
    category: "Nuisibles & Sécurité",
    date: "1 Avril 2026",
    readTime: "4 min",
    title: "Frelon asiatique : comment neutraliser un nid en grande hauteur sans aucun risque ?",
    excerpt: "Le frelon asiatique (Vespa velutina) est une espèce invasive classée dangereuse. Nos drones, pilotés par des opérateurs certifiés Certibiocide, permettent d'intervenir sur des nids en toiture ou sous corniche sans aucune mise en danger.",
    href: "/blog/frelon-asiatique-nid-hauteur-drone",
    badge: "bg-red-50 text-red-600",
  },
  {
    image: "/images/Barda.webp",
    category: "Façades & Bardages",
    date: "25 Mars 2026",
    readTime: "5 min",
    title: "Nettoyage de façade industrielle : pourquoi le drone remplace l'échafaudage en 2026",
    excerpt: "Échafaudage, nacelle, alpinisme industriel : chaque méthode traditionnelle implique des coûts logistiques et des risques humains énormes. Découvrez comment le drone Chronos nettoie un bardage de 15 mètres en une journée.",
    href: "/blog/nettoyage-facade-drone-vs-echafaudage",
    badge: "bg-emerald-50 text-emerald-600",
  },
  {
    image: "/images/3s.png",
    category: "Réglementation DGAC",
    date: "18 Mars 2026",
    readTime: "8 min",
    title: "Scénarios STS-01 et STS-02 : tout comprendre sur la réglementation européenne des drones",
    excerpt: "Depuis janvier 2024, les vols de drones en zone peuplée sont soumis aux scénarios européens STS. Nous détaillons les obligations déclaratives, les zones d'exclusion et comment Ellipsys gère l'intégralité de ces démarches.",
    href: "/blog/reglementation-drone-sts-01-sts-02",
    badge: "bg-orange-50 text-orange-600",
  },
];

export function BlogTabs() {
  const [tab, setTab] = useState<"articles" | "social">("articles");

  return (
    <>
      {/* ONGLETS */}
      <div className="flex justify-center mb-10">
        <div className="inline-flex bg-slate-100 rounded-2xl p-1 gap-1">
          <button
            onClick={() => setTab("articles")}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === "articles"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            📝 Articles
          </button>
          <button
            onClick={() => setTab("social")}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === "social"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            📲 Réseaux Sociaux
          </button>
        </div>
      </div>

      {/* ARTICLES */}
      {tab === "articles" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <Link
              key={i}
              href={article.href}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col"
            >
              <div className="h-52 relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${article.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${article.badge}`}>
                  {article.category}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime} de lecture</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-3 leading-snug line-clamp-3 group-hover:text-brand-orange-500 transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 flex-grow">
                  {article.excerpt}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-sm font-bold text-brand-orange-500">
                  Lire l&apos;article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* RÉSEAUX SOCIAUX */}
      {tab === "social" && (
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-slate-500 mb-10">
            Nos chantiers en photos et en vidéos : avant/après, coulisses des interventions drone et robot. Suivez-nous sur le réseau de votre choix 👇
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { href: "https://www.instagram.com/ellipsysolutionsdrone/", label: "Instagram", handle: "@ellipsysolutionsdrone", desc: "Avant/après et vidéos de chantiers", icon: Instagram, cls: "from-purple-500 to-pink-500" },
              { href: "https://www.linkedin.com/company/110797987", label: "LinkedIn", handle: "Ellipsys Solutions Drones", desc: "Actualités B2B et réalisations", icon: Linkedin, cls: "from-sky-600 to-blue-700" },
              { href: "https://www.tiktok.com/@ellipsyssolutions", label: "TikTok", handle: "@ellipsyssolutions", desc: "Les interventions les plus spectaculaires", icon: Music2, cls: "from-slate-800 to-black" },
              { href: "https://www.facebook.com/profile.php?id=61588550468356", label: "Facebook", handle: "Ellipsys Solutions", desc: "Toute notre actualité en vidéo", icon: Facebook, cls: "from-blue-500 to-blue-700" },
            ].map((p) => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all p-6 flex items-center gap-5"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.cls} flex items-center justify-center shrink-0 shadow-md`}>
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="font-black text-slate-900">{p.label}</p>
                  <p className="text-xs text-brand-orange-500 font-bold mb-1 truncate">{p.handle}</p>
                  <p className="text-xs text-slate-500">{p.desc}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-brand-orange-500 transition-colors shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
