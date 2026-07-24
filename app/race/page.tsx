import { Suspense } from "react";
import type { Metadata } from "next";

import { RaceFinderPage } from "@/features/race/components/race-finder-page";
import { RaceTableSkeleton } from "@/features/race/components/race-table-skeleton";

export const metadata: Metadata = {
  title: "Race Finder",
};

export default function RacePage() {
  return (
    <Suspense fallback={<RaceTableSkeleton />}>
      <RaceFinderPage />
    </Suspense>
  );
}
