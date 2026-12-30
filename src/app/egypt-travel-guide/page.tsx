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
        imageSrc="/images/hero-poster.webp"
        imageAlt="The Great Pyramids of Giza at golden hour"
      />

      {/* Quick Chapter Jump Bar */}
      <div className="border-b border-gold/25 bg-alabaster">
        <Container>
          <div className="flex gap-6 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TRAVEL_GUIDE_CONTENT.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-gold"
              >
                {section.kicker}
              </a>
            ))}
            <a
              href="#travel-faqs"
              className="shrink-0 text-[11px] font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-nile"
            >
              05 · FAQs
            </a>
          </div>
        </Container>
      </div>

      {/* Guide Chapters */}
      <section className="border-b border-gold/25 bg-ivory py-18 lg:py-24">
        <Container className="space-y-16 lg:space-y-20">
          {TRAVEL_GUIDE_CONTENT.sections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-b border-gold/20 pb-14 last:border-b-0 last:pb-0"
            >
              <MotionReveal className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <SectionHeading
                    kicker={section.kicker}
                    title={section.title}
                    lead={section.summary}
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                  {section.keyPoints.map((point) => (
                    <div
                      key={point.label}
                      className="border border-gold/30 border-t-2 border-t-gold bg-alabaster p-6 shadow-[0_14px_34px_-24px_rgba(6,20,42,0.16)]"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {point.label}
                      </p>
                      <p className="mt-3 text-sm font-light leading-relaxed text-ink/85">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            </div>
          ))}
        </Container>
      </section>

      {/* Interactive FAQs */}
      <section
        id="travel-faqs"
        className="scroll-mt-28 border-b border-gold/25 bg-sand/50 py-18 lg:py-24"
      >
        <Container size="default">
          <SectionHeading
            kicker="Frequently Asked Questions"
            title="Counsel From Our Cairo Studio"
            lead="Clear answers on private dahabiyas, after-hours monument access, family pacing, and custom extensions."
            align="center"
          />
          <div className="mt-12 border border-gold/30 bg-alabaster px-6 sm:px-10">
            <FaqAccordion items={TRAVEL_GUIDE_CONTENT.faqs} />
          </div>
        </Container>
      </section>

      <ConsultationCta />
    </>
  );
}
