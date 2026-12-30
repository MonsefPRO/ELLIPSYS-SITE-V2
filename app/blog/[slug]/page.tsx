import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ChevronRight, Phone } from "lucide-react";
import { blogPosts, getBlogPost, type BlogPost } from "@/lib/blogPosts";

const BASE = "https://ellipsys-solutions.com";

// Convertit une date FR ("12 Septembre 2026") en ISO (YYYY-MM-DD) pour le schema.
// Retourne undefined si le format n'est pas reconnu (on omet alors la propriété).
const MOIS_FR: Record<string, number> = {
  janvier: 1, fevrier: 2, février: 2, mars: 3, avril: 4, mai: 5, juin: 6,
  juillet: 7, aout: 8, août: 8, septembre: 9, octobre: 10, novembre: 11,
  decembre: 12, décembre: 12,
};
function frDateToIso(str: string): string | undefined {
  const m = str.trim().toLowerCase().match(/(\d{1,2})\s+([a-zéûà]+)\s+(\d{4})/);
  if (!m) return undefined;
  const mois = MOIS_FR[m[2]];
  if (!mois) return undefined;
  return `${m[3]}-${String(mois).padStart(2, "0")}-${String(Number(m[1])).padStart(2, "0")}`;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

function htmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

// Lit les paires <h3> question / <p> réponse de la section « Questions fréquentes »
// d'un article, pour les exposer en FAQPage (format repris par Google et les IA).
function extractFaq(content: string): { q: string; r: string }[] {
  const start = content.search(/<h2>\s*Questions fr[ée]quentes/i);
  if (start < 0) return [];
  const rest = content.slice(start + 4);
  const nextH2 = rest.search(/<h2/);
  const section = nextH2 >= 0 ? rest.slice(0, nextH2) : rest;
  return section
    .split(/<h3>/)
    .slice(1)
    .map((block) => {
      const [q, after = ""] = block.split(/<\/h3>/);
      return { q: htmlToText(q), r: htmlToText(after) };
    })
    .filter((f) => f.q && f.r);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `${BASE}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${BASE}/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  // Articles liés : sélection manuelle (post.related) d'abord, puis même thème,
  // puis les plus récents. Dédoublonné, 3 articles.
  const autres = blogPosts.filter((p) => p.slug !== slug);
  const choisis = (post.related ?? [])
    .map((s) => autres.find((p) => p.slug === s))
    .filter((p): p is BlogPost => Boolean(p));
  const related = [
    ...choisis,
    ...autres.filter((p) => p.category === post.category),
    ...autres.filter((p) => p.category !== post.category),
  ]
    .filter((p, i, arr) => arr.findIndex((q) => q.slug === p.slug) === i)
    .slice(0, 3);

  const datePublished = frDateToIso(post.date);
  const dateModified = frDateToIso(post.contenuModifie ?? post.updated ?? post.date) ?? datePublished;
  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${BASE}${post.image}`,
    ...(datePublished && { datePublished, dateModified: dateModified ?? datePublished }),
    // Auteur rattaché à l'entité du layout par son @id : Google relie les articles à la marque.
    author: { "@type": "Person", name: "Monsef", worksFor: { "@id": `${BASE}/#business` } },
    publisher: {
      "@type": "Organization",
      "@id": `${BASE}/#business`,
      name: "Ellipsys Solutions",
      logo: { "@type": "ImageObject", url: `${BASE}/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}/blog/${post.slug}` },
  };

  const faq = extractFaq(post.content);
  const jsonLdFaq = faq.length > 0 && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.r },
    })),
  };

  return (
    <main className="flex flex-col min-h-screen pt-24 bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      {jsonLdFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      )}

      {/* ── HERO ── */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image src={post.image} alt={post.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e2f52]/60 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-end container mx-auto px-4 max-w-4xl pb-10">
          <div className={`inline-flex self-start px-3 py-1 rounded-full text-xs font-bold mb-4 ${post.badge}`}>
            {post.category}
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-white leading-tight max-w-3xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-4 text-sm text-slate-300">
            <span>Par Monsef, Ellipsys Solutions</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
            {post.updated && <span>Mis à jour le {post.updated.toLowerCase()}</span>}
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime} de lecture</span>
          </div>
        </div>
      </section>

      {/* ── CORPS ── */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-[1fr_340px] gap-12 items-start">

            {/* Article */}
            <article className="min-w-0">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-orange-500 transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" /> Retour au blog
              </Link>

              {/* Excerpt mis en avant */}
              <div className="bg-brand-orange-50 border-l-4 border-brand-orange-400 rounded-r-xl p-5 mb-10 text-slate-700 text-base leading-relaxed italic">
                {post.excerpt}
              </div>

              {/* Contenu HTML */}
              <div
                className="prose prose-slate prose-lg max-w-none
                  prose-headings:font-black prose-headings:text-[#0e2f52]
                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                  prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-3
                  prose-p:leading-relaxed prose-p:text-slate-600
                  prose-li:text-slate-600 prose-li:leading-relaxed
                  prose-strong:text-slate-800
                  prose-a:text-brand-orange-500 prose-a:no-underline hover:prose-a:underline
                  prose-ul:my-4 prose-ol:my-4"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* CTA inline */}
              <div className="mt-12 p-8 bg-[#0e2f52] rounded-3xl text-white">
                <h3 className="text-xl font-black mb-2">Vous avez un projet similaire ?</h3>
                <p className="text-slate-300 text-sm mb-6">Nos experts répondent sous 24h avec un devis détaillé et sans engagement.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/devis" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-orange-500 hover:bg-brand-orange-400 rounded-xl font-bold text-sm transition-colors">
                    Demander un devis gratuit <ChevronRight className="w-4 h-4" />
                  </Link>
                  <a href="tel:0467209709" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-bold text-sm transition-colors">
                    <Phone className="w-4 h-4" /> 04 67 20 97 09
                  </a>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28">

              {/* À propos */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">À propos d'Ellipsys</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Spécialiste de la maintenance extérieure par drone et robotique en France. Nettoyage de panneaux solaires, toitures, façades, thermographie et destruction de nuisibles.
                </p>
                <Link href="/expertise" className="inline-flex items-center gap-1 text-sm font-bold text-brand-orange-500 mt-4 hover:gap-2 transition-all">
                  Notre flotte <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Nos prestations */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Nos prestations</p>
                <ul className="space-y-2">
                  {[
                    { label: "Nettoyage solaire", href: "/prestations/nettoyage-solaire" },
                    { label: "Traitement toiture", href: "/prestations/traitement-toiture" },
                    { label: "Nettoyage façades", href: "/prestations/nettoyage-facade" },
                    { label: "Thermographie", href: "/prestations/thermographie" },
                    { label: "Urgence nuisibles", href: "/prestations/nuisibles" },
                    { label: "Prises de vues", href: "/prestations/prises-de-vues" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex items-center gap-2 text-sm text-slate-600 hover:text-brand-orange-500 transition-colors">
                        <ChevronRight className="w-3 h-3 text-brand-orange-400 shrink-0" /> {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact rapide */}
              <div className="bg-brand-orange-500 rounded-2xl p-6 text-white">
                <p className="font-black text-lg mb-1">Devis gratuit</p>
                <p className="text-orange-100 text-sm mb-4">Réponse garantie sous 24h</p>
                <a href="tel:0467209709" className="flex items-center gap-2 font-bold text-lg">
                  <Phone className="w-5 h-5" /> 04 67 20 97 09
                </a>
              </div>
            </aside>
          </div>

          {/* Articles liés */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-xl font-black text-[#0e2f52] mb-8">Articles liés</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all group flex flex-col">
                  <div className="h-44 relative overflow-hidden">
                    <Image src={r.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className={`absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs font-bold ${r.badge}`}>{r.category}</span>
                  </div>
                  <div className="p-5 flex-grow flex flex-col">
                    <h3 className="text-sm font-bold text-slate-900 mb-2 line-clamp-3 group-hover:text-brand-orange-500 transition-colors leading-snug flex-grow">
                      {r.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-brand-orange-500 font-bold mt-3">
                      Lire <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
