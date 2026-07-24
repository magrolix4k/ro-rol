import { Skull, Tags } from "lucide-react";

import { StatCard } from "@/components/shared/stat-card";

interface RaceSummaryCardsProps {
  totalBosses: number;
  raceCount: number;
}

export function RaceSummaryCards({ totalBosses, raceCount }: RaceSummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <StatCard label="Total Boss" value={totalBosses} icon={Skull} />
      <StatCard label="Race Count" value={raceCount} icon={Tags} />
    </div>
  );
}
