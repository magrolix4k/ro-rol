"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRaceStore } from "@/store/race-store";
import { ALL_RACES, type RaceFilterValue } from "@/types/race";

export function RaceFilterDropdown() {
  const raceFilter = useRaceStore((state) => state.raceFilter);
  const setRaceFilter = useRaceStore((state) => state.setRaceFilter);

  return (
    <Select
      value={raceFilter}
      onValueChange={(value) => setRaceFilter(value as RaceFilterValue)}
    >
      <SelectTrigger className="w-full rounded-full sm:w-44" aria-label="Filter by race">
        <SelectValue placeholder="Filter by race" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All">All Races</SelectItem>
        {ALL_RACES.map((race) => (
          <SelectItem key={race} value={race}>
            {race}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
