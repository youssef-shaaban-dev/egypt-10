import Image from "next/image";
import { Container } from "@/components/ui/Container";

const OVERVIEW_PLATES = [
  {
    src: "/images/sphinx-giza.webp",
    alt: "The Great Sphinx and ancient royal sculpture of Egypt",
  },
  {
    src: "/images/nile-cruise.webp",
    alt: "Luxury five-star Nile river cruise sailing past date palms",
  },
  {
    src: "/images/luxor-temple.webp",
    alt: "Monumental sandstone temples of Upper Egypt in warm sunlight",
  },
] as const;

/**
 * Pixel-faithful Editorial Overview matching the client's approved mockup:
 * Left copy ("One Remarkable Journey. Ten Unforgettable Days.") + Right 3-photo triptych.
 */
export function EditorialOverview() {
  return (
    <section
      id="editorial-overview"
      className="bg-ivory pt-14 pb-12 lg:pt-18 lg:pb-14"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-nile sm:text-4xl lg:text-[2.35rem]">
              One Remarkable Journey.
              <span className="mt-1 block italic font-medium text-gold">
                Ten Unforgettable Days.
              </span>
            </h2>

            <div className="my-4 h-px w-full max-w-xs bg-gold/35" aria-hidden="true" />

            <p className="text-[15px] font-normal leading-relaxed text-ink/85">
              Experience Egypt’s timeless wonders on a carefully crafted 10-day
              journey, from the Great Pyramids and the Grand Egyptian Museum to
              Abu Simbel, a Nile cruise and the legendary temples of Luxor.
            </p>
          </div>

          {/* Right 3-Photo Square Triptych */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
            {OVERVIEW_PLATES.map((plate, idx) => (
              <div
                key={idx}
                className="group relative aspect-square overflow-hidden rounded-md border border-gold/25 bg-sand shadow-[0_10px_24px_-14px_rgba(6,20,42,0.3)]"
              >
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  sizes="(min-width: 1024px) 19vw, 32vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
