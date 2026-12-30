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
 * Buttery-Smooth Vertical Filmstrip Nile Showcase:
 * - True continuous vertical GSAP track (`expo.out` 1.05s) with subtle inner image depth scale.
 * - Real-time pointer drag follow (with gentle rubber-band resistance at boundaries).
 * - Photo-scoped wheel scrolling (only intercepts while cursor is inside the photo panel).
 * - Synchronized Nile river SVG path & clickable stops.
 */
export function NileCruiseBand() {
  const photoStageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  const dragStartYRef = useRef<number | null>(null);
  const dragOffsetPxRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const wheelLockUntilRef = useRef<number>(0);
  const directionRef = useRef<1 | -1>(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const totalStops = NILE_STOPS.length;
  const activeStop = NILE_STOPS[activeIndex] ?? NILE_STOPS[0];

  const animateTrackToIndex = useCallback((index: number, immediate = false) => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targetYPercent = -(index * 100);

    if (immediate || prefersReducedMotion) {
      gsap.set(track, { yPercent: targetYPercent, y: 0 });
      return;
    }

    gsap.killTweensOf(track);
    gsap.to(track, {
      yPercent: targetYPercent,
      y: 0,
      duration: 1.05,
      ease: "expo.out",
      overwrite: "auto",
    });

    // Subtle cinematic inner zoom-settle on the newly revealed photograph
    const slides = track.querySelectorAll<HTMLElement>("[data-slide-img]");
    slides.forEach((imgEl, i) => {
      gsap.killTweensOf(imgEl);
      if (i === index) {
        gsap.fromTo(
          imgEl,
          { scale: 1.09 },
          {
            scale: 1,
            duration: 1.25,
            ease: "expo.out",
            overwrite: "auto",
          }
        );
      } else {
        gsap.to(imgEl, {
          scale: 1.06,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });
  }, []);

  const goToStop = useCallback(
    (nextIndex: number) => {
      setActiveIndex((prev) => {
        const clamped = Math.max(0, Math.min(totalStops - 1, nextIndex));
        if (clamped === prev) {
          animateTrackToIndex(prev);
          return prev;
        }
        directionRef.current = clamped > prev ? 1 : -1;
        return clamped;
      });
    },
    [totalStops, animateTrackToIndex]
  );

  // Drive silky GSAP track + typography transition when activeIndex updates
  useEffect(() => {
    animateTrackToIndex(activeIndex);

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
        { opacity: 0, y: dir * 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "expo.out",
          clearProps: "transform,opacity",
        }
      );
    }, copyEl);

    return () => ctx.revert();
  }, [activeIndex, animateTrackToIndex]);

  // Scoped wheel listener ONLY inside the photo stage
  useEffect(() => {
    const el = photoStageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 10) return;

      const scrollingDown = e.deltaY > 0;
      const canAdvance = scrollingDown && activeIndex < totalStops - 1;
      const canRewind = !scrollingDown && activeIndex > 0;

      if (!canAdvance && !canRewind) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;
      wheelLockUntilRef.current = now + 680;

      goToStop(scrollingDown ? activeIndex + 1 : activeIndex - 1);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activeIndex, totalStops, goToStop]);

  // Live pointer drag follow with smooth rubber-band resistance
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragOffsetPxRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (trackRef.current) {
      gsap.killTweensOf(trackRef.current);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      !isDraggingRef.current ||
      dragStartYRef.current === null ||
      !trackRef.current
    ) {
      return;
    }

    let delta = e.clientY - dragStartYRef.current;

    // Gentle rubber-band damping at first & last stops
    const atTopEdge = activeIndex === 0 && delta > 0;
    const atBottomEdge = activeIndex === totalStops - 1 && delta < 0;
    if (atTopEdge || atBottomEdge) {
      delta *= 0.25;
    }

    dragOffsetPxRef.current = delta;
    gsap.set(trackRef.current, { y: delta });
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const delta = dragOffsetPxRef.current;
    dragStartYRef.current = null;
    dragOffsetPxRef.current = 0;

    if (delta < -48 && activeIndex < totalStops - 1) {
      goToStop(activeIndex + 1);
    } else if (delta > 48 && activeIndex > 0) {
      goToStop(activeIndex - 1);
    } else {
      // Smooth elastic snap back to current slide
      animateTrackToIndex(activeIndex);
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
          {/* LEFT: Continuous GSAP Vertical Filmstrip Photo Stage (7 cols) */}
          <div
            ref={photoStageRef}
            data-lenis-prevent
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className="relative flex min-h-[460px] select-none flex-col justify-end overflow-hidden bg-nile touch-none cursor-grab active:cursor-grabbing sm:min-h-[540px] lg:col-span-7 lg:min-h-[600px]"
          >
            {/* Smooth Vertical Filmstrip Track */}
            <div
              ref={trackRef}
              className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
            >
              {NILE_STOPS.map((stop, idx) => (
                <div
                  key={stop.id}
                  style={{ top: `${idx * 100}%` }}
                  className="absolute inset-x-0 h-full w-full overflow-hidden"
                >
                  <div
                    data-slide-img
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={stop.image}
                      alt={stop.alt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              ))}
            </div>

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
            <div className="relative my-4 w-full max-w-[220px] sm:my-6 sm:max-w-[240px]">
              <svg
                viewBox="0 0 220 320"
                className="mx-auto h-[215px] w-auto sm:h-[285px]"
                role="img"
                aria-label="Interactive Nile route map from Aswan to Luxor"
              >
                <path
                  d="M 54 22 Q 110 34 166 22 L 154 298 Q 110 306 66 298 Z"
                  fill="#F2EDE3"
                  stroke="#AD7D42"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />

                <path
                  d={RIVER_PATH_D}
                  fill="none"
                  stroke="#AD7D42"
                  strokeOpacity="0.28"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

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
                      "stroke-dashoffset 850ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />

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
