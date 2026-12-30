import { HOME_CONTENT } from "@/data/home";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function ConsultationCta() {
  const { closingCta } = HOME_CONTENT;

  return (
    <section className="bg-sand/60 py-18 lg:py-22">
      <Container size="default">
        <div className="relative border border-gold/40 bg-alabaster px-6 py-12 text-center shadow-[0_24px_60px_-30px_rgba(6,20,42,0.18)] sm:px-12 sm:py-16">
          {/* Inner architectural double-frame hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-gold/20"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold">
                {closingCta.kicker}
              </span>
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl font-light leading-tight text-nile sm:text-4xl lg:text-5xl">
              {closingCta.title}
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-muted sm:text-base">
              {closingCta.description}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button
                href={ROUTES.CONTACT}
                variant="gold"
                size="lg"
                className="w-full sm:w-auto"
              >
                {closingCta.primaryCta}
              </Button>
              <Button
                href={ROUTES.THE_JOURNEY}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                {closingCta.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
