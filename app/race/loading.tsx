import { Skull } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { RaceTableSkeleton } from "@/features/race/components/race-table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function RaceLoading() {
  return (
    <div className="space-y-8">
      <PageHeader icon={Skull} title="Race Finder" description="Loading boss data…" />
      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
      </div>
      <RaceTableSkeleton />
    </div>
  );
}
