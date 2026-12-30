import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";

/**
 * Pixel-faithful "Who Is Behind the Journey?" matching the client's mockup:
 * Left: Title + italic gold subtitle + Cairo boutique travel narrative.
 * Right (separated by a thin vertical gold line): Email, Phone / WhatsApp, Location.
 */
export function TeamTrustBlock() {
  return (
    <section className="bg-ivory py-12 lg:py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-nile sm:text-4xl">
              Who Is Behind the Journey?
              <span className="mt-1 block italic font-medium text-gold">
                The Team Behind Egypt in 10.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] font-normal leading-relaxed text-ink/85">
              Egypt in 10 is a boutique travel company specializing in private,
              high-end journeys through Egypt. Our team of Egypt travel
              specialists, local guides, and on-the-ground experts brings
              together deep local knowledge, refined hospitality, and seamless
              logistics to deliver authentic, enriching, and worry-free
              experiences from start to finish.
            </p>
          </div>

          {/* Right Contact List separated by a vertical gold line */}
          <div className="space-y-4 border-t border-gold/35 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-2 lg:pb-2 lg:pl-10">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="group flex items-center gap-3.5 text-sm text-nile transition-colors hover:text-gold"
            >
              <Mail
                className="h-5 w-5 shrink-0 text-gold"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <span className="font-normal text-ink/90 group-hover:text-gold">
                  {SITE_CONFIG.contact.email}
                </span>
              </p>
            </a>

            <a
              href={`tel:${SITE_CONFIG.contact.whatsapp.replace(/\s+/g, "")}`}
              className="group flex items-center gap-3.5 text-sm text-nile transition-colors hover:text-gold"
            >
              <Phone
                className="h-5 w-5 shrink-0 text-gold"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p>
                <span className="font-semibold">Phone / WhatsApp:</span>{" "}
                <span className="font-normal text-ink/90 group-hover:text-gold">
                  {SITE_CONFIG.contact.whatsapp}
                </span>
              </p>
            </a>

            <div className="flex items-center gap-3.5 text-sm text-nile">
              <MapPin
                className="h-5 w-5 shrink-0 text-gold"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p>
                <span className="font-semibold">Location:</span>{" "}
                <span className="font-normal text-ink/90">
                  Based in Cairo, Egypt
                </span>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
