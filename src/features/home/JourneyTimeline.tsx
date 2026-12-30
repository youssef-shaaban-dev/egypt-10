"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
 * Upgraded 3D Horizontal Journey Slider:
 * - Click-and-drag desktop mouse scrolling + native smooth touch swipe on mobile.
 * - Live golden scroll progress bar, active day counter (01 / 10), and clickable day jump dots.
 * - Soft editorial edge fade + disabled boundary states on arrows.
 */
export function JourneyTimeline({ onSelectDay }: JourneyTimelineProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);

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
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0;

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

  const scrollTrack = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardStep = window.innerWidth < 640 ? window.innerWidth * 0.84 : 356;
    el.scrollBy({
      left: direction === "next" ? cardStep : -cardStep,
      behavior: "smooth",
    });
  };

  const scrollToDayIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = totalDays > 1 ? (index / (totalDays - 1)) * maxScroll : 0;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  // Smooth desktop mouse drag-to-scroll
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragStartScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const delta = x - dragStartXRef.current;
    if (Math.abs(delta) > 6) {
      hasDraggedRef.current = true;
      e.preventDefault();
      scrollRef.current.scrollLeft = dragStartScrollLeftRef.current - delta * 1.15;
    }
  };

  const stopMouseDrag = () => {
    isDraggingRef.current = false;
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

      {/* Horizontal 3D-Elevated Draggable Card Track */}
      <MotionReveal className="relative mt-10 lg:mt-12">
        {/* Soft right-edge fade hint on desktop */}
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
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pt-3 pb-8 select-none cursor-grab active:cursor-grabbing sm:gap-7 sm:px-8 lg:px-12 [perspective:1200px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SIGNATURE_ITINERARY.map((day, idx) => (
            <button
              key={day.id}
              type="button"
              onClick={() => handleCardClick(day.id)}
              className="group relative flex w-[82vw] max-w-[310px] shrink-0 snap-start flex-col justify-between border border-gold/35 bg-alabaster text-left shadow-[0_14px_34px_-16px_rgba(6,20,42,0.22)] transition-all duration-500 ease-out [transform-style:preserve-3d] hover:-translate-y-2 hover:[transform:translateY(-8px)_rotateX(2deg)_rotateY(-2deg)] hover:border-gold hover:shadow-[0_26px_48px_-16px_rgba(6,20,42,0.32),0_0_0_1px_rgba(173,125,66,0.35)] sm:w-[325px] sm:max-w-none cursor-pointer"
            >
              {/* Framed Top Editorial Image */}
              <div className="p-2.5 pb-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  <Image
                    src={day.image.src}
                    alt={day.image.alt}
                    fill
                    draggable={false}
                    sizes="330px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/55 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 bg-[#121110]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-soft backdrop-blur-xs">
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

      {/* Bottom Architectural Progress Hairline & Numbered Day Index (Zero generic bullets) */}
      <Container className="mt-2">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          {/* Continuous Gold Progress Bar */}
          <div className="relative h-[1.5px] flex-1 overflow-hidden bg-gold/25">
            <div
              className="h-full origin-left bg-gold transition-transform duration-200 ease-out"
              style={{
                transform: `scaleX(${Math.max(0.1, scrollProgress)})`,
              }}
            />
          </div>

          {/* Architectural Numbered Day Ruler (01 .. 10) */}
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
                      isCurrent ? "italic font-semibold scale-110" : "font-light"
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
