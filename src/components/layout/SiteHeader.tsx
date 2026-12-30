"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS, ROUTES } from "@/config/routes";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);

  const mobileOpen = openMenuPath === pathname;
  const isHome = pathname === ROUTES.HOME;
  const transparentMode = isHome && !scrolled && !mobileOpen;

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparentMode
          ? "bg-gradient-to-b from-nile/65 via-nile/25 to-transparent text-ivory"
          : "bg-ivory/95 text-nile backdrop-blur-md border-b border-gold/25"
      }`}
    >
      <Container>
        <div className="flex h-18 items-center justify-between sm:h-20 lg:h-24">
          {/* Brand Logo (Transparent WebP + PNG fallback) */}
          <Link
            href={ROUTES.HOME}
            className="group flex shrink-0 items-center focus-visible:outline-none"
            aria-label={`${SITE_CONFIG.name} — Home`}
          >
            <BrandLogo
              tone={transparentMode ? "light" : "dark"}
              priority
              className="h-10 w-auto sm:h-12 lg:h-[3.65rem]"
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
                      ? "text-gold"
                      : transparentMode
                        ? "text-ivory/90 hover:text-gold-soft"
                        : "text-nile/85 hover:text-gold"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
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

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() =>
              setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Subtle Gold Editorial Reading Progress Hairline */}
      {scrolled && (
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold/25 bg-ivory text-nile lg:hidden">
          <Container className="py-8">
            <nav aria-label="Mobile" className="flex flex-col gap-5">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`font-serif text-2xl font-light transition-colors ${
                      active ? "text-gold" : "text-nile hover:text-gold"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-gold/25 pt-6">
                <Button href={ROUTES.CONTACT} variant="nile" className="w-full">
                  Contact Us
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
