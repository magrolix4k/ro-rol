export type Race =
  | "Demi-Human"
  | "Demon"
  | "Brute"
  | "Plant"
  | "Dragon"
  | "Undead"
  | "Fish"
  | "Formless"
  | "Angel"
  | "Insect";

export const ALL_RACES: Race[] = [
  "Demi-Human",
  "Demon",
  "Brute",
  "Plant",
  "Dragon",
  "Undead",
  "Fish",
  "Formless",
  "Angel",
  "Insect",
];

export interface MvpBoss {
  name: string;
  race: Race;
}

export type RaceFilterValue = "All" | Race;

export type RaceSortOption = "name-asc" | "name-desc" | "race";

export const RACE_SORT_OPTIONS: { value: RaceSortOption; label: string }[] = [
  { value: "name-asc", label: "Boss A-Z" },
  { value: "name-desc", label: "Boss Z-A" },
  { value: "race", label: "Race" },
];

export interface RaceCount {
  race: Race;
  count: number;
}
