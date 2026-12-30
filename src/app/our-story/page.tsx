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
        imageSrc="/images/hero-poster.webp"
        imageAlt="The Great Pyramids of Giza illuminated in golden-hour light"
      />

      {/* Editorial Narrative + Overlapping Gallery Diptych */}
      <section className="border-b border-gold/25 bg-ivory py-18 lg:py-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-6">
              {STORY_CONTENT.narrative.map((chapter) => (
                <MotionReveal key={chapter.title}>
                  <SectionHeading
                    kicker={chapter.kicker}
                    title={chapter.title}
                  />
                  <div className="mt-5 space-y-4 text-[15px] font-light leading-relaxed text-ink/85">
                    {chapter.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </MotionReveal>
              ))}
            </div>

            <MotionReveal delay={0.08} className="relative lg:col-span-6 lg:pl-6">
              <figure className="relative ml-auto w-[88%] max-w-[420px] border border-gold/35 bg-alabaster p-2.5 shadow-[0_24px_56px_-26px_rgba(6,20,42,0.22)] sm:w-full">
                <div className="relative aspect-[4/4.8] overflow-hidden bg-sand">
                  <Image
                    src="/images/sphinx-giza.webp"
                    alt="The Great Sphinx and Great Pyramid of Giza in golden light"
                    fill
                    sizes="(min-width: 1024px) 38vw, 90vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-ivory/25"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between px-1 text-[11px] font-light text-muted">
                  <span>Quiet stillness across five millennia.</span>
                  <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-gold">
                    Cairo &amp; Giza
                  </span>
                </figcaption>
              </figure>

              <figure className="relative z-10 -mt-14 w-[74%] max-w-[300px] border border-gold/40 bg-ivory p-2 shadow-[0_24px_50px_-20px_rgba(6,20,42,0.28)] sm:-mt-20 lg:absolute lg:bottom-6 lg:left-0 lg:mt-0 lg:w-[58%]">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src="/images/aswan-philae.webp"
                    alt="Philae Temple on Agilkia Island in Aswan"
                    fill
                    sizes="(min-width: 1024px) 24vw, 75vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 flex items-center justify-between px-1 text-[10px] font-light text-muted">
                  <span>Philae Island Sanctuary</span>
                  <span className="uppercase tracking-[0.2em] text-gold">
                    Aswan
                  </span>
                </figcaption>
              </figure>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* Guiding Values on Royal Midnight Navy */}
      <section className="border-b border-gold/30 bg-[#06142A] py-18 text-ivory lg:py-22">
        <Container>
          <SectionHeading
            kicker="Our Ethos"
            title="Three Quiet Commitments"
            align="center"
            tone="light"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STORY_CONTENT.values.map((val) => (
              <div
                key={val.index}
                className="relative border border-gold/35 bg-[#0C1F3B] p-8 transition-colors duration-300 hover:border-gold-soft"
              >
                <span className="text-gold-foil font-serif text-3xl italic">
                  {val.index}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-light text-ivory">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-ivory/75">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership Team + Guest Testimonial */}
      <section className="border-b border-gold/25 bg-ivory py-18 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="Cairo & Luxor Studio"
              title="The People Behind Your Journey"
            />
            <Button href={ROUTES.THE_JOURNEY} variant="outline" size="sm">
              View the 10-Day Journey →
            </Button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOME_CONTENT.teamTrust.members.map((member, idx) => (
              <div
                key={member.id}
                className="relative border border-gold/30 bg-alabaster p-8 shadow-[0_16px_40px_-24px_rgba(6,20,42,0.16)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-6 font-serif text-5xl font-light text-gold/10"
                >
                  0{idx + 1}
                </span>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {member.role}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal text-nile">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-light text-muted">
                  {member.credentials}
                </p>
                <div className="my-4 h-px w-10 bg-gold/45" aria-hidden="true" />
                <p className="text-sm font-light leading-relaxed text-ink/85">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Guest Testimonial */}
          <blockquote className="mt-12 border border-gold/35 bg-sand/55 p-8 text-center sm:p-12">
            <p className="mx-auto max-w-3xl font-serif text-2xl font-light italic leading-relaxed text-nile sm:text-3xl">
              “{HOME_CONTENT.teamTrust.testimonial.quote}”
            </p>
            <footer className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                {HOME_CONTENT.teamTrust.testimonial.author}
              </p>
              <p className="mt-1 text-xs font-light text-muted">
                {HOME_CONTENT.teamTrust.testimonial.origin}
              </p>
            </footer>
          </blockquote>
        </Container>
      </section>

      <ConsultationCta />
    </>
  );
}
