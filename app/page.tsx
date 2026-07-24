"use client";

import { motion } from "framer-motion";
import {
  Binary,
  BookOpen,
  Calculator,
  Flame,
  Ruler,
  Skull,
  Timer,
} from "lucide-react";

import { DashboardCard } from "@/components/shared/dashboard-card";
import { staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { APP_NAME } from "@/lib/constants";

const TOOLS = [
  {
    title: "Race Finder",
    description: "Look up any MVP or Boss race with fuzzy search.",
    icon: Skull,
    href: "/race",
  },
  {
    title: "Binary Switch Calculator",
    description: "Convert decimal socket values to 8-bit switches.",
    icon: Binary,
    href: "/binary",
  },
  {
    title: "Element Finder",
    description: "Look up monster elemental properties.",
    icon: Flame,
  },
  {
    title: "Size Finder",
    description: "Look up monster size class for weapon modifiers.",
    icon: Ruler,
  },
  {
    title: "MVP Respawn",
    description: "Track MVP spawn timers and locations.",
    icon: Timer,
  },
  {
    title: "Damage Calculator",
    description: "Estimate damage output for your build.",
    icon: Calculator,
  },
  {
    title: "Card Encyclopedia",
    description: "Browse card effects and drop sources.",
    icon: BookOpen,
  },
] as const;

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0.15 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3 text-center sm:text-left"
      >
        <span className="inline-flex items-center rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
          Ragnarok Online reference toolkit
        </span>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome to <span className="gradient-text">{APP_NAME}</span>
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground sm:mx-0">
          Fast, focused tools for iRO / Landverse / Renewal players. Start with a race lookup or the
          binary switch calculator — more tools are on the way.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer(reduce)}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {TOOLS.map((tool) => (
          <DashboardCard
            key={tool.title}
            title={tool.title}
            description={tool.description}
            icon={tool.icon}
            href={"href" in tool ? tool.href : undefined}
            disabled={!("href" in tool)}
          />
        ))}
      </motion.div>
    </div>
  );
}
