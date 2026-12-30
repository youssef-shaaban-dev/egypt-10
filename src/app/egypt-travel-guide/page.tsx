import type { Metadata } from "next";
import { TRAVEL_GUIDE_CONTENT } from "@/data/guide";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { FaqAccordion } from "@/features/guide/FaqAccordion";
import { ConsultationCta } from "@/features/home/ConsultationCta";

export const metadata: Metadata = {
  title: "Egypt Travel Guide",
  description:
    "Essential seasonal, visa, packing, and Nile sailing guidance for your private 10-day journey through Egypt.",
};

export default function TravelGuidePage() {
  return (
    <>
      <PageHero
        kicker={TRAVEL_GUIDE_CONTENT.hero.kicker}
        title={TRAVEL_GUIDE_CONTENT.hero.title}
        lead={TRAVEL_GUIDE_CONTENT.hero.lead}
        imageSrc="/images/giza-cairo.webp"
        imageAlt="Warm golden morning light over ancient Egyptian limestone architecture"
      />

      {/* Guide Chapters */}
      <section className="border-b border-gold/25 bg-ivory py-24 lg:py-32">
        <Container className="space-y-20">
          {TRAVEL_GUIDE_CONTENT.sections.map((section) => (
            <MotionReveal
              key={section.id}
              className="grid gap-10 border-b border-gold/20 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <SectionHeading
                  kicker={section.kicker}
                  title={section.title}
                  lead={section.summary}
                />
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                {section.keyPoints.map((point) => (
                  <div
                    key={point.label}
                    className="border border-gold/25 bg-alabaster p-6"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                      {point.label}
                    </p>
                    <p className="mt-3 text-sm font-light leading-relaxed text-ink/85">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </MotionReveal>
          ))}
        </Container>
      </section>

      {/* Interactive FAQs */}
      <section className="border-b border-gold/25 bg-sand/50 py-24 lg:py-28">
        <Container size="default">
          <SectionHeading
            kicker="Frequently Asked Questions"
            title="Counsel From Our Cairo Studio"
            lead="Clear answers on private dahabiyas, after-hours monument access, family pacing, and custom extensions."
          />
          <div className="mt-12">
            <FaqAccordion items={TRAVEL_GUIDE_CONTENT.faqs} />
          </div>
        </Container>
      </section>

      <ConsultationCta />
    </>
  );
}
