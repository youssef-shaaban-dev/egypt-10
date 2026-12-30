import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactInquiryForm } from "@/features/contact/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Private Inquiry & Contact",
  description:
    "Speak directly with our Cairo and Luxor concierge studio to plan your private 10-day Egypt journey.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Private Concierge"
        title="Begin Your 10-Day Proposal"
        lead="Share your preferred dates and travel style. Our Cairo journey director replies personally within 24 hours with heritage suite and Nile sailing availability."
      />

      <section className="bg-ivory py-20 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Concierge Details */}
            <aside className="space-y-8 lg:col-span-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
                  Direct Access
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light text-nile">
                  Cairo &amp; Luxor Studio
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-muted">
                  Every inquiry is handled directly by our senior in-country
                  specialists—never a call center or third-party broker.
                </p>
              </div>

              <div className="divide-y divide-gold/25 border-y border-gold/25">
                <div className="flex items-start gap-4 py-5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Email Concierge
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-1 block text-sm text-nile hover:text-gold"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Telephone &amp; WhatsApp
                    </p>
                    <p className="mt-1 text-sm text-nile">
                      {SITE_CONFIG.contact.phone}
                    </p>
                    <p className="text-xs font-light text-muted">
                      WhatsApp: {SITE_CONFIG.contact.whatsapp}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Egypt Offices
                    </p>
                    <p className="mt-1 text-sm text-nile">
                      {SITE_CONFIG.contact.cairoOffice}
                    </p>
                    <p className="mt-1 text-xs font-light text-muted">
                      {SITE_CONFIG.contact.luxorOffice}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Concierge Hours
                    </p>
                    <p className="mt-1 text-sm text-nile">
                      {SITE_CONFIG.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Interactive Proposal Form */}
            <div className="lg:col-span-7">
              <ContactInquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
