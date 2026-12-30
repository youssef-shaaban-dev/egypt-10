"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Clean, Unobscured Left-to-Right Page Transition:
 * - Zero dark overlays, zero blur veils, zero visual blocking — pages remain 100% crisp and visible.
 * - On client-side navigation: gently wipes the incoming page into view from left to right
 *   via GPU-accelerated `clip-path` + subtle horizontal glide, paired with a hairline 2px gold progress sweep.
 * - Zero overhead on initial load (LCP untouched) and respects `prefers-reduced-motion`.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const isFirstRenderRef = useRef(true);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const content = contentRef.current;
    const bar = barRef.current;
    if (!content) return;

    const ctx = gsap.context(() => {
      gsap.killTweensOf([content, bar]);

      if (bar) {
        gsap
          .timeline()
          .set(bar, { scaleX: 0, opacity: 1, transformOrigin: "left center" })
          .to(bar, { scaleX: 1, duration: 0.62, ease: "power3.out" })
          .to(bar, { opacity: 0, duration: 0.28, ease: "power1.out" });
      }

      gsap.fromTo(
        content,
        {
          clipPath: "inset(0 100% 0 0)",
          x: -16,
        },
        {
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          duration: 0.72,
          ease: "power3.inOut",
          clearProps: "clipPath,transform",
        }
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <>
      {/* Subtle 2px Gold Top Progress Line */}
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold-soft to-gold opacity-0"
      />

      {/* Crisp Unobscured Page Content */}
      <div ref={contentRef}>{children}</div>
    </>
  );
}
