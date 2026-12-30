import type { ItineraryDay } from "@/types/cms";

export const SIGNATURE_ITINERARY: readonly ItineraryDay[] = [
  {
    id: "day-01",
    dayNumber: 1,
    dayCode: "Day 01",
    location: "Cairo",
    region: "Lower Egypt",
    title: "Arrival in Cairo & Private Nile Twilight",
    subtitle: "VIP tarmac meet-and-assist, Zamalek welcome, and quiet decompression",
    summary:
      "Step off your international flight directly into our private airport concierge lounge while visas and luggage are seamlessly handled. Transfer by chauffeured Mercedes-Maybach or V-Class to your heritage suite overlooking the Nile or the Giza Plateau, with an evening briefing over hibiscus tea and contemporary Egyptian mezze.",
    highlights: [
      "Fast-track immigration & private lounge arrival at Cairo International Airport",
      "Check-in at your curated Cairo sanctuary (Marriott Mena House or Four Seasons Nile Plaza)",
      "Unrushed sunset welcome with your dedicated private Egyptologist",
    ],
    stay: "Marriott Mena House (Pyramid View Suite) or Four Seasons Hotel Cairo at Nile Plaza",
    meals: "Welcome Dinner",
    privateAccessNote: "Dedicated airport host from aircraft gate to private vehicle.",
    image: {
      src: "/images/hero-poster.webp",
      alt: "The Great Pyramids of Giza glowing in golden sunset light",
    },
  },
  {
    id: "day-02",
    dayNumber: 2,
    dayCode: "Day 02",
    location: "Giza & Saqqara",
    region: "Lower Egypt",
    title: "The Giza Plateau, Sphinx & Step Pyramid of Saqqara",
    subtitle: "Tracing the architectural evolution of the Old Kingdom before the midday sun",
    summary:
      "Begin at first light on the Giza Plateau alongside your senior Egyptologist, exploring the Great Pyramid of Khufu, the valley temple of Khafre, and the Great Sphinx before crowds gather. Continue south to the palm groves of Saqqara to stand before Imhotep’s Step Pyramid of Djoser and the exquisitely carved mastaba tombs.",
    highlights: [
      "Early-morning entry to the Giza Plateau and panoramic desert ridge",
      "Private scholar-led study of the Step Pyramid complex and Serapeum at Saqqara",
      "Long shaded lunch at a private countryside estate overlooking the palm groves",
    ],
    stay: "Marriott Mena House or Four Seasons Hotel Cairo at Nile Plaza",
    meals: "Breakfast, Private Estate Lunch",
    privateAccessNote:
      "Optional after-hours private opening of the Great Pyramid or Sphinx enclosure upon advance request.",
    image: {
      src: "/images/sphinx-giza.webp",
      alt: "The Great Sphinx and Great Pyramid of Giza in calm morning light",
    },
  },
  {
    id: "day-03",
    dayNumber: 3,
    dayCode: "Day 03",
    location: "Cairo",
    region: "Lower Egypt",
    title: "Grand Egyptian Museum & Historic Islamic Cairo",
    subtitle: "Five millennia of royal craftsmanship and living Cairene heritage",
    summary:
      "Spend the morning inside the monumental Grand Egyptian Museum (GEM), moving calmly through the Tutankhamun galleries and grand atrium with curatorial commentary. In the afternoon, wander the quiet limestone lanes of Historic Cairo—pausing at Sultan Hassan Mosque, Al-Muizz Street, and a private restoration atelier.",
    highlights: [
      "Curated tour of the Grand Egyptian Museum’s royal galleries and conservation highlights",
      "Architectural walk through Mamluk mosques and historic caravanserais",
      "Private rooftop aperitif overlooking the minarets of Islamic Cairo",
    ],
    stay: "Marriott Mena House or Four Seasons Hotel Cairo at Nile Plaza",
    meals: "Breakfast, Lunch",
    image: {
      src: "/images/private-dining.webp",
      alt: "Candlelit quiet luxury dining table overlooking historic sandstone architecture",
    },
  },
  {
    id: "day-04",
    dayNumber: 4,
    dayCode: "Day 04",
    location: "Aswan",
    region: "Upper Egypt",
    title: "Flight South to Aswan & Philae Island Sanctuary",
    subtitle: "Granite cataracts, Nubian warmth, and the island temple of Isis",
    summary:
      "Board a private morning transfer for your direct flight south to Aswan, where the Nile narrows between sculptural pink-granite boulders and golden desert dunes. Glide by private wooden launch to Agilkia Island to experience Philae Temple in soft afternoon light, followed by sunset tea on the historic terrace of the Old Cataract.",
    highlights: [
      "Direct domestic flight from Cairo to Aswan with VIP lounge access",
      "Private wooden motorboat crossing to the island sanctuary of Philae",
      "Sunset aperitif overlooking Elephantine Island and sailing feluccas",
    ],
    stay: "Sofitel Legend Old Cataract Aswan (Palace Wing Nile View)",
    meals: "Breakfast, Dinner",
    image: {
      src: "/images/aswan-philae.webp",
      alt: "Philae Temple on Agilkia Island seen from a wooden boat on calm Nile water",
    },
  },
  {
    id: "day-05",
    dayNumber: 5,
    dayCode: "Day 05",
    location: "Abu Simbel & Aswan",
    region: "Upper Egypt",
    title: "Abu Simbel at Dawn & Embarkation on the Nile",
    subtitle: "Ramesses II’s colossal rock-cut temples and your first evening under sail",
    summary:
      "Take a short morning flight across the Nubian Desert to Lake Nasser to stand before the monumental facades of Abu Simbel—dedicated to Ramesses II and Queen Nefertari. Return to Aswan by midday to board your private-suite luxury dahabiya or boutique Nile vessel, casting off as the river turns molten gold.",
    highlights: [
      "Round-trip morning flight to Abu Simbel with private guide",
      "Embarkation onto your luxury Nile dahabiya or boutique river sanctuary",
      "Candlelit Nubian-inspired dinner on the upper teak deck beneath the stars",
    ],
    stay: "Luxury Nile Dahabiya or Sanctuary Sun Boat (3 Nights on the Nile)",
    meals: "Breakfast, Lunch, Dinner",
    privateAccessNote: "Sailing schedule timed to moor away from large cruise ship docks.",
    image: {
      src: "/images/nile-cruise.webp",
      alt: "Sun-drenched teak deck of a boutique luxury Nile dahabiya overlooking golden waters",
    },
  },
  {
    id: "day-06",
    dayNumber: 6,
    dayCode: "Day 06",
    location: "Kom Ombo & Gebel el-Silsila",
    region: "The Nile",
    title: "Slow River Passage & Twin Temple of Kom Ombo",
    subtitle: "Unhurried morning sailing, riverbanks of palms, and twilight stonework",
    summary:
      "Wake to the gentle lap of the Nile and freshly baked baladi bread on deck as pastoral villages and date groves drift past. Step ashore at Kom Ombo—uniquely dedicated to both Sobek and Haroeris—timed for late-afternoon serenity, before mooring overnight beside the ancient sandstone quarries of Gebel el-Silsila.",
    highlights: [
      "Unhurried morning under sail with wellness yoga or quiet reading on deck",
      "Guided twilight visit to the riverside double temple of Kom Ombo",
      "Private lantern-lit shore dinner near the illuminated cliffs of Gebel el-Silsila",
    ],
    stay: "Luxury Nile Dahabiya or Sanctuary Sun Boat",
    meals: "Breakfast, Lunch, Private Shore Dinner",
    image: {
      src: "/images/nile-cruise.webp",
      alt: "Quiet luxury linen loungers on a Nile river vessel at golden hour",
    },
  },
  {
    id: "day-07",
    dayNumber: 7,
    dayCode: "Day 07",
    location: "Edfu & Esna",
    region: "The Nile",
    title: "Temple of Horus at Edfu & Crossing the Esna Lock",
    subtitle: "Egypt’s best-preserved Ptolemaic sanctuary and afternoon tea on the river",
    summary:
      "Arrive early at Edfu to walk through the soaring pylons and intact hypostyle halls of the Temple of Horus, whose hieroglyphic reliefs remain remarkably crisp after two millennia. Rejoin your vessel for a serene final afternoon gliding northward toward Luxor, pausing to watch life along the lush Nile floodplain.",
    highlights: [
      "Early-morning entry to the Temple of Horus at Edfu ahead of tour groups",
      "Private Egyptologist lecture on temple astronomy and Ptolemaic architecture",
      "Final celebratory Nile dinner anchored quietly south of Luxor",
    ],
    stay: "Luxury Nile Dahabiya or Sanctuary Sun Boat",
    meals: "Breakfast, Lunch, Dinner",
    image: {
      src: "/images/hero-poster.webp",
      alt: "Traditional white-sailed dahabiya gliding across calm golden Nile waters",
    },
  },
  {
    id: "day-08",
    dayNumber: 8,
    dayCode: "Day 08",
    location: "Luxor (West Bank)",
    region: "Upper Egypt",
    title: "Valley of the Kings, Nefertari & Deir el-Bahari",
    subtitle: "The royal necropolis of ancient Thebes in luminous morning stillness",
    summary:
      "Disembark after breakfast and cross to Luxor’s West Bank. Descend into the painted chambers of the Valley of the Kings—including special-access royal tombs—before visiting the terraced limestone mortuary temple of Queen Hatshepsut and the Colossi of Memnon. Check into your tranquil Luxor palace hotel for a restorative afternoon by the garden pool.",
    highlights: [
      "Private dawn hot-air balloon flight over the Theban hills (optional inclusion)",
      "Curated tomb itinerary in the Valley of the Kings & Valley of the Queens",
      "Check-in at Sofitel Winter Palace Luxor or Al Moudira boutique retreat",
    ],
    stay: "Sofitel Winter Palace Luxor or Al Moudira Hotel",
    meals: "Breakfast, Lunch",
    privateAccessNote:
      "Includes entry to Seti I or Nefertari’s tomb subject to Ministry of Antiquities availability.",
    image: {
      src: "/images/luxor-temple.webp",
      alt: "Warm morning sunlight filtering through monumental sandstone temple columns in Luxor",
    },
  },
  {
    id: "day-09",
    dayNumber: 9,
    dayCode: "Day 09",
    location: "Luxor (East Bank)",
    region: "Upper Egypt",
    title: "Karnak Hypostyle Hall & Illuminated Luxor Temple",
    subtitle: "Monumental sacred avenues and a farewell evening in ancient Thebes",
    summary:
      "Walk among the 134 towering sandstone columns of Karnak’s Great Hypostyle Hall at opening hour, when angled golden light traces every cartouche. After a leisurely afternoon at your hotel spa or gardens, stroll the Avenue of Sphinxes into Luxor Temple at dusk, culminating in a private candlelit farewell dinner.",
    highlights: [
      "First-entry architectural immersion at Karnak Temple Complex",
      "Twilight visit to Luxor Temple as its colonnades glow against the indigo sky",
      "Private multi-course farewell dinner celebrating Egyptian seasonal gastronomy",
    ],
    stay: "Sofitel Winter Palace Luxor or Al Moudira Hotel",
    meals: "Breakfast, Farewell Dinner",
    image: {
      src: "/images/private-dining.webp",
      alt: "Intimate candlelit farewell dinner overlooking an ancient Egyptian sandstone courtyard",
    },
  },
  {
    id: "day-10",
    dayNumber: 10,
    dayCode: "Day 10",
    location: "Luxor → Cairo",
    region: "Departure",
    title: "Unrushed Morning & Seamless International Departure",
    subtitle: "Private domestic connection and VIP departure lounge in Cairo",
    summary:
      "Savor a final unhurried breakfast overlooking the Nile or palm gardens before your private transfer to Luxor Airport. Fly north to Cairo, where our concierge team escorts you directly through departure formalities and into the international lounge—or seamlessly extends your journey to the Red Sea or Siwa Oasis.",
    highlights: [
      "Flexible morning check-out and private transfer to Luxor Airport",
      "Direct domestic flight to Cairo timed to your international connection",
      "End-to-end VIP departure escort through security and lounge access",
    ],
    stay: "Optional extensions to Red Sea, Siwa Oasis, or Alexandria",
    meals: "Breakfast",
    image: {
      src: "/images/aswan-philae.webp",
      alt: "Serene Nile river waters glowing softly in late sunlight",
    },
  },
] as const;

export const JOURNEY_INCLUSIONS = {
  included: [
    "9 nights in handpicked five-star heritage hotels and a luxury 3-night Nile vessel",
    "Dedicated senior Egyptologist throughout Cairo, Aswan, the Nile, and Luxor",
    "All domestic flights within Egypt (Cairo–Aswan, Aswan–Abu Simbel–Aswan, Luxor–Cairo)",
    "Private VIP airport meet-and-assist, visa facilitation, and luxury chauffeured vehicles",
    "All monument admissions, private boat crossings, and curated cultural dining experiences",
    "24/7 private in-country concierge and seamless luggage stewardship",
  ],
  tailoredOptions: [
    "Private charter of a 4- to 8-cabin luxury Nile dahabiya for families or small groups",
    "After-hours private access to the Great Pyramid, Sphinx enclosure, or Luxor Temple",
    "Private dawn hot-air balloon over the West Bank of Luxor",
    "Pre- or post-journey extensions to Siwa Oasis, Alexandria, or El Gouna / Red Sea",
  ],
} as const;
