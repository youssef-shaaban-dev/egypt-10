import type { Metadata } from "next";
import Image from "next/image";
import { STORY_CONTENT } from "@/data/story";
import { HOME_CONTENT } from "@/data/home";
import { ROUTES } from "@/config/routes";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";
import { ConsultationCta } from "@/features/home/ConsultationCta";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Egypt in 10 was founded in Cairo to craft one unhurried 10-day private luxury journey led by resident Egyptologists.",
};

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        kicker={STORY_CONTENT.hero.kicker}
        title={STORY_CONTENT.hero.title}
        lead={STORY_CONTENT.hero.lead}
        imageSrc="/images/aswan-philae.webp"
        imageAlt="Philae Temple on Agilkia Island in late afternoon light"
      />

      <section className="border-b border-gold/25 bg-ivory py-24 lg:py-32">
        <Container>
          <div className="grid items-start gap-16 lg:grid-cols-12">
            <div className="space-y-14 lg:col-span-7">
              {STORY_CONTENT.narrative.map((chapter) => (
                <MotionReveal key={chapter.title}>
                  <SectionHeading
                    kicker={chapter.kicker}
                    title={chapter.title}
                  />
                  <div className="mt-6 space-y-5 text-[15px] font-light leading-relaxed text-ink/85">
                    {chapter.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </MotionReveal>
              ))}
            </div>

            <MotionReveal delay={0.1} className="lg:col-span-5">
              <div className="border border-gold/30 bg-alabaster p-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src="/images/luxor-temple.webp"
                    alt="Morning sunlight across monumental sandstone columns in Luxor"
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 px-1 text-xs font-light text-muted">
                  Quiet morning stillness at Karnak — our guiding benchmark for
                  every private departure.
                </p>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* Guiding Values */}
      <section className="border-b border-gold/25 bg-sand/55 py-24">
        <Container>
          <SectionHeading
            kicker="Our Ethos"
            title="Three Quiet Commitments"
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STORY_CONTENT.values.map((val) => (
              <div
                key={val.index}
                className="border border-gold/30 bg-alabaster p-8"
              >
                <span className="font-serif text-2xl italic text-gold">
                  {val.index}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-normal text-nile">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership Team */}
      <section className="border-b border-gold/25 bg-ivory py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="Cairo & Luxor Studio"
              title="The People Behind Your Journey"
            />
            <Button href={ROUTES.THE_JOURNEY} variant="outline">
              View the 10-Day Journey
            </Button>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {HOME_CONTENT.teamTrust.members.map((member) => (
              <div
                key={member.id}
                className="border border-gold/25 bg-alabaster p-8"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  {member.role}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal text-nile">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-light text-muted">
                  {member.credentials}
                </p>
                <p className="mt-4 text-sm font-light leading-relaxed text-ink/85">
                  {member.bio}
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
