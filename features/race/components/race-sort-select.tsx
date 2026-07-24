"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRaceStore } from "@/store/race-store";
import { RACE_SORT_OPTIONS, type RaceSortOption } from "@/types/race";

export function RaceSortSelect() {
  const sortBy = useRaceStore((state) => state.sortBy);
  const setSortBy = useRaceStore((state) => state.setSortBy);

  return (
    <Select value={sortBy} onValueChange={(value) => setSortBy(value as RaceSortOption)}>
      <SelectTrigger className="w-full rounded-full sm:w-40" aria-label="Sort bosses">
        <SelectValue placeholder="Sort" />
      </SelectTrigger>
      <SelectContent>
        {RACE_SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
