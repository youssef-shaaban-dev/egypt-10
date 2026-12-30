"use client";

import { useState } from "react";
import { JourneyTimeline } from "@/features/home/JourneyTimeline";
import { ExpandableItinerary } from "@/features/home/ExpandableItinerary";

export function HomeJourneyShowcase() {
  const [activeDayId, setActiveDayId] = useState<string>("day-01");

  return (
    <>
      <JourneyTimeline onSelectDay={setActiveDayId} />
      <ExpandableItinerary
        activeDayId={activeDayId}
        onSelectDay={setActiveDayId}
      />
    </>
  );
}
