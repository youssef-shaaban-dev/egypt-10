import Image from "next/image";
import { Car, Compass, Ship } from "lucide-react";
import { HOME_CONTENT, type VisualDifferencePillar } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";

const PILLAR_ICONS: Record<VisualDifferencePillar["icon"], typeof Car> = {
  transfers: Car,
  sightseeing: Compass,
  nile: Ship,
};

export function DifferencePillars() {
  const { difference } = HOME_CONTENT;

  return (
    <section className="border-b border-gold/25 bg-sand/50 py-16 lg:py-22">
      <Container>
        <SectionHeading
          kicker={difference.kicker}
          title={difference.title}
          lead={difference.lead}
          align="center"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {difference.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <MotionReveal
                key={pillar.id}
                delay={idx * 0.05}
                className="group flex flex-col border border-gold/30 bg-alabaster transition-colors duration-300 hover:border-gold"
              >
                {/* Header with Refined Gold Icon */}
                <div className="flex items-center gap-4 border-b border-gold/20 px-6 py-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-gold/35 bg-ivory text-gold-deep">
                    <Icon className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-normal leading-tight text-nile">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-gold-deep">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                {/* Editorial Photography Plate */}
                <div className="p-3 pb-0">
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                    <Image
                      src={pillar.image.src}
                      alt={pillar.image.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Editorial Description */}
                <div className="flex-1 p-6">
                  <p className="text-sm font-light leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
