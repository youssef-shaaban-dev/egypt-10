import { HOME_CONTENT } from "@/data/home";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function ConsultationCta() {
  const { closingCta } = HOME_CONTENT;

  return (
    <section className="bg-sand/70 py-24 lg:py-28">
      <Container size="narrow" className="text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            {closingCta.kicker}
          </span>
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
        </div>

        <h2 className="font-serif text-4xl font-light leading-tight text-nile sm:text-5xl">
          {closingCta.title}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-muted">
          {closingCta.description}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href={ROUTES.CONTACT} variant="nile" size="lg">
            {closingCta.primaryCta}
          </Button>
          <Button href={ROUTES.THE_JOURNEY} variant="outline" size="lg">
            Review Full 10-Day Journey
          </Button>
        </div>
      </Container>
    </section>
  );
}
