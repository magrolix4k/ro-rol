import { Suspense } from "react";
import type { Metadata } from "next";

import { RaceFinderPage } from "@/features/race/components/race-finder-page";
import { RaceCardGridSkeleton } from "@/features/race/components/race-card-grid-skeleton";

export const metadata: Metadata = {
  title: "Race Finder",
};

export default function RacePage() {
  return (
    <Suspense fallback={<RaceCardGridSkeleton />}>
      <RaceFinderPage />
    </Suspense>
  );
}
