"use client";

import Image from "next/image";
import { SIGNATURE_ITINERARY } from "@/data/itinerary";
import { Container } from "@/components/ui/Container";

interface JourneyTimelineProps {
  onSelectDay?: (dayId: string) => void;
}

const SHORT_DAY_TITLES: Record<string, string> = {
  "day-01": "Arrival in Cairo",
  "day-02": "Pyramids, Sphinx & Saqqara",
  "day-03": "Grand Egyptian Museum & Old Cairo",
  "day-04": "Philae & Aswan",
  "day-05": "Abu Simbel & Cruise Embarkation",
  "day-06": "Kom Ombo & Nile Sailing",
  "day-07": "Edfu & Sailing to Luxor",
  "day-08": "Valley of the Kings & West Bank",
  "day-09": "Karnak, Luxor Temple & Return to Cairo",
  "day-10": "Departure from Cairo",
};

/**
 * Pixel-faithful 10-Day Visual Timeline matching the client's mockup:
 * Horizontal gold line with 10 hollow gold nodes, DAY 01..10 labels, square thumbnails,
 * and centered milestone captions. Clicking any day jumps to and opens it below.
 */
export function JourneyTimeline({ onSelectDay }: JourneyTimelineProps) {
  return (
    <section aria-label="The Journey 10-Day Timeline" className="bg-ivory py-10 lg:py-12">
      <Container>
        {/* Centered Header + Route Arc */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[140px] bg-gold/45" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              The Journey
            </span>
            <span className="h-px flex-1 max-w-[140px] bg-gold/45" aria-hidden="true" />
          </div>

          <p className="mt-2 font-serif text-base italic font-medium text-nile sm:text-lg lg:text-xl">
            Cairo — Giza — Aswan — Abu Simbel — Nile Cruise — Kom Ombo — Edfu —
            Luxor — Cairo
          </p>
        </div>

        {/* 10-Column Timeline Track */}
        <div className="relative mt-8">
          {/* Continuous Horizontal Gold Line across desktop nodes */}
          <div
            className="pointer-events-none absolute inset-x-6 top-[5px] hidden h-px bg-gold/50 lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-5 lg:grid-cols-10">
            {SIGNATURE_ITINERARY.map((day) => (
              <button
                key={day.id}
                type="button"
                onClick={() => {
                  onSelectDay?.(day.id);
                  const target = document.getElementById("day-by-day-itinerary");
                  target?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none"
              >
                {/* Hollow Gold Circle Node */}
                <span
                  className="relative z-10 h-2.5 w-2.5 rounded-full border-[1.5px] border-gold bg-ivory transition-colors duration-200 group-hover:bg-gold"
                  aria-hidden="true"
                />

                {/* Day Label */}
                <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                  {day.dayCode.toUpperCase()}
                </span>

                {/* Rounded Square Thumbnail */}
                <div className="relative mt-2 aspect-square w-full overflow-hidden rounded-md border border-gold/25 bg-sand shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-gold">
                  <Image
                    src={day.image.src}
                    alt={day.image.alt}
                    fill
                    sizes="(min-width: 1024px) 10vw, (min-width: 640px) 19vw, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Concise Caption */}
                <span className="mt-2 text-[11px] font-semibold leading-snug text-nile transition-colors group-hover:text-gold">
                  {SHORT_DAY_TITLES[day.id] ?? day.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
