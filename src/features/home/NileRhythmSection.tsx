"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { NileWaveDivider } from "@/components/ui/NileWaveDivider";

interface RhythmMoment {
  id: string;
  hour: string;
  phase: string;
  title: string;
  location: string;
  description: string;
  sensoryNote: string;
  imageSrc: string;
  imageAlt: string;
}

const RHYTHM_MOMENTS: readonly RhythmMoment[] = [
  {
    id: "dawn",
    hour: "06:30",
    phase: "First Light",
    title: "Monuments in Morning Stillness",
    location: "Giza Plateau & Karnak Hypostyle Hall",
    description:
      "We step onto ancient limestone when air is cool and shadows stretch long across the sand—giving you unhurried silence with your Egyptologist before midday visitors arrive.",
    sensoryNote: "Cool desert air · Amber sunbeams · Private scholar dialogue",
    imageSrc: "/images/luxor-temple.webp",
    imageAlt: "Golden dawn sunlight illuminating the empty sandstone columns of Karnak",
  },
  {
    id: "midday",
    hour: "13:00",
    phase: "Under Sail",
    title: "Unhurried Passage Along the Nile",
    location: "Aswan to Luxor · Private Teak Deck",
    description:
      "While tour coaches hurry along desert highways, your afternoon unfolds under canvas sails—reading on linen daybeds, sipping chilled hibiscus, and watching palm groves drift past.",
    sensoryNote: "Gentle river breeze · Fresh baladi lunch · Zero engine hum",
    imageSrc: "/images/nile-cruise.webp",
    imageAlt: "Calm golden-hour sailing aboard a luxury Nile dahabiya",
  },
  {
    id: "twilight",
    hour: "19:30",
    phase: "Lantern Dusk",
    title: "Candlelit Riverbanks & Private Tables",
    location: "Gebel el-Silsila & Historic Luxor",
    description:
      "As the Nile turns deep midnight navy, brass lanterns glow along secluded river islands and heritage terraces—celebrating seasonal Egyptian cuisine beneath crystalline desert stars.",
    sensoryNote: "Brass lantern warmth · Star-lit stillness · Seasonal gastronomy",
    imageSrc: "/images/private-dining.webp",
    imageAlt: "Intimate twilight atmosphere overlooking ancient Egyptian sandstone temples",
  },
] as const;

export function NileRhythmSection() {
  const [activeId, setActiveId] = useState<string>(RHYTHM_MOMENTS[0].id);
  const activeMoment =
    RHYTHM_MOMENTS.find((m) => m.id === activeId) ?? RHYTHM_MOMENTS[0];

  return (
    <section className="border-b border-gold/25 bg-ivory py-24 lg:py-32">
      <Container>
        <div className="text-center">
          <SectionHeading
            kicker="Cadence of Light"
            title="How a Day in Egypt Unfolds"
            lead="Quiet luxury is measured in pacing. Every 24 hours along the Egypt in 10 route is choreographed around light, temperature, and stillness."
            align="center"
          />
          <NileWaveDivider className="mt-6" />
        </div>

        <MotionReveal className="mt-14 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Time-of-Day Selector */}
          <div
            className="flex flex-col justify-between divide-y divide-gold/25 border-y border-gold/25 lg:col-span-5"
            role="tablist"
            aria-label="Daily rhythm moments"
          >
            {RHYTHM_MOMENTS.map((moment) => {
              const isActive = moment.id === activeMoment.id;
              return (
                <button
                  key={moment.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(moment.id)}
                  onMouseEnter={() => setActiveId(moment.id)}
                  className={`group relative flex flex-1 flex-col justify-center py-7 pl-6 pr-4 text-left transition-colors duration-300 cursor-pointer ${
                    isActive ? "bg-sand/60" : "hover:bg-sand/30"
                  }`}
                >
                  {/* Active Gold Hairline Bar */}
                  <span
                    className={`absolute inset-y-0 left-0 w-[2px] transition-colors duration-300 ${
                      isActive ? "bg-gold" : "bg-transparent group-hover:bg-gold/40"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-2xl italic text-gold">
                      {moment.hour}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
                      {moment.phase}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 font-serif text-2xl font-normal transition-colors ${
                      isActive ? "text-nile" : "text-nile/75 group-hover:text-nile"
                    }`}
                  >
                    {moment.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-light tracking-wide text-muted">
                    {moment.location}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Editorial Plate */}
          <div className="flex flex-col justify-between border border-gold/30 bg-alabaster p-3 sm:p-4 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-nile">
              <Image
                key={activeMoment.id}
                src={activeMoment.imageSrc}
                alt={activeMoment.imageAlt}
                fill
                sizes="(min-width: 1024px) 54vw, 100vw"
                className="object-cover transition-opacity duration-500"
              />
              {/* Subtle architectural corner frame ticks */}
              <div
                className="pointer-events-none absolute inset-4 border border-ivory/25"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 bg-nile/80 px-4 py-1.5 backdrop-blur-xs">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft">
                  {activeMoment.hour} · {activeMoment.phase}
                </span>
              </div>
            </div>

            <div className="px-2 pt-6 pb-3 sm:px-4">
              <p className="text-[15px] font-light leading-relaxed text-ink/90">
                {activeMoment.description}
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-gold/20 pt-4">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">
                  {activeMoment.sensoryNote}
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
