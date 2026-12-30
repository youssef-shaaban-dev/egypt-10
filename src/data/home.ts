import type {
  DifferencePillar,
  TeamMember,
  TrustCredential,
} from "@/types/cms";

export interface VisualDifferencePillar extends DifferencePillar {
  icon: "transfers" | "sightseeing" | "nile";
  image: {
    src: string;
    alt: string;
  };
}

export const HOME_CONTENT = {
  hero: {
    kicker: "The Signature Journey Through Egypt",
    headlineLine1: "Egypt.",
    headlineLine2: "Beyond Expectation.",
    subheadline:
      "Ten unforgettable days crafted around Egypt’s timeless wonders—from the Great Pyramids and Grand Egyptian Museum to Abu Simbel, three serene nights on the Nile, and the temples of Luxor.",
    primaryCta: "Explore the 10-Day Journey",
    secondaryCta: "Book Private Consultation",
    routeSummary:
      "Cairo · Giza · Saqqara · Aswan · Abu Simbel · Nile Cruise · Kom Ombo · Edfu · Luxor",
  },
  overview: {
    kicker: "The Philosophy",
    title: "One Remarkable Journey. Ten Unforgettable Days.",
    lead: "Experience Egypt’s timeless wonders on a carefully crafted 10-day private journey—from the Great Pyramids, Saqqara, and the Grand Egyptian Museum to Abu Simbel, three nights on the Nile, and the legendary temples of Luxor.",
    paragraphs: [
      "Every transition is orchestrated invisibly—from VIP tarmac meet-and-assist in Cairo to vetted domestic flights and private launches—so the only thing you feel is the timeless cadence of five thousand years.",
      "Whether traveling as a couple, a family, or a small circle of friends, your journey is 100% private: never a shared bus, never a rushed monument, and always paced around your curiosity.",
    ],
    pullQuote:
      "Luxury in Egypt is not marble lobbies alone—it is standing before the Great Pyramids and Karnak in morning stillness, knowing every detail is quietly handled.",
    pullQuoteAttribution: "Dr. Karim El-Sayed, Lead Egyptologist",
    images: {
      primary: {
        src: "/images/sphinx-giza.webp",
        alt: "The Great Sphinx and Great Pyramid of Giza in calm golden morning light",
        caption: "Giza Plateau at first light, before the crowds arrive.",
      },
      secondary: {
        src: "/images/luxor-temple.webp",
        alt: "Sunbeams illuminating monumental carved columns at Karnak Temple",
        caption: "Karnak’s Hypostyle Hall in quiet golden hour.",
      },
    },
  },
  nileBand: {
    kicker: "Days 05 – 07 · Three Nights on the Nile",
    title: "A Nile Cruise at the Heart of Your Journey",
    subtitle:
      "Three nights on the Nile, sailing between ancient temples, timeless landscapes, and the enduring spirit of Egypt.",
    description:
      "Between Aswan and Luxor, trade roads for the quiet rhythm of the river. Choose between an intimate five-star Nile cruiser or a private traditional dahabiya—gliding past palm-lined banks, Kom Ombo, and Edfu with chef-prepared dining and private scholar-led shore excursions.",
    highlights: [
      {
        label: "Vessel Options",
        value: "Five-Star Boutique Nile Cruiser or Private Luxury Dahabiya",
      },
      {
        label: "River Route",
        value: "Aswan · Kom Ombo · Edfu · Esna · Luxor",
      },
      {
        label: "Onboard Experience",
        value: "Full-board seasonal dining, panoramic sun deck & private suites",
      },
    ],
    image: {
      src: "/images/nile-cruise.webp",
      alt: "Panoramic Nile river view from a luxury cruise deck at golden hour",
    },
    ctaLabel: "Discover The Experience",
  },
  difference: {
    kicker: "Why Travel With Us",
    title: "The Egypt in 10 Difference",
    lead: "Every element of your 10-day itinerary is privately curated to remove friction while deepening your connection to ancient and living Egypt.",
    pillars: [
      {
        id: "private-transfers",
        index: "01",
        icon: "transfers",
        title: "Private Airport Transfers",
        subtitle: "Seamless VIP tarmac & chauffeured care",
        description:
          "Fast-track immigration meet-and-assist on arrival, private late-model Mercedes vehicles, and coordinated domestic flights throughout Egypt.",
        image: {
          src: "/images/hero-poster.webp",
          alt: "The Great Pyramids of Giza at golden hour — VIP private arrival in Cairo",
        },
      },
      {
        id: "expert-sightseeing",
        index: "02",
        icon: "sightseeing",
        title: "Expert-Led Sightseeing",
        subtitle: "Dedicated senior Egyptologists",
        description:
          "Explore Giza, the Grand Egyptian Museum, Abu Simbel, and Luxor with a private vetted scholar—timed for calm morning light, never crowded buses.",
        image: {
          src: "/images/luxor-temple.webp",
          alt: "Private scholar-led exploration of monumental ancient Egyptian temples",
        },
      },
      {
        id: "three-nights-nile",
        index: "03",
        icon: "nile",
        title: "Three Nights on the Nile",
        subtitle: "Aswan to Luxor in quiet comfort",
        description:
          "Unpack once for three restorative nights sailing Upper Egypt’s most poetic stretch—paired with storied five-star hotels in Cairo, Aswan, and Luxor.",
        image: {
          src: "/images/aswan-philae.webp",
          alt: "Serene Nile river sailing between Aswan, Philae, and Luxor",
        },
      },
    ] satisfies VisualDifferencePillar[],
  },
  teamTrust: {
    kicker: "Who Is Behind the Journey?",
    title: "The Team Behind Egypt in 10.",
    lead: "Egypt in 10 is a boutique travel company specializing in private, high-end journeys through Egypt. Our team of Egypt travel specialists, resident Egyptologists, and on-the-ground operations hosts brings together deep local knowledge, refined hospitality, and seamless logistics from start to finish.",
    credentials: [
      { value: "100%", label: "Privately Guided & Tailored" },
      { value: "14+", label: "Years Operating in Egypt" },
      { value: "24/7", label: "Dedicated Cairo & Luxor Concierge" },
      { value: "4.98", label: "Guest Satisfaction Rating" },
    ] satisfies TrustCredential[],
    members: [
      {
        id: "nadia-mansour",
        name: "Nadia Mansour",
        role: "Founder & Journey Director",
        credentials: "Cairo · 16 Years in Private Luxury Travel",
        bio: "Architect of the Egypt in 10 cadence, Nadia personally curates every heritage suite, Nile cruise partner, and private dining table across Egypt.",
      },
      {
        id: "dr-karim-elsayed",
        name: "Dr. Karim El-Sayed",
        role: "Lead Egyptologist & Academic Curator",
        credentials: "PhD Egyptology, Cairo University · Luxor Field Veteran",
        bio: "Former archaeological field researcher in Thebes who brings Old and New Kingdom monuments to life with warmth, nuance, and intellectual clarity.",
      },
      {
        id: "tarek-abdelrahman",
        name: "Tarek Abdelrahman",
        role: "Head of Nile & Aviation Operations",
        credentials: "Luxor & Aswan · Private Logistics Stewardship",
        bio: "Oversees our Nile vessel standards, VIP airport protocols, and seamless Cairo–Aswan–Abu Simbel–Luxor flight choreography.",
      },
    ] satisfies TeamMember[],
    testimonial: {
      quote:
        "From our private arrival in Cairo to standing in quiet morning light at Abu Simbel and sailing three unforgettable nights down the Nile, every single detail felt effortless.",
      author: "Eleanor & Marcus V.",
      origin: "Zurich · October Private Departure",
    },
  },
  closingCta: {
    kicker: "Private Departures Year-Round",
    title: "Reserve Your 10 Days in Egypt",
    description:
      "Share your preferred travel window and party size. Within 24 hours, our Cairo concierge will prepare a bespoke proposal including heritage suite availability and Nile sailing options.",
    primaryCta: "Book Private Consultation",
    secondaryCta: "Review Full 10-Day Journey",
  },
} as const;
