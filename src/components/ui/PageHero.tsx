import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  kicker: string;
  title: string;
  lead: string;
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Luxury Editorial Subpage Header:
 * Uses warm obsidian (#121110) atmospheric scrim + Royal Metallic Gold Foil accents
 * to match the Home Hero & Footer seamlessly.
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
      <section className="relative overflow-hidden border-b border-gold/30 bg-[#121110] pt-36 pb-20 text-ivory lg:pt-44 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#121110]/80 via-[#121110]/50 to-[#121110]/92"
            aria-hidden="true"
          />
        </div>
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/60"
            >
              <Link href={ROUTES.HOME} className="transition-colors hover:text-gold-soft">
                Home
              </Link>
              <span className="text-gold/60">/</span>
              <span className="text-gold-soft">{kicker}</span>
            </nav>

            <h1 className="font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-ivory sm:text-5xl lg:text-[4rem]">
              {title}
            </h1>

            <div className="mx-auto my-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold-soft" aria-hidden="true" />
              <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
            </div>

            <p className="mx-auto max-w-2xl text-sm font-light leading-relaxed text-ivory/82 sm:text-base lg:text-[17px]">
              {lead}
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-gold/25 bg-sand/60 pt-34 pb-16 lg:pt-40 lg:pb-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-muted"
          >
            <Link href={ROUTES.HOME} className="transition-colors hover:text-gold">
              Home
            </Link>
            <span className="text-gold/60">/</span>
            <span className="text-gold">{kicker}</span>
          </nav>

          <h1 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-nile sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>

          <div className="mx-auto my-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          </div>

          <p className="mx-auto max-w-2xl text-sm font-light leading-relaxed text-muted sm:text-base lg:text-[17px]">
            {lead}
          </p>
        </div>
      </Container>
    </section>
  );
}
