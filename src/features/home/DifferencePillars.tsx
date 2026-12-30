"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Car, Compass, Ship } from "lucide-react";
import { HOME_CONTENT, type VisualDifferencePillar } from "@/data/home";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PILLAR_ICONS: Record<VisualDifferencePillar["icon"], typeof Car> = {
  transfers: Car,
  sightseeing: Compass,
  nile: Ship,
};

const PILLAR_DESTINATIONS: Record<
  VisualDifferencePillar["icon"],
  { href: string; cta: string }
> = {
  transfers: {
    href: `${ROUTES.TRAVEL_GUIDE}`,
    cta: "Arrival & Logistics Guide",
  },
  sightseeing: {
    href: `${ROUTES.THE_EXPERIENCE}#private-access`,
    cta: "Explore Private Guiding",
  },
  nile: {
    href: `${ROUTES.THE_EXPERIENCE}#nile-vessels`,
    cta: "Discover Nile Sailing",
  },
};

/**
 * Interactive Expanding Editorial Panels ("The Egypt in 10 Difference"):
 * Each panel expands smoothly on hover and links directly to its corresponding deep-dive section.
 */
export function DifferencePillars() {
  const { difference } = HOME_CONTENT;
  const [activeId, setActiveId] = useState<string>(difference.pillars[0].id);

  return (
    <section className="border-b border-gold/25 bg-ivory py-18 lg:py-24">
      <Container>
        <SectionHeading
          kicker={difference.kicker}
          title={difference.title}
          lead={difference.lead}
          align="center"
        />

        {/* Expanding Full-Bleed Luxury Editorial Panels */}
        <div className="mt-12 flex flex-col gap-4 lg:h-[490px] lg:flex-row lg:gap-4">
          {difference.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            const dest = PILLAR_DESTINATIONS[pillar.icon];
            const isActive = pillar.id === activeId;

            return (
              <Link
                key={pillar.id}
                href={dest.href}
                onMouseEnter={() => setActiveId(pillar.id)}
                onFocus={() => setActiveId(pillar.id)}
                className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold lg:min-h-0 ${
                  isActive
                    ? "border-gold lg:flex-[1.85]"
                    : "border-gold/30 lg:flex-[1]"
                }`}
              >
                {/* Full-Bleed Background Photography */}
                <Image
                  src={pillar.image.src}
                  alt={pillar.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className={`object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "scale-105" : "scale-100 brightness-[0.82]"
                  }`}
                />

                {/* Editorial Gradient Veil */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                    isActive
                      ? "bg-gradient-to-t from-[#121110]/92 via-[#121110]/40 to-[#121110]/20"
                      : "bg-gradient-to-t from-[#121110]/90 via-[#121110]/55 to-[#121110]/35"
                  }`}
                  aria-hidden="true"
                />

                {/* Top Row: Index Number & Refined Gold Icon */}
                <div className="relative z-10 flex items-center justify-between p-6 lg:p-7">
                  <span className="font-serif text-3xl font-light italic text-gold-soft">
                    {pillar.index}
                  </span>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center border backdrop-blur-xs transition-colors duration-500 ${
                      isActive
                        ? "border-gold bg-gold text-ivory"
                        : "border-ivory/30 bg-[#121110]/40 text-gold-soft"
                    }`}
                  >
                    <Icon
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Bottom Editorial Content */}
                <div className="relative z-10 p-6 text-ivory lg:p-8">
                  <div
                    className={`mb-3 h-[2px] bg-gold transition-all duration-700 ${
                      isActive ? "w-12" : "w-6 opacity-60"
                    }`}
                    aria-hidden="true"
                  />

                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft">
                    {pillar.subtitle}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-light leading-tight text-ivory sm:text-3xl">
                    {pillar.title}
                  </h3>

                  {/* Smoothly revealed description + direct CTA link */}
                  <div
                    className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "mt-3.5 max-h-48 opacity-100"
                        : "mt-3.5 max-h-48 opacity-90 lg:mt-0 lg:max-h-0 lg:opacity-0"
                    }`}
                  >
                    <p className="max-w-md text-sm font-light leading-relaxed text-ivory/85">
                      {pillar.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-soft transition-colors group-hover:text-ivory">
                      {dest.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
