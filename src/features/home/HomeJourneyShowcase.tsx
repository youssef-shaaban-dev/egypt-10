"use client";

import { useState } from "react";
import { JourneyTimeline } from "@/features/home/JourneyTimeline";
import { ExpandableItinerary } from "@/features/home/ExpandableItinerary";

export function HomeJourneyShowcase() {
  const [openDayId, setOpenDayId] = useState<string | null>(null);

  return (
    <>
      <JourneyTimeline onSelectDay={setOpenDayId} />
      <ExpandableItinerary openDayId={openDayId} onToggleDay={setOpenDayId} />
    </>
  );
}
