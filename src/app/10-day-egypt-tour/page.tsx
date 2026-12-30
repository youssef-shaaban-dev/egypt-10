import type { Metadata } from "next";
import { Check, Sparkles } from "lucide-react";
import { JOURNEY_INCLUSIONS } from "@/data/itinerary";
import { SITE_CONFIG } from "@/config/site";
import { ROUTES } from "@/config/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { HomeJourneyShowcase } from "@/features/home/HomeJourneyShowcase";
import { ConsultationCta } from "@/features/home/ConsultationCta";

export const metadata: Metadata = {
  title: "The 10-Day Egypt Journey",
  description:
    "Explore our signature 10-day private Egypt tour: Cairo, Giza, Saqqara, Aswan, Abu Simbel, 3 nights sailing the Nile, Kom Ombo, Edfu, and Luxor.",
};

export default function TenDayTourPage() {
  return (
    <>
      <PageHero
        kicker="The Signature Journey"
        title="Ten Days Across Egypt’s Timeless Axis"
        lead="Cairo, Giza, Saqqara, Aswan, Abu Simbel, three restorative nights on the Nile, Kom Ombo, Edfu, and Luxor—100% private and guided by resident Egyptologists."
        imageSrc="/images/luxor-temple.webp"
        imageAlt="Monumental carved sandstone columns of Karnak Temple at dawn"
      />

      {/* Quick Stats Band */}
      <section className="border-b border-gold/25 bg-alabaster py-8">
        <Container>
          <div className="grid grid-cols-3 divide-x divide-gold/25 text-center">
            {SITE_CONFIG.quickStats.map((stat) => (
              <div key={stat.label} className="px-2 sm:px-6">
                <p className="font-serif text-2xl font-light text-nile sm:text-4xl">
                  {stat.value}{" "}
                  <span className="text-gold-foil-dark text-base italic sm:text-2xl">
                    {stat.unit}
                  </span>
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[11px] sm:tracking-[0.22em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Interactive 3D Slider + Compact Master-Detail 10-Day Itinerary */}
      <HomeJourneyShowcase />

      {/* Inclusions & Bespoke Enhancements */}
      <section className="border-b border-gold/25 bg-sand/50 py-18 lg:py-24">
        <Container>
          <SectionHeading
            kicker="What Is Included"
            title="Seamless From Tarmac to Riverbank"
            lead="Every essential element of your 10-day journey is transparently orchestrated by our Cairo and Luxor studio."
            align="center"
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="relative border border-gold/35 bg-alabaster p-8 shadow-[0_18px_46px_-26px_rgba(6,20,42,0.18)] sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-gold/15"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
                Standard Private Inclusions
              </p>
              <ul className="mt-6 space-y-4">
                {JOURNEY_INCLUSIONS.included.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-sm font-light leading-relaxed text-ink/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative border border-gold/40 bg-[#121110] p-8 text-ivory shadow-[0_22px_50px_-24px_rgba(18,17,16,0.45)] sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-gold/20"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                Bespoke Enhancements
              </p>
              <ul className="mt-6 space-y-4">
                {JOURNEY_INCLUSIONS.tailoredOptions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-sm font-light leading-relaxed text-ivory/85"
                  >
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="relative z-10 mt-8 border-t border-gold/25 pt-6">
                <Button
                  href={ROUTES.CONTACT}
                  variant="gold"
                  className="w-full sm:w-auto"
                >
                  Customize Your 10-Day Proposal
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ConsultationCta />
    </>
  );
}
