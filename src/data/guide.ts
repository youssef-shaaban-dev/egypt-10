import type { FaqItem, TravelGuideSection } from "@/types/cms";

export const TRAVEL_GUIDE_CONTENT = {
  hero: {
    kicker: "Egypt Travel Guide",
    title: "Preparing for Your 10-Day Journey",
    lead: "Practical counsel from our Cairo and Luxor specialists—covering seasonal light, private entry formalities, packing for the Nile, and cultural etiquette.",
  },
  sections: [
    {
      id: "when-to-travel",
      kicker: "01 · Seasons & Light",
      title: "When to Experience Egypt",
      summary:
        "Egypt enjoys clear skies year-round, with October through April offering the most temperate daytime warmth for open-air temple exploration and Nile sailing.",
      keyPoints: [
        {
          label: "October – November",
          detail:
            "Crisp autumn light, warm Nile breezes (24–28°C), and ideal sailing winds between Aswan and Luxor.",
        },
        {
          label: "December – February",
          detail:
            "Cooler desert mornings (18–23°C) with crystalline visibility at Giza and Abu Simbel; pack cashmere layers for river evenings.",
        },
        {
          label: "March – April",
          detail:
            "Longer golden afternoons and blossoming hotel gardens in Luxor and Aswan, ahead of summer heat.",
        },
        {
          label: "May – September",
          detail:
            "Quiet monuments and dramatic desert light; we shift temple visits to dawn (06:00) and reserve midday for air-conditioned sanctuaries and pools.",
        },
      ],
    },
    {
      id: "visas-arrival",
      kicker: "02 · Entry & Aviation",
      title: "Visas, Flights & Seamless Arrival",
      summary:
        "From the moment your aircraft touches down in Cairo, our concierge team removes every layer of airport friction.",
      keyPoints: [
        {
          label: "Visa on Arrival / e-Visa",
          detail:
            "Most North American, European, UK, and Australian passport holders obtain an e-Visa prior to travel or let our tarmac host secure the entry stamp on arrival.",
        },
        {
          label: "Domestic Flights",
          detail:
            "All internal flights (Cairo–Aswan, Aswan–Abu Simbel, Luxor–Cairo) are booked and monitored by our operations desk with private transfers at every terminal.",
        },
        {
          label: "Luggage Allowance",
          detail:
            "Domestic segments accommodate 23kg checked luggage plus carry-on; we arrange advance luggage forwarding whenever needed.",
        },
      ],
    },
    {
      id: "wardrobe",
      kicker: "03 · Packing & Etiquette",
      title: "What to Wear Along the Nile",
      summary:
        "Breathable natural fabrics, neutral palettes, and thoughtful footwear make moving from desert limestone to candlelit decks effortless.",
      keyPoints: [
        {
          label: "Daytime Exploration",
          detail:
            "Lightweight linen, cotton, wide-brimmed sun hat, UV sunglasses, and cushioned walking shoes suited for uneven ancient stone.",
        },
        {
          label: "Sacred Sites",
          detail:
            "Modest shoulders and knees when visiting Historic Cairo mosques; lightweight silk or linen scarves are ideal.",
        },
        {
          label: "Nile Evenings",
          detail:
            "Relaxed resort elegance for deck dinners and heritage hotel terraces, plus a light shawl or jacket for winter river breezes.",
        },
      ],
    },
    {
      id: "wellbeing",
      kicker: "04 · Comfort & Safety",
      title: "Health, Currency & Peace of Mind",
      summary:
        "Egypt’s primary heritage corridors—Cairo, Aswan, the Upper Nile, and Luxor—are warmly welcoming and meticulously managed for private travelers.",
      keyPoints: [
        {
          label: "Hydration & Dining",
          detail:
            "Chilled bottled mineral water is stocked in every vehicle and cabin; all partner hotels and dahabiyas adhere to international culinary hygiene standards.",
        },
        {
          label: "Gratuities & Currency",
          detail:
            "Major hotels accept international cards, while small Egyptian Pound notes are handy for artisan boutiques. We provide a clear, transparent tipping guide before departure.",
        },
        {
          label: "24/7 Local Support",
          detail:
            "Every guest receives a direct WhatsApp line to our Cairo and Luxor operations directors throughout the 10-day journey.",
        },
      ],
    },
  ] satisfies TravelGuideSection[],
  faqs: [
    {
      id: "faq-1",
      category: "Planning",
      question: "How far in advance should we reserve our Egypt in 10 journey?",
      answer:
        "For peak travel months (October through April) and private dahabiya charters, we recommend inquiring 4 to 8 months ahead to secure preferred Pyramid-view suites at Mena House and Palace Wing rooms at Old Cataract. However, our local relationships frequently allow us to arrange exceptional departures on shorter notice.",
    },
    {
      id: "faq-2",
      category: "Nile Sailing",
      question: "What is the difference between a luxury dahabiya and a boutique Nile cruise?",
      answer:
        "A dahabiya is a traditional twin-masted sailing vessel with 4 to 8 suites, offering whisper-quiet wind-assisted passage, flexible timing, and access to secluded islands and Gebel el-Silsila where large cruise ships cannot dock. Boutique five-star motor vessels offer slightly larger plunge pools and gym facilities while maintaining intimate service. We help you choose the ideal vessel for your party and dates.",
    },
    {
      id: "faq-3",
      category: "Private Access",
      question: "Can you arrange private after-hours access to the Great Pyramid or Sphinx?",
      answer:
        "Yes. Through official Ministry of Tourism and Antiquities protocols, we can coordinate private openings of the Great Pyramid of Khufu, the Sphinx enclosure, or select temples in Luxor. These permits require advance application and carry a separate government conservation fee.",
    },
    {
      id: "faq-4",
      category: "Logistics",
      question: "Is the 10-day itinerary suitable for families or multigenerational travelers?",
      answer:
        "Absolutely. Because every Egypt in 10 journey is 100% private, we calibrate walking distances, museum pacing, and afternoon rest windows around every generation—from curious young travelers to grandparents who prefer unhurried mornings.",
    },
    {
      id: "faq-5",
      category: "Planning",
      question: "Can we customize the 10-day route or add a Red Sea or Siwa Oasis extension?",
      answer:
        "Our 10-day arc is a perfected blueprint, never a rigid template. Many guests add 3 nights of desert stillness in Siwa Oasis, coastal relaxation along the Red Sea, or a private culinary day in Alexandria.",
    },
  ] satisfies FaqItem[],
} as const;
