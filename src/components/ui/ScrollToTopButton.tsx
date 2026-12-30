"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUp } from "lucide-react";

const RADIUS = 21.5;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * 60/120fps Silky Scroll-to-Top Progress Ring:
 * Updates SVG strokeDashoffset directly via gsap.ticker + smooth lerp (zero React re-renders
 * during scroll, zero CSS transition lag — moves instantaneously with Lenis smooth scroll).
 */
export function ScrollToTopButton() {
  const ringRef = useRef<SVGCircleElement | null>(null);
  const currentProgressRef = useRef(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const tick = () => {
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const target =
        maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;

      // Smooth frame-synced interpolation for liquid-smooth ring motion
      const next =
        currentProgressRef.current + (target - currentProgressRef.current) * 0.22;
      currentProgressRef.current =
        Math.abs(target - next) < 0.0005 ? target : next;

      ring.style.strokeDashoffset = String(
        CIRCUMFERENCE * (1 - currentProgressRef.current)
      );

      const shouldShow = scrollY > 240;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll back to top"
      className={`group fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#121110]/92 text-ivory shadow-[0_14px_34px_-8px_rgba(18,17,16,0.48)] backdrop-blur-md transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#121110] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold sm:right-7 sm:bottom-7 sm:h-13 sm:w-13 cursor-pointer ${
        visible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-90 opacity-0"
      }`}
    >
      {/* Frame-Synced Circular Gold Progress Ring */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="rgba(217, 181, 122, 0.18)"
          strokeWidth="1.6"
        />
        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="#D9B57A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>

      <ArrowUp
        className="relative z-10 h-4 w-4 text-gold-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-ivory"
        strokeWidth={1.65}
        aria-hidden="true"
      />
    </button>
  );
}
