export const SITE_CONFIG = {
  name: "Egypt in 10",
  tagline: "Signature 10-Day Private Egypt Journeys",
  description:
    "Curated 10-day private luxury journeys across Cairo, Giza, Saqqara, Aswan, Abu Simbel, a 3-night Nile sailing, Kom Ombo, Edfu, and Luxor—led by resident Egyptologists.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://egypt-in-10.vercel.app"),
  contact: {
    email: "concierge@egyptin10.com",
    phone: "+20 2 2736 4810",
    whatsapp: "+20 10 9482 1104",
    cairoOffice: "14 Hassan Sabry Street, Zamalek, Cairo, Egypt",
    luxorOffice: "Corniche El Nil, East Bank, Luxor, Egypt",
    hours: "Daily, 08:00 – 20:00 EET (GMT+2)",
  },
  quickStats: [
    { value: "10", unit: "Days", label: "Unrushed Private Pace" },
    { value: "9", unit: "Nights", label: "Heritage Five-Star Stays" },
    { value: "3", unit: "Nights", label: "Sailing the Upper Nile" },
  ] as const,
} as const;
