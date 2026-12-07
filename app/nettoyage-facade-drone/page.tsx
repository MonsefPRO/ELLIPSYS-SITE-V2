import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, Info, ShieldCheck } from "lucide-react";

/**
 * Page publique, pilier national « nettoyage façade drone » : enduit, pierre,
 * bardage, vitrage. Prix de MARCHÉ uniquement (sources citées), aucun prix
 * Ellipsys. Gabarit visuel repris de /tarifs.
 * Maillage : uniquement vers des pages publiques ou déjà liées depuis le menu
 * public (pas de lien vers les pages cachées).
 */
const URL = "https://ellipsys-solutions.com/nettoyage-facade-drone";
const TITRE = "Nettoyage de façade par drone : méthode et prix";
const DESCRIPTION =
  "Nettoyage de façade et de bardage par drone : enduit, pierre, métal, vitrage. Déroulé, prix constatés sur le marché, comparatif avec nacelle et échafaudage.";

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
    images: [{ url: "/images/apres facade.jpg", alt: "Façade nettoyée par drone" }],
  },
};

const devisUrl = "/devis?from=nettoyage-facade-drone";

const supports = [
  {
    title: "Façades enduites et crépis",
    desc: "Traces noires, algues vertes ou rouges, coulures sous les appuis de fenêtre. Un produit adapté est pulvérisé à basse pression, puis la façade est rincée si le protocole le prévoit.",
  },
  {
    title: "Pierre de taille et pierre calcaire",
    desc: "Pierre tendre et poreuse : jamais de haute pression, qui emporte la surface. Nous procédons par passes progressives, surtout sur les croûtes noires des centres anciens.",
  },
  {
    title: "Bardages métalliques et composites",
    desc: "Usines, entrepôts, plateformes logistiques : grandes hauteurs, quais à laisser libres. Le drone traite sans engin au pied du bâtiment, avec une méthode choisie selon le revêtement.",
  },
  {
    title: "Vitrages en hauteur",
    desc: "Murs-rideaux et façades vitrées de bureaux, sans nacelle ni cordiste, sans fermer la rue. La faisabilité dépend de l'environnement et de la configuration du bâtiment.",
  },
];

const etapes = [
  {
    title: "Étude sur photos ou visite",
    desc: "Support, hauteur, surface, état, environnement (rue, voisinage, secteur protégé). Nous vérifions aussi les restrictions de vol de la zone.",
  },
  {
    title: "Devis et démarches",
    desc: "Prix ferme sous 24 h. Selon la zone, une déclaration préalable en préfecture peut être nécessaire : nous nous en chargeons, comme du balisage sur la voie publique si besoin.",
  },
  {
    title: "Test sur une zone réduite",
    desc: "Sur un support sensible, un essai localisé permet de valider le produit et la pression avant de traiter toute la façade.",
  },
  {
    title: "Intervention par drone",
    desc: "Zone au sol balisée, télépilote certifié, pulvérisation à basse pression du bas vers le haut, puis rinçage selon le protocole. Le plus souvent une à deux journées.",
  },
  {
    title: "Contrôle et rapport",
    desc: "Contrôle visuel de la façade et rapport photo avant/après.",
  },
];

const prixMarche = [
  { label: "Nettoyage de façade, hors échafaudage", prix: "10 à 45 €/m²", sub: "Fourchette générale relevée sur prix-pose.com, selon la technique (haute pression, produit, nébulisation, gommage…)." },
  { label: "Nettoyage de façade selon la technique", prix: "10 à 50 €/m²", sub: "Fourchette relevée sur abctravaux.org, hors échafaudage, de la haute pression à l'hydrogommage." },
  { label: "Échafaudage pour 100 m² de façade", prix: "500 à 1 200 €", sub: "Location et montage, selon abctravaux.org. À ajouter au prix du nettoyage." },
  { label: "Nacelle élévatrice avec opérateur", prix: "250 à 450 €/jour", sub: "Selon abctravaux.org. À ajouter au prix du nettoyage." },
];

const comparatif = [
  { methode: "Drone", personne: "Personne en hauteur", sol: "Zone balisée le temps du vol", delai: "Une à deux journées le plus souvent", vigilance: "Vent, pluie, restrictions de vol, démarches en zone peuplée" },
  { methode: "Nacelle", personne: "Un opérateur en hauteur", sol: "Engin au pied du bâtiment", delai: "Location à la journée", vigilance: "Accès de l'engin, sol porteur, voirie, hauteur atteignable" },
  { methode: "Échafaudage", personne: "Plusieurs opérateurs en hauteur", sol: "Emprise de plusieurs jours à plusieurs semaines", delai: "Montage, intervention, démontage", vigilance: "Autorisation de voirie, gêne du voisinage, coût de l'accès" },
  { methode: "Cordiste", personne: "Un technicien encordé", sol: "Faible", delai: "Selon les ancrages en toiture", vigilance: "Points d'ancrage, travail en hauteur, cadence sur grandes surfaces" },
];

const limites = [
  "Vent fort ou pluie : le vol est reporté, sans frais.",
  "Abords d'aérodromes et zones réglementées : vol limité, soumis à coordination, ou impossible.",
  "Rue étroite très fréquentée : le balisage au sol peut demander une autorisation de la commune.",
  "Dégradations du support (enduit qui se décolle, joints ouverts) : le nettoyage ne les répare pas, il les révèle.",
];

const faqs = [
  {
    q: "Combien coûte un nettoyage de façade par drone ?",
    r: "Nous n'avons pas trouvé de prix publics fiables propres au drone pour une façade. Pour un nettoyage de façade en général, les sites spécialisés relèvent 10 à 45 ou 50 € le m² hors échafaudage, selon la technique. Le drone supprime le coût de l'accès : échafaudage ou nacelle. Le prix exact se fixe sur devis.",
  },
  {
    q: "Le drone nettoie-t-il aussi bien qu'un nettoyage depuis une nacelle ?",
    r: "Sur la plupart des salissures, oui : le produit est le même, seule la façon d'atteindre la façade change. Sur des croûtes très incrustées ou une pierre fragile, nous procédons par passes progressives après un essai localisé.",
  },
  {
    q: "Faut-il une autorisation pour nettoyer une façade par drone ?",
    r: "Le vol se fait dans le cadre européen, en pratique sous le scénario STS-01. Selon la zone, une déclaration préalable en préfecture peut être nécessaire, et un balisage sur la voie publique peut demander l'accord de la commune. Nous nous chargeons de ces démarches.",
  },
  {
    q: "Quels bâtiments sont concernés ?",
    r: "Maisons, copropriétés, bureaux, bâtiments publics, usines et entrepôts. Le drone est surtout intéressant dès que la hauteur, la rue ou l'activité du site rendent l'échafaudage ou la nacelle lourds à installer.",
  },
  {
    q: "Intervenez-vous partout en France ?",
    r: "Notre base est à Montpellier. Nous intervenons en priorité en Occitanie et en Provence, et ailleurs en France sur projet, souvent en regroupant plusieurs bâtiments.",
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

export default function NettoyageFacadeDronePage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#0e2f52] via-[#1e3a5f] to-[#0e2f52] text-white py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block px-4 py-2 rounded-full bg-brand-orange-500/15 border border-brand-orange-500/40 text-brand-orange-300 text-sm font-bold uppercase tracking-wider mb-6">
            Enduit · Pierre · Bardage · Vitrage
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 max-w-4xl">
            Nettoyage de façade et de bardage par drone
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed">
            Le drone nettoie une façade sans échafaudage ni nacelle, et sans personne en hauteur. Le produit et la pression sont choisis selon le support. Le plus souvent, l&apos;intervention dure une à deux journées.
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

      {/* SUPPORTS */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Les supports —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Une méthode par type de façade</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {supports.map((s, i) => (
              <div key={s.title} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-brand-orange-500/10 border border-brand-orange-500/30 flex items-center justify-center font-black text-brand-orange-600">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">{s.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DÉROULÉ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Le déroulé —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Comment se passe un nettoyage par drone</h2>
          </div>
          <div className="space-y-3">
            {etapes.map((e, i) => (
              <div key={e.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-brand-orange-500/10 border border-brand-orange-500/30 flex items-center justify-center font-black text-brand-orange-600">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 mb-1">{e.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIX DE MARCHÉ */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Prix constatés sur le marché —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Combien coûte un nettoyage de façade ?</h2>
            <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto">
              Repères relevés sur des sites spécialisés. Ils montrent surtout le poids de l&apos;accès : échafaudage ou nacelle s&apos;ajoutent au nettoyage, le drone les remplace.
            </p>
          </div>
          <div className="space-y-3 max-w-4xl mx-auto">
            {prixMarche.map((r) => (
              <div key={r.label} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-brand-orange-500/40 transition-colors">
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
                  Ce sont des prix constatés sur le marché, cités avec leur source. Nous n&apos;avons pas trouvé de prix publics fiables propres au nettoyage de façade par drone. Chez Ellipsys, le prix est établi sur devis, gratuit, sous 24 h.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARATIF */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Comparatif —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Drone, nacelle, échafaudage ou cordiste ?</h2>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[760px] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <div className="grid grid-cols-5 bg-[#0e2f52] text-white text-xs font-bold px-4 py-4">
                <div>Méthode</div>
                <div>Qui travaille en hauteur ?</div>
                <div>Emprise au sol</div>
                <div>Mise en place</div>
                <div>Points de vigilance</div>
              </div>
              {comparatif.map((c, i) => (
                <div key={c.methode} className={`grid grid-cols-5 px-4 py-4 items-center gap-2 text-xs border-t border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                  <div className="font-semibold text-slate-900">{c.methode}</div>
                  <div className="text-slate-600">{c.personne}</div>
                  <div className="text-slate-600">{c.sol}</div>
                  <div className="text-slate-600">{c.delai}</div>
                  <div className="text-slate-600">{c.vigilance}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LIMITES + RÉGLEMENTATION */}
      <section className="py-20 px-4 bg-[#0e2f52] text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-400 mb-3">— En toute franchise —</p>
            <h2 className="text-3xl md:text-5xl font-black leading-tight">Les limites du drone</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {limites.map((l) => (
              <div key={l} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-orange-400 shrink-0 mt-0.5" />
                <span className="text-slate-200">{l}</span>
              </div>
            ))}
          </div>
          <p className="text-slate-300 mt-10 text-center">
            Vol, produit, applicateurs, responsabilité : tout est détaillé sur notre page{" "}
            <Link href="/reglementation-demoussage-drone" className="text-brand-orange-400 hover:text-brand-orange-300 font-bold underline underline-offset-4">
              réglementation du traitement par drone
            </Link>
            .
          </p>
        </div>
      </section>

      {/* POUR ALLER PLUS LOIN */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange-500 mb-3">— Pour aller plus loin —</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Nos pages façade</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { href: "/prestations/nettoyage-facade", title: "Façades et bardages", desc: "Notre prestation en détail : supports, méthode, secteurs." },
              { href: "/nettoyage-facade-montpellier", title: "Nettoyage de façade à Montpellier", desc: "Notre offre locale dans l'Hérault, devis sous 24 h." },
              { href: "/prix-demoussage-toiture-drone", title: "Prix du démoussage par drone", desc: "Pour la toiture : prix de marché, budgets et TVA." },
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
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Nettoyage de façade par drone</h2>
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
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-6">Votre façade chiffrée sous 24 h</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Quelques photos, l&apos;adresse et la hauteur approximative suffisent. Devis gratuit et sans engagement.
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
