import { ALL_RACES, type MvpBoss, type RaceCount } from "@/types/race";

export function getRaceCounts(bosses: MvpBoss[]): RaceCount[] {
  const counts = new Map<string, number>();
  for (const boss of bosses) {
    counts.set(boss.race, (counts.get(boss.race) ?? 0) + 1);
  }

  return ALL_RACES.map((race) => ({ race, count: counts.get(race) ?? 0 })).filter(
    (entry) => entry.count > 0,
  );
}
