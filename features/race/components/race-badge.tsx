import { Badge } from "@/components/ui/badge";
import { RACE_COLORS } from "@/features/race/data/race-colors";
import type { Race } from "@/types/race";
import { cn } from "@/lib/utils";

interface RaceBadgeProps {
  race: Race;
  className?: string;
}

export function RaceBadge({ race, className }: RaceBadgeProps) {
  const { badgeClassName } = RACE_COLORS[race];

  return (
    <Badge variant="outline" className={cn("font-medium", badgeClassName, className)}>
      {race}
    </Badge>
  );
}
