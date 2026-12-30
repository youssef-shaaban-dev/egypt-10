import { Mail, MapPin, Phone } from "lucide-react";
import { HOME_CONTENT } from "@/data/home";
import { SITE_CONFIG } from "@/config/site";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Button } from "@/components/ui/Button";

export function TeamTrustBlock() {
  const { teamTrust } = HOME_CONTENT;

  return (
    <section className="bg-ivory py-16 lg:py-22">
      <Container>
        {/* Focused Two-Column Block matching client mockup: "Who Is Behind the Journey?" + Direct Contact */}
        <MotionReveal className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
                {teamTrust.kicker}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-light text-nile sm:text-4xl lg:text-[2.65rem]">
              Who Is Behind the Journey?
              <span className="mt-1 block italic text-gold-deep">
                {teamTrust.title}
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] font-light leading-relaxed text-ink/85">
              {teamTrust.lead}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Button href={ROUTES.CONTACT} variant="nile" size="sm">
                Start Planning Your Trip
              </Button>
              <Button href={ROUTES.OUR_STORY} variant="outline" size="sm">
                Meet Our Full Team →
              </Button>
            </div>
          </div>

          <div className="space-y-4 border-t border-gold/30 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="group flex items-center gap-4 text-sm text-nile transition-colors hover:text-gold-deep"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gold/35 bg-alabaster text-gold-deep">
                <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Email
                </p>
                <p className="font-medium">{SITE_CONFIG.contact.email}</p>
              </div>
            </a>

            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
              className="group flex items-center gap-4 text-sm text-nile transition-colors hover:text-gold-deep"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gold/35 bg-alabaster text-gold-deep">
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Phone / WhatsApp
                </p>
                <p className="font-medium">{SITE_CONFIG.contact.whatsapp}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-sm text-nile">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gold/35 bg-alabaster text-gold-deep">
                <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Location
                </p>
                <p className="font-medium">Based in Cairo &amp; Luxor, Egypt</p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
