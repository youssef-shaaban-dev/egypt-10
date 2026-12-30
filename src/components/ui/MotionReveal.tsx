"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Quiet-luxury ScrollTrigger reveal engineered to NEVER leave blank sections.
 * - On mobile (<768px) or prefers-reduced-motion: renders immediately with zero opacity hiding.
 * - On desktop: starts already clearly visible (opacity 0.85, subtle 14px glide) and triggers early
 *   at "top 97%" so users never encounter an empty gap even during fast scrolling.
 */
export function MotionReveal({
  children,
  className = "",
  delay = 0,
  y = 14,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    // Never hide or delay content on mobile or reduced-motion viewports
    if (prefersReducedMotion || isMobile) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.82, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          delay: Math.min(delay, 0.16),
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 97%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
