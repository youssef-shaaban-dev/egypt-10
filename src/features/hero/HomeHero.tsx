"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { SITE_CONFIG } from "@/config/site";
import { HOME_CONTENT } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

/**
 * Centered Quiet-Luxury Hero (Aman / Belmond editorial restraint):
 * - Warm obsidian cinematic scrim ensures effortless legibility on both desktop & mobile
 *   without obscuring the golden Pyramids of Giza.
 * - Balanced centered composition + refined floating stats strip that never cramps on mobile.
 */
export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.08 },
        {
          scale: 1,
          duration: 2,
          ease: "power2.out",
        }
      );

      const items = content.querySelectorAll("[data-hero-reveal]");
      gsap.fromTo(
        items,
        { y: 18, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );

      if (window.innerWidth >= 768) {
        gsap.to(bg, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Egypt in 10 Signature Journey"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#121110] text-ivory"
    >
      {/* Full-Bleed Crisp Pyramids Photography */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-poster.webp"
          alt="The Great Pyramids of Giza illuminated in golden-hour light"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-[58%_center] sm:object-center"
        />
      </div>

      {/* Warm Obsidian Editorial Scrim — crisp contrast on every screen without blue haze */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121110]/75 via-[#121110]/38 to-[#121110]/88"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,17,16,0.42)_0%,rgba(18,17,16,0.12)_55%,rgba(18,17,16,0.55)_100%)]"
        aria-hidden="true"
      />

      {/* Top spacer for fixed SiteHeader */}
      <div className="h-20 shrink-0 lg:h-24" aria-hidden="true" />

      {/* Centered Royal Editorial Value Proposition */}
      <Container className="relative z-10 my-auto py-8 sm:py-12">
        <div
          ref={contentRef}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <div
            data-hero-reveal
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span className="h-px w-7 bg-gold sm:w-10" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-soft sm:text-[11px] sm:tracking-[0.3em]">
              {HOME_CONTENT.hero.kicker}
            </span>
            <span className="h-px w-7 bg-gold sm:w-10" aria-hidden="true" />
          </div>

          <h1
            data-hero-reveal
            className="font-serif text-[2.85rem] font-light leading-[1.03] tracking-[-0.015em] text-ivory sm:text-6xl lg:text-[5.5rem]"
          >
            {HOME_CONTENT.hero.headlineLine1}{" "}
            <span className="block italic text-gold-soft">
              {HOME_CONTENT.hero.headlineLine2}
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-sm font-light leading-relaxed text-ivory/85 sm:mt-6 sm:text-base lg:text-[17px]"
          >
            {HOME_CONTENT.hero.subheadline}
          </p>

          <div
            data-hero-reveal
            className="mt-8 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4"
          >
            <Button
              href={ROUTES.THE_JOURNEY}
              variant="gold"
              size="lg"
              className="w-full sm:w-auto"
            >
              {HOME_CONTENT.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={ROUTES.CONTACT}
              variant="outline-light"
              size="lg"
              className="w-full sm:w-auto"
            >
              {HOME_CONTENT.hero.secondaryCta}
            </Button>
          </div>
        </div>
      </Container>

      {/* Bottom Floating Architectural Stats Strip (Clean on both Mobile & Desktop) */}
      <div className="relative z-10 pb-6 sm:pb-8">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 border-t border-gold/30 pt-5 sm:flex-row sm:pt-6">
            <div className="grid w-full grid-cols-3 divide-x divide-gold/25 text-center sm:w-auto sm:flex-1 sm:text-left">
              {SITE_CONFIG.quickStats.map((stat) => (
                <div key={stat.label} className="px-2 sm:px-6 sm:first:pl-0">
                  <p className="font-serif text-xl font-light leading-none text-ivory sm:text-2xl lg:text-[1.7rem]">
                    {stat.value}{" "}
                    <span className="text-sm italic text-gold-soft sm:text-base">
                      {stat.unit}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[9px] uppercase tracking-[0.14em] text-ivory/70 sm:text-[10px] sm:tracking-[0.2em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#editorial-overview"
              aria-label="Scroll to overview"
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 text-gold-soft transition-colors hover:border-gold hover:bg-gold hover:text-ivory sm:inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}
