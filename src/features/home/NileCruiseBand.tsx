import Image from "next/image";
import { Container } from "@/components/ui/Container";

/**
 * Pixel-faithful Full-Bleed Nile Cruise Banner matching the client's mockup:
 * Panoramic Nile view across the full width with right-aligned Navy gradient & serif typography.
 */
export function NileCruiseBand() {
  return (
    <section
      aria-label="A Nile Cruise at the Heart of Your Journey"
      className="relative w-full overflow-hidden border-y border-gold/30 bg-[#06142A]"
    >
      <div className="relative min-h-[260px] sm:min-h-[300px] lg:min-h-[340px]">
        <Image
          src="/images/nile-terrace.webp"
          alt="Luxury Nile river cruise teak lounge terrace overlooking sunlit palms and sandstone banks"
          fill
          sizes="100vw"
          className="object-cover object-left sm:object-center"
        />

        {/* Gentle right-side Royal Navy veil only behind text so the terrace shines clearly */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06142A]/85 via-[#06142A]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#06142A]/25 lg:to-[#06142A]/85"
          aria-hidden="true"
        />

        <Container className="relative z-10 flex min-h-[260px] items-end justify-end py-10 sm:min-h-[300px] lg:min-h-[340px] lg:items-center">
          <div className="max-w-md text-left text-white">
            <h2 className="font-serif text-3xl font-medium leading-[1.12] sm:text-4xl">
              A <span className="italic font-normal text-[#F0D284]">Nile Cruise</span>{" "}
              at the
              <span className="block">Heart of Your Journey</span>
            </h2>

            <div
              className="my-3.5 h-px w-full max-w-xs bg-gradient-to-r from-gold-soft/80 to-transparent"
              aria-hidden="true"
            />

            <p className="text-sm font-light leading-relaxed text-white/90 sm:text-[15px]">
              Three nights on the Nile, sailing between ancient temples,
              timeless landscapes, and the enduring spirit of Egypt.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
