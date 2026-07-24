import Fuse, { type IFuseOptions } from "fuse.js";

import type { MvpBoss } from "@/types/race";
import { mvpBosses } from "@/features/race/data/mvp-bosses";

export const FUSE_OPTIONS: IFuseOptions<MvpBoss> = {
  keys: ["name"],
  threshold: 0.35,
  // "rand" must match "Royal Guard Randel" even though it starts at index 13 —
  // Fuse's default location/distance scoring penalizes matches far from
  // position 0 and would otherwise drop this below threshold.
  ignoreLocation: true,
  minMatchCharLength: 1,
  isCaseSensitive: false,
  includeScore: false,
};

export const raceFuse = new Fuse(mvpBosses, FUSE_OPTIONS);
