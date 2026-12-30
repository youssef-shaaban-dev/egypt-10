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
 * Bright, Vivid Editorial Subpage Hero:
 * Keeps photography at full 100% clarity with a balanced Royal Navy (#06142A) top/bottom scrim
 * so every subpage feels as luminous and prestigious as the Home Hero.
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
      <section className="relative flex min-h-[460px] items-center overflow-hidden border-b border-gold/35 bg-[#06142A] pt-20 text-white sm:min-h-[500px] lg:h-[540px] lg:pt-24">
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
          {/* Minimal top-only navbar veil + ultra-light bottom balance — photo stays vivid & bright */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#06142A]/55 via-[#06142A]/12 to-[#06142A]/38"
            aria-hidden="true"
          />
        </div>
        <Container className="relative z-10 py-12">
          <div className="mx-auto max-w-3xl text-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-white/80 drop-shadow-[0_1px_6px_rgba(6,20,42,0.6)]"
            >
              <Link
                href={ROUTES.HOME}
                className="transition-colors hover:text-gold-soft"
              >
                Home
              </Link>
              <span className="text-gold-soft/75">/</span>
              <span className="text-gold-soft">{kicker}</span>
            </nav>

            <h1 className="font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] text-white drop-shadow-[0_3px_18px_rgba(6,20,42,0.65)] sm:text-5xl lg:text-[3.85rem]">
              {title}
            </h1>

            <div className="mx-auto my-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gold-soft/80" aria-hidden="true" />
              <span
                className="h-1.5 w-1.5 rotate-45 bg-gold-soft"
                aria-hidden="true"
              />
              <span className="h-px w-10 bg-gold-soft/80" aria-hidden="true" />
            </div>

            <p className="mx-auto max-w-2xl text-sm font-normal leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(6,20,42,0.65)] sm:text-base lg:text-[17px]">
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

          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] text-nile sm:text-5xl lg:text-[3.5rem]">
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
