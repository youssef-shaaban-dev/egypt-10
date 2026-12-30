import type { PolicyDocumentData } from "@/types/cms";

export const PRIVACY_POLICY: PolicyDocumentData = {
  slug: "privacy-policy",
  kicker: "Legal & Privacy",
  title: "Privacy Policy",
  effectiveDate: "Last updated: November 1, 2026",
  summary:
    "Egypt in 10 respects the discretion and privacy of every guest. This policy explains what personal information we collect when you inquire about or reserve a private journey, how it is safeguarded, and your rights.",
  sections: [
    {
      id: "information-collected",
      heading: "1. Information We Collect",
      paragraphs: [
        "When you submit an inquiry, request our 10-day dossier, or confirm a private departure, we collect only the details necessary to craft and operate your journey.",
      ],
      bullets: [
        "Contact details: full name, email address, telephone/WhatsApp number, and preferred method of communication.",
        "Journey preferences: desired travel dates, party size, suite and vessel preferences, and dietary or mobility notes.",
        "Operational documentation (upon booking only): passport details required strictly for Egyptian domestic aviation, Nile vessel manifests, and Ministry of Antiquities private-access permits.",
      ],
    },
    {
      id: "how-we-use",
      heading: "2. How Your Information Is Used",
      paragraphs: [
        "Your information is used exclusively to prepare tailored proposals, confirm reservations with our vetted hotel, aviation, and dahabiya partners, and deliver 24/7 in-country concierge support.",
        "We never sell, rent, or trade guest data to third-party marketers.",
      ],
    },
    {
      id: "data-security",
      heading: "3. Data Protection & Retention",
      paragraphs: [
        "Passport copies and sensitive itinerary records are stored within encrypted, access-controlled systems available solely to authorized Egypt in 10 operations staff. Operational travel documents are purged after statutory tourism compliance periods conclude.",
      ],
    },
    {
      id: "your-rights",
      heading: "4. Your Privacy Rights",
      paragraphs: [
        "You may request access to, correction of, or deletion of your personal data at any time by contacting concierge@egyptin10.com. We respond to all privacy inquiries within 5 business days.",
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: PolicyDocumentData = {
  slug: "terms-and-conditions",
  kicker: "Legal & Booking",
  title: "Terms & Conditions",
  effectiveDate: "Last updated: November 1, 2026",
  summary:
    "These Terms & Conditions govern private travel arrangements curated and operated by Egypt in 10. Every reservation is accompanied by a written bespoke itinerary confirming exact inclusions.",
  sections: [
    {
      id: "scope-of-services",
      heading: "1. Private Journey Reservations",
      paragraphs: [
        "All Egypt in 10 journeys are privately operated and tailored to your confirmed travel dates. A booking becomes binding upon receipt of your written itinerary confirmation and initial deposit.",
      ],
    },
    {
      id: "pricing-inclusions",
      heading: "2. Pricing & Inclusions",
      paragraphs: [
        "Quoted tariffs are stated in USD (or EUR/GBP upon request) and include all accommodations, private guiding, domestic flights within Egypt, Nile sailing, transfers, and monument admissions specified in your confirmed dossier.",
        "International airfare, personal travel insurance, optional after-hours monument permits, and personal expenses are itemized separately unless expressly included.",
      ],
    },
    {
      id: "itinerary-flexibility",
      heading: "3. Heritage Sites, Aviation & Sailing Conditions",
      paragraphs: [
        "While we choreograph every transition with precision, domestic flight schedules, Esna Lock timings, wind conditions on the Nile, and Egyptian Ministry of Antiquities access rules may occasionally necessitate minor sequence adjustments.",
        "In such instances, our Cairo and Luxor operations directors substitute experiences of equal or superior caliber while preserving the serenity and integrity of your 10-day arc.",
      ],
    },
    {
      id: "travel-insurance",
      heading: "4. Travel Insurance & Passports",
      paragraphs: [
        "Comprehensive travel insurance covering medical evacuation, trip cancellation, and flight interruption is strongly required for all guests. Passports must remain valid for at least six months beyond your return date.",
      ],
    },
  ],
};

export const PAYMENT_AND_CANCELLATION_POLICY: PolicyDocumentData = {
  slug: "payment-and-cancellation-policy",
  kicker: "Financial Terms",
  title: "Payment & Cancellation Policy",
  effectiveDate: "Last updated: November 1, 2026",
  summary:
    "We maintain clear, transparent deposit and cancellation schedules designed to protect your suite and dahabiya allocations while offering fair flexibility.",
  sections: [
    {
      id: "payment-schedule",
      heading: "1. Deposit & Balance Schedule",
      paragraphs: [
        "Because Egypt’s finest heritage suites and private dahabiyas maintain limited inventory, reservations follow a structured two-stage payment schedule:",
      ],
      bullets: [
        "Initial Deposit: 30% of the total journey tariff is due upon confirmation to secure heritage hotels, Nile suites/charter, and domestic aviation.",
        "Final Balance: The remaining 70% balance is due 60 days prior to your Cairo arrival date.",
        "Bookings made within 60 days of departure require 100% payment at confirmation.",
      ],
    },
    {
      id: "payment-methods",
      heading: "2. Accepted Payment Methods",
      paragraphs: [
        "Payments may be remitted via international wire transfer (USD, EUR, or GBP) or major credit cards (Visa, Mastercard, American Express). Any applicable card processing fees are disclosed transparently prior to invoicing.",
      ],
    },
    {
      id: "cancellation-schedule",
      heading: "3. Cancellation & Rescheduling Terms",
      paragraphs: [
        "All cancellation or date-change requests must be submitted in writing to concierge@egyptin10.com. Standard cancellation fees apply relative to your arrival date:",
      ],
      bullets: [
        "90+ days before arrival: Full refund of deposit, less non-refundable domestic flight tickets or private-charter supplier retainers.",
        "60 – 89 days before arrival: 30% of total journey tariff (or full credit toward rescheduled dates within 12 months, subject to supplier availability).",
        "30 – 59 days before arrival: 50% of total journey tariff.",
        "Less than 30 days before arrival: 100% of total journey tariff.",
      ],
    },
    {
      id: "peak-holiday-charters",
      heading: "4. Festive Season & Private Dahabiya Charters",
      paragraphs: [
        "Departures overlapping Christmas/New Year (December 20 – January 5) or full-vessel private dahabiya charters may carry distinct supplier balance deadlines (typically 90 days prior to sailing), which will be clearly stated in your written proposal prior to deposit.",
      ],
    },
  ],
};
