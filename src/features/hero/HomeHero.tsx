"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Moon, Ship } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";

const HERO_STATS = [
  { icon: Calendar, label: "10 Days" },
  { icon: Moon, label: "9 Nights" },
  { icon: Ship, label: "3 Nights on the Nile" },
] as const;

/**
 * Exact-match Hero to the client's approved Egypt in 10 mockup:
 * - Unobscured golden-sunset Great Pyramids on the left, glowing horizon sun in the center,
 *   and clean midnight-navy sky on the right carrying the right-aligned serif headline & CTA.
 * - Iconic bottom midnight-navy quick-stats bar (10 Days | 9 Nights | 3 Nights on the Nile).
 */
export function HomeHero() {
  return (
    <section
      aria-label="Egypt in 10 Signature Journey"
      className="relative flex min-h-[460px] flex-col justify-between overflow-hidden border-b border-gold/35 bg-[#06142A] text-white sm:min-h-[500px] lg:h-[540px]"
    >
      {/* Full-Bleed Exact-Match Golden Sunset Pyramids Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-poster.webp"
          alt="The Great Pyramids of Giza illuminated in golden-amber sunset light beneath a deep royal navy twilight sky"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-[30%_center] sm:object-center"
        />
        {/* Minimal top gradient only for Navbar clarity — keeps Pyramids & sunset 100% vibrant! */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#06142A]/70 to-transparent" />
        {/* Gentle mobile scrim so text reads cleanly over pyramids on narrow screens */}
        <div className="absolute inset-0 bg-[#06142A]/30 lg:bg-transparent" />
      </div>

      {/* Top Spacer for Fixed SiteHeader */}
      <div className="h-20 shrink-0 lg:h-24" aria-hidden="true" />

      {/* Right-Aligned Headline & Framed CTA (exact mockup placement) */}
      <Container className="relative z-10 my-auto py-6 lg:py-8">
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-xl text-center lg:w-auto lg:min-w-[520px] lg:max-w-2xl lg:text-left">
            <h1 className="font-serif text-5xl font-medium leading-[1.03] tracking-[-0.01em] text-white drop-shadow-[0_3px_18px_rgba(6,20,42,0.55)] sm:text-6xl lg:text-[4.25rem]">
              Egypt.
              <span className="mt-1 block italic font-normal text-[#F9F3E6] sm:whitespace-nowrap">
                Beyond Expectation.
              </span>
            </h1>

            <div
              className="mx-auto my-4 h-px w-full bg-gradient-to-r from-[#E3BE6F]/90 via-[#C8963E]/55 to-transparent lg:mx-0"
              aria-hidden="true"
            />

            <p className="font-serif text-lg italic tracking-wide text-[#F3E6C8] drop-shadow-[0_2px_10px_rgba(6,20,42,0.55)] sm:text-2xl">
              The Signature Journey Through Egypt
            </p>

            <div className="mt-6 flex justify-center lg:justify-start">
              <Link
                href={ROUTES.THE_JOURNEY}
                className="inline-flex items-center justify-center gap-3 rounded-md border border-[#E3BE6F] bg-[#0B2D42]/90 px-9 py-3.5 font-sans text-sm font-medium tracking-wide text-white shadow-[0_10px_28px_-8px_rgba(6,20,42,0.65)] transition-all duration-300 hover:border-[#F6DC93] hover:bg-[#103D58] sm:min-w-[300px]"
              >
                <span>Explore the 10-Day Journey</span>
                <ArrowRight
                  className="h-4 w-4 text-[#E3BE6F]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Floating Quick-Stats directly over the lower edge of the photo (no solid blue bar) */}
      <div className="relative z-10 bg-gradient-to-t from-[#06142A]/65 via-[#06142A]/25 to-transparent pt-6 pb-4 sm:pb-5">
        <Container>
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center divide-x divide-gold-soft/35 border-t border-gold-soft/30 pt-3.5">
            {HERO_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-2.5 px-4 py-0.5 sm:px-9"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#E3BE6F] drop-shadow-[0_1px_6px_rgba(6,20,42,0.65)] sm:h-5 sm:w-5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="font-serif text-base font-normal tracking-wide text-white drop-shadow-[0_1px_8px_rgba(6,20,42,0.7)] sm:text-lg">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
