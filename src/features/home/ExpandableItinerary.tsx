"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ChevronDown, Download, MapPin, Sparkles } from "lucide-react";
import { SIGNATURE_ITINERARY } from "@/data/itinerary";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";

interface ExpandableItineraryProps {
  openDayId?: string | null;
  onToggleDay?: (dayId: string | null) => void;
}

const COMPACT_DAY_META: Record<
  string,
  { title: string; location: string; line: string }
> = {
  "day-01": {
    title: "Arrival in Cairo",
    location: "Cairo",
    line: "Arrive in Egypt, meet your private representative, and transfer to your luxury hotel.",
  },
  "day-02": {
    title: "Pyramids, Sphinx & Saqqara",
    location: "Giza",
    line: "Explore the Great Pyramids, the Sphinx, and the Step Pyramid of Saqqara.",
  },
  "day-03": {
    title: "Grand Egyptian Museum & Old Cairo",
    location: "Cairo",
    line: "Discover the Grand Egyptian Museum and the historic treasures of Old Cairo.",
  },
  "day-04": {
    title: "Philae & Aswan",
    location: "Aswan",
    line: "Fly to Aswan and visit the beautiful Philae Temple on the Nile.",
  },
  "day-05": {
    title: "Abu Simbel & Cruise Embarkation",
    location: "Abu Simbel / Aswan",
    line: "Visit the magnificent temples of Abu Simbel, then embark on your Nile cruise.",
  },
  "day-06": {
    title: "Kom Ombo & Nile Sailing",
    location: "Kom Ombo",
    line: "Explore the unique dual temple of Kom Ombo and enjoy scenic Nile sailing.",
  },
  "day-07": {
    title: "Edfu & Sailing to Luxor",
    location: "Edfu",
    line: "Visit the well-preserved Temple of Edfu and continue to Luxor.",
  },
  "day-08": {
    title: "Valley of the Kings & West Bank",
    location: "Luxor",
    line: "Explore the Valley of the Kings, the Temple of Hatshepsut, and the Colossi of Memnon.",
  },
  "day-09": {
    title: "Karnak, Luxor Temple & Return",
    location: "Luxor / Cairo",
    line: "Visit the monumental Karnak and Luxor Temples, then fly back to Cairo.",
  },
  "day-10": {
    title: "Departure from Cairo",
    location: "Cairo",
    line: "Enjoy a final breakfast and private transfer to the airport for your departure.",
  },
};

/**
 * Pixel-faithful Detailed Itinerary matching the client's mockup:
 * - Centered heading ("Detailed Itinerary — Your 10-Day Journey, Day by Day.")
 * - 10 crisp single-line expandable rows (Day XX | Title | Pin Location | 1-line summary | Chevron)
 * - Dual prominent buttons directly below: Navy "Download Full Itinerary" + Gold "Book Now".
 */
export function ExpandableItinerary({
  openDayId: controlledOpenId,
  onToggleDay,
}: ExpandableItineraryProps) {
  const [internalOpenId, setInternalOpenId] = useState<string | null>(null);
  const openId =
    controlledOpenId !== undefined ? controlledOpenId : internalOpenId;

  const toggleDay = (id: string) => {
    const next = openId === id ? null : id;
    if (onToggleDay) {
      onToggleDay(next);
    } else {
      setInternalOpenId(next);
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
      "https://egypt-in-10.vercel.app",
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
      className="scroll-mt-24 bg-ivory pt-8 pb-16 lg:pt-10 lg:pb-20"
    >
      <Container>
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[160px] bg-gold/40" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold text-nile sm:text-4xl">
              Detailed Itinerary
            </h2>
            <span className="h-px flex-1 max-w-[160px] bg-gold/40" aria-hidden="true" />
          </div>
          <p className="mt-1 font-serif text-lg italic text-gold sm:text-xl">
            Your 10-Day Journey, Day by Day.
          </p>
        </div>

        {/* 10 Crisp Expandable Rows */}
        <div className="mt-7 space-y-2">
          {SIGNATURE_ITINERARY.map((day) => {
            const meta = COMPACT_DAY_META[day.id];
            const isOpen = openId === day.id;

            return (
              <div
                key={day.id}
                className={`overflow-hidden rounded-md border bg-white/85 shadow-[0_2px_8px_-4px_rgba(6,20,42,0.12)] transition-colors ${
                  isOpen ? "border-gold/70" : "border-gold/25 hover:border-gold/55"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleDay(day.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${day.id}`}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left sm:px-5 cursor-pointer"
                >
                  <div className="grid flex-1 items-center gap-1.5 lg:grid-cols-12 lg:gap-3">
                    {/* Day XX */}
                    <div className="flex items-center gap-3 lg:col-span-1">
                      <span className="font-serif text-sm font-semibold text-gold whitespace-nowrap">
                        {day.dayCode}
                      </span>
                      <span
                        className="hidden h-3.5 w-px bg-gold/35 lg:inline-block"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Title */}
                    <div className="lg:col-span-3">
                      <h3 className="font-sans text-[13.5px] font-semibold text-nile">
                        {meta?.title ?? day.title}
                      </h3>
                    </div>

                    {/* Location Pin */}
                    <div className="flex items-center gap-1.5 text-xs text-muted lg:col-span-2">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span className="truncate">{meta?.location ?? day.location}</span>
                    </div>

                    {/* One-Line Summary */}
                    <p className="hidden truncate border-l border-gold/25 pl-3 text-xs font-normal text-ink/80 lg:col-span-6 lg:block">
                      {meta?.line ?? day.subtitle}
                    </p>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`panel-${day.id}`}
                    className="border-t border-gold/20 bg-ivory/65 px-5 py-5 sm:px-6"
                  >
                    <div className="grid items-start gap-6 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-8">
                        <p className="text-sm font-light leading-relaxed text-ink/90">
                          {day.summary}
                        </p>

                        <ul className="space-y-1.5 text-xs font-light text-ink/85 sm:text-sm">
                          {day.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="grid gap-3 border-t border-gold/20 pt-3.5 text-xs sm:grid-cols-2">
                          <div>
                            <span className="uppercase tracking-[0.16em] text-muted">
                              Stay:{" "}
                            </span>
                            <span className="font-medium text-nile">
                              {day.stay}
                            </span>
                          </div>
                          <div>
                            <span className="uppercase tracking-[0.16em] text-muted">
                              Meals:{" "}
                            </span>
                            <span className="font-medium text-nile">
                              {day.meals}
                            </span>
                          </div>
                        </div>

                        {day.privateAccessNote && (
                          <div className="flex items-start gap-2.5 rounded border border-gold/30 bg-sand/50 p-3 text-xs text-nile">
                            <Sparkles
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                              aria-hidden="true"
                            />
                            <span>{day.privateAccessNote}</span>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-4">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-gold/30 bg-sand">
                          <Image
                            src={day.image.src}
                            alt={day.image.alt}
                            fill
                            sizes="(min-width: 1024px) 26vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dual Prominent Buttons matching client mockup exactly */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={handleDownloadDossier}
            className="inline-flex w-full max-w-[320px] items-center justify-center gap-3 rounded-lg border border-gold/70 bg-gradient-to-b from-[#0E2847] to-[#06142A] px-8 py-3.5 font-serif text-lg font-medium tracking-wide text-white shadow-[0_8px_22px_-8px_rgba(6,20,42,0.55)] transition-all duration-300 hover:border-gold-soft hover:from-[#13345C] hover:to-[#081C38] cursor-pointer sm:w-[300px]"
          >
            <Download className="h-5 w-5 text-gold-soft" aria-hidden="true" />
            <span>Download Full Itinerary</span>
          </button>

          <Link
            href={ROUTES.CONTACT}
            className="inline-flex w-full max-w-[320px] items-center justify-center gap-3 rounded-lg border border-[#92601A] bg-gradient-to-b from-[#E5C170] via-[#C69644] to-[#9B6D26] px-8 py-3.5 font-serif text-lg font-semibold tracking-wide text-[#06142A] shadow-[0_8px_22px_-8px_rgba(146,96,26,0.55)] transition-all duration-300 hover:brightness-105 sm:w-[300px]"
          >
            <Calendar className="h-5 w-5 text-[#06142A]" aria-hidden="true" />
            <span>Book Now</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
