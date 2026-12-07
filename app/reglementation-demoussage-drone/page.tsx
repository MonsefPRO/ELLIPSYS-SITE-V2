import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, Info, ShieldCheck } from "lucide-react";
import DATES from "@/lib/sitemap-dates.json";

/**
 * Page publique : cadre réglementaire d'un démoussage de toiture par drone.
 * Règles de rédaction : sources officielles citées en clair, formulations
 * prudentes (déclaration préfectorale « selon la zone »), et aucune affirmation
 * selon laquelle un texte autoriserait expressément la pulvérisation par drone.
 * Gabarit visuel repris de /tarifs.
 */
const BASE = "https://ellipsys-solutions.com";
const PATH = "/reglementation-demoussage-drone";
const URL = `${BASE}${PATH}`;
const TITRE = "Démoussage par drone : la réglementation";
const H1 = "Démoussage de toiture par drone : ce que dit la réglementation";
const DESCRIPTION =
  "Démoussage par drone : vol en catégorie spécifique (STS-01), démarches en zone peuplée, produit biocide, Certibiocide, responsabilité, documents à demander.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    locale: "fr_FR",
    siteName: "Ellipsys Solutions",
    title: TITRE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: "/images/drone-toiture-intervention.png", alt: "Drone de démoussage au-dessus d'une toiture" }],
  },
};

const devisUrl = "/devis?from=reglementation-demoussage";

const essentiel = [
  "Le vol se fait en catégorie « spécifique » du règlement européen (UE) 2019/947, en pratique sous le scénario standard STS-01 avec un drone de classe C5.",
  "Les scénarios nationaux S-1, S-2 et S-3 ont pris fin le 1er janvier 2026. Un opérateur qui s'y réfère encore n'est plus à jour.",
  "Selon la zone, une déclaration préalable en préfecture peut être nécessaire. C'est au prestataire de s'en charger.",
  "Le produit anti-mousse est un biocide (règlement (UE) 528/2012). Il s'applique conformément à son autorisation et à son étiquette.",
  "Le Certibiocide est le certificat des personnes qui appliquent le produit. Ce n'est pas une homologation du produit.",
];

const documents = [
  "Le numéro d'exploitant UAS enregistré auprès de la DGAC",
  "Le récépissé de déclaration STS-01 (ou l'autorisation d'exploitation si le vol sort du scénario standard)",
  "Le certificat de télépilote correspondant au scénario",
  "L'attestation d'assurance responsabilité civile couvrant l'activité drone",
  "Le certificat Certibiocide des personnes qui appliquent le produit",
  "Le nom du produit, son numéro d'autorisation, son étiquette et sa fiche de données de sécurité",
  "Selon la zone, la confirmation que la déclaration en préfecture a été faite",
];

const sources = [
  { label: "Règlement d'exécution (UE) 2019/947, règles et procédures d'exploitation des drones", url: "https://eur-lex.europa.eu/eli/reg_impl/2019/947/oj" },
  { label: "Règlement délégué (UE) 2019/945, classes de drones (dont C5 et C6)", url: "https://eur-lex.europa.eu/eli/reg_del/2019/945/oj" },
  { label: "Ministère de la Transition écologique : exploitation de drones en catégorie spécifique", url: "https://www.ecologie.gouv.fr/exploitation-drones-en-categorie-specifique" },
  { label: "Règlement (UE) 528/2012 relatif aux produits biocides", url: "https://eur-lex.europa.eu/eli/reg/2012/528/oj" },
  { label: "Ministère de la Transition écologique : produits biocides", url: "https://www.ecologie.gouv.fr/politiques-publiques/produits-biocides" },
  { label: "Portail officiel Certibiocide", url: "https://certibiocide.din.developpement-durable.gouv.fr/" },
  { label: "Code des transports, article L6131-2 (Légifrance)", url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000023086525" },
  { label: "cartes.gouv.fr (ancien Géoportail) : cartes des restrictions de vol pour drones", url: "https://cartes.gouv.fr/explorer-les-cartes/" },
];

const faqs = [
  {
    q: "Un démoussage par drone est-il légal ?",
    r: "Oui, dans un cadre précis. Le vol relève de la catégorie spécifique du règlement européen (UE) 2019/947, en pratique du scénario standard STS-01. Le produit est un biocide qui doit être autorisé et appliqué conformément à son étiquette, par des personnes certifiées Certibiocide quand le produit l'exige.",
  },
  {
    q: "Les scénarios S-1, S-2 et S-3 sont-ils encore valables ?",
    r: "Non. Les scénarios nationaux S-1, S-2 et S-3 ont pris fin le 1er janvier 2026. Depuis, un vol professionnel de ce type se fait sous un scénario standard européen (STS-01 ou STS-02) avec un drone de la classe correspondante, ou avec une autorisation de la DGAC.",
  },
  {
    q: "Faut-il prévenir la mairie ou la préfecture ?",
    r: "Selon la zone, une déclaration préalable en préfecture peut être nécessaire, notamment en zone peuplée. Le prestataire s'en charge. Si la rue doit être balisée sur la voie publique, la mairie peut aussi être concernée.",
  },
  {
    q: "Le Certibiocide est-il une homologation du produit ?",
    r: "Non. Le Certibiocide est un certificat individuel délivré aux personnes qui utilisent ou appliquent certains produits biocides à titre professionnel. Depuis le 1er janvier 2026, il est aussi exigé des professionnels qui utilisent des désinfectants et algicides de type TP2 réservés aux professionnels. Le produit, lui, relève d'une autorisation de mise sur le marché.",
  },
  {
    q: "Qui est responsable si le drone cause un dommage ?",
    r: "L'exploitant du drone. Le Code des transports (article L6131-2) le rend responsable de plein droit des dommages causés aux personnes et aux biens au sol. D'où l'importance de demander son attestation d'assurance avant l'intervention.",
  },
];

export default function ReglementationDemoussageDronePage() {
  const dateModifiee = (DATES as Record<string, string>)[PATH];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: H1,
        description: DESCRIPTION,
        url: URL,
        mainEntityOfPage: URL,
        inLanguage: "fr-FR",
        image: `${BASE}/images/drone-toiture-intervention.webp`,
        author: { "@id": `${BASE}/#business` },
        publisher: { "@id": `${BASE}/#business` },
        ...(dateModifiee ? { dateModified: dateModifiee } : {}),
        citation: sources.map((s) => s.url),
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

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#0e2f52] via-[#1e3a5f] to-[#0e2f52] text-white py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block px-4 py-2 rounded-full bg-brand-orange-500/15 border border-brand-orange-500/40 text-brand-orange-300 text-sm font-bold uppercase tracking-wider mb-6">
            Vol · Produit · Responsabilité
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 max-w-4xl">{H1}</h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed">
            Un démoussage par drone réunit deux réglementations : celle du vol, européenne et suivie par la DGAC, et celle des produits biocides. Voici ce qu&apos;elles imposent, et les documents à demander à un prestataire avant de signer.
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

      {/* L'ESSENTIEL */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— L&apos;essentiel —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">5 points à retenir</h2>
          </div>
          <div className="space-y-3">
            {essentiel.map((e) => (
              <div key={e} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-slate-700 leading-relaxed">{e}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1. LE VOL */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— 1. Le vol —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Catégorie spécifique et scénario STS-01</h2>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-slate-600 leading-relaxed">
            <p>
              Le règlement d&apos;exécution (UE) 2019/947 classe les vols de drones en trois catégories : ouverte, spécifique et certifiée. Un drone de démoussage porte un réservoir et vole près des bâtiments. Il relève donc de la <strong>catégorie spécifique</strong>.
            </p>
            <p>
              Dans cette catégorie, le cas courant est le <strong>scénario standard européen STS-01</strong> : vol à vue, au-dessus d&apos;une zone au sol contrôlée, y compris en milieu peuplé. Il suppose un drone de <strong>classe C5</strong>, un télépilote titulaire du certificat correspondant et une déclaration de l&apos;exploitant auprès de la DGAC, sur la plateforme AlphaTango. Un vol qui sort de ce cadre demande une autorisation de la DGAC.
            </p>
            <p>
              Les <strong>scénarios nationaux S-1, S-2 et S-3</strong> ont pris fin le <strong>1er janvier 2026</strong>. Depuis cette date, il n&apos;est plus possible de voler sous ces scénarios.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ZONE PEUPLÉE ET RESTRICTIONS */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— 2. Le lieu —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Zone peuplée, aérodromes, secteurs protégés</h2>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 text-slate-600 leading-relaxed">
            <p>
              <strong>Zone peuplée.</strong> Selon la zone, une déclaration préalable en préfecture peut être nécessaire avant le vol. Le prestataire s&apos;en charge. Prévoyez ce délai dans votre calendrier.
            </p>
            <p>
              <strong>Abords des aérodromes et zones réglementées.</strong> Certaines zones limitent la hauteur de vol, imposent une coordination avec le contrôle aérien, ou interdisent le vol. Le prestataire vérifie ces restrictions avant de confirmer l&apos;intervention.
            </p>
            <p>
              <strong>Zone au sol.</strong> Le scénario STS-01 impose une zone contrôlée au sol, dont les tiers sont tenus à l&apos;écart pendant le vol. Si elle empiète sur la voie publique, une autorisation de la commune peut être demandée.
            </p>
          </div>
        </div>
      </section>

      {/* 3. LE PRODUIT */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— 3. Le produit —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Un biocide, appliqué selon son étiquette</h2>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-slate-600 leading-relaxed">
            <p>
              Un anti-mousse professionnel est un <strong>produit biocide</strong>. Sa mise sur le marché relève du règlement (UE) 528/2012 et suppose une autorisation. Il doit être utilisé <strong>conformément à cette autorisation et à son étiquette</strong> : usages prévus, dose, mode d&apos;application, précautions pour les personnes et l&apos;environnement.
            </p>
            <p>
              C&apos;est donc l&apos;étiquette du produit qui fixe la manière de l&apos;appliquer. Avant l&apos;intervention, demandez le nom du produit et son étiquette, et vérifiez que le mode d&apos;application prévu y correspond.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CERTIBIOCIDE */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— 4. Les applicateurs —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Certibiocide : le certificat des personnes</h2>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 text-slate-600 leading-relaxed">
            <p>
              Le <strong>Certibiocide</strong> est un certificat individuel. Il atteste qu&apos;une personne est formée à l&apos;utilisation de certains produits biocides réservés aux professionnels. Il ne s&apos;applique pas au produit : un produit n&apos;est jamais « homologué Certibiocide ».
            </p>
            <p>
              Depuis le <strong>1er janvier 2026</strong>, le certificat est aussi exigé des professionnels qui utilisent des produits de type <strong>TP2</strong> (désinfectants et algicides) réservés aux professionnels. Chez Ellipsys, les produits sont appliqués par des applicateurs certifiés Certibiocide.
            </p>
          </div>
        </div>
      </section>

      {/* 5. RESPONSABILITÉ */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— 5. La responsabilité —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Qui répond d&apos;un dommage ?</h2>
          </div>
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
            <div className="flex gap-4">
              <Info className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-amber-800 text-sm leading-relaxed">
                L&apos;article L6131-2 du Code des transports rend l&apos;<strong>exploitant d&apos;un aéronef</strong>, drone compris, responsable de plein droit des dommages causés aux personnes et aux biens à la surface. C&apos;est l&apos;exploitant du drone qui répond d&apos;une chute ou d&apos;une projection, pas le propriétaire de la toiture. Vérifiez qu&apos;il est assuré pour cette activité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DOCUMENTS À DEMANDER */}
      <section className="py-20 px-4 bg-[#0e2f52] text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-400 mb-3">— Avant de signer —</p>
            <h2 className="text-3xl md:text-5xl font-black leading-tight">Les documents à demander à un prestataire</h2>
            <p className="text-slate-300 mt-6 max-w-3xl mx-auto">
              Un prestataire sérieux les fournit sans difficulté. Nous les transmettons sur simple demande.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {documents.map((d) => (
              <div key={d} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange-400 shrink-0 mt-0.5" />
                <span className="text-slate-200">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOURCES */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Sources officielles —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Les textes cités</h2>
          </div>
          <ul className="space-y-3">
            {sources.map((s) => (
              <li key={s.url} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-sm">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 hover:text-brand-orange-600 transition-colors">
                  {s.label}
                </a>
                <p className="text-slate-500 mt-1 break-all">{s.url}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-400 italic mt-4">
            Page d&apos;information générale, à jour en décembre 2026. Elle ne remplace pas la lecture des textes ni l&apos;étiquette du produit.
          </p>
        </div>
      </section>

      {/* POUR ALLER PLUS LOIN */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { href: "/prix-demoussage-toiture-drone", title: "Prix d'un démoussage par drone", desc: "Prix constatés sur le marché, budgets indicatifs et TVA." },
              { href: "/prestations/traitement-toiture", title: "Notre méthode de démoussage", desc: "Les étapes, les toitures concernées et les limites du drone." },
              { href: "/nettoyage-facade-drone", title: "Nettoyage de façade par drone", desc: "Enduit, pierre, bardage, vitrage : la même logique, sur les murs." },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-shadow block">
                <h3 className="text-lg font-black text-slate-900 mb-2">{l.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{l.desc}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-brand-orange-600 font-bold text-sm">
                  Lire <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Questions fréquentes —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Réglementation du démoussage par drone</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-slate-200 rounded-2xl p-6 group cursor-pointer">
                <summary className="font-bold text-slate-900 text-lg list-none flex justify-between items-center">
                  <span>{f.q}</span>
                  <span className="text-brand-orange-500 group-open:rotate-45 transition-transform text-2xl font-thin">+</span>
                </summary>
                <p className="mt-4 text-slate-700 leading-relaxed">{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 px-4 bg-gradient-to-br from-brand-orange-500 to-brand-orange-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <ShieldCheck className="w-14 h-14 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-6">Nous gérons les démarches</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Vérification des restrictions, déclarations, balisage, produit et documents : vous recevez un devis clair sous 24 h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={devisUrl} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-brand-orange-600 font-black rounded-2xl text-lg shadow-2xl hover:scale-105 transition-transform">
              Demander mon devis gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:0467209709" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold rounded-2xl text-lg transition-all backdrop-blur-sm">
              <Phone className="w-5 h-5" />
              04 67 20 97 09
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
