"use client";

import { motion } from "framer-motion";

import { RaceBadge } from "@/features/race/components/race-badge";
import { RACE_COLORS } from "@/features/race/data/race-colors";
import { CopyButton } from "@/components/shared/copy-button";
import { fadeInUp } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { MvpBoss } from "@/types/race";

interface RaceBossCardProps {
  boss: MvpBoss;
}

export function RaceBossCard({ boss }: RaceBossCardProps) {
  const reduce = useReducedMotion();
  const { cardClassName } = RACE_COLORS[boss.race];

  return (
    <motion.div
      variants={fadeInUp(reduce)}
      className={cn(
        "flex flex-col gap-3 rounded-2xl border p-4 transition-colors",
        cardClassName,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <RaceBadge race={boss.race} />
        <CopyButton
          text={`${boss.name} : ${boss.race}`}
          size="icon"
          variant="ghost"
          successMessage="Copied “Boss : Race”"
          className="size-7 shrink-0 text-muted-foreground"
        />
      </div>
      <p className="text-base leading-snug font-semibold">{boss.name}</p>
    </motion.div>
  );
}
