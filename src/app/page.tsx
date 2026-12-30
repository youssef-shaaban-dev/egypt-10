import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { HomeHero } from "@/features/hero/HomeHero";
import { EditorialOverview } from "@/features/home/EditorialOverview";
import { HomeJourneyShowcase } from "@/features/home/HomeJourneyShowcase";
import { NileCruiseBand } from "@/features/home/NileCruiseBand";
import { DifferencePillars } from "@/features/home/DifferencePillars";
import { TeamTrustBlock } from "@/features/home/TeamTrustBlock";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <EditorialOverview />
      <HomeJourneyShowcase />
      <NileCruiseBand />
      <DifferencePillars />
      <TeamTrustBlock />
    </>
  );
}
