import { arrayToCsv, downloadFile } from "@/lib/csv";
import type { MvpBoss } from "@/types/race";

export function bossesToCsvRows(bosses: MvpBoss[]): string[][] {
  return bosses.map((boss) => [boss.name, boss.race]);
}

export function exportBossesToCsv(bosses: MvpBoss[], filename = "ro-toolbox-race-finder.csv") {
  const csv = arrayToCsv(["Boss Name", "Race"], bossesToCsvRows(bosses));
  downloadFile(filename, csv);
}
