import type { Metadata } from "next";
import { SURFACE_CENTRALES, SURFACE_CENTRALES_EN } from "@/lib/chiffres";
import Link from "next/link";
import { Building2, Home, Sun, MapPin, Clock, Target, ChevronRight } from "lucide-react";
import { getLang } from "@/lib/getLang";

export const metadata: Metadata = {
  alternates: { canonical: "https://ellipsys-solutions.com/realisations" },
  title: "Nos réalisations par drone : avant / après",
  description: "Découvrez nos derniers chantiers en images. Des résultats concrets avant/après pour résoudre les problématiques d'accès complexes.",
};

// Chantiers réels en données structurées : donne aux moteurs IA des références
// datées et chiffrées, rattachées à l'entreprise par son @id.
const CHANTIERS = [
  { nom: "Démoussage par drone de la toiture d'une longère normande", lieu: "Pullay (27)", date: "2026-12", description: "Toiture de 240 m² en petites tuiles plates d'un particulier, démoussée par drone en une journée, sans monter sur le toit : produit biocide autorisé appliqué par un applicateur certifié Certibiocide." },
  { nom: "Nettoyage de la centrale solaire au sol de Miremont", lieu: "Miremont (31)", date: "2026-10", description: "Centrale photovoltaïque au sol de 60 000 m², nettoyée au robot par deux pilotes." },
  { nom: "Nettoyage de la centrale solaire au sol de Lapeyrouse-Fossat", lieu: "Lapeyrouse-Fossat (31)", date: "2026-09", description: "Centrale photovoltaïque au sol de 30 000 m², nettoyée au robot par deux pilotes." },
  { nom: "Nettoyage de la centrale solaire au sol de Vitry", lieu: "Vitry (71)", description: "Centrale photovoltaïque au sol de 31 000 m², repérage par drone puis nettoyage au robot." },
  { nom: "Nettoyage de la centrale solaire au sol de Montchanin", lieu: "Montchanin (71)", description: "Centrale photovoltaïque au sol de 22 000 m², nettoyée au robot sans détergent." },
  { nom: "Nettoyage des vitrages de façade d'un bâtiment professionnel par drone", lieu: "Montpellier (34)", description: "Vitrages de deux façades d'un bâtiment professionnel nettoyés par drone en 2 jours, sans nacelle." },
  { nom: "Démoussage de toiture en tuiles canal", lieu: "Aimargues (30)", description: "Toiture d'un particulier démoussée en une journée : produit biocide autorisé appliqué à basse pression, qui agit dans le temps." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Réalisations d'Ellipsys Solutions",
  itemListElement: CHANTIERS.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: c.nom,
      description: c.description,
      ...(c.date ? { dateCreated: c.date } : {}),
      locationCreated: { "@type": "Place", name: c.lieu },
      creator: { "@id": "https://ellipsys-solutions.com/#business" },
    },
  })),
};

export default async function RealisationsPage() {
  const lang = await getLang();
  const isEn = lang === "en";

  return (
    <main className="flex flex-col min-h-screen pt-24 pb-12 bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative bg-[#0e2f52] text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-100 bg-cover bg-center" style={{ backgroundImage: `url('/images/accueil.webp')` }} />
        <div className="brand-tint" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange-500/20 border border-brand-orange-500/50 text-brand-orange-400 font-medium text-base mb-6">
              {isEn ? "Portfolio · Before / After · Results" : "Portfolio · Avant / Après · Résultats"}
            </div>
            <h1 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
              {isEn ? "Our Portfolio:" : "Nos Réalisations :"}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange-400 to-amber-400">
                {isEn ? "Results Above All" : "Le Résultat Avant Tout"}
              </span>
            </h1>
            <p className="text-xl text-brand-orange-300 font-semibold mb-4 italic">
              {isEn ? "The proof of our engineering through images." : "La preuve de notre ingénierie par l'image."}
            </p>
            <p className="text-base text-slate-200 leading-relaxed max-w-3xl">
              {isEn
                ? `Ellipsys Solutions, based in Montpellier, has cleaned ${SURFACE_CENTRALES_EN} of documented ground-mounted solar farms: Miremont (Haute-Garonne, 60,000 m², October 2026), Vitry (Saône-et-Loire, 31,000 m²), Lapeyrouse-Fossat (Haute-Garonne, 30,000 m², September 2026) and Montchanin (Saône-et-Loire, 22,000 m²). After a drone survey, our robot with a soft rotary brush, filtered water and no detergent cleans up to 1,200 m² per hour.`
                : `Ellipsys Solutions, basée à Montpellier, a nettoyé ${SURFACE_CENTRALES} de centrales photovoltaïques au sol documentées : Miremont (Haute-Garonne, 60 000 m², octobre 2026), Vitry (Saône-et-Loire, 31 000 m²), Lapeyrouse-Fossat (Haute-Garonne, 30 000 m², septembre 2026) et Montchanin (Saône-et-Loire, 22 000 m²). Après un repérage par drone, notre robot à brosse rotative souple, à l'eau filtrée et sans détergent, traite jusqu'à 1 200 m² par heure.`}
            </p>
          </div>
        </div>
      </section>

      {/* CHIFFRES CLÉS — uniquement des données réelles et vérifiables (issues des
          chantiers ci-dessous et de notre politique RSE), pas de statistique
          de production que nous ne mesurons pas (nous sommes prestataires de
          nettoyage, pas exploitants de centrale). */}
      <section className="py-8 bg-[#0e2f52]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { label: isEn ? SURFACE_CENTRALES_EN : SURFACE_CENTRALES, desc: isEn ? "Solar farms cleaned" : "De centrales photovoltaïques nettoyées" },
              { label: "1 200 m²/h", desc: isEn ? "Robot cleaning capacity" : "De capacité de nettoyage robot" },
              { label: "≈ 90 %", desc: isEn ? "Water saved vs manual method" : "D'eau économisée vs méthode manuelle" },
              { label: "0", desc: isEn ? "Accident since our creation" : "Accident depuis notre création" },
            ].map((e, i) => (
              <div key={i} className="border-r border-white/10 last:border-0 px-4">
                <p className="text-2xl font-black text-brand-orange-400 mb-1">{e.label}</p>
                <p className="text-slate-300 text-xs leading-tight">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* PROJET MIS EN AVANT : CENTRALE SOLAIRE MIREMONT (la plus grande centrale) */}
          <div className="lg:col-span-2 bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 lg:grid lg:grid-cols-2">
            <div className="relative h-56 md:h-72 lg:h-full lg:min-h-[380px]">
              <div className="absolute inset-0 bg-[url('/images/centrale-solaire-miremont.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "AFTER" : "APRÈS"}</span>
              </div>
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <Sun className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl md:text-2xl font-bold text-[#0e2f52]">{isEn ? "Solar Farm Cleaning, Miremont" : "Nettoyage de Centrale Solaire, Miremont"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Miremont (31)</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> 60 000 m²</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> {isEn ? "2 pilots + Robot" : "2 pilotes + Robot"}</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> {isEn ? "October 2026" : "Octobre 2026"}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "A 60,000 m² ground-mounted solar farm near Toulouse: 6 hectares of panels, long rows to clean one after another." : "Une centrale photovoltaïque au sol de 60 000 m² près de Toulouse : 6 hectares de panneaux, de longues rangées à nettoyer les unes après les autres."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? <>Two pilots deployed our <strong>cleaning robot</strong> (soft rotary brushes, no detergent) along every row of the farm. Uniform cleaning, <strong>zero work at height</strong>: the panels are back to a clean, even surface, as the photo above shows.</> : <>Deux pilotes ont déployé notre <strong>robot de nettoyage</strong> (brosses rotatives souples, sans détergent) sur l&apos;ensemble des rangées de la centrale. Nettoyage homogène, <strong>zéro travail en hauteur</strong> : les panneaux retrouvent une surface propre et uniforme, comme le montre la photo ci-dessus.</>}
              </p>
              <Link href="/nettoyage-panneaux-photovoltaiques" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm">
                {isEn ? "Our offer for PV farm operators" : "Notre offre exploitants de centrales PV"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROJET : DEMOUSSAGE TOITURE PULLAY (27), dernier chantier */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="relative h-52 md:h-64">
              <div className="absolute inset-0 bg-[url('/images/demoussage-toiture-pullay-longere-drone.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <span className="inline-block self-start bg-brand-orange-50 text-brand-orange-600 px-3 py-1 rounded-full text-xs font-black tracking-widest mb-4">{isEn ? "LATEST PROJECT" : "DERNIER CHANTIER"}</span>
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl font-bold text-[#0e2f52]">{isEn ? "Drone Roof Moss Treatment, Pullay (Eure)" : "Démoussage de toiture par drone, Pullay (Eure)"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Pullay (27)</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> 240 m²</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> {isEn ? "1 Day" : "1 Journée"}</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> {isEn ? "December 2026" : "Décembre 2026"}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "A half-timbered Normandy longhouse with 240 m² of small flat clay tiles. A steep roof, dormers with delicate curves and tall oaks a few metres away: constant humidity where moss and lichen take hold, and old tiles that must not be weakened by anyone walking on the roof." : "Une longère normande à colombages, couverte de 240 m² de petites tuiles plates en terre cuite. Le toit est à forte pente, avec des lucarnes aux arrondis délicats, et de grands chênes poussent à quelques mètres. L'humidité y est constante, mousses et lichens s'y installent, et les tuiles anciennes ne doivent pas être fragilisées par des pas sur la couverture."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? <>The area was marked off on the ground. The drone, supplied from the ground, sprayed an approved biocide at controlled pressure, applied by a <strong>Certibiocide</strong>-certified applicator. Nobody went on the roof and no tile was moved, <strong>no scaffolding, no work platform</strong>. Moss and lichen then wash away gradually with the rain over several weeks.</> : <>La zone a été balisée au sol. Le drone, alimenté depuis le sol, a pulvérisé à pression contrôlée un produit biocide autorisé, appliqué par un applicateur certifié <strong>Certibiocide</strong>. Personne n&apos;est monté sur le toit et aucune tuile n&apos;a été déplacée, <strong>sans échafaudage ni nacelle</strong>. Mousses et lichens s&apos;éliminent ensuite progressivement avec la pluie, sur plusieurs semaines.</>}
              </p>
              <Link href="/intervention/verneuil-sur-avre" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm mt-4">
                {isEn ? "Roof moss treatment around Verneuil-sur-Avre" : "Démoussage de toiture autour de Verneuil-sur-Avre"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROJECT 0 : CENTRALE SOLAIRE LAPEYROUSE-FOSSAT */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="relative h-52 md:h-64">
              <div className="absolute inset-0 bg-[url('/images/avant-apres-fossat.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "BEFORE" : "AVANT"}</span>
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "AFTER" : "APRÈS"}</span>
              </div>
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sun className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl font-bold text-[#0e2f52]">{isEn ? "Solar Farm Cleaning, Lapeyrouse-Fossat" : "Nettoyage de Centrale Solaire, Lapeyrouse-Fossat"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Lapeyrouse-Fossat (31)</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> 30 000 m²</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> {isEn ? "2 pilots + Robot" : "2 pilotes + Robot"}</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> {isEn ? "September 2026" : "Septembre 2026"}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "A 30,000 m² ground-mounted solar farm, 3 hectares of panels covered by a layer of soiling that reduced their transparency." : "Une centrale photovoltaïque au sol de 30 000 m², soit 3 hectares de panneaux recouverts d'un voile d'encrassement qui réduisait leur transparence."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? "Two pilots cleaned every row of the farm with our robot. The before/after speaks for itself: the modules are back to their original transparency." : "Deux pilotes ont nettoyé l'ensemble des rangées de la centrale avec notre robot. L'avant/après parle de lui-même : les modules retrouvent leur transparence d'origine."}
              </p>
              <Link href="/intervention/toulouse" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm">
                {isEn ? "Our work around Toulouse" : "Nos interventions autour de Toulouse"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROJECT 1 : SCUTUM MONTPELLIER */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="relative h-52 md:h-64">
              <div className="absolute inset-0 bg-[url('/images/SCUTUMFACADE.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "AFTER" : "APRÈS"}</span>
              </div>
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl font-bold text-[#0e2f52]">{isEn ? "Glazing Cleaning, Montpellier" : "Nettoyage de Vitrages, Montpellier"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Montpellier (34)</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> {isEn ? "2 Days" : "2 Jours"}</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> Drone Chronos</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "Complete glazing cleaning of 2 façades of a B2B professional building, without disrupting site activity." : "Nettoyage complet des vitrages de 2 façades d'un bâtiment professionnel B2B, sans perturbation de l'activité du site."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? <>Intervention by <strong>Drone Chronos</strong> across both glazed façades. Impeccable result in 2 days, <strong>no cherry picker</strong>, <strong>no ground footprint</strong>.</> : <>Intervention par <strong>drone Chronos</strong> sur l&apos;ensemble des deux façades vitrées. Résultat impeccable en 2 jours, <strong>aucune nacelle</strong>, <strong>aucune emprise au sol</strong>.</>}
              </p>
              {/* Google review */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-sm text-slate-600 italic leading-relaxed">&ldquo;{isEn ? "Very professional company that handled the drone façade cleaning of one of our buildings. Serious work, efficient and well-organised team." : "Entreprise très professionnelle qui a pris en charge le nettoyage de façade de l'un de nos bâtiments par drone. Travail sérieux, équipe efficace et bien organisée."}&rdquo;</p>
                <p className="text-xs text-slate-400 mt-2 font-semibold">S Scutum · {isEn ? "Google Review · Visited in April" : "Avis Google · Visité en avril"}</p>
              </div>
              <Link href="/prestations/nettoyage-facade" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm mt-4">
                {isEn ? "Discover our façade cleaning expertise" : "Découvrir l'expertise nettoyage de façades"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROJECT 2 : DEMOUSSAGE TOITURE EIMARGUES */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="relative h-52 md:h-64">
              <div className="absolute inset-0 bg-[url('/images/demoussage-toiture-eimargues.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "AFTER" : "APRÈS"}</span>
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "BEFORE" : "AVANT"}</span>
              </div>
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl font-bold text-[#0e2f52]">{isEn ? "Roof Moss Treatment, Aimargues" : "Démoussage de Toiture, Aimargues"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Aimargues (30)</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> {isEn ? "1 Day" : "1 Journée"}</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> {isEn ? "Biocide + Low Pressure" : "Produit biocide + Basse pression"}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "Canal-tiled roof of a private residence, heavily encrusted with mosses and lichens. Full intervention to be completed in a single day." : "Toiture en tuiles canal d'un particulier, fortement encrassée par mousses et lichens. Intervention complète à réaliser en une seule journée."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? <><strong>Low-pressure</strong> application of an approved biocide by a <strong>Certibiocide</strong>-certified applicator. The product works over time: moss and lichen wash away gradually with the rain, and the tiles recover their natural colour, as the before/after photo above shows.</> : <>Application à <strong>basse pression</strong> d&apos;un produit biocide autorisé, par un applicateur certifié <strong>Certibiocide</strong>. Le produit agit dans le temps : mousses et lichens s&apos;éliminent progressivement avec la pluie, et les tuiles retrouvent leur couleur naturelle, comme le montre la photo avant/après ci-dessus.</>}
              </p>
              {/* Google review */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-sm text-slate-600 italic leading-relaxed">&ldquo;{isEn ? "Moss treatment on my roof, it looks brand new!! Highly skilled, competent and pleasant staff." : "Démoussage de ma toiture, elle est comme neuve!! Un personnel de qualité, compétent et agréable."}&rdquo;</p>
                <p className="text-xs text-slate-400 mt-2 font-semibold">Nathalie Gombart · {isEn ? "Google Review · Visited in April" : "Avis Google · Visité en avril"}</p>
              </div>
              <Link href="/prestations/traitement-toiture" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm mt-4">
                {isEn ? "Discover our roof maintenance expertise" : "Découvrir l'expertise entretien de toiture"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROJECT 3 : NETTOYAGE CENTRALE SOLAIRE MONTCHANIN */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="relative h-52 md:h-64">
              <div className="absolute inset-0 bg-[url('/images/robot-vue-aerienne.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="bg-sky-500 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "DRONE VIEW" : "VUE DRONE"}</span>
              </div>
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sun className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl font-bold text-[#0e2f52]">{isEn ? "Solar Farm Cleaning, Montchanin" : "Nettoyage de Centrale Solaire, Montchanin"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Montchanin (71)</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> 22 000 m²</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> {isEn ? "Robot Ellipsys + Filtered Water" : "Robot Ellipsys + Eau Filtrée"}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "A 22,000 m² ground-mounted solar farm soiled by pollen, dust and organic deposits, production losses building up with every sunny day." : "Une centrale photovoltaïque au sol de 22 000 m² encrassée par le pollen, les poussières et les dépôts organiques, des pertes de production qui s'accumulent à chaque journée d'ensoleillement."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? <>Deployment of our <strong>remote-controlled robot</strong> (soft rotary brushes, no detergent) across the arrays. Uniform cleaning, no micro-scratches, zero work at height. The aerial view above shows the scale of the site: panels back to their rated efficiency, with no production downtime.</> : <>Déploiement de notre <strong>robot télécommandé</strong> (brosses rotatives souples, sans détergent) sur les rangées de panneaux. Nettoyage homogène, sans micro-rayures, zéro travail en hauteur. La vue aérienne ci-dessus donne l&apos;échelle du site : des panneaux qui retrouvent leur rendement nominal, sans arrêt de production.</>}
              </p>
              <Link href="/prestations/nettoyage-solaire" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm mt-4">
                {isEn ? "Discover our solar cleaning expertise" : "Découvrir l'expertise nettoyage solaire"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* PROJECT 4 : NETTOYAGE CENTRALE SOLAIRE VITRY */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
            <div className="relative h-52 md:h-64">
              <div className="absolute inset-0 bg-[url('/images/avant-apres-montchanin.webp')] bg-cover bg-center"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "BEFORE" : "AVANT"}</span>
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-md">{isEn ? "AFTER" : "APRÈS"}</span>
              </div>
              <div className="absolute bottom-3 right-3">
                <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm">{isEn ? "Real photo, Ellipsys project" : "Photo réelle, Chantier Ellipsys"}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sun className="w-7 h-7 text-brand-orange-500 shrink-0" />
                <h2 className="text-xl font-bold text-[#0e2f52]">{isEn ? "Solar Farm Cleaning, Vitry" : "Nettoyage de Centrale Solaire, Vitry"}</h2>
              </div>
              <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4 text-slate-400" /> Vitry (71)</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock className="w-4 h-4 text-slate-400" /> 31 000 m²</div>
                <div className="flex items-center gap-2 text-slate-600"><Target className="w-4 h-4 text-slate-400" /> {isEn ? "Drone Survey + Robot" : "Repérage Drone + Robot"}</div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <strong>{isEn ? "The challenge:" : "Le défi :"}</strong> {isEn ? "A 31,000 m² ground-mounted solar farm, over 3 hectares of panels to restore without disrupting production." : "Une centrale photovoltaïque au sol de 31 000 m², plus de 3 hectares de panneaux à restaurer sans perturber la production."}<br /><br />
                <strong>{isEn ? "Our approach:" : "Notre action :"}</strong> {isEn ? <>An <strong>aerial survey</strong> first maps the site: access, row spacing, sensitive areas. Our robot then covers up to <strong>1,200 m² per hour</strong>, the equivalent of 2 MWc cleaned in a single day. The before/after above speaks for itself.</> : <>Un <strong>repérage aérien</strong> cartographie d&apos;abord le site : accès, espacement des rangées, zones sensibles. Notre robot couvre ensuite jusqu&apos;à <strong>1 200 m² par heure</strong>, l&apos;équivalent de 2 MWc nettoyés en une seule journée. L&apos;avant/après ci-dessus parle de lui-même.</>}
              </p>
              <Link href="/nettoyage-panneaux-photovoltaiques" className="inline-flex items-center gap-2 font-bold text-brand-orange-500 hover:gap-4 transition-all text-sm mt-4">
                {isEn ? "Our offer for PV farm operators" : "Notre offre exploitants de centrales PV"} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          </div>
        </div>
      </section>
    </main>
  );
}
