"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SIGNATURE_ITINERARY } from "@/data/itinerary";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

interface ExpandableItineraryProps {
  activeDayId?: string;
  onSelectDay?: (dayId: string) => void;
}

/**
 * Compact Single-Viewport Master-Detail Editorial Itinerary:
 * - Desktop: Clean 10-day vertical index on the left paired with the full active day dossier
 *   on the right — fits cleanly in one screen without 10-row vertical bloat.
 * - Mobile: Horizontal scrollable Day 01..10 selector pills + single active day card with
 *   Previous/Next controls for effortless thumb navigation.
 */
export function ExpandableItinerary({
  activeDayId: controlledDayId,
  onSelectDay,
}: ExpandableItineraryProps) {
  const [internalDayId, setInternalDayId] = useState<string>("day-01");
  const activeId = controlledDayId ?? internalDayId;

  const setActiveId = (id: string) => {
    if (onSelectDay) {
      onSelectDay(id);
    } else {
      setInternalDayId(id);
    }
  };

  const activeIndex = Math.max(
    0,
    SIGNATURE_ITINERARY.findIndex((d) => d.id === activeId)
  );
  const activeDay = SIGNATURE_ITINERARY[activeIndex] ?? SIGNATURE_ITINERARY[0];
  const totalDays = SIGNATURE_ITINERARY.length;

  const goPrev = () => {
    if (activeIndex > 0) {
      setActiveId(SIGNATURE_ITINERARY[activeIndex - 1].id);
    }
  };

  const goNext = () => {
    if (activeIndex < totalDays - 1) {
      setActiveId(SIGNATURE_ITINERARY[activeIndex + 1].id);
    }
  };

  const handleDownloadDossier = () => {
    const lines = [
      "EGYPT IN 10 — SIGNATURE 10-DAY PRIVATE JOURNEY DOSSIER",
      "10 Days · 9 Nights · 3 Nights on the Nile",
      "Cairo · Giza · Saqqara · Aswan · Abu Simbel · Kom Ombo · Edfu · Luxor",
      "======================================================================",
      "",
      ...SIGNATURE_ITINERARY.flatMap((day) => [
        `${day.dayCode.toUpperCase()} — ${day.location.toUpperCase()}: ${day.title}`,
        `${day.subtitle}`,
        "",
        day.summary,
        "",
        "Highlights:",
        ...day.highlights.map((h) => `  • ${h}`),
        `Stay: ${day.stay}`,
        `Meals: ${day.meals}`,
        ...(day.privateAccessNote
          ? [`Private Access Note: ${day.privateAccessNote}`]
          : []),
        "",
        "----------------------------------------------------------------------",
        "",
      ]),
      "Private Concierge: concierge@egyptin10.com | +20 2 2736 4810",
      "https://egyptin10.com",
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Egypt-in-10-Full-Itinerary.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="day-by-day-itinerary"
      className="scroll-mt-24 border-b border-gold/25 bg-ivory py-16 lg:py-22"
    >
      <Container>
        {/* Top Heading & Dual Action Buttons */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Day-by-Day Itinerary"
            title="Ten Days of Choreographed Calm"
            lead="Select any day to inspect private scholar encounters, heritage accommodations, and exclusive access notes."
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              onClick={handleDownloadDossier}
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Full Itinerary
            </Button>
            <Button
              href={ROUTES.CONTACT}
              variant="gold"
              size="sm"
              className="w-full sm:w-auto"
            >
              Book Now
            </Button>
          </div>
        </div>

        {/* MOBILE: Compact Horizontal Scrollable Day Selector Pills */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Select itinerary day"
        >
          {SIGNATURE_ITINERARY.map((day) => {
            const isSelected = day.id === activeDay.id;
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(day.id)}
                className={`shrink-0 border px-3.5 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-gold bg-gold text-ivory"
                    : "border-gold/30 bg-alabaster text-nile hover:border-gold"
                }`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em]">
                  {day.dayCode}
                </span>
                <span
                  className={`block text-[10px] font-light ${
                    isSelected ? "text-ivory/90" : "text-muted"
                  }`}
                >
                  {day.location}
                </span>
              </button>
            );
          })}
        </div>

        {/* MASTER-DETAIL SPLIT FRAME (Compact Single-Screen Height) */}
        <div className="mt-6 grid overflow-hidden border border-gold/35 bg-alabaster shadow-[0_20px_50px_-28px_rgba(6,20,42,0.2)] lg:mt-10 lg:grid-cols-12">
          {/* DESKTOP LEFT: Compact 10-Day Index Rail (4 cols) */}
          <div
            className="hidden divide-y divide-gold/18 border-r border-gold/25 bg-ivory/70 lg:col-span-4 lg:flex lg:flex-col"
            role="tablist"
            aria-label="10-Day Itinerary Index"
          >
            {SIGNATURE_ITINERARY.map((day) => {
              const isSelected = day.id === activeDay.id;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(day.id)}
                  className={`group relative flex flex-1 items-center justify-between gap-3 px-5 py-3 text-left transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-alabaster text-nile"
                      : "text-nile/75 hover:bg-sand/45 hover:text-nile"
                  }`}
                >
                  {/* Active Gold Left Indicator */}
                  <span
                    className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                      isSelected ? "bg-gold" : "bg-transparent"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-serif text-sm italic ${
                          isSelected
                            ? "font-semibold text-gold-deep"
                            : "text-gold"
                        }`}
                      >
                        {day.dayCode}
                      </span>
                      <span className="truncate text-[10px] uppercase tracking-[0.2em] text-muted">
                        {day.location}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 truncate font-serif text-[15px] ${
                        isSelected ? "font-medium text-nile" : "font-normal"
                      }`}
                    >
                      {day.title}
                    </p>
                  </div>

                  <span
                    className={`text-xs transition-transform duration-200 ${
                      isSelected
                        ? "translate-x-0 text-gold-deep opacity-100"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT (Full width on mobile, 8 cols on desktop): Active Day Dossier */}
          <div
            role="tabpanel"
            aria-label={`${activeDay.dayCode}: ${activeDay.title}`}
            className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10"
          >
            <div>
              {/* Top Photo + Header Grid */}
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory">
                      {activeDay.dayCode}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {activeDay.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-normal leading-tight text-nile sm:text-3xl">
                    {activeDay.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-light italic text-muted">
                    {activeDay.subtitle}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <div className="border border-gold/30 bg-ivory p-1.5">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                      <Image
                        key={activeDay.id}
                        src={activeDay.image.src}
                        alt={activeDay.image.alt}
                        fill
                        sizes="(min-width: 1024px) 28vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Narrative Summary */}
              <p className="mt-6 text-sm font-light leading-relaxed text-ink/90 sm:text-[15px]">
                {activeDay.summary}
              </p>

              {/* Signature Highlights */}
              <div className="mt-6 border-t border-gold/20 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                  Signature Moments
                </p>
                <ul className="mt-3 space-y-2 text-sm font-light text-ink/85">
                  {activeDay.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stay & Meals Meta */}
              <div className="mt-6 grid gap-4 border-t border-gold/20 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                    Sanctuary Stay
                  </p>
                  <p className="mt-1 text-sm font-normal text-nile">
                    {activeDay.stay}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                    Included Dining
                  </p>
                  <p className="mt-1 text-sm font-normal text-nile">
                    {activeDay.meals}
                  </p>
                </div>
              </div>

              {activeDay.privateAccessNote && (
                <div className="mt-5 flex items-start gap-3 border border-gold/35 bg-sand/50 p-3.5 text-xs font-light leading-relaxed text-nile">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <p>
                    <span className="font-semibold uppercase tracking-[0.16em] text-gold-deep">
                      Private Access:{" "}
                    </span>
                    {activeDay.privateAccessNote}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Prev / Next Day Navigation Strip */}
            <div className="mt-7 flex items-center justify-between border-t border-gold/25 pt-5">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-nile transition-colors hover:text-gold-deep disabled:pointer-events-none disabled:opacity-35 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Day</span>
              </button>

              <span className="font-serif text-sm italic text-gold-deep">
                {activeDay.dayCode} of 10
              </span>

              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === totalDays - 1}
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-nile transition-colors hover:text-gold-deep disabled:pointer-events-none disabled:opacity-35 cursor-pointer"
              >
                <span>Next Day</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
