"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SIGNATURE_ITINERARY } from "@/data/itinerary";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface JourneyTimelineProps {
  onSelectDay?: (dayId: string) => void;
}

/**
 * Horizontal editorial card track (Day 01 to Day 10) with refined 3D elevation & depth on hover.
 */
export function JourneyTimeline({ onSelectDay }: JourneyTimelineProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = direction === "next" ? 360 : -360;
    el.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section
      aria-label="10-Day Visual Journey Timeline"
      className="border-b border-gold/25 bg-sand/55 py-16 lg:py-22"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            kicker="The 10-Day Arc"
            title="From Giza’s Pyramids to Ancient Thebes"
            lead="Follow the timeless arc of Egypt—Cairo, Giza, Saqqara, Aswan, Abu Simbel, three nights on the Nile, Kom Ombo, Edfu, and Luxor."
          />

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Scroll timeline left"
              className="inline-flex h-11 w-11 items-center justify-center border border-nile/25 bg-ivory text-nile transition-colors hover:border-nile hover:bg-nile hover:text-ivory cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Scroll timeline right"
              className="inline-flex h-11 w-11 items-center justify-center border border-nile/25 bg-ivory text-nile transition-colors hover:border-nile hover:bg-nile hover:text-ivory cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>

      {/* Horizontal 3D-Elevated Card Track */}
      <MotionReveal className="mt-14">
        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-6 pt-3 pb-10 sm:px-8 lg:px-12 [perspective:1200px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SIGNATURE_ITINERARY.map((day, idx) => (
            <button
              key={day.id}
              type="button"
              onClick={() => {
                onSelectDay?.(day.id);
                const target = document.getElementById("day-by-day-itinerary");
                target?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="group relative flex w-[82vw] max-w-[310px] shrink-0 snap-start flex-col justify-between border border-gold/35 bg-alabaster text-left shadow-[0_14px_34px_-16px_rgba(6,20,42,0.22)] transition-all duration-500 ease-out [transform-style:preserve-3d] hover:-translate-y-2 hover:[transform:translateY(-8px)_rotateX(2deg)_rotateY(-2deg)] hover:border-gold hover:shadow-[0_26px_48px_-16px_rgba(6,20,42,0.32),0_0_0_1px_rgba(173,125,66,0.35)] sm:w-[325px] sm:max-w-none cursor-pointer"
            >
              {/* Framed Top Editorial Image */}
              <div className="p-2.5 pb-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  <Image
                    src={day.image.src}
                    alt={day.image.alt}
                    fill
                    sizes="330px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nile/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 bg-nile/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-soft backdrop-blur-xs">
                    {day.dayCode}
                  </span>
                  <span className="absolute bottom-3 right-3 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/90">
                    {String(idx + 1).padStart(2, "0")}/10
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform duration-300 group-hover:scale-125" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                      {day.location}
                    </span>
                    <span className="h-px flex-1 bg-gold/30" />
                    <span className="text-[9px] uppercase tracking-[0.18em] text-muted">
                      {day.region}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal leading-snug text-nile transition-colors group-hover:text-gold-deep">
                    {day.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-xs font-light leading-relaxed text-muted">
                    {day.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4 text-[10px] font-medium uppercase tracking-[0.22em] text-nile/80 transition-colors group-hover:text-gold-deep">
                  <span>Inspect {day.dayCode}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </MotionReveal>
    </section>
  );
}
