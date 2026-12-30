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
      <section className="border-b border-gold/25 bg-alabaster py-10">
        <Container>
          <div className="grid gap-8 sm:grid-cols-3">
            {SITE_CONFIG.quickStats.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-gold/40 pl-5"
              >
                <p className="font-serif text-3xl font-light text-nile sm:text-4xl">
                  {stat.value}{" "}
                  <span className="text-xl italic text-gold">{stat.unit}</span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Interactive Timeline + Expandable Day-by-Day Itinerary */}
      <HomeJourneyShowcase />

      {/* Inclusions & Bespoke Enhancements */}
      <section className="border-b border-gold/25 bg-sand/50 py-24 lg:py-28">
        <Container>
          <SectionHeading
            kicker="What Is Included"
            title="Seamless From Tarmac to Riverbank"
            lead="Every essential element of your 10-day journey is transparently orchestrated by our Cairo and Luxor studio."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="border border-gold/30 bg-alabaster p-8 sm:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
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

            <div className="border border-gold/30 bg-nile p-8 text-ivory sm:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-soft">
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
              <div className="mt-8 border-t border-gold/25 pt-6">
                <Button href={ROUTES.CONTACT} variant="gold">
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
