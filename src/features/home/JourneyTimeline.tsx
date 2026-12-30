"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ItineraryDay } from "@/types/cms";
import { SIGNATURE_ITINERARY } from "@/data/itinerary";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface JourneyTimelineProps {
  onSelectDay?: (dayId: string) => void;
}

interface JourneyDayCard3DProps {
  day: ItineraryDay;
  index: number;
  isDraggingRef: React.RefObject<boolean>;
  onSelect: (dayId: string) => void;
}

/**
 * Refined 3D Luxury Day Card:
 * - Slow, silky cursor-tracked 3D tilt (suppressed while dragging the slider).
 * - Multi-layer Z-depth (`translateZ`) + gentle gold specular sheen.
 */
function JourneyDayCard3D({
  day,
  index,
  isDraggingRef,
  onSelect,
}: JourneyDayCard3DProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || isDraggingRef.current) return;
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    gsap.to(card, {
      rotateY: normX * 5.5,
      rotateX: -normY * 4.5,
      y: -7,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });

    if (sheen) {
      const pctX = (x / rect.width) * 100;
      const pctY = (y / rect.height) * 100;
      sheen.style.opacity = "1";
      sheen.style.background = `radial-gradient(circle 220px at ${pctX}% ${pctY}%, rgba(217, 181, 122, 0.2), rgba(173, 125, 66, 0.05) 45%, transparent 75%)`;
    }
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (card) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (sheen) {
      sheen.style.opacity = "0";
    }
  };

  return (
    <div className="shrink-0 [perspective:1100px]">
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(day.id)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative flex h-full w-[82vw] max-w-[310px] flex-col justify-between border border-gold/40 bg-alabaster text-left shadow-[0_18px_38px_-18px_rgba(6,20,42,0.28),0_2px_0_0_rgba(173,125,66,0.22)] transition-[border-color,box-shadow] duration-500 will-change-transform [transform-style:preserve-3d] hover:border-gold hover:shadow-[0_32px_58px_-20px_rgba(6,20,42,0.36),0_0_0_1px_rgba(173,125,66,0.42)] sm:w-[328px] sm:max-w-none cursor-pointer"
      >
        {/* Subtle Gold Specular Light Sheen */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500"
        />

        {/* Delicate inner architectural double-frame accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] border border-gold/15 transition-colors duration-500 group-hover:border-gold/30"
        />

        {/* Floating 3D Image Plate */}
        <div className="relative p-3 pb-0 [transform:translateZ(20px)] [transform-style:preserve-3d]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand shadow-[0_12px_24px_-12px_rgba(6,20,42,0.35)]">
            <Image
              src={day.image.src}
              alt={day.image.alt}
              fill
              draggable={false}
              sizes="330px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute top-3 left-3 border border-gold/40 bg-[#121110]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-soft backdrop-blur-xs [transform:translateZ(12px)]">
              {day.dayCode}
            </span>
            <span className="absolute bottom-3 right-3 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/90">
              {String(index + 1).padStart(2, "0")}/10
            </span>
          </div>
        </div>

        {/* Floating 3D Card Body */}
        <div className="relative flex flex-1 flex-col justify-between p-6 [transform:translateZ(12px)]">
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

          <div className="mt-6 flex items-center justify-between border-t border-gold/25 pt-4 text-[10px] font-medium uppercase tracking-[0.22em] text-nile/80 transition-colors group-hover:text-gold-deep">
            <span>Inspect {day.dayCode}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

/**
 * Silky GSAP-Powered 3D Horizontal Journey Slider:
 * - Zero jerky CSS scroll-snap fighting mouse drag.
 * - Arrow buttons, numbered index, and mouse drag all glide smoothly via GSAP `power3.out` inertia.
 */
export function JourneyTimeline({ onSelectDay }: JourneyTimelineProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const lastClientXRef = useRef(0);
  const velocityRef = useRef(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const totalDays = SIGNATURE_ITINERARY.length;

  const syncScrollMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;
    const ratio =
      maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0;

    setScrollProgress(ratio);
    setCanPrev(current > 8);
    setCanNext(current < maxScroll - 8);
    setActiveIndex(
      Math.min(totalDays - 1, Math.max(0, Math.round(ratio * (totalDays - 1))))
    );
  }, [totalDays]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    syncScrollMetrics();
    el.addEventListener("scroll", syncScrollMetrics, { passive: true });
    window.addEventListener("resize", syncScrollMetrics, { passive: true });
    return () => {
      el.removeEventListener("scroll", syncScrollMetrics);
      window.removeEventListener("resize", syncScrollMetrics);
    };
  }, [syncScrollMetrics]);

  // Silky GSAP scroll animator (unhurried, fluid deceleration)
  const animateScrollTo = useCallback((targetLeft: number, duration = 0.95) => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const clamped = Math.max(0, Math.min(maxScroll, targetLeft));

    gsap.killTweensOf(el);
    gsap.to(el, {
      scrollLeft: clamped,
      duration,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardStep = window.innerWidth < 640 ? window.innerWidth * 0.84 : 356;
    const target =
      el.scrollLeft + (direction === "next" ? cardStep : -cardStep);
    animateScrollTo(target, 0.95);
  };

  const scrollToDayIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft =
      totalDays > 1 ? (index / (totalDays - 1)) * maxScroll : 0;
    animateScrollTo(targetLeft, 1.05);
  };

  // Silky desktop mouse drag with inertia glide on release
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    gsap.killTweensOf(el);
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    lastClientXRef.current = e.clientX;
    dragStartScrollLeftRef.current = el.scrollLeft;
    velocityRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    const deltaTotal = e.clientX - dragStartXRef.current;
    const deltaStep = e.clientX - lastClientXRef.current;
    lastClientXRef.current = e.clientX;
    velocityRef.current = deltaStep;

    if (Math.abs(deltaTotal) > 6) {
      hasDraggedRef.current = true;
      e.preventDefault();
      const targetLeft = dragStartScrollLeftRef.current - deltaTotal;
      gsap.to(scrollRef.current, {
        scrollLeft: targetLeft,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const stopMouseDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const el = scrollRef.current;
    if (el && hasDraggedRef.current && Math.abs(velocityRef.current) > 1.5) {
      // Soft inertia glide after mouse release
      const momentumTarget = el.scrollLeft - velocityRef.current * 14;
      animateScrollTo(momentumTarget, 0.9);
    }

    window.setTimeout(() => {
      hasDraggedRef.current = false;
    }, 60);
  };

  const handleCardClick = (dayId: string) => {
    if (hasDraggedRef.current) return;
    onSelectDay?.(dayId);
    const target = document.getElementById("day-by-day-itinerary");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-label="10-Day Visual Journey Timeline"
      className="relative overflow-hidden border-b border-gold/25 bg-sand/55 py-16 lg:py-22"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="The 10-Day Arc"
            title="From Giza’s Pyramids to Ancient Thebes"
            lead="Follow the timeless arc of Egypt—Cairo, Giza, Saqqara, Aswan, Abu Simbel, three nights on the Nile, Kom Ombo, Edfu, and Luxor."
          />

          {/* Refined Counter + Navigation Controls */}
          <div className="flex shrink-0 items-center justify-between gap-5 md:justify-end">
            <div className="flex items-baseline gap-1.5 font-serif">
              <span className="text-2xl font-light text-nile">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-xs text-gold-deep">/</span>
              <span className="text-sm text-muted">
                {String(totalDays).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                disabled={!canPrev}
                aria-label="Scroll timeline left"
                className="inline-flex h-11 w-11 items-center justify-center border border-gold/45 bg-ivory text-nile transition-colors hover:border-gold hover:bg-gold hover:text-ivory disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                disabled={!canNext}
                aria-label="Scroll timeline right"
                className="inline-flex h-11 w-11 items-center justify-center border border-gold bg-gold text-ivory transition-colors hover:bg-gold-deep disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* Horizontal 3D-Elevated Draggable Card Track (zero jerky snap!) */}
      <MotionReveal className="relative mt-10 lg:mt-12">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-20 bg-gradient-to-l from-[#f5f1e9] to-transparent lg:block"
          aria-hidden="true"
        />

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopMouseDrag}
          onMouseLeave={stopMouseDrag}
          className="flex gap-6 overflow-x-auto px-5 pt-5 pb-12 select-none cursor-grab active:cursor-grabbing sm:gap-7 sm:px-8 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SIGNATURE_ITINERARY.map((day, idx) => (
            <JourneyDayCard3D
              key={day.id}
              day={day}
              index={idx}
              isDraggingRef={isDraggingRef}
              onSelect={handleCardClick}
            />
          ))}
        </div>
      </MotionReveal>

      {/* Bottom Architectural Progress Hairline & Numbered Day Index */}
      <Container className="mt-1">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="relative h-[1.5px] flex-1 overflow-hidden bg-gold/25">
            <div
              className="h-full origin-left bg-gold transition-transform duration-300 ease-out"
              style={{
                transform: `scaleX(${Math.max(0.1, scrollProgress)})`,
              }}
            />
          </div>

          <div
            className="flex items-center justify-between gap-1 overflow-x-auto sm:gap-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Jump to day"
          >
            {SIGNATURE_ITINERARY.map((day, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => scrollToDayIndex(idx)}
                  aria-label={`Jump to ${day.dayCode}`}
                  className={`group relative flex flex-col items-center px-1.5 py-1 transition-colors duration-300 cursor-pointer ${
                    isCurrent
                      ? "text-gold-deep"
                      : "text-muted/70 hover:text-nile"
                  }`}
                >
                  <span
                    className={`font-serif text-xs tracking-wider transition-all duration-300 sm:text-sm ${
                      isCurrent
                        ? "scale-110 font-semibold italic"
                        : "font-light"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`mt-1 h-[1.5px] transition-all duration-300 ${
                      isCurrent
                        ? "w-4 bg-gold"
                        : "w-1.5 bg-gold/25 group-hover:w-3 group-hover:bg-gold/60"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
