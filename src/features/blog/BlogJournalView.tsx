"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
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

  return (
    <>
      {/* Category Filter */}
      <div className="mb-12 flex flex-wrap gap-2 border-b border-gold/25 pb-5">
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                active
                  ? "bg-nile text-ivory"
                  : "text-muted hover:text-nile"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Article Grid */}
      <div className="grid gap-10 md:grid-cols-2">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col border border-gold/25 bg-alabaster transition-colors hover:border-gold"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                fill
                sizes="(min-width: 768px) 46vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-8">
              <div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-gold">
                  <span>{article.category}</span>
                  <span className="text-muted">
                    {article.publishedAt} · {article.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-normal leading-snug text-nile">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm font-light leading-relaxed text-muted">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-gold/20 pt-5">
                <span className="text-xs font-light text-muted">
                  By {article.author}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="text-[11px] font-medium uppercase tracking-[0.2em] text-nile transition-colors hover:text-gold cursor-pointer"
                >
                  Read Essay →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Reader Drawer / Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-nile/75 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-gold/35 bg-ivory p-8 sm:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-gold/25 pb-6">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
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
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-gold/35 text-nile hover:bg-nile hover:text-ivory cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative my-8 aspect-[16/9] overflow-hidden border border-gold/25">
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

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gold/25 pt-6">
              <Button href={ROUTES.THE_JOURNEY} variant="outline" size="sm">
                Explore the 10-Day Route
              </Button>
              <Button href={ROUTES.CONTACT} variant="nile" size="sm">
                Plan Your Departure
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
