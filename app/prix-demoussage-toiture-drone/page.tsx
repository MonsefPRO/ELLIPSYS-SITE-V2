import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, Info, ShieldCheck } from "lucide-react";

/**
 * Page publique : prix de MARCHÉ d'un démoussage de toiture par drone.
 * Règle : aucun prix Ellipsys, uniquement des fourchettes constatées sur des
 * sites tiers, citées en clair. Gabarit visuel repris de /tarifs.
 */
const URL = "https://ellipsys-solutions.com/prix-demoussage-toiture-drone";
const TITRE = "Prix d'un démoussage de toiture par drone";
const DESCRIPTION =
  "Démoussage de toiture par drone : prix constatés sur le marché (5 à 15 €/m²), budgets pour 100 à 200 m², comparatif avec l'échafaudage, TVA à 10 %.";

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
    images: [{ url: "/images/drone-toiture-intervention.png", alt: "Démoussage de toiture par drone" }],
  },
};

const devisUrl = "/devis?from=prix-demoussage-drone";

// Fourchettes de marché (€/m²), recoupées sur les sources citées plus bas.
const prixMarche = [
  {
    label: "Démoussage par drone",
    prix: "5 à 15 €/m²",
    sub: "Application d'un produit anti-mousse depuis le sol, sans échafaudage ni personne sur la couverture.",
  },
  {
    label: "Démoussage + hydrofuge par drone",
    prix: "10 à 20 €/m²",
    sub: "Le même démoussage, suivi d'un hydrofuge qui rend la tuile déperlante et espace les entretiens.",
  },
  {
    label: "Démoussage classique avec échafaudage",
    prix: "15 à 40 €/m²",
    sub: "Couvreur sur le toit, échafaudage ou harnais. L'écart vient surtout de l'accès et de la sécurisation.",
  },
];

// Budgets calculés directement sur les fourchettes ci-dessus (surface × €/m²).
const budgets = [
  { surface: "100 m²", drone: "500 à 1 500 €", hydro: "1 000 à 2 000 €", classique: "1 500 à 4 000 €" },
  { surface: "150 m²", drone: "750 à 2 250 €", hydro: "1 500 à 3 000 €", classique: "2 250 à 6 000 €" },
  { surface: "200 m²", drone: "1 000 à 3 000 €", hydro: "2 000 à 4 000 €", classique: "3 000 à 8 000 €" },
];

const facteurs = [
  {
    title: "La surface réelle de couverture",
    desc: "On compte la surface des pans, pas l'emprise au sol de la maison. Une toiture à forte pente ou à plusieurs pans dépasse souvent de beaucoup la surface habitable.",
  },
  {
    title: "L'état de la toiture",
    desc: "Un voile léger d'algues ne demande pas le même travail qu'une couche épaisse de mousses et de lichens installée depuis dix ans.",
  },
  {
    title: "Le type de tuile ou de couverture",
    desc: "Tuile canal, tuile mécanique, ardoise, fibres-ciment : la quantité de produit et la façon de l'appliquer changent avec le support.",
  },
  {
    title: "L'environnement du chantier",
    desc: "Rue passante à baliser, zone peuplée, abords d'un aérodrome, secteur protégé : chaque contrainte ajoute de la préparation et parfois des démarches.",
  },
  {
    title: "L'hydrofuge ou non",
    desc: "L'hydrofuge est une seconde application, avec son propre produit. Il n'est pas toujours utile : une toiture bien ventilée et exposée au sud s'en passe souvent.",
  },
  {
    title: "La distance et le regroupement",
    desc: "Le déplacement pèse moins quand plusieurs chantiers sont regroupés dans le même secteur, le même jour.",
  },
];

const comparatif = [
  {
    methode: "Drone",
    toit: "Personne",
    sol: "Zone balisée le temps du vol",
    delai: "Quelques heures pour une maison",
    vigilance: "Vent, pluie, restrictions de vol, démarches en zone peuplée",
  },
  {
    methode: "Échafaudage",
    toit: "Un ou plusieurs couvreurs",
    sol: "Emprise sur plusieurs jours, parfois sur la voie publique",
    delai: "Montage, intervention, démontage",
    vigilance: "Autorisation de voirie, piétinement des tuiles, coût de l'accès",
  },
  {
    methode: "Nacelle",
    toit: "Personne sur le toit, un opérateur en hauteur",
    sol: "Engin à stationner au pied du bâtiment",
    delai: "Location à la journée",
    vigilance: "Accès de l'engin, sol porteur, portée limitée sur les grands pans",
  },
  {
    methode: "Cordiste",
    toit: "Un technicien encordé sur la couverture",
    sol: "Faible",
    delai: "Variable selon les ancrages disponibles",
    vigilance: "Piétinement des tuiles, points d'ancrage, travail en hauteur",
  },
];

const inclus = [
  "Étude de votre toiture sur photos, gratuite et sans engagement",
  "Vérification des restrictions de vol et démarches administratives",
  "Balisage de la zone au sol pendant l'intervention",
  "Produit biocide autorisé, appliqué par des applicateurs certifiés Certibiocide",
  "Pulvérisation à pression contrôlée, jamais de haute pression",
  "Télépilote certifié et assurance responsabilité civile aéronautique",
  "Report sans frais si la météo ne permet pas de voler",
  "Rapport photo avant/après",
];

const faqs = [
  {
    q: "Quel est le prix d'un démoussage de toiture par drone ?",
    r: "Sur le marché français, on relève en général 5 à 15 € le m² pour un démoussage par drone, et 10 à 20 € le m² avec un hydrofuge. Ce sont des prix constatés sur des sites spécialisés, pas nos tarifs. Le montant réel dépend de la surface, de l'état de la toiture et de l'accès.",
  },
  {
    q: "Le drone est-il moins cher qu'un démoussage avec échafaudage ?",
    r: "Le plus souvent, oui. Les fourchettes relevées pour la méthode classique vont de 15 à 40 € le m², car il faut payer l'accès : échafaudage, sécurisation, temps de montage. Le drone supprime ce poste. Sur une petite toiture facile d'accès, l'écart peut être faible.",
  },
  {
    q: "Quelle TVA s'applique à un démoussage de toiture ?",
    r: "Pour un logement achevé depuis plus de deux ans, les travaux d'entretien bénéficient du taux de 10 % (article 279-0 bis du Code général des impôts). Pour un local professionnel ou un logement de moins de deux ans, le taux normal de 20 % s'applique.",
  },
  {
    q: "Pourquoi Ellipsys n'affiche pas de prix au m² ?",
    r: "Parce que deux toitures de même surface peuvent demander un travail très différent : pente, nombre de pans, état, environnement. Nous préférons un prix ferme établi sur photos plutôt qu'un prix d'appel. Le devis est gratuit et vous parvient sous 24 h.",
  },
  {
    q: "L'hydrofuge est-il obligatoire après un démoussage ?",
    r: "Non. Il ralentit le retour des mousses et espace les entretiens, mais il ne se justifie pas sur toutes les toitures. Il s'applique toujours sur une toiture propre et sèche, jamais sans démoussage préalable.",
  },
];

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.r },
  })),
};

export default function PrixDemoussageDronePage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#0e2f52] via-[#1e3a5f] to-[#0e2f52] text-white py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block px-4 py-2 rounded-full bg-brand-orange-500/15 border border-brand-orange-500/40 text-brand-orange-300 text-sm font-bold uppercase tracking-wider mb-6">
            Prix constatés sur le marché
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 max-w-4xl">
            Prix d&apos;un démoussage de toiture par drone
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed">
            Un démoussage par drone se situe en général entre 5 et 15 € le m² sur le marché français, et entre 10 et 20 € le m² avec un hydrofuge. Ces chiffres sont des prix relevés chez d&apos;autres acteurs, pas nos tarifs. Chez Ellipsys, le prix est fixé sur devis, gratuit, sous 24 h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href={devisUrl}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-black rounded-2xl text-lg shadow-xl hover:scale-105 transition-all"
            >
              Obtenir mon devis gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:0467209709" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl text-lg transition-all backdrop-blur-sm">
              <Phone className="w-5 h-5" />
              04 67 20 97 09
            </a>
          </div>
        </div>
      </section>

      {/* PRIX AU M² CONSTATÉS */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Prix au m² —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Ce que l&apos;on constate sur le marché</h2>
            <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto">
              Fourchettes relevées sur des sites spécialisés en prix de travaux et chez des opérateurs de drone. Elles servent de repère pour lire un devis, pas de grille tarifaire.
            </p>
          </div>

          <div className="space-y-3 max-w-4xl mx-auto">
            {prixMarche.map((r) => (
              <div key={r.label} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-brand-orange-500/40 transition-colors">
                <div className="flex-1">
                  <h3 className="text-lg font-black text-slate-900">{r.label}</h3>
                  <p className="text-sm text-slate-600 mt-1">{r.sub}</p>
                </div>
                <div className="shrink-0 px-4 py-2 bg-white border-2 border-brand-orange-500 rounded-xl">
                  <p className="text-brand-orange-600 font-black text-lg whitespace-nowrap">{r.prix}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mt-8 bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
            <div className="flex gap-4">
              <Info className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-900 mb-2">Ce ne sont pas nos tarifs.</p>
                <p className="text-amber-800 text-sm leading-relaxed">
                  Ces fourchettes sont des prix constatés sur le marché. Elles ne tiennent pas compte de votre toiture. Sources consultées : si-drone.fr, pulverisateur.org, solution-drone-service.fr, habitatpresto.com et prix-pose.com. Selon les sources, les montants sont indiqués TTC ou hors taxes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUDGETS INDICATIFS */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Budgets indicatifs —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Combien pour 100, 150 ou 200 m² ?</h2>
            <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto">
              Calcul simple : surface de toiture multipliée par les fourchettes de marché ci-dessus. Utile pour savoir si un devis est dans la norme.
            </p>
          </div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <div className="min-w-[640px] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <div className="grid grid-cols-4 bg-[#0e2f52] text-white text-xs font-bold px-4 py-4">
                <div>Surface de toiture</div>
                <div>Démoussage par drone</div>
                <div>Drone + hydrofuge</div>
                <div>Méthode classique</div>
              </div>
              {budgets.map((b, i) => (
                <div key={b.surface} className={`grid grid-cols-4 px-4 py-4 items-center gap-2 text-sm border-t border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                  <div className="font-semibold text-slate-900">{b.surface}</div>
                  <div className="text-slate-600">{b.drone}</div>
                  <div className="text-slate-600">{b.hydro}</div>
                  <div className="text-slate-600">{b.classique}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-400 italic mt-3 max-w-5xl mx-auto">
            Calculés sur les fourchettes de marché : 5 à 15 €/m², 10 à 20 €/m² et 15 à 40 €/m². Prix constatés sur le marché, pas nos tarifs.
          </p>
        </div>
      </section>

      {/* FACTEURS DE PRIX */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Ce qui fait le prix —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">6 éléments qui font varier un devis</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {facteurs.map((f, i) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-brand-orange-500/10 border border-brand-orange-500/30 flex items-center justify-center font-black text-brand-orange-600">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">{f.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARATIF DES MÉTHODES */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Comparatif —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Drone, échafaudage, nacelle ou cordiste ?</h2>
            <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto">
              Le produit appliqué peut être le même. Ce qui change, c&apos;est la façon d&apos;accéder au toit, et donc le risque, le délai et une bonne part du prix.
            </p>
          </div>

          <div className="max-w-6xl mx-auto overflow-x-auto">
            <div className="min-w-[760px] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <div className="grid grid-cols-5 bg-[#0e2f52] text-white text-xs font-bold px-4 py-4">
                <div>Méthode</div>
                <div>Qui monte sur le toit ?</div>
                <div>Emprise au sol</div>
                <div>Mise en place</div>
                <div>Points de vigilance</div>
              </div>
              {comparatif.map((c, i) => (
                <div key={c.methode} className={`grid grid-cols-5 px-4 py-4 items-center gap-2 text-xs border-t border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                  <div className="font-semibold text-slate-900">{c.methode}</div>
                  <div className="text-slate-600">{c.toit}</div>
                  <div className="text-slate-600">{c.sol}</div>
                  <div className="text-slate-600">{c.delai}</div>
                  <div className="text-slate-600">{c.vigilance}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-6 max-w-4xl mx-auto text-center">
            Le drone a ses limites : il ne vole pas par vent fort ni sous la pluie, et certaines zones imposent des démarches. Elles sont détaillées sur notre page{" "}
            <Link href="/reglementation-demoussage-drone" className="text-brand-orange-600 hover:text-brand-orange-700 font-bold underline underline-offset-4">
              réglementation du démoussage par drone
            </Link>
            .
          </p>
        </div>
      </section>

      {/* TVA */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— TVA —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">10 % ou 20 % ?</h2>
          </div>
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
            <div className="flex gap-4">
              <Info className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-3">
                <p className="text-amber-800 text-sm leading-relaxed">
                  <strong>Taux réduit de 10 %</strong> : travaux d&apos;entretien sur un logement achevé depuis plus de deux ans, qu&apos;il s&apos;agisse d&apos;une résidence principale ou secondaire (article 279-0 bis du Code général des impôts). Le démoussage et l&apos;hydrofuge d&apos;une toiture de maison entrent dans ce cadre.
                </p>
                <p className="text-amber-800 text-sm leading-relaxed">
                  <strong>Taux normal de 20 %</strong> : locaux professionnels, bâtiments agricoles ou industriels, logements achevés depuis moins de deux ans.
                </p>
                <p className="text-amber-800 text-sm leading-relaxed">
                  Le client confirme que son logement remplit les conditions. Nous vous indiquons la marche à suivre avec le devis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CE QUI EST INCLUS CHEZ ELLIPSYS */}
      <section className="py-20 px-4 bg-[#0e2f52] text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-400 mb-3">— Chez Ellipsys —</p>
            <h2 className="text-3xl md:text-5xl font-black leading-tight">Ce qui est inclus dans nos devis</h2>
            <p className="text-slate-300 mt-6 max-w-3xl mx-auto">
              Pour comparer deux devis, regardez ce qu&apos;ils contiennent, pas seulement le total. Le prix que nous annonçons est le prix facturé.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {inclus.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange-400 shrink-0 mt-0.5" />
                <span className="text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POUR ALLER PLUS LOIN */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Pour aller plus loin —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">À lire avant de signer</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { href: "/prestations/traitement-toiture", title: "Notre méthode de démoussage", desc: "Les étapes d'un démoussage par drone, les toitures concernées et les limites du drone." },
              { href: "/reglementation-demoussage-drone", title: "La réglementation", desc: "Vol de drone, produit biocide, Certibiocide, responsabilité : les documents à demander." },
              { href: "/tarifs", title: "Nos principes de devis", desc: "Comment nous chiffrons une intervention, toutes prestations confondues." },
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
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Questions fréquentes —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Prix du démoussage par drone</h2>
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
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-6">
            Le vrai prix de votre toiture, sous 24 h
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Envoyez quelques photos et l&apos;adresse. Nous revenons vers vous avec un prix ferme, gratuit et sans engagement.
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
