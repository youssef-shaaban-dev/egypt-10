import Image from "next/image";
import { HOME_CONTENT } from "@/data/home";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";

export function EditorialOverview() {
  const { overview } = HOME_CONTENT;

  return (
    <section
      id="editorial-overview"
      className="border-b border-gold/25 bg-ivory py-16 lg:py-22"
    >
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <MotionReveal className="lg:col-span-6">
            <SectionHeading
              kicker={overview.kicker}
              title={overview.title}
              lead={overview.lead}
            />

            <div className="mt-8 space-y-5 text-[15px] font-light leading-relaxed text-ink/85">
              {overview.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Pull Quote */}
            <blockquote className="mt-10 border-l border-gold pl-6">
              <p className="font-serif text-2xl font-light italic leading-snug text-nile">
                “{overview.pullQuote}”
              </p>
              <footer className="mt-3 text-[11px] uppercase tracking-[0.22em] text-muted">
                — {overview.pullQuoteAttribution}
              </footer>
            </blockquote>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={ROUTES.OUR_STORY} variant="outline">
                Read Our Story
              </Button>
              <Button href={ROUTES.THE_EXPERIENCE} variant="ghost">
                Discover The Experience →
              </Button>
            </div>
          </MotionReveal>

          {/* Editorial Diptych Photography Column */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="grid gap-6">
              <figure className="group overflow-hidden border border-gold/25 bg-alabaster p-2.5">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src={overview.images.primary.src}
                    alt={overview.images.primary.alt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 text-xs font-light text-muted">
                  <span>{overview.images.primary.caption}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold-deep">
                    01 / Lower Egypt
                  </span>
                </figcaption>
              </figure>

              <figure className="group overflow-hidden border border-gold/25 bg-alabaster p-2.5 sm:ml-10">
                <div className="relative aspect-[16/9] overflow-hidden bg-sand">
                  <Image
                    src={overview.images.secondary.src}
                    alt={overview.images.secondary.alt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 text-xs font-light text-muted">
                  <span>{overview.images.secondary.caption}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold-deep">
                    02 / Ancient Thebes
                  </span>
                </figcaption>
              </figure>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
