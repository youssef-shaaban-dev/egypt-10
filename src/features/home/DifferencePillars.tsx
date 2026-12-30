import Link from "next/link";
import Image from "next/image";
import { Car, Compass, Ship } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { Container } from "@/components/ui/Container";

const DIFFERENCE_ITEMS = [
  {
    id: "private-transfers",
    icon: Car,
    line1: "Private",
    line2: "Airport Transfers",
    href: ROUTES.TRAVEL_GUIDE,
    image: "/images/vip-transfer.webp",
    alt: "Private VIP luxury black Mercedes transfer in Cairo",
  },
  {
    id: "expert-sightseeing",
    icon: Compass,
    line1: "Expert-Led",
    line2: "Sightseeing",
    href: `${ROUTES.THE_EXPERIENCE}#private-access`,
    image: "/images/expert-guide.webp",
    alt: "Private Egyptologist guiding guests through ancient Egyptian temples",
  },
  {
    id: "three-nights-nile",
    icon: Ship,
    line1: "Three Nights",
    line2: "on the Nile",
    href: `${ROUTES.THE_EXPERIENCE}#nile-vessels`,
    image: "/images/nile-cruise.webp",
    alt: "Luxury five-star Nile cruise sailing at golden hour",
  },
] as const;

/**
 * Pixel-faithful "The Egypt in 10 Difference" matching the client's mockup:
 * Centered gold-flanked heading + 3 columns (gold icon | divider | 2-line title above rounded photo).
 */
export function DifferencePillars() {
  return (
    <section className="border-b border-gold/25 bg-ivory py-12 lg:py-16">
      <Container>
        {/* Centered Heading between two gold lines */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[160px] bg-gold/45" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-semibold text-nile sm:text-4xl">
              The Egypt in 10{" "}
              <span className="italic font-medium text-gold">Difference</span>
            </h2>
            <span className="h-px flex-1 max-w-[160px] bg-gold/45" aria-hidden="true" />
          </div>
        </div>

        {/* 3 Columns matching client mockup */}
        <div className="mt-8 grid gap-7 md:grid-cols-3">
          {DIFFERENCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col focus-visible:outline-none"
              >
                {/* Top Icon + Vertical Gold Line + 2-Line Title */}
                <div className="mb-4 flex items-center justify-center gap-4">
                  <Icon
                    className="h-8 w-8 shrink-0 text-gold transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                  <span
                    className="h-9 w-px bg-gold/45"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-lg font-semibold leading-tight text-nile transition-colors group-hover:text-gold sm:text-xl">
                    <span className="block">{item.line1}</span>
                    <span className="block">{item.line2}</span>
                  </h3>
                </div>

                {/* Rounded Editorial Photo */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-gold/25 bg-sand shadow-[0_10px_24px_-14px_rgba(6,20,42,0.3)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
