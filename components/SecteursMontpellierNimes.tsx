import Link from "next/link";
import { MapPin } from "lucide-react";
import { SECTEURS_MONTPELLIER_NIMES } from "@/lib/secteursMontpellierNimes";

const METIERS = [
  { nom: "Démoussage de toiture", montpellier: "/demoussage-toiture-montpellier", nimes: "/demoussage-toiture-nimes" },
  { nom: "Hydrofuge de toiture", montpellier: "/hydrofuge-toiture-montpellier", nimes: "/hydrofuge-toiture-nimes" },
  { nom: "Nettoyage de façade", montpellier: "/nettoyage-facade-montpellier", nimes: "/nettoyage-facade-nimes" },
];

/** Toiture et façade de Montpellier à Nîmes : les 3 métiers, puis chaque secteur et ses villages. */
export function SecteursMontpellierNimes({ titre }: { titre: string }) {
  const lien = "font-bold text-brand-orange-600 hover:text-brand-orange-700 underline underline-offset-4";
  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">{titre}</h2>
          <p className="text-slate-600 leading-relaxed">
            Mousse sur les tuiles, toiture poreuse, façade ternie : notre équipe part du 159 rue de Thor à
            Montpellier et couvre tous les villages jusqu&apos;à Nîmes. Devis gratuit sous 24 h.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {METIERS.map((m) => (
            <div key={m.nom} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-black text-slate-900 mb-3">{m.nom}</h3>
              <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link href={m.montpellier} className={lien}>à Montpellier</Link>
                <Link href={m.nimes} className={lien}>à Nîmes</Link>
              </p>
            </div>
          ))}
        </div>
        <dl className="grid md:grid-cols-2 gap-x-10">
          {SECTEURS_MONTPELLIER_NIMES.map((s) => (
            <div key={s.slug} className="border-t border-slate-200 py-5">
              <dt>
                <Link href={`/intervention/${s.slug}`} className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-brand-orange-600">
                  <MapPin className="w-4 h-4 text-brand-orange-500" aria-hidden /> {s.nom}
                </Link>
              </dt>
              <dd className="text-sm text-slate-600 leading-relaxed mt-1">{s.communes.length > 0 ? s.communes.join(", ") : s.slug === "montpellier" ? "Tous les quartiers, de l'Écusson à Port Marianne" : "Toute la commune"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
