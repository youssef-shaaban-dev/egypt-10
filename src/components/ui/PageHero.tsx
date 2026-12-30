import Image from "next/image";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  kicker: string;
  title: string;
  lead: string;
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Editorial subpage header.
 * Uses crisp static Next/Image or restrained ivory typography (never canvas frame-scrubbing).
 */
export function PageHero({
  kicker,
  title,
  lead,
  imageSrc,
  imageAlt = "",
}: PageHeroProps) {
  if (imageSrc) {
    return (
      <section className="relative overflow-hidden bg-nile pt-36 pb-24 text-ivory lg:pt-44 lg:pb-28">
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-nile via-nile/65 to-nile/45"
            aria-hidden="true"
          />
        </div>
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-soft">
                {kicker}
              </span>
            </div>
            <h1 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-ivory/80 sm:text-lg">
              {lead}
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-gold/25 bg-sand/60 pt-36 pb-20 lg:pt-44 lg:pb-24">
      <Container>
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {kicker}
            </span>
          </div>
          <h1 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.01em] text-nile sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-muted sm:text-lg">
            {lead}
          </p>
        </div>
      </Container>
    </section>
  );
}
