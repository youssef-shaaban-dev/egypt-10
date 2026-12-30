"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOME_CONTENT } from "@/data/home";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const PHILOSOPHY_PILLARS = [
  { value: "100%", label: "Privately Guided" },
  { value: "5★", label: "Heritage Stays" },
  { value: "1:1", label: "Senior Egyptologist" },
] as const;

/**
 * Quiet-Luxury Editorial Overview with a Layered GSAP Parallax Gallery Diptych:
 * Primary vertical Sphinx/Giza plate paired with a floating overlapping Karnak plate
 * that glides subtly on scroll for effortless architectural depth.
 */
export function EditorialOverview() {
  const { overview } = HOME_CONTENT;
  const sectionRef = useRef<HTMLElement | null>(null);
  const floatPlateRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const floatPlate = floatPlateRef.current;
    if (!section || !floatPlate) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        floatPlate,
        { y: 24 },
        {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="editorial-overview"
      className="relative overflow-hidden border-b border-gold/25 bg-ivory py-14 lg:py-16"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Concise, High-Impact Editorial Narrative (fits in one viewport) */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
                {overview.kicker}
              </span>
            </div>

            <h2 className="font-serif text-3xl font-light leading-[1.08] tracking-[-0.015em] text-nile sm:text-4xl lg:text-[2.85rem]">
              One Remarkable Journey.
              <span className="text-gold-foil-dark mt-1 block italic font-normal pb-1">
                Ten Unforgettable Days.
              </span>
            </h2>

            <p className="mt-5 text-[15px] font-light leading-relaxed text-ink/90 sm:text-base">
              {overview.lead}
            </p>

            {/* Signature Pull Quote */}
            <blockquote className="mt-6 border-l-2 border-gold pl-5">
              <p className="font-serif text-lg font-light italic leading-snug text-nile sm:text-xl">
                “{overview.pullQuote}”
              </p>
              <footer className="mt-2 text-[10px] font-medium uppercase tracking-[0.24em] text-gold-deep">
                — {overview.pullQuoteAttribution}
              </footer>
            </blockquote>

            {/* Subtle Proof Micro-Strip */}
            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-gold/20 py-3.5">
              {PHILOSOPHY_PILLARS.map((item) => (
                <div key={item.label}>
                  <p className="font-serif text-2xl font-light text-nile">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <Button href={ROUTES.OUR_STORY} variant="gold" size="sm" className="w-full sm:w-auto">
                Read Our Story
              </Button>
              <Button href={ROUTES.THE_EXPERIENCE} variant="outline" size="sm" className="w-full sm:w-auto">
                Discover The Experience →
              </Button>
            </div>
          </div>

          {/* RIGHT: Layered Architectural Gallery Diptych (Overlapping on BOTH Mobile & Desktop) */}
          <div className="relative pb-4 lg:col-span-6 lg:pb-0 lg:pl-8">
            {/* Primary Vertical Portrait Plate (Sphinx & Great Pyramid) */}
            <figure className="relative ml-auto w-[88%] max-w-[400px] border border-gold/30 bg-alabaster p-2 shadow-[0_24px_56px_-26px_rgba(6,20,42,0.22)] sm:w-full">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-sand">
                <Image
                  src={overview.images.primary.src}
                  alt={overview.images.primary.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover object-center"
                />
                {/* Delicate architectural inner hairline */}
                <div
                  className="pointer-events-none absolute inset-3 border border-ivory/25"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 text-[11px] font-light text-muted">
                <span className="truncate">{overview.images.primary.caption}</span>
                <span className="shrink-0 text-[9px] font-medium uppercase tracking-[0.22em] text-gold-deep">
                  01 / Giza
                </span>
              </figcaption>
            </figure>

            {/* Floating Overlapping Secondary Plate (Karnak — Parallax on Desktop, Elegant Overlap on Mobile) */}
            <figure
              ref={floatPlateRef}
              className="relative z-10 -mt-14 w-[76%] max-w-[300px] border border-gold/40 bg-ivory p-2 shadow-[0_24px_50px_-20px_rgba(6,20,42,0.3)] sm:-mt-20 sm:max-w-[340px] lg:absolute lg:bottom-8 lg:left-0 lg:mt-0 lg:w-[62%]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                <Image
                  src={overview.images.secondary.src}
                  alt={overview.images.secondary.alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-2 flex items-center justify-between px-1 text-[11px] font-light text-muted">
                <span className="truncate pr-2">
                  {overview.images.secondary.caption}
                </span>
                <span className="shrink-0 text-[9px] font-medium uppercase tracking-[0.22em] text-gold-deep">
                  02 / Luxor
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
