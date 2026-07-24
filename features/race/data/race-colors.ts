import type { Race } from "@/types/race";

interface RaceColorDefinition {
  label: string;
  badgeClassName: string;
  /** Background wash + border for the boss card, so race reads instantly without reading text. */
  cardClassName: string;
}

export const RACE_COLORS: Record<Race, RaceColorDefinition> = {
  "Demi-Human": {
    label: "Blue",
    badgeClassName: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    cardClassName: "border-blue-500/25 bg-blue-500/[0.06] hover:border-blue-500/45 hover:bg-blue-500/10",
  },
  Demon: {
    label: "Red",
    badgeClassName: "bg-red-500/15 text-red-400 border-red-500/30",
    cardClassName: "border-red-500/25 bg-red-500/[0.06] hover:border-red-500/45 hover:bg-red-500/10",
  },
  Brute: {
    label: "Green",
    badgeClassName: "bg-green-500/15 text-green-400 border-green-500/30",
    cardClassName: "border-green-500/25 bg-green-500/[0.06] hover:border-green-500/45 hover:bg-green-500/10",
  },
  Plant: {
    label: "Lime",
    badgeClassName: "bg-lime-500/15 text-lime-400 border-lime-500/30",
    cardClassName: "border-lime-500/25 bg-lime-500/[0.06] hover:border-lime-500/45 hover:bg-lime-500/10",
  },
  Dragon: {
    label: "Orange",
    badgeClassName: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    cardClassName: "border-orange-500/25 bg-orange-500/[0.06] hover:border-orange-500/45 hover:bg-orange-500/10",
  },
  Undead: {
    label: "Gray",
    badgeClassName: "bg-gray-500/15 text-gray-400 border-gray-500/30",
    cardClassName: "border-gray-500/25 bg-gray-500/[0.06] hover:border-gray-500/45 hover:bg-gray-500/10",
  },
  Fish: {
    label: "Cyan",
    badgeClassName: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    cardClassName: "border-cyan-500/25 bg-cyan-500/[0.06] hover:border-cyan-500/45 hover:bg-cyan-500/10",
  },
  Formless: {
    label: "Purple",
    badgeClassName: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    cardClassName: "border-purple-500/25 bg-purple-500/[0.06] hover:border-purple-500/45 hover:bg-purple-500/10",
  },
  Angel: {
    label: "Gold",
    badgeClassName: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    cardClassName: "border-amber-500/25 bg-amber-500/[0.06] hover:border-amber-500/45 hover:bg-amber-500/10",
  },
  Insect: {
    label: "Yellow",
    badgeClassName: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    cardClassName: "border-yellow-500/25 bg-yellow-500/[0.06] hover:border-yellow-500/45 hover:bg-yellow-500/10",
  },
};
