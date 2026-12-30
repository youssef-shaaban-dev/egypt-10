"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, Minus, Plus, Sparkles } from "lucide-react";
import { SIGNATURE_ITINERARY } from "@/data/itinerary";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export type RegionFilter = "All" | "Lower Egypt" | "Upper Egypt" | "The Nile";

interface ExpandableItineraryProps {
  regionFilter?: RegionFilter;
  onRegionFilterChange?: (region: RegionFilter) => void;
  openIds?: Set<string>;
  onOpenIdsChange?: (next: Set<string>) => void;
}

export function ExpandableItinerary({
  regionFilter: controlledRegion,
  onRegionFilterChange,
  openIds: controlledOpenIds,
  onOpenIdsChange,
}: ExpandableItineraryProps) {
  const [internalRegion, setInternalRegion] = useState<RegionFilter>("All");
  const [internalOpenIds, setInternalOpenIds] = useState<Set<string>>(
    () => new Set(["day-01"])
  );

  const regionFilter = controlledRegion ?? internalRegion;
  const openIds = controlledOpenIds ?? internalOpenIds;

  const setRegionFilter = (region: RegionFilter) => {
    if (onRegionFilterChange) {
      onRegionFilterChange(region);
    } else {
      setInternalRegion(region);
    }
  };

  const updateOpenIds = (updater: (prev: Set<string>) => Set<string>) => {
    const next = updater(openIds);
    if (onOpenIdsChange) {
      onOpenIdsChange(next);
    } else {
      setInternalOpenIds(next);
    }
  };

  const filteredDays =
    regionFilter === "All"
      ? SIGNATURE_ITINERARY
      : SIGNATURE_ITINERARY.filter((day) => day.region === regionFilter);

  const toggleDay = (id: string) => {
    updateOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allExpanded = filteredDays.every((d) => openIds.has(d.id));

  const toggleAll = () => {
    if (allExpanded) {
      updateOpenIds(() => new Set());
    } else {
      updateOpenIds(() => new Set(filteredDays.map((d) => d.id)));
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

  const regions: RegionFilter[] = [
    "All",
    "Lower Egypt",
    "Upper Egypt",
    "The Nile",
  ];

  return (
    <section
      id="day-by-day-itinerary"
      className="scroll-mt-24 border-b border-gold/25 bg-ivory py-16 lg:py-22"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Day-by-Day Itinerary"
            title="Ten Days of Choreographed Calm"
            lead="Expand any chapter below to review daily pacing, private scholar encounters, heritage accommodations, and exclusive access notes."
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={handleDownloadDossier}
              variant="outline"
              size="sm"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Full Itinerary
            </Button>
            <Button href={ROUTES.CONTACT} variant="nile" size="sm">
              Book Private Dates
            </Button>
          </div>
        </div>

        {/* Region Filter & Expand/Collapse Controls */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3.5 border-y border-gold/25 py-3.5 sm:mt-12 sm:flex-row sm:items-center sm:py-4">
          <div
            className="flex w-full gap-1.5 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter itinerary by region"
          >
            {regions.map((region) => {
              const active = regionFilter === region;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegionFilter(region)}
                  className={`shrink-0 px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer sm:px-4 sm:text-[11px] sm:tracking-[0.2em] ${
                    active
                      ? "bg-nile text-ivory"
                      : "bg-transparent text-muted hover:text-nile"
                  }`}
                >
                  {region === "All" ? "All 10 Days" : region}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep transition-colors hover:text-nile cursor-pointer"
          >
            {allExpanded ? "Collapse All Days" : "Expand All Days"}
          </button>
        </div>

        {/* Editorial Divider Accordion List */}
        <div className="divide-y divide-gold/25 border-b border-gold/25">
          {filteredDays.map((day) => {
            const isOpen = openIds.has(day.id);
            return (
              <div key={day.id} className="py-6 lg:py-7">
                <button
                  type="button"
                  onClick={() => toggleDay(day.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${day.id}`}
                  className="group flex w-full items-start justify-between gap-6 text-left cursor-pointer"
                >
                  <div className="grid flex-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="sm:col-span-3 lg:col-span-2">
                      <span className="font-serif text-xl italic text-gold-deep">
                        {day.dayCode}
                      </span>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-muted">
                        {day.location}
                      </p>
                    </div>
                    <div className="sm:col-span-9 lg:col-span-10">
                      <h3 className="font-serif text-2xl font-normal text-nile transition-colors group-hover:text-gold-deep sm:text-[1.7rem]">
                        {day.title}
                      </h3>
                      <p className="mt-1 text-sm font-light text-muted">
                        {day.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-gold/35 text-nile transition-colors group-hover:border-nile group-hover:bg-nile group-hover:text-ivory"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`panel-${day.id}`}
                    className="mt-7 grid gap-8 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="hidden sm:col-span-3 sm:block lg:col-span-2" />
                    <div className="grid gap-8 sm:col-span-9 lg:col-span-10 lg:grid-cols-12">
                      <div className="space-y-6 lg:col-span-7">
                        <p className="text-[15px] font-light leading-relaxed text-ink/85">
                          {day.summary}
                        </p>

                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-deep">
                            Signature Moments
                          </p>
                          <ul className="mt-3 space-y-2.5 text-sm font-light text-ink/85">
                            {day.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid gap-4 border-t border-gold/20 pt-5 sm:grid-cols-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                              Sanctuary Stay
                            </p>
                            <p className="mt-1 text-sm font-normal text-nile">
                              {day.stay}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                              Included Dining
                            </p>
                            <p className="mt-1 text-sm font-normal text-nile">
                              {day.meals}
                            </p>
                          </div>
                        </div>

                        {day.privateAccessNote && (
                          <div className="flex items-start gap-3 border border-gold/35 bg-sand/50 p-4 text-xs font-light leading-relaxed text-nile">
                            <Sparkles
                              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                              aria-hidden="true"
                            />
                            <p>
                              <span className="font-medium uppercase tracking-[0.16em] text-gold-deep">
                                Private Access:{" "}
                              </span>
                              {day.privateAccessNote}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-5">
                        <div className="border border-gold/25 bg-alabaster p-2">
                          <div className="relative aspect-[16/11] overflow-hidden bg-sand">
                            <Image
                              src={day.image.src}
                              alt={day.image.alt}
                              fill
                              sizes="(min-width: 1024px) 32vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Itinerary CTA Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-gold/30 bg-sand/50 p-8 sm:flex-row sm:items-center lg:p-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-deep">
              Tailored to Your Calendar
            </p>
            <p className="mt-2 font-serif text-2xl font-light text-nile sm:text-3xl">
              Every departure is 100% private and adaptable to your preferred
              dates, hotel suites, and Nile vessel.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              type="button"
              onClick={handleDownloadDossier}
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Full Itinerary
            </Button>
            <Button href={ROUTES.CONTACT} variant="gold" className="w-full sm:w-auto">
              Book Now
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
