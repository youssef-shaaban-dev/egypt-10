"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface NileStop {
  id: string;
  dayBadge: string;
  location: string;
  mapLabel: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  /** Coordinates along the SVG Nile curve (viewBox 0 0 220 320) */
  cx: number;
  cy: number;
  labelSide: "left" | "right";
}

const NILE_STOPS: readonly NileStop[] = [
  {
    id: "aswan",
    dayBadge: "DAY 05",
    location: "ASWAN & PHILAE",
    mapLabel: "ASWAN",
    title: "GRANITE CATARACTS & EMBARKATION",
    description:
      "Board your five-star Nile vessel or private dahabiya in Aswan after visiting Philae Island Sanctuary, casting off as the river turns molten gold.",
    image: "/images/nile-cruise.webp",
    alt: "Luxury Nile sailing vessel gliding past palms in Aswan at golden hour",
    cx: 112,
    cy: 276,
    labelSide: "right",
  },
  {
    id: "kom-ombo",
    dayBadge: "DAY 06",
    location: "KOM OMBO",
    mapLabel: "KOM OMBO",
    title: "TWIN RIVERSIDE TEMPLE AT TWILIGHT",
    description:
      "Spend an unhurried morning under sail past Nubian villages before stepping ashore for a private scholar-led walk through the double temple of Sobek and Haroeris.",
    image: "/images/aswan-philae.webp",
    alt: "Riverside sandstone temple reflected in calm deep slate-blue Nile waters",
    cx: 86,
    cy: 204,
    labelSide: "left",
  },
  {
    id: "edfu",
    dayBadge: "DAY 07",
    location: "EDFU & ESNA LOCK",
    mapLabel: "EDFU",
    title: "TEMPLE OF HORUS & SLOW PASSAGE",
    description:
      "Arrive early at Egypt’s best-preserved Ptolemaic sanctuary before gliding north through the Esna Lock toward the fertile floodplains of ancient Thebes.",
    image: "/images/private-dining.webp",
    alt: "Warm golden twilight over ancient Egyptian sandstone colonnades along the Nile",
    cx: 132,
    cy: 126,
    labelSide: "right",
  },
  {
    id: "luxor",
    dayBadge: "DAY 08",
    location: "LUXOR · ANCIENT THEBES",
    mapLabel: "LUXOR",
    title: "ARRIVAL IN THE VALLEY OF KINGS",
    description:
      "Disembark rested and unhurried in Luxor for private dawn entry to Karnak’s Hypostyle Hall, the Valley of the Kings, and your storied East Bank palace hotel.",
    image: "/images/luxor-temple.webp",
    alt: "Morning sunbeams slicing through the monumental columns of Karnak Temple in Luxor",
    cx: 106,
    cy: 46,
    labelSide: "right",
  },
] as const;

const RIVER_PATH_D =
  "M 112 276 C 122 246, 78 232, 86 204 C 94 176, 144 156, 132 126 C 120 96, 98 76, 106 46";

/**
 * Photo-Scoped Interactive Nile Route Showcase (matching wellnessdahabiya.com UX):
 * - Wheel scrolling ONLY cycles slides while the cursor is inside the photo stage
 *   (releases page scroll naturally at the first/last stop; never traps the page!).
 * - Smooth GSAP vertical slide + crossfade transitions for both photography & typography.
 * - Supports Up/Down arrows, vertical mouse/touch swipe drag, and clickable Nile map stops.
 */
export function NileCruiseBand() {
  const photoStageRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const wheelLockUntilRef = useRef<number>(0);
  const directionRef = useRef<1 | -1>(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const totalStops = NILE_STOPS.length;
  const activeStop = NILE_STOPS[activeIndex] ?? NILE_STOPS[0];

  const goToStop = useCallback(
    (nextIndex: number) => {
      setActiveIndex((prev) => {
        const clamped = Math.max(0, Math.min(totalStops - 1, nextIndex));
        if (clamped === prev) return prev;
        directionRef.current = clamped > prev ? 1 : -1;
        return clamped;
      });
    },
    [totalStops]
  );

  // Silky GSAP directional transition whenever the active stop changes
  useEffect(() => {
    const copyEl = copyRef.current;
    if (!copyEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const dir = directionRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        copyEl.querySelectorAll("[data-stop-anim]"),
        { opacity: 0, y: dir * 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, copyEl);

    return () => ctx.revert();
  }, [activeIndex]);

  // Scoped wheel handler ONLY when cursor is inside the photo panel
  useEffect(() => {
    const el = photoStageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Ignore tiny trackpad jitter
      if (Math.abs(e.deltaY) < 12) return;

      const scrollingDown = e.deltaY > 0;
      const canAdvance = scrollingDown && activeIndex < totalStops - 1;
      const canRewind = !scrollingDown && activeIndex > 0;

      // Only intercept wheel when there is another slide in the scroll direction;
      // at boundaries, let normal page scroll continue smoothly!
      if (!canAdvance && !canRewind) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;
      wheelLockUntilRef.current = now + 520;

      if (scrollingDown) {
        goToStop(activeIndex + 1);
      } else {
        goToStop(activeIndex - 1);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activeIndex, totalStops, goToStop]);

  // Vertical pointer drag / swipe on the photo panel
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartYRef.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    const deltaY = dragStartYRef.current - e.clientY;
    dragStartYRef.current = null;

    if (Math.abs(deltaY) < 34) return;
    if (deltaY > 0) {
      goToStop(activeIndex + 1);
    } else {
      goToStop(activeIndex - 1);
    }
  };

  const riverFill = Math.max(
    0.06,
    totalStops > 1 ? activeIndex / (totalStops - 1) : 1
  );

  return (
    <section
      aria-label="Three Nights on the Nile Interactive Route"
      className="border-b border-gold/25 bg-sand/55 py-16 lg:py-22"
    >
      <Container>
        {/* Unified Split Editorial Frame */}
        <div className="grid overflow-hidden border border-gold/35 bg-alabaster shadow-[0_24px_60px_-28px_rgba(6,20,42,0.28)] lg:grid-cols-12">
          {/* LEFT: Photo-Scoped Wheel + Vertical Swipe Stage (7 cols) */}
          <div
            ref={photoStageRef}
            data-lenis-prevent
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative flex min-h-[460px] select-none flex-col justify-end overflow-hidden bg-nile touch-pan-y cursor-grab active:cursor-grabbing sm:min-h-[540px] lg:col-span-7 lg:min-h-[600px]"
          >
            {/* Silky Vertical-Slide + Crossfade Stacked Photography */}
            {NILE_STOPS.map((stop, idx) => {
              const isActive = idx === activeIndex;
              const isAbove = idx < activeIndex;
              return (
                <div
                  key={stop.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "z-10 translate-y-0 scale-100 opacity-100"
                      : isAbove
                        ? "z-0 -translate-y-6 scale-105 opacity-0"
                        : "z-0 translate-y-6 scale-105 opacity-0"
                  }`}
                >
                  <Image
                    src={stop.image}
                    alt={stop.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              );
            })}

            {/* Restrained Bottom Editorial Gradient for Crisp White Typography */}
            <div
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-nile/90 via-nile/30 to-transparent"
              aria-hidden="true"
            />

            {/* Subtle top-left interaction hint */}
            <div className="pointer-events-none absolute top-5 left-5 z-30 hidden items-center gap-2 border border-ivory/25 bg-nile/55 px-3 py-1.5 backdrop-blur-xs sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-soft" />
              <span className="text-[9px] uppercase tracking-[0.22em] text-ivory/85">
                Scroll or Drag Photo
              </span>
            </div>

            {/* Active Stop Copy & Vertical Controls */}
            <div className="relative z-30 p-7 text-ivory sm:p-10 lg:p-12">
              <div ref={copyRef}>
                <div
                  data-stop-anim
                  className="flex flex-wrap items-center gap-3"
                >
                  <span className="bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory">
                    {activeStop.dayBadge}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-soft">
                    {activeStop.location}
                  </span>
                </div>

                <h3
                  data-stop-anim
                  className="mt-4 font-serif text-3xl font-light leading-[1.08] tracking-[0.01em] text-ivory sm:text-4xl lg:text-[2.6rem]"
                >
                  {activeStop.title}
                </h3>

                <p
                  data-stop-anim
                  className="mt-3 max-w-xl text-sm font-light leading-relaxed text-ivory/85 sm:text-[15px]"
                >
                  {activeStop.description}
                </p>
              </div>

              {/* Up / Down Arrows + Counter */}
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => goToStop(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous Nile stop"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ivory/35 bg-nile/40 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ivory disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToStop(activeIndex + 1)}
                  disabled={activeIndex === totalStops - 1}
                  aria-label="Next Nile stop"
                  className="inline-flex h-10 w-10 items-center justify-center border border-gold bg-gold text-ivory transition-colors hover:bg-gold-deep disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>

                <span className="ml-2 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory/80">
                  Stop {activeIndex + 1} of {totalStops}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Nile River Map Panel (5 cols) */}
          <div className="flex flex-col items-center justify-between border-t border-gold/25 bg-ivory px-7 py-10 text-center lg:col-span-5 lg:border-t-0 lg:border-l lg:px-10 lg:py-12">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
                Three Nights on the Nile
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-normal tracking-[0.04em] text-nile sm:text-4xl">
                ASWAN / LUXOR
              </h2>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.24em] text-muted">
                3 Nights · 4 Historic Stops
              </p>
            </div>

            {/* Interactive SVG Nile River Map */}
            <div className="relative my-6 w-full max-w-[240px]">
              <svg
                viewBox="0 0 220 320"
                className="mx-auto h-[260px] w-auto sm:h-[295px]"
                role="img"
                aria-label="Interactive Nile route map from Aswan to Luxor"
              >
                {/* Soft Parchment Map Ribbon */}
                <path
                  d="M 54 22 Q 110 34 166 22 L 154 298 Q 110 306 66 298 Z"
                  fill="#F2EDE3"
                  stroke="#AD7D42"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />

                {/* Base Inactive Nile Path */}
                <path
                  d={RIVER_PATH_D}
                  fill="none"
                  stroke="#AD7D42"
                  strokeOpacity="0.28"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Animated Active Gold Nile Path */}
                <path
                  d={RIVER_PATH_D}
                  fill="none"
                  stroke="#9B6D35"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - riverFill}
                  style={{
                    transition:
                      "stroke-dashoffset 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />

                {/* Clickable River Stop Nodes */}
                {NILE_STOPS.map((stop, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isVisited = idx <= activeIndex;
                  const labelX =
                    stop.labelSide === "left" ? stop.cx - 14 : stop.cx + 14;
                  const anchor = stop.labelSide === "left" ? "end" : "start";

                  return (
                    <g
                      key={stop.id}
                      onClick={() => goToStop(idx)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${stop.mapLabel}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          goToStop(idx);
                        }
                      }}
                    >
                      {isCurrent && (
                        <circle
                          cx={stop.cx}
                          cy={stop.cy}
                          r={12}
                          fill="#AD7D42"
                          fillOpacity="0.2"
                        />
                      )}
                      <circle
                        cx={stop.cx}
                        cy={stop.cy}
                        r={isCurrent ? 6.5 : 4.5}
                        fill={isVisited ? "#AD7D42" : "#FAF8F4"}
                        stroke="#9B6D35"
                        strokeWidth="2"
                      />
                      <text
                        x={labelX}
                        y={stop.cy + 4}
                        textAnchor={anchor}
                        fontSize="10"
                        letterSpacing="1.6"
                        fontWeight={isCurrent ? "700" : "500"}
                        fill={isCurrent ? "#06142A" : "#5F5A52"}
                      >
                        {stop.mapLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="w-full max-w-xs space-y-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                5★ Nile Cruisers &amp; Private Dahabiya Charters
              </p>
              <Button
                href={ROUTES.THE_JOURNEY}
                variant="outline"
                size="md"
                className="w-full"
              >
                Explore Full Itinerary
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
