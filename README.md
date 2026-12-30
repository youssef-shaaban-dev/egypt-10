# Egypt in 10 — The Signature Journey Through Egypt

A luxury editorial travel web application for **Egypt in 10**, showcasing signature 10-day private journeys across Cairo, Giza, Saqqara, Aswan, Abu Simbel, a 3-night Nile sailing, Kom Ombo, Edfu, and Luxor.

Engineered with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling for high Core Web Vitals and quiet-luxury polish across desktop and mobile.

---

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, Turbopack, Cache Components, Partial Prefetching)
- **Language**: TypeScript 5 (`strict: true`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Typography**: `Cormorant Garamond` (editorial serif display) + `Plus Jakarta Sans` (refined sans body) via `next/font/google`
- **Motion & Smooth Scroll**: GSAP 3 + ScrollTrigger, Lenis
- **Icons**: Lucide React + custom minimal SVG brand/social marks

---

## Sitemap & Routes (10 Static Pages)

| Page | Route |
|---|---|
| Home | `/` |
| Our Story | `/our-story` |
| The Journey | `/10-day-egypt-tour` |
| The Experience | `/egypt-travel-experience` |
| Travel Guide | `/egypt-travel-guide` |
| Blog | `/blog` |
| Contact Us | `/contact-us` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-and-conditions` |
| Payment & Cancellation Policy | `/payment-and-cancellation-policy` |

All routes are centralized in `src/config/routes.ts` and statically prerendered during `pnpm build`.

---

## Key Features

- **Editorial Home Experience (`/`)**:
  - Centered luxury **Pyramids of Giza Hero** with subtle GSAP parallax and floating trip quick-stats (`10 Days · 9 Nights · 3 Nights on the Nile`).
  - **Layered Gallery Diptych** (`EditorialOverview`) with GSAP scroll parallax.
  - **3D Draggable 10-Day Journey Slider** (`JourneyTimeline`) with cursor-tracked 3D tilt, GSAP momentum inertia, gold progress hairline, and numbered day index (`01`–`10`).
  - **Single-Viewport Master-Detail Itinerary** (`ExpandableItinerary`) with downloadable itinerary dossier and direct booking CTAs.
  - **Interactive Nile Route Showcase** (`NileCruiseBand`) with a photo-scoped vertical filmstrip, live pointer drag, GSAP `expo.out` transitions, and animated SVG Nile river map (`Aswan → Kom Ombo → Edfu → Luxor`).
  - **Expanding Editorial Panels** (`DifferencePillars`) linking directly to deep-dive sections.
  - **Who Is Behind the Journey?** (`TeamTrustBlock`) with direct Cairo concierge contact details.
- **Global Luxury Polish**:
  - Responsive transparent-to-ivory `SiteHeader` with full-screen animated mobile menu and gold reading progress hairline.
  - Unobscured Left-to-Right `PageTransition` (`clip-path` + 2px gold sweep).
  - Frame-synced 60/120fps `ScrollToTopButton` with live SVG gold progress ring.
  - Transparent `BrandLogo` assets in `WebP` + `PNG` fallback (light & dark variants) and `SVG` icon registered in `src/app/layout.tsx`.
  - CMS-ready data modules in `src/data/` typed via `src/types/cms.ts`.

---

## Project Structure

```text
public/
  brand/                # Transparent WebP/PNG logos (dark & light) + SVG logo & icon
  images/               # Optimized WebP editorial photography
scripts/
  process-logo.mjs      # Transparent logo background removal & dual-tone export utility
src/
  app/                  # Next.js App Router pages, root layout, and globals.css
  components/
    layout/             # SiteHeader, SiteFooter, SmoothScrollProvider, PageTransition
    ui/                 # BrandLogo, Button, Container, PageHero, SectionHeading, ScrollToTopButton, etc.
  config/               # Centralized routes.ts and site.ts metadata
  data/                 # CMS-ready content modules (itinerary, home, experience, guide, blog, story, policies)
  features/             # Domain-specific sections (hero, home, guide, blog, contact)
  types/                # Strict TypeScript interfaces (cms.ts)
```

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Type-check, lint, and build for production
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) to preview the application.
