import Link from "next/link";
import type { PolicyDocumentData } from "@/types/cms";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

interface PolicyDocumentProps {
  policy: PolicyDocumentData;
}

export function PolicyDocument({ policy }: PolicyDocumentProps) {
  return (
    <>
      <PageHero
        kicker={policy.kicker}
        title={policy.title}
        lead={policy.summary}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 border-t border-gold/30 pt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
                  Document Overview
                </p>
                <p className="mt-2 text-xs text-muted">{policy.effectiveDate}</p>
                <nav aria-label="Policy sections" className="mt-6 space-y-2.5">
                  {policy.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-sm font-light text-nile/80 transition-colors hover:text-gold"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
                <div className="mt-8 border-t border-gold/20 pt-6">
                  <p className="text-xs font-light leading-relaxed text-muted">
                    Questions regarding our booking terms or privacy practices?
                  </p>
                  <div className="mt-4">
                    <Button href={ROUTES.CONTACT} variant="outline" size="sm">
                      Speak with Concierge
                    </Button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Policy Body */}
            <article className="space-y-12 lg:col-span-8">
              {policy.sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-gold/20 pb-10 last:border-b-0"
                >
                  <h2 className="font-serif text-2xl font-normal text-nile sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-[15px] font-light leading-relaxed text-ink/85">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-3 border-l border-gold/40 pl-5 text-[15px] font-light leading-relaxed text-ink/85">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <div className="flex flex-wrap gap-6 pt-4 text-xs uppercase tracking-[0.2em] text-muted">
                <Link href={ROUTES.PRIVACY_POLICY} className="hover:text-gold">
                  Privacy Policy
                </Link>
                <Link
                  href={ROUTES.TERMS_AND_CONDITIONS}
                  className="hover:text-gold"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  href={ROUTES.PAYMENT_AND_CANCELLATION}
                  className="hover:text-gold"
                >
                  Payment &amp; Cancellation
                </Link>
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
