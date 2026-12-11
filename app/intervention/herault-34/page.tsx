import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

/**
 * Page pilier départementale : nettoyage et démoussage de toiture par drone dans l'Hérault (34).
 * Texte validé par Monsef le 11/12/2026, avec une consigne : AUCUN prix affiché, ni les nôtres
 * ni ceux du marché. Route statique : elle prend le pas sur app/intervention/[ville].
 * Chaque H2 commence par une réponse directe (format repris par les moteurs IA).
 * La FAQ en JSON-LD est générée depuis la FAQ affichée : les deux restent identiques.
 */
const BASE = "https://ellipsys-solutions.com";
const PATH = "/intervention/herault-34";
const URL = `${BASE}${PATH}`;
const TITRE = "Démoussage toiture par drone dans l'Hérault (34)";
const H1 = "Nettoyage et démoussage de toiture par drone dans l'Hérault (34)";
const DESCRIPTION =
  "Démoussage, hydrofuge et nettoyage de toiture par drone dans l'Hérault : Montpellier, Béziers, Sète, Agde, Lunel. Sans échafaudage, devis sous 24 h.";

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
    images: [{ url: "/images/drone-toiture-intervention.webp", alt: "Drone de démoussage au-dessus d'une toiture" }],
  },
};

const devisUrl = "/devis?from=herault-34";

const faqs = [
  {
    q: "Quel délai pour un démoussage par drone dans l'Hérault ?",
    r: "Le devis est établi sous 24 h sur photos. En zone habitée, le vol doit être déclaré en préfecture au moins 10 jours ouvrés avant l'intervention : comptez donc deux à trois semaines entre la commande et le traitement, selon la météo.",
  },
  {
    q: "Le démoussage par drone convient-il aux tuiles canal ?",
    r: "Oui, c'est même le cas où il apporte le plus : la tuile canal casse sous le pas, et le drone ne pose aucun poids sur la couverture. Le produit est pulvérisé à pression contrôlée, sans haute pression.",
  },
  {
    q: "Quel produit utilisez-vous ?",
    r: "Un produit biocide autorisé et biodégradable, choisi selon le support et appliqué par des applicateurs certifiés Certibiocide, à la dose de son étiquette. Sa fiche vous est remise avant l'intervention.",
  },
  {
    q: "Faut-il un hydrofuge après le démoussage ?",
    r: "Pas systématiquement. Sur une tuile poreuse ou un versant nord, il protège 5 à 8 ans selon l'exposition et espace les démoussages. Il s'applique uniquement sur une toiture propre et sèche.",
  },
  {
    q: "Intervenez-vous près de l'aéroport de Montpellier ou dans l'Écusson ?",
    r: "Oui. À moins de 10 km d'un aéroport, la hauteur de vol peut être limitée ; nous vérifions les restrictions avant chaque vol et demandons, si besoin, l'accord du contrôle aérien. Dans l'Écusson, le vol est déclaré en préfecture et un périmètre de sécurité est tenu au sol.",
  },
  {
    q: "Êtes-vous assurés pour voler au-dessus de ma maison ?",
    r: "Oui. Ellipsys Solutions est couverte par une responsabilité civile professionnelle et une responsabilité civile aéronautique, et ses télépilotes sont certifiés par la DGAC. Les attestations sont fournies sur demande.",
  },
];

const villesServies = [
  "Montpellier", "Béziers", "Sète", "Agde", "Lunel", "Pézenas", "Clermont-l'Hérault", "Lodève",
  "Castelnau-le-Lez", "Frontignan",
];

const sources = [
  { label: "Météo-France, fiche climatologique de Montpellier-Aéroport, normales 1991-2020", url: "https://donneespubliques.meteofrance.fr/FichesClim/FICHECLIM_34154001.pdf" },
  { label: "Ministère de la Transition écologique, fiche « Catégorie spécifique » (vol en zone peuplée, restrictions près des aéroports)", url: "https://www.ecologie.gouv.fr/sites/default/files/documents/Fiche_reflexe_specifique.pdf" },
  { label: "Ministère de la Transition écologique : exploitation de drones en catégorie spécifique", url: "https://www.ecologie.gouv.fr/politiques-publiques/exploitation-drones-categorie-specifique" },
];

const lien = "text-brand-orange-600 font-semibold underline underline-offset-2 hover:text-brand-orange-700";

export default function Herault34Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${URL}#service`,
        name: H1,
        serviceType: "Démoussage et traitement hydrofuge de toiture par drone",
        url: URL,
        description: DESCRIPTION,
        provider: { "@id": `${BASE}/#business` },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Hérault" },
          ...villesServies.map((name) => ({ "@type": "City", name })),
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.r },
        })),
      },
    ],
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={[{ name: "Zone d'intervention", path: "/zone-intervention" }, { name: "Hérault (34)", path: PATH }]} />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#0e2f52] via-[#1e3a5f] to-[#0e2f52] text-white py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block px-4 py-2 rounded-full bg-brand-orange-500/15 border border-brand-orange-500/40 text-brand-orange-300 text-sm font-bold uppercase tracking-wider mb-6">
            Hérault (34) · Toitures · Drone
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 max-w-4xl">{H1}</h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed">
            <strong className="text-white font-semibold">
              Ellipsys Solutions, basée au 159 rue de Thor à Montpellier, démousse et nettoie les toitures par drone dans tout
              l&apos;Hérault : Montpellier, Béziers, Sète, Agde, Lunel, Pézenas, Clermont-l&apos;Hérault et Lodève. Personne ne
              monte sur les tuiles, sans échafaudage ni haute pression. Devis sous 24 h.
            </strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href={devisUrl}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-black rounded-2xl text-lg shadow-xl hover:scale-105 transition-all"
            >
              Demander un devis
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:0467209709" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl text-lg transition-all backdrop-blur-sm">
              <Phone className="w-5 h-5" />
              04 67 20 97 09
            </a>
          </div>
        </div>
      </section>

      {/* POURQUOI LE DRONE */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Pourquoi le drone pour les toitures de l&apos;Hérault ?</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-8">
            <strong>Parce que la tuile canal, la plus répandue dans l&apos;Hérault, casse sous le pas, et que le drone ne pose aucun poids sur la couverture.</strong>{" "}
            Le télépilote reste au sol : pas d&apos;échafaudage à monter, pas d&apos;emprise sur le trottoir, pas de tuiles brisées par le passage d&apos;un opérateur.
          </p>
          <ul className="space-y-4">
            {[
              <><strong>Zéro kilo sur les tuiles</strong> : tuiles canal du centre ancien, tuiles romanes des villas des années 1970 à 1990, tuiles mécaniques des maisons plus récentes, toutes sont traitées sans contact.</>,
              <><strong>Zéro haute pression</strong> : le nettoyeur haute pression arrache la surface de la tuile et l&apos;expose davantage aux mousses. Nous l&apos;expliquons dans notre article sur <Link href="/blog/demoussage-toiture-karcher-erreur" className={lien}>l&apos;erreur du Kärcher</Link>.</>,
              <><strong>Sécurité</strong> : les chutes de hauteur restent l&apos;une des premières causes d&apos;accidents graves dans le bâtiment. Avec le drone, personne ne travaille sur le toit.</>,
            ].map((t, i) => (
              <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
                <CheckCircle2 className="w-6 h-6 text-brand-orange-500 shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Quelles prestations par drone dans le 34 ?</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-10 max-w-4xl">
            <strong>Démoussage, hydrofuge, nettoyage de façades et de bardages, nettoyage de panneaux solaires et inspection de toiture, pour les particuliers, les syndics de copropriété, les collectivités et les entreprises.</strong>
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { titre: "Démoussage de toiture", href: "/prestations/traitement-toiture", texte: "Produit biocide autorisé et biodégradable, choisi selon le support, pulvérisé par drone par des applicateurs certifiés Certibiocide. Mousses et lichens meurent puis s'éliminent avec la pluie et le vent, sur plusieurs semaines." },
              { titre: "Hydrofuge", href: null, texte: "Appliqué sur une toiture propre et sèche, il rend la tuile déperlante et protège 5 à 8 ans selon l'exposition. Sur toiture encore sale, il enfermerait l'humidité : nous ne l'appliquons jamais dans ce cas." },
              { titre: "Façades et bardages", href: "/prestations/nettoyage-facade", texte: "Nettoyage par drone, sans nacelle ni échafaudage, adapté à l'enduit, à la pierre ou au bardage métallique." },
              { titre: "Panneaux solaires", href: "/prestations/nettoyage-solaire", texte: "Résidentiels et professionnels : robot jusqu'à 25° de pente, drone au-delà, eau filtrée, sans détergent. Toutes les centrales au sol sont nettoyées au robot." },
              { titre: "Inspection et thermographie", href: "/prestations/thermographie", texte: "État de la couverture, tuiles cassées, infiltrations, avant ou après traitement." },
            ].map((p) => (
              <div key={p.titre} className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="text-lg font-black text-slate-900 mb-2">
                  {p.href ? <Link href={p.href} className="hover:text-brand-orange-600 transition-colors">{p.titre}</Link> : p.titre}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{p.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIMAT */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Littoral ou arrière-pays : pourquoi les toitures du 34 ne s&apos;encrassent pas de la même façon ?</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-10 max-w-4xl">
            <strong>À Montpellier, il pleut en moyenne 58 jours par an seulement (Météo-France, normales 1991-2020) : des pluies rares et intenses, surtout en automne, qui détrempent les versants nord puis laissent mousses et lichens s&apos;installer.</strong>
          </p>
          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                secteur: <>Littoral : <Link href="/intervention/sete" className={lien}>Sète</Link>, Frontignan, <Link href="/intervention/agde" className={lien}>Agde</Link>, Marseillan, Palavas-les-Flots, Lattes</>,
                agression: "Embruns et sel, humidité des étangs, vent marin ; lichens sur les tuiles et les joints, corrosion des pièces métalliques.",
                protocole: "Produit choisi pour les supports exposés au sel ; aucune dérive du produit vers les étangs ; contrôle des zingueries et faîtages sur les photos.",
              },
              {
                secteur: <>Métropole : <Link href="/intervention/montpellier" className={lien}>Montpellier</Link>, <Link href="/intervention/castelnau-le-lez" className={lien}>Castelnau-le-Lez</Link>, <Link href="/intervention/lunel" className={lien}>Lunel</Link>, Mauguio</>,
                agression: "Sable saharien, pollution urbaine, ombre des pins et des platanes, versants nord des villas des années 1970 à 1990.",
                protocole: "Démoussage puis hydrofuge sur les tuiles poreuses ; méthode adaptée aux secteurs protégés (ABF) de l'Écusson et des abords des monuments historiques.",
              },
              {
                secteur: <>Plaine et arrière-pays : <Link href="/intervention/beziers" className={lien}>Béziers</Link>, Pézenas, Clermont-l&apos;Hérault, Lodève</>,
                agression: "Épisodes méditerranéens d'automne, humidité des vallées, poussières viticoles, bâti ancien en pierre et tuile canal.",
                protocole: "Traitement par temps sec, en dehors des épisodes pluvieux annoncés ; examen des tuiles anciennes avant le devis.",
              },
            ].map((z, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex gap-2"><MapPin className="w-5 h-5 text-brand-orange-500 shrink-0 mt-1" /><span>{z.secteur}</span></h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3"><strong>Ce qui agresse les toitures :</strong> {z.agression}</p>
                <p className="text-sm text-slate-700 leading-relaxed"><strong>Notre protocole :</strong> {z.protocole}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-700 leading-relaxed mt-8">
            Le meilleur moment pour démousser se situe en général au printemps ou au début de l&apos;automne, par temps sec : voir notre article{" "}
            <Link href="/blog/demoussage-toiture-automne-bon-moment" className={lien}>quand démousser sa toiture</Link>.
          </p>
        </div>
      </section>

      {/* VOL */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Peut-on faire voler un drone de démoussage partout dans l&apos;Hérault ?</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-8">
            <strong>Oui, dans un cadre précis. Nous volons en catégorie spécifique, selon le scénario européen STS-01, au-dessus d&apos;une zone balisée au sol. En zone habitée, chaque vol est déclaré à la préfecture via AlphaTango au moins 10 jours ouvrés avant l&apos;intervention : c&apos;est ce délai, et non la disponibilité de l&apos;équipe, qui fixe la date la plus proche.</strong>
          </p>
          <ul className="space-y-4">
            {[
              <><strong>Près des aéroports</strong> : à moins de 10 km d&apos;un aéroport, la hauteur de vol peut être réduite. C&apos;est le cas d&apos;une grande partie de la métropole autour de l&apos;aéroport Montpellier-Méditerranée, à Mauguio, et du secteur Vias-Portiragnes autour de l&apos;aéroport Béziers-Cap d&apos;Agde. Nous vérifions les restrictions sur Géoportail avant chaque vol et, si besoin, nous obtenons l&apos;accord du contrôle aérien.</>,
              <><strong>En centre-ville</strong> : l&apos;Écusson et les quartiers denses se traitent comme toute zone habitée, avec déclaration préalable et périmètre de sécurité au sol, fenêtres et accès voisins pris en compte.</>,
              <><strong>Près des étangs</strong> : les étangs palavasiens et le bassin de Thau sont des milieux sensibles ; nous adaptons la météo et la trajectoire pour qu&apos;aucun produit ne dérive vers l&apos;eau.</>,
            ].map((t, i) => (
              <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
                <ShieldCheck className="w-6 h-6 text-brand-orange-500 shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-700 leading-relaxed mt-8">
            Le détail des textes figure sur notre page{" "}
            <Link href="/reglementation-demoussage-drone" className={lien}>réglementation du démoussage par drone</Link>.
          </p>
        </div>
      </section>

      {/* PRIX : aucun chiffre affiché (consigne de Monsef, 11/12/2026) */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Combien coûte un démoussage par drone dans l&apos;Hérault ?</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-8">
            <strong>Le prix dépend de votre toiture : deux toitures de même surface peuvent demander un travail très différent. Notre devis est gratuit, sans engagement, et établi sous 24 h sur photos.</strong>
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">Ce qui fait varier le prix :</p>
          <ul className="grid sm:grid-cols-2 gap-3 mb-8">
            {[
              "La surface réelle de couverture",
              "La pente et le type de tuile",
              "L'état de la toiture",
              "L'accès et l'environnement",
              "Les contraintes de vol (aéroport, zone habitée)",
              "Le choix d'un hydrofuge",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-brand-orange-500 shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-700 leading-relaxed">
            Le détail de ces facteurs est sur notre page <Link href="/tarifs" className={lien}>tarifs et facteurs de prix</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-10">Questions fréquentes dans l&apos;Hérault</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white border border-slate-200 rounded-2xl p-6">
                <summary className="cursor-pointer list-none font-bold text-slate-900 text-lg flex justify-between gap-4">
                  {f.q}
                  <span className="text-brand-orange-500 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                </summary>
                <p className="text-slate-700 leading-relaxed mt-4">{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ZONE */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">Où intervenons-nous dans l&apos;Hérault ?</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-6">
            Depuis Montpellier, dans tout le département : Montpellier et sa métropole (Castelnau-le-Lez, Lattes, Pérols, Saint-Jean-de-Védas, Juvignac), Lunel et Mauguio, Sète, Frontignan et le bassin de Thau, Agde, Marseillan et Vias, Béziers, Sérignan et Valras-Plage, Pézenas, Clermont-l&apos;Hérault, Gignac et Lodève.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Pages détaillées :{" "}
            <Link href="/intervention/montpellier" className={lien}>Montpellier</Link>,{" "}
            <Link href="/intervention/castelnau-le-lez" className={lien}>Castelnau-le-Lez</Link>,{" "}
            <Link href="/intervention/lunel" className={lien}>Lunel</Link>,{" "}
            <Link href="/intervention/beziers" className={lien}>Béziers</Link>,{" "}
            <Link href="/intervention/sete" className={lien}>Sète</Link>,{" "}
            <Link href="/intervention/agde" className={lien}>Agde</Link>. À Montpellier :{" "}
            <Link href="/demoussage-toiture-montpellier" className={lien}>démoussage de toiture</Link> et{" "}
            <Link href="/nettoyage-panneaux-solaires-montpellier" className={lien}>nettoyage de panneaux solaires</Link>.
          </p>
        </div>
      </section>

      {/* SOURCES */}
      <section className="py-12 px-4 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl font-black text-slate-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-slate-600 underline underline-offset-2 hover:text-brand-orange-600">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-gradient-to-br from-brand-orange-500 to-brand-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-6">Une toiture à démousser dans l&apos;Hérault ?</h2>
          <p className="text-xl text-white/90 mb-8">Demandez votre devis gratuit, établi sous 24 h sur photos.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={devisUrl} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-brand-orange-600 font-black rounded-2xl text-lg shadow-xl hover:scale-105 transition-all">
              Demander un devis <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:0467209709" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-2xl text-lg transition-all">
              <Phone className="w-5 h-5" /> 04 67 20 97 09
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
