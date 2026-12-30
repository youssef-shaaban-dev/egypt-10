import type { BlogArticle } from "@/types/cms";

export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    id: "art-1",
    slug: "dawn-light-on-the-giza-plateau",
    category: "Architecture",
    title: "Why the First Hour at Giza Changes Everything",
    excerpt:
      "Before tour coaches climb the limestone escarpment, the Old Kingdom reveals itself in cool amber shadow and silence.",
    readTime: "5 min read",
    publishedAt: "November 2026",
    author: "Dr. Karim El-Sayed",
    image: {
      src: "/images/giza-cairo.webp",
      alt: "The Great Pyramids of Giza under soft dawn mist",
    },
    body: [
      "Most visitors encounter the Giza Plateau near midday, when glare flattens the limestone courses and the sound of hundreds of voices competes with the desert wind. Arrive at opening light, however, and the plateau transforms into an architectural meditation.",
      "At 07:00 in autumn and winter, low-angle sunlight rakes across the casing stones of Khafre and casts long geometric shadows across the sand. From the western ridge, you can trace the exact alignment of the three mortuary complexes—understanding them not as isolated monuments, but as an orchestrated sacred landscape.",
      "Following Giza with a quiet drive south to Saqqara completes the architectural story: standing before Imhotep’s Step Pyramid of Djoser lets you witness humanity’s very first monumental leap from mudbrick into eternal stone.",
    ],
  },
  {
    id: "art-2",
    slug: "the-art-of-slow-passage-by-dahabiya",
    category: "The Nile",
    title: "The Art of Slow Passage: Sailing Upper Egypt by Dahabiya",
    excerpt:
      "Between Aswan and Luxor, the river narrows, the engines fall silent, and Egypt’s pastoral rhythm comes into sharp focus.",
    readTime: "6 min read",
    publishedAt: "October 2026",
    author: "Nadia Mansour",
    image: {
      src: "/images/nile-cruise.webp",
      alt: "Teak sundeck of a luxury Nile dahabiya overlooking calm golden water",
    },
    body: [
      "A century ago, discerning travelers crossed Upper Egypt aboard shallow-draft sailing yachts called dahabiyas—named for the golden barges of the Nile’s historic rulers. Today, that quiet tradition remains the single most restorative way to experience the river.",
      "Without the hum of heavy diesel engines or the choreography of 150-passenger dining rooms, your days follow the wind. Mornings open with Egyptian coffee on a sunlit teak deck while herons lift from reed beds; afternoons drift past sugarcane fields and Nubian villages.",
      "Best of all is where a dahabiya can moor: tucked beside the ancient sandstone quarries of Gebel el-Silsila, where rock-cut shrines reflect in glassy water and dinner is served by lantern light with no other vessel in sight.",
    ],
  },
  {
    id: "art-3",
    slug: "reading-karnak-in-morning-stillness",
    category: "Field Notes",
    title: "Reading Karnak: A Scholar’s Walk Through the Hypostyle Hall",
    excerpt:
      "How 134 sandstone columns translate the Egyptian cosmos into light, shadow, and carved stone.",
    readTime: "7 min read",
    publishedAt: "September 2026",
    author: "Dr. Karim El-Sayed",
    image: {
      src: "/images/luxor-temple.webp",
      alt: "Sunbeams piercing the towering sandstone columns of Karnak Temple",
    },
    body: [
      "Karnak is less a single temple than a two-thousand-year anthology of royal ambition. Every pharaoh from the Middle Kingdom through the Ptolemaic era added pylons, obelisks, and courtyards—layering stone upon stone along sacred processional axes.",
      "Yet the Great Hypostyle Hall remains its emotional apex. Built under Seti I and Ramesses II, its central columns rise twenty-one meters high, crowned with open papyrus capitals that represent the primordial marsh at the dawn of creation.",
      "When you walk beneath them shortly after dawn, narrow shafts of sunlight slice through the clerestory windows, illuminating painted traces of Egyptian blue and ochre that have survived more than three millennia.",
    ],
  },
  {
    id: "art-4",
    slug: "table-by-the-river-nile-gastronomy",
    category: "Culinary",
    title: "Table by the River: Seasonal Gastronomy Along the Nile",
    excerpt:
      "Warm baladi bread, Upper Egyptian hibiscus, slow-roasted lamb, and the quiet elegance of private heritage dining.",
    readTime: "4 min read",
    publishedAt: "August 2026",
    author: "Nadia Mansour",
    image: {
      src: "/images/private-dining.webp",
      alt: "Candlelit private dinner overlooking an illuminated sandstone courtyard",
    },
    body: [
      "Egyptian cuisine is at its finest when treated with the same restraint as great Mediterranean cooking—letting sun-ripened produce, fragrant cumin and coriander, cold-pressed olive oil, and freshly baked flatbread speak without excess.",
      "On an Egypt in 10 journey, dining is woven into the landscape: a shaded estate lunch surrounded by Saqqara’s date palms, mezze and chilled karkadeh on the terrace of the Old Cataract, and candlelit seasonal menus crafted aboard your Nile vessel from markets passed that morning.",
    ],
  },
] as const;
