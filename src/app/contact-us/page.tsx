import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactInquiryForm } from "@/features/contact/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Private Inquiry",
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
        imageSrc="/images/aswan-philae.webp"
        imageAlt="Philae Island Sanctuary on calm Nile water in Aswan"
      />

      <section className="bg-ivory py-16 lg:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Luxury Royal Navy Concierge Card */}
            <aside className="relative border border-gold/40 bg-[#06142A] p-8 text-ivory shadow-[0_24px_56px_-26px_rgba(6,20,42,0.45)] sm:p-10 lg:col-span-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-gold/20"
              />

              <div className="relative z-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-soft">
                  Direct Access
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light text-ivory">
                  Cairo &amp; Luxor Studio
                </h2>
                <p className="mt-3 text-sm font-light leading-relaxed text-ivory/75">
                  Every inquiry is handled directly by our senior in-country
                  specialists—never a call center or third-party broker.
                </p>

                <div className="mt-8 divide-y divide-gold/20 border-y border-gold/20">
                  <div className="flex items-start gap-4 py-4">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">
                        Email Concierge
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="mt-1 block text-sm text-ivory transition-colors hover:text-gold-soft"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-4">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">
                        Telephone &amp; WhatsApp
                      </p>
                      <p className="mt-1 text-sm text-ivory">
                        {SITE_CONFIG.contact.phone}
                      </p>
                      <p className="text-xs font-light text-gold-soft/80">
                        WhatsApp: {SITE_CONFIG.contact.whatsapp}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-4">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">
                        Egypt Offices
                      </p>
                      <p className="mt-1 text-sm text-ivory">
                        {SITE_CONFIG.contact.cairoOffice}
                      </p>
                      <p className="mt-1 text-xs font-light text-ivory/65">
                        {SITE_CONFIG.contact.luxorOffice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-4">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/55">
                        Concierge Hours
                      </p>
                      <p className="mt-1 text-sm text-ivory">
                        {SITE_CONFIG.contact.hours}
                      </p>
                    </div>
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
