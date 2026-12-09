"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Instagram, Facebook, Linkedin, Music2, ExternalLink } from "lucide-react";

export type BlogCard = {
  image: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  href: string;
  badge: string;
};

export function BlogTabs({ articles }: { articles: BlogCard[] }) {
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
                <Image
                  src={article.image}
                  alt=""
                  fill
                  priority={i < 3}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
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
