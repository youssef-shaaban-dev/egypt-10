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
        imageSrc="/images/nile-terrace.webp"
        imageAlt="Luxury five-star Nile cruise teak lounge terrace overlooking the Nile"
      />

      <section className="border-b border-gold/25 bg-ivory py-18 lg:py-24">
        <Container className="space-y-20 lg:space-y-28">
          {EXPERIENCE_CONTENT.chapters.map((chapter, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div key={chapter.id} id={chapter.id} className="scroll-mt-28">
                <MotionReveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="border border-gold/35 bg-alabaster p-2.5 shadow-[0_22px_50px_-26px_rgba(6,20,42,0.2)]">
                      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                        <Image
                          src={chapter.image.src}
                          alt={chapter.image.alt}
                          fill
                          sizes="(min-width: 1024px) 48vw, 100vw"
                          className="object-cover"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 border border-ivory/25"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`relative lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 right-0 select-none font-serif text-7xl font-light text-gold/10"
                    >
                      0{idx + 1}
                    </span>
                    <SectionHeading
                      kicker={chapter.kicker}
                      title={chapter.title}
                      lead={chapter.lead}
                    />
                    <ul className="mt-6 space-y-3.5 border-t border-gold/25 pt-5 text-[15px] font-light leading-relaxed text-ink/85">
                      {chapter.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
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

      {/* Concierge Standards Band (Royal Midnight Navy matching Home & Footer) */}
      <section className="border-b border-gold/30 bg-[#06142A] py-18 text-ivory lg:py-22">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="Concierge Protocol"
              title="Invisible Choreography, Every Mile"
              tone="light"
            />
            <Button href={ROUTES.THE_JOURNEY} variant="gold" size="sm">
              Explore the 10-Day Arc
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {EXPERIENCE_CONTENT.conciergeStandards.map((item, idx) => (
              <div
                key={item.title}
                className="border border-gold/35 bg-[#0C1F3B] p-8 transition-colors duration-300 hover:border-gold-soft"
              >
                <span className="text-gold-foil font-serif text-2xl italic">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-light text-ivory">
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
