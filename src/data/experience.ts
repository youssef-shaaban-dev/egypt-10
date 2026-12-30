import type { ExperienceChapter } from "@/types/cms";

export const EXPERIENCE_CONTENT = {
  hero: {
    kicker: "The Experience",
    title: "Quiet Luxury Across Five Millennia",
    lead: "Every hotel, vessel, table, and private opening along the Egypt in 10 route is chosen for atmosphere, provenance, and serenity—never for spectacle.",
  },
  chapters: [
    {
      id: "sanctuaries",
      kicker: "01 · Heritage Sanctuaries",
      title: "Storied Hotels with Unrivaled Provenance",
      lead: "Rest where archaeologists, diplomats, and discerning travelers have gathered for over a century—reimagined with contemporary restraint.",
      details: [
        "Cairo & Giza: Pyramid-view suites at Marriott Mena House or Nile-facing serenity at Four Seasons Hotel Cairo at Nile Plaza.",
        "Aswan: The historic Palace Wing at Sofitel Legend Old Cataract, suspended above granite boulders and Elephantine Island.",
        "Luxor: Royal gardens at Sofitel Winter Palace or the intimate domed courtyards of Al Moudira on the tranquil West Bank.",
      ],
      image: {
        src: "/images/giza-cairo.webp",
        alt: "Private limestone terrace looking toward the Great Pyramids of Giza at dawn",
      },
    },
    {
      id: "nile-vessels",
      kicker: "02 · Three Nights Under Sail",
      title: "Boutique Dahabiyas & Intimate River Craft",
      lead: "Experience the Nile at the speed of wind and current—far removed from multi-deck cruise ships and crowded mooring quays.",
      details: [
        "Handcrafted traditional dahabiyas (4 to 8 suites) with teak sundecks, linen daybeds, and private chef kitchens.",
        "Exclusive moorings beside quiet river islands and the ancient sandstone quarries of Gebel el-Silsila.",
        "Option to book a private suite on curated small-ship sailings or charter an entire dahabiya for your party.",
      ],
      image: {
        src: "/images/nile-cruise.webp",
        alt: "Teak upper deck of a boutique luxury Nile dahabiya at golden hour",
      },
    },
    {
      id: "private-access",
      kicker: "03 · Scholarly Immersion",
      title: "Private Egyptologists & Uncrowded Hours",
      lead: "Walk through temples when stone still holds the cool hush of dawn or the amber stillness of twilight.",
      details: [
        "One dedicated senior Egyptologist accompanies you throughout your journey, ensuring narrative continuity from Old Kingdom Saqqara to New Kingdom Thebes.",
        "Choreographed early-morning arrivals at Giza, Karnak, and Edfu before peak visitor windows.",
        "Bespoke access available upon request for private after-hours openings of the Great Pyramid or Sphinx enclosure.",
      ],
      image: {
        src: "/images/luxor-temple.webp",
        alt: "Morning sunlight illuminating ancient carved sandstone columns in Luxor",
      },
    },
    {
      id: "gastronomy",
      kicker: "04 · Seasonal Gastronomy",
      title: "From Riverbank Lanterns to Contemporary Cairo",
      lead: "Egyptian hospitality expressed through heirloom ingredients, Nile-side simplicity, and intimate private settings.",
      details: [
        "Freshly baked baladi bread, Upper Egyptian hibiscus infusions, and slow-cooked clay-pot tagines prepared aboard your dahabiya.",
        "Private estate lunches beneath the date palms of Saqqara and candlelit farewell dinners in Luxor.",
        "Full accommodation of plant-based, gluten-free, kosher-style, and bespoke dietary preferences.",
      ],
      image: {
        src: "/images/private-dining.webp",
        alt: "Candlelit private dining table beside ancient sandstone architecture at twilight",
      },
    },
  ] satisfies ExperienceChapter[],
  conciergeStandards: [
    {
      title: "Tarmac-to-Suite Arrival",
      description:
        "Private airport concierge meets you directly at the jet bridge, expediting entry visas, immigration, and luggage while you relax.",
    },
    {
      title: "Curated Fleet & Aviation",
      description:
        "Late-model chauffeured Mercedes-Benz vehicles paired with vetted domestic flights between Cairo, Aswan, Abu Simbel, and Luxor.",
    },
    {
      title: "Unscripted Flexibility",
      description:
        "Want an extra hour reading on deck or a spontaneous visit to an artisan studio? Because every departure is private, the rhythm adapts to you.",
    },
  ],
} as const;
