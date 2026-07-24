import type { Race } from "@/types/race";

interface RaceColorDefinition {
  label: string;
  badgeClassName: string;
  /** Hex used for recharts fills so chart segments match the badge hue. */
  chartColor: string;
}

export const RACE_COLORS: Record<Race, RaceColorDefinition> = {
  "Demi-Human": {
    label: "Blue",
    badgeClassName: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    chartColor: "#3b82f6",
  },
  Demon: {
    label: "Red",
    badgeClassName: "bg-red-500/15 text-red-400 border-red-500/30",
    chartColor: "#ef4444",
  },
  Brute: {
    label: "Green",
    badgeClassName: "bg-green-500/15 text-green-400 border-green-500/30",
    chartColor: "#22c55e",
  },
  Plant: {
    label: "Lime",
    badgeClassName: "bg-lime-500/15 text-lime-400 border-lime-500/30",
    chartColor: "#84cc16",
  },
  Dragon: {
    label: "Orange",
    badgeClassName: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    chartColor: "#f97316",
  },
  Undead: {
    label: "Gray",
    badgeClassName: "bg-gray-500/15 text-gray-400 border-gray-500/30",
    chartColor: "#9ca3af",
  },
  Fish: {
    label: "Cyan",
    badgeClassName: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    chartColor: "#06b6d4",
  },
  Formless: {
    label: "Purple",
    badgeClassName: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    chartColor: "#a855f7",
  },
  Angel: {
    label: "Gold",
    badgeClassName: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    chartColor: "#f59e0b",
  },
  Insect: {
    label: "Yellow",
    badgeClassName: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    chartColor: "#eab308",
  },
};
