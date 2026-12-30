import Link from "next/link";
import { MessageCircle } from "lucide-react";
import {
  FOOTER_DISCOVER_LINKS,
  FOOTER_POLICY_LINKS,
  ROUTES,
} from "@/config/routes";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";

const ROUTE_HIGHLIGHTS = [
  { name: "CAIRO & GIZA", tag: "Pyramids, Saqqara & GEM" },
  { name: "ASWAN & ABU SIMBEL", tag: "Philae & Nubian Heritage" },
  { name: "UPPER NILE CRUISE", tag: "3 Nights · Kom Ombo & Edfu" },
  { name: "LUXOR", tag: "Valley of the Kings & Karnak" },
] as const;

const TRUST_BADGES = [
  "PRIVATE EGYPT JOURNEYS",
  "SENIOR EGYPTOLOGISTS",
  "24/7 CAIRO CONCIERGE",
] as const;

/**
 * Royal Midnight Navy (#06142A) Footer combining the client's navy brand color
 * with the refined 3-column architectural bracketed layout. Fits cleanly on one screen.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-gold/40 bg-[#06142A] text-white/85">
      <Container className="pt-11 pb-7 lg:pt-13 lg:pb-8">
        {/* Top 3-Column Architectural Grid */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT (Desktop) / BOTTOM (Mobile): Explore + The 10-Day Route */}
          <div className="order-3 space-y-6 lg:order-1 lg:col-span-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                Explore
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 lg:block lg:space-y-1.5">
                {FOOTER_DISCOVER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[11px] font-light uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-gold-soft"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                The 10-Day Route
              </p>
              <ul className="mt-3 space-y-1.5 text-[11px]">
                {ROUTE_HIGHLIGHTS.map((stop) => (
                  <li
                    key={stop.name}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gold/15 pb-1.5 last:border-b-0"
                  >
                    <span className="font-normal tracking-[0.14em] text-white/90">
                      {stop.name}
                    </span>
                    <span className="font-light text-gold-soft/85">
                      {stop.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CENTER: Bracketed Concierge Card + Social Circles */}
          <div className="order-2 flex flex-col items-center justify-center lg:order-2 lg:col-span-4 lg:pt-1">
            <div className="relative w-full max-w-sm px-7 py-6 text-center">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-4 border-y border-l border-gold-soft/45"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-y-0 right-0 w-4 border-y border-r border-gold-soft/45"
                aria-hidden="true"
              />

              <p className="font-serif text-base font-light tracking-wide text-white/90">
                Have questions? Contact us!
              </p>

              <a
                href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                className="mt-2.5 block font-sans text-2xl font-light tracking-[0.06em] text-white transition-colors hover:text-gold-soft sm:text-[1.7rem]"
              >
                {SITE_CONFIG.contact.phone}
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="mt-2.5 block text-xs font-light tracking-[0.08em] text-white/75 transition-colors hover:text-gold-soft"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={ROUTES.CONTACT}
                aria-label="Egypt in 10 Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/35 text-white/85 transition-colors hover:border-gold-soft hover:bg-gold hover:text-white"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={ROUTES.CONTACT}
                aria-label="Egypt in 10 Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/35 text-white/85 transition-colors hover:border-gold-soft hover:bg-gold hover:text-white"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Egypt in 10 WhatsApp Concierge"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/35 text-white/85 transition-colors hover:border-gold-soft hover:bg-gold hover:text-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* RIGHT (Desktop) / TOP (Mobile): Brand Logo + Statement + Office Address */}
          <div className="order-1 flex flex-col items-center text-center lg:order-3 lg:col-span-4 lg:items-end lg:text-right">
            <Link
              href={ROUTES.HOME}
              className="inline-flex items-center focus-visible:outline-none"
              aria-label={`${SITE_CONFIG.name} — Home`}
            >
              <BrandLogo tone="light" className="h-12 w-auto sm:h-14 lg:h-15" />
            </Link>

            <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.26em] text-gold-soft">
              The Signature Journey Through Egypt
            </p>

            <p className="mt-2.5 max-w-sm text-xs font-light leading-relaxed text-white/75">
              Private, scholar-led 10-day journeys across Cairo, Giza, Saqqara,
              Aswan, Abu Simbel, three serene nights on the Nile, and the
              monumental temples of Luxor.
            </p>

            <div className="mt-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft">
                Office Address
              </p>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-white/80">
                {SITE_CONFIG.contact.cairoOffice}
              </p>
              <p className="mt-0.5 text-xs font-light text-white/60">
                {SITE_CONFIG.contact.luxorOffice}
              </p>
            </div>
          </div>
        </div>

        {/* Middle Trust Credentials & Journey Signature Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-y border-gold/25 py-4 text-center lg:flex-row lg:items-center lg:text-left">
          <div className="flex flex-wrap justify-center gap-2 lg:justify-start lg:gap-2.5">
            {TRUST_BADGES.map((badge) => (
              <span
                key={badge}
                className="border border-gold-soft/25 bg-[#0D203C] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/85"
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-soft">
            10 Days · 9 Nights · 3 Nights on the Nile
          </p>
        </div>

        {/* Bottom Copyright & Legal Policy Links */}
        <div className="mt-5 flex flex-col items-center justify-between gap-3 text-center text-[11px] text-white/60 sm:flex-row sm:text-left">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 uppercase tracking-[0.16em] sm:justify-end">
            {FOOTER_POLICY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-gold-soft"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
