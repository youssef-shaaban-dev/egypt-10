"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, ChevronDown, Moon, Ship } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { SITE_CONFIG } from "@/config/site";
import { HOME_CONTENT } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const STAT_ICONS = [Calendar, Moon, Ship] as const;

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
      // Gentle cinematic breath-in on load (transform only, zero LCP blocking)
      gsap.fromTo(
        bg,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.8,
          ease: "power2.out",
        }
      );

      // Staggered quiet-luxury typography glide
      const items = content.querySelectorAll("[data-hero-reveal]");
      gsap.fromTo(
        items,
        { y: 18, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );

      // Subtle scroll parallax on desktop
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-nile text-ivory"
    >
      {/* Crisp Full-Bleed Pyramids Photography with Subtle Parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-poster.webp"
          alt="The Great Pyramids of Giza illuminated in golden-hour light beneath a deep royal navy sky"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
      </div>

      {/* Restrained directional veil: keeps the Pyramids bright & crystal-clear while ensuring text contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-nile/70 via-nile/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-nile/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-nile/80 via-nile/30 to-transparent"
        aria-hidden="true"
      />

      {/* Top spacer for fixed SiteHeader */}
      <div className="h-20 shrink-0 lg:h-24" aria-hidden="true" />

      {/* Central Editorial Value Proposition */}
      <Container className="relative z-10 my-auto py-8 sm:py-10">
        <div ref={contentRef} className="max-w-3xl">
          <div
            data-hero-reveal
            className="mb-4 flex items-center gap-3 sm:mb-5"
          >
            <span className="h-px w-8 bg-gold sm:w-10" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft sm:text-[11px] sm:tracking-[0.28em]">
              {HOME_CONTENT.hero.kicker}
            </span>
          </div>

          <h1
            data-hero-reveal
            className="font-serif text-4xl font-light leading-[1.04] tracking-[-0.015em] text-ivory drop-shadow-[0_2px_18px_rgba(6,20,42,0.45)] sm:text-6xl lg:text-[5.35rem]"
          >
            {HOME_CONTENT.hero.headlineLine1}
            <span className="block italic text-gold-soft">
              {HOME_CONTENT.hero.headlineLine2}
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-sm font-light leading-relaxed text-ivory/90 drop-shadow-[0_1px_10px_rgba(6,20,42,0.45)] sm:mt-6 sm:text-lg"
          >
            {HOME_CONTENT.hero.subheadline}
          </p>

          <div
            data-hero-reveal
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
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

      {/* Bottom Editorial Strip: Quick-Stats + Giza Coordinates & Scroll Cue */}
      <div className="relative z-10 border-t border-gold/35 bg-nile/75 backdrop-blur-xs">
        <Container className="py-5 lg:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Trip Quick-Stats: 10 Days | 9 Nights | 3 Nights on the Nile */}
            <div className="grid grid-cols-3 divide-x divide-gold/30 sm:gap-4">
              {SITE_CONFIG.quickStats.map((stat, idx) => {
                const Icon = STAT_ICONS[idx] ?? Calendar;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 px-2 first:pl-0 sm:px-6"
                  >
                    <Icon
                      className="hidden h-5 w-5 shrink-0 text-gold-soft sm:block"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-serif text-xl font-light leading-none text-ivory sm:text-2xl">
                        {stat.value}{" "}
                        <span className="text-sm italic text-gold-soft sm:text-base">
                          {stat.unit}
                        </span>
                      </p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-ivory/75 sm:text-[10px]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subtle Giza Coordinates & Scroll Cue */}
            <div className="hidden items-center gap-8 lg:flex">
              <div className="text-right">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft">
                  Giza · Aswan · Luxor
                </p>
                <p className="mt-0.5 font-serif text-xs italic text-ivory/70">
                  29.9792° N, 31.1342° E
                </p>
              </div>
              <a
                href="#editorial-overview"
                aria-label="Scroll to overview"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 text-gold-soft transition-colors hover:border-gold hover:bg-gold hover:text-ivory"
              >
                <ChevronDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
