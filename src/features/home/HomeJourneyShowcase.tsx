"use client";

import { useState } from "react";
import { JourneyTimeline } from "@/features/home/JourneyTimeline";
import {
  ExpandableItinerary,
  type RegionFilter,
} from "@/features/home/ExpandableItinerary";

export function HomeJourneyShowcase() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("All");
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(["day-01"])
  );

  const handleSelectDay = (dayId: string) => {
    setRegionFilter("All");
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(dayId);
      return next;
    });
  };

  return (
    <>
      <JourneyTimeline onSelectDay={handleSelectDay} />
      <ExpandableItinerary
        regionFilter={regionFilter}
        onRegionFilterChange={setRegionFilter}
        openIds={openIds}
        onOpenIdsChange={setOpenIds}
      />
    </>
  );
}
