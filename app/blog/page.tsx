import type { Metadata } from "next";
import { BlogTabs, type BlogCard } from "@/components/BlogTabs";
import { blogPosts } from "@/lib/blogPosts";
import { getLang } from "@/lib/getLang";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "https://ellipsys-solutions.com/blog" },
  title: "Blog drone et maintenance : conseils pratiques",
  description: "Articles experts : nettoyage par drone, entretien des panneaux solaires, thermographie, réglementation DGAC/EASA et destruction de nids de frelons.",
};

const MOIS: Record<string, number> = {
  janvier: 0, février: 1, fevrier: 1, mars: 2, avril: 3, mai: 4, juin: 5,
  juillet: 6, août: 7, aout: 7, septembre: 8, octobre: 9, novembre: 10, décembre: 11, decembre: 11,
};

function dateFr(str: string): number {
  const m = str.trim().toLowerCase().match(/(\d{1,2})\s+([a-zéû]+)\s+(\d{4})/);
  return m && MOIS[m[2]] !== undefined ? new Date(Number(m[3]), MOIS[m[2]], Number(m[1])).getTime() : 0;
}

// Tous les articles de lib/blogPosts.ts, du plus récent au plus ancien : un nouvel
// article apparaît sur /blog sans retoucher la liste à la main.
const articles: BlogCard[] = blogPosts
  .map((post, i) => ({ post, i }))
  .sort((a, b) => dateFr(b.post.date) - dateFr(a.post.date) || a.i - b.i)
  .map(({ post }) => ({
    image: post.image,
    category: post.category,
    date: post.date,
    readTime: post.readTime,
    title: post.title,
    excerpt: post.excerpt,
    href: `/blog/${post.slug}`,
    badge: post.badge,
  }));

export default async function BlogPage() {
  const lang = await getLang();
  const isEn = lang === "en";

  return (
    <main className="flex flex-col min-h-screen pt-24 pb-12 bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": "https://ellipsys-solutions.com/blog#blog",
            url: "https://ellipsys-solutions.com/blog",
            name: "Blog Ellipsys Solutions",
            publisher: { "@id": "https://ellipsys-solutions.com/#business" },
            inLanguage: "fr-FR",
            blogPost: articles.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              url: `https://ellipsys-solutions.com${a.href}`,
            })),
          }),
        }}
      />

      {/* BANNIERE */}
      <section className="relative bg-[#0e2f52] text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-100 bg-cover bg-center" style={{ backgroundImage: `url('/images/bannerblog.webp')` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange-500/20 border border-brand-orange-500/50 text-brand-orange-400 font-medium text-base mb-6">
              {isEn ? "Blog · Social Media · Innovations" : "Blog · Réseaux Sociaux · Innovations"}
            </div>
            <h1 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
              {isEn ? "News & Content" : "Actualités & Contenus"}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange-400 to-amber-400">
                Ellipsys
              </span>
            </h1>
            <p className="text-xl text-brand-orange-300 font-semibold mb-4 italic">
              {isEn
                ? "Expert insights, technical innovations and our latest social media posts."
                : "Conseils d'experts, innovations techniques et nos derniers posts sur les réseaux."}
            </p>
          </div>
        </div>
      </section>

      {/* CONTENU AVEC ONGLETS */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <BlogTabs articles={articles} />
        </div>
      </section>

    </main>
  );
}
