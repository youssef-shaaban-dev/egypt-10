"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS, ROUTES } from "@/config/routes";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";

const PHOTO_HERO_ROUTES = new Set<string>([
  ROUTES.HOME,
  ROUTES.OUR_STORY,
  ROUTES.THE_JOURNEY,
  ROUTES.THE_EXPERIENCE,
  ROUTES.TRAVEL_GUIDE,
  ROUTES.BLOG,
  ROUTES.CONTACT,
]);

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);

  const mobileOpen = openMenuPath === pathname;
  const hasDarkHero = PHOTO_HERO_ROUTES.has(pathname);
  const transparentMode = hasDarkHero && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, y / maxScroll) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background body scroll when full-screen mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const toggleMobileMenu = () => {
    setOpenMenuPath((prev) => (prev === pathname ? null : pathname));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          mobileOpen
            ? "bg-transparent text-ivory"
            : transparentMode
              ? "bg-gradient-to-b from-[#06142A]/75 via-[#06142A]/30 to-transparent text-ivory"
              : "border-b border-gold/25 bg-ivory/95 text-nile backdrop-blur-md"
        }`}
      >
        <Container>
          <div className="flex h-20 items-center justify-between lg:h-24">
            {/* Brand Logo (Transparent WebP + PNG fallback) */}
            <Link
              href={ROUTES.HOME}
              onClick={() => setOpenMenuPath(null)}
              className="group relative z-50 flex shrink-0 items-center focus-visible:outline-none"
              aria-label={`${SITE_CONFIG.name} — Home`}
            >
              <BrandLogo
                tone={transparentMode || mobileOpen ? "light" : "dark"}
                priority
                className="h-11 w-auto sm:h-13 lg:h-[3.65rem]"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 lg:flex"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                      active
                        ? transparentMode
                          ? "text-gold-soft"
                          : "text-gold"
                        : transparentMode
                          ? "text-ivory/90 hover:text-gold-soft"
                          : "text-nile/85 hover:text-gold-deep"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px ${
                          transparentMode ? "bg-gold-soft" : "bg-gold"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button href={ROUTES.CONTACT} variant="gold" size="sm">
                Contact Us
              </Button>
            </div>

            {/* Luxury Animated Hamburger / Close Button (Mobile & Tablet) */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={`relative z-50 inline-flex h-12 w-12 items-center justify-center border transition-all duration-300 lg:hidden cursor-pointer ${
                mobileOpen
                  ? "border-gold/60 bg-gold/15 text-ivory"
                  : transparentMode
                    ? "border-ivory/35 bg-[#121110]/35 text-ivory backdrop-blur-xs hover:border-gold"
                    : "border-gold/40 bg-alabaster text-nile hover:border-gold"
              }`}
            >
              <span className="relative flex h-5 w-6 flex-col items-center justify-center">
                <span
                  className={`absolute h-[1.5px] w-6 bg-current transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-2"
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-4 bg-gold transition-all duration-300 ${
                    mobileOpen ? "scale-x-0 opacity-0" : "translate-x-1 opacity-100"
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-6 bg-current transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-2"
                  }`}
                />
              </span>
            </button>
          </div>
        </Container>

        {/* Subtle Gold Editorial Reading Progress Hairline */}
        {scrolled && !mobileOpen && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gold/15"
            aria-hidden="true"
          >
            <div
              className="h-full origin-left bg-gold transition-transform duration-150"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        )}
      </header>

      {/* Luxury Full-Screen Animated Mobile Menu Overlay */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#06142A]/98 text-ivory backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="h-20 shrink-0 border-b border-gold/15" aria-hidden="true" />

        <Container className="flex-1 overflow-y-auto pt-6 pb-8">
          <nav aria-label="Mobile" className="divide-y divide-gold/15">
            {PRIMARY_NAV_ITEMS.map((item, idx) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  style={{
                    transitionDelay: mobileOpen ? `${idx * 45 + 80}ms` : "0ms",
                  }}
                  className={`group flex items-baseline justify-between py-4 transition-all duration-500 ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <span
                    className={`font-serif text-3xl font-light tracking-wide transition-colors ${
                      active
                        ? "italic text-gold-soft"
                        : "text-ivory group-hover:text-gold-soft"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold/70">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div
            style={{ transitionDelay: mobileOpen ? "320ms" : "0ms" }}
            className={`mt-8 transition-all duration-500 ${
              mobileOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
          >
            <Button
              href={ROUTES.CONTACT}
              variant="gold"
              size="lg"
              className="w-full"
            >
              Contact Us
            </Button>
          </div>
        </Container>

        {/* Bottom Concierge Details inside Mobile Menu */}
        <div className="border-t border-gold/20 py-5">
          <Container className="flex flex-col items-center justify-between gap-2 text-center text-xs text-ivory/65 sm:flex-row">
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
              className="tracking-wider text-gold-soft"
            >
              {SITE_CONFIG.contact.phone}
            </a>
            <span>{SITE_CONFIG.contact.email}</span>
          </Container>
        </div>
      </div>
    </>
  );
}
