import { useMemo } from "react";

import { mvpBosses } from "@/features/race/data/mvp-bosses";
import { raceFuse } from "@/features/race/data/fuse-index";
import type { MvpBoss } from "@/types/race";

export function useFuseSearch(query: string): MvpBoss[] {
  return useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return mvpBosses;
    return raceFuse.search(trimmed).map((result) => result.item);
  }, [query]);
}
