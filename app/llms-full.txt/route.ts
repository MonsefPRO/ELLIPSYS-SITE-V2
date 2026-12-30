import { readFileSync } from "node:fs";
import { join } from "node:path";
import { blogPosts } from "@/lib/blogPosts";
import { VILLES, VILLES_ENRICHIES } from "@/lib/villes";

/**
 * /llms-full.txt : le contenu complet du site en texte brut, pour les moteurs IA
 * (Perplexity, Claude, Copilot…) qui lisent ce fichier au lieu de parcourir les pages.
 * Généré au build depuis les mêmes sources que les pages : rien à tenir à jour à la main.
 */
export const dynamic = "force-static";

const BASE = "https://ellipsys-solutions.com";

function texte(html: string): string {
  return html
    .replace(/<h2[^>]*>/gi, "\n\n## ")
    .replace(/<h3[^>]*>/gi, "\n\n### ")
    .replace(/<\/h[23]>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(p|ul|ol|table|tr)>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href: string, label: string) =>
      `${label} (${href.startsWith("/") ? BASE + href : href})`,
    )
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function GET() {
  const parts: string[] = [];

  // 1. Le résumé existant (fiche entreprise, prestations, références).
  parts.push(readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8").trim());

  // 2. Pages locales.
  parts.push("\n\n# Pages locales\n");
  for (const slug of VILLES_ENRICHIES) {
    const v = VILLES[slug];
    if (!v || slug === "paris") continue;
    const bloc = [
      `## ${v.nom} (${v.departement}, ${v.codeDept}) — ${BASE}/intervention/${v.slug}`,
      v.axe
        ? "Délais : équipe sous 24 h pour le nettoyage de panneaux solaires au robot ; toiture et façade au drone sur date convenue, après déclaration de vol (au moins 10 jours ouvrés en zone habitée)."
        : `Délai d'intervention : ${v.delai}.`,
      ...v.intro,
      v.facteurs.length ? "Facteurs d'encrassement locaux :\n" + v.facteurs.map((f) => `- ${f.titre} : ${f.texte}`).join("\n") : "",
      v.typologies.length ? "Bâtiments et installations traités :\n" + v.typologies.map((t) => `- ${t}`).join("\n") : "",
      v.communes.length ? `Communes desservies : ${v.communes.join(", ")}.` : "",
      v.faq.length ? "Questions fréquentes :\n" + v.faq.map((f) => `Q : ${f.q}\nR : ${f.r}`).join("\n\n") : "",
    ].filter(Boolean);
    parts.push(bloc.join("\n\n"));
  }

  // 3. Articles.
  parts.push("\n\n# Articles\n");
  for (const post of blogPosts) {
    parts.push(
      [
        `## ${post.title}`,
        `URL : ${BASE}/blog/${post.slug}`,
        `Publié le ${post.date}${post.updated ? `, mis à jour le ${post.updated}` : ""}. Auteur : Monsef, Ellipsys Solutions.`,
        post.excerpt,
        texte(post.content),
      ].join("\n\n"),
    );
  }

  return new Response(parts.join("\n\n---\n\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
