import { create } from "zustand";

import type { RaceFilterValue, RaceSortOption } from "@/types/race";

interface RaceState {
  query: string;
  raceFilter: RaceFilterValue;
  sortBy: RaceSortOption;
  setQuery: (query: string) => void;
  setRaceFilter: (raceFilter: RaceFilterValue) => void;
  setSortBy: (sortBy: RaceSortOption) => void;
  reset: () => void;
}

const initialState = {
  query: "",
  raceFilter: "All" as RaceFilterValue,
  sortBy: "name-asc" as RaceSortOption,
};

export const useRaceStore = create<RaceState>((set) => ({
  ...initialState,
  setQuery: (query) => set({ query }),
  setRaceFilter: (raceFilter) => set({ raceFilter }),
  setSortBy: (sortBy) => set({ sortBy }),
  reset: () => set(initialState),
}));
