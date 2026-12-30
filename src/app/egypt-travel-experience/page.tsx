import type { Metadata } from "next";
import Image from "next/image";
import { EXPERIENCE_CONTENT } from "@/data/experience";
import { ROUTES } from "@/config/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { NileRhythmSection } from "@/features/home/NileRhythmSection";
import { ConsultationCta } from "@/features/home/ConsultationCta";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "Heritage five-star hotels, intimate Nile dahabiya sailing, resident Egyptologists, and seasonal gastronomy curated for quiet luxury.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        kicker={EXPERIENCE_CONTENT.hero.kicker}
        title={EXPERIENCE_CONTENT.hero.title}
        lead={EXPERIENCE_CONTENT.hero.lead}
        imageSrc="/images/nile-cruise.webp"
        imageAlt="Sun-drenched teak deck of a luxury Nile dahabiya at golden hour"
      />

      <section className="border-b border-gold/25 bg-ivory py-24 lg:py-32">
        <Container className="space-y-24 lg:space-y-32">
          {EXPERIENCE_CONTENT.chapters.map((chapter, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div key={chapter.id} id={chapter.id} className="scroll-mt-28">
                <MotionReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="border border-gold/30 bg-alabaster p-2.5">
                    <div className="relative aspect-[16/11] overflow-hidden bg-sand">
                      <Image
                        src={chapter.image.src}
                        alt={chapter.image.alt}
                        fill
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <SectionHeading
                    kicker={chapter.kicker}
                    title={chapter.title}
                    lead={chapter.lead}
                  />
                  <ul className="mt-7 space-y-4 border-t border-gold/25 pt-6 text-[15px] font-light leading-relaxed text-ink/85">
                    {chapter.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
              </div>
            );
          })}
        </Container>
      </section>

      {/* Interactive Cadence of Light Showcase */}
      <NileRhythmSection />

      {/* Concierge Standards Band */}
      <section className="border-b border-gold/25 bg-nile py-24 text-ivory">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="Concierge Protocol"
              title="Invisible Choreography, Every Mile"
              tone="light"
            />
            <Button href={ROUTES.THE_JOURNEY} variant="gold">
              Explore the 10-Day Arc
            </Button>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {EXPERIENCE_CONTENT.conciergeStandards.map((item) => (
              <div
                key={item.title}
                className="border border-gold/25 bg-nile-slate/50 p-8"
              >
                <h3 className="font-serif text-2xl font-light text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-ivory/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ConsultationCta />
    </>
  );
}
