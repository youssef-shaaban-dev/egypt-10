"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import type { BlogArticle } from "@/types/cms";
import { ROUTES } from "@/config/routes";
import { Button } from "@/components/ui/Button";

type CategoryFilter = "All" | BlogArticle["category"];

interface BlogJournalViewProps {
  articles: readonly BlogArticle[];
}

export function BlogJournalView({ articles }: BlogJournalViewProps) {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  );

  const categories: CategoryFilter[] = [
    "All",
    "Architecture",
    "The Nile",
    "Field Notes",
    "Culinary",
  ];

  const filtered =
    category === "All"
      ? articles
      : articles.filter((a) => a.category === category);

  const leadArticle = filtered[0] ?? null;
  const remainingArticles = filtered.slice(1);

  return (
    <>
      {/* Category Filter */}
      <div className="mb-10 flex gap-2 overflow-x-auto border-b border-gold/25 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                active
                  ? "bg-gold-foil text-ivory"
                  : "text-muted hover:text-nile"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Lead Essay (Full-Width Magazine Spread) */}
      {leadArticle && (
        <article className="group mb-12 grid overflow-hidden border border-gold/35 bg-alabaster shadow-[0_22px_54px_-28px_rgba(6,20,42,0.22)] lg:grid-cols-12">
          <div className="relative min-h-[300px] overflow-hidden bg-sand lg:col-span-7 lg:min-h-[420px]">
            <Image
              src={leadArticle.image.src}
              alt={leadArticle.image.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute top-4 left-4 bg-[#121110]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft backdrop-blur-xs">
              Featured Essay
            </span>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                {leadArticle.category} · {leadArticle.readTime}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light leading-snug text-nile sm:text-4xl">
                {leadArticle.title}
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-muted sm:text-[15px]">
                {leadArticle.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-gold/25 pt-5">
              <div>
                <p className="text-xs font-medium text-nile">
                  {leadArticle.author}
                </p>
                <p className="text-[11px] font-light text-muted">
                  {leadArticle.publishedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(leadArticle)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-nile cursor-pointer"
              >
                Read Essay
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      )}

      {/* Remaining Editorial Grid */}
      {remainingArticles.length > 0 && (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {remainingArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col border border-gold/30 bg-alabaster transition-colors hover:border-gold"
            >
              <div className="p-2 pb-0">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold">
                    <span>{article.category}</span>
                    <span className="text-muted">{article.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-normal leading-snug text-nile">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4">
                  <span className="text-xs font-light text-muted">
                    By {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-nile transition-colors hover:text-gold cursor-pointer"
                  >
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Editorial Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/80 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-gold/40 bg-ivory p-7 sm:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-gold/25 pb-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                  {selectedArticle.category} · {selectedArticle.readTime}
                </p>
                <h2
                  id="article-modal-title"
                  className="mt-2 font-serif text-3xl font-light text-nile sm:text-4xl"
                >
                  {selectedArticle.title}
                </h2>
                <p className="mt-2 text-xs font-light text-muted">
                  By {selectedArticle.author} · {selectedArticle.publishedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close essay"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-nile transition-colors hover:bg-gold hover:text-ivory cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative my-7 aspect-[16/9] overflow-hidden border border-gold/30">
              <Image
                src={selectedArticle.image.src}
                alt={selectedArticle.image.alt}
                fill
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-5 text-[15px] font-light leading-relaxed text-ink/90">
              {selectedArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gold/25 pt-6 sm:flex-row">
              <Button
                href={ROUTES.THE_JOURNEY}
                variant="outline"
                size="sm"
                className="w-full sm:w-auto"
              >
                Explore the 10-Day Route
              </Button>
              <Button
                href={ROUTES.CONTACT}
                variant="gold"
                size="sm"
                className="w-full sm:w-auto"
              >
                Plan Your Departure
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
