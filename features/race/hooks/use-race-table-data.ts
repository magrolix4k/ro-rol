import { useMemo } from "react";

import { useFuseSearch } from "@/features/race/hooks/use-fuse-search";
import type { MvpBoss, RaceFilterValue } from "@/types/race";

interface UseRaceTableDataResult {
  data: MvpBoss[];
  filteredCount: number;
  distinctRaceCount: number;
}

export function useRaceTableData(query: string, raceFilter: RaceFilterValue): UseRaceTableDataResult {
  const fuzzyMatched = useFuseSearch(query);

  return useMemo(() => {
    const data =
      raceFilter === "All" ? fuzzyMatched : fuzzyMatched.filter((boss) => boss.race === raceFilter);

    const distinctRaceCount = new Set(data.map((boss) => boss.race)).size;

    return { data, filteredCount: data.length, distinctRaceCount };
  }, [fuzzyMatched, raceFilter]);
}
