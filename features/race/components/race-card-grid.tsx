"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  type ColumnDef,
  type SortingState,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { EmptyState } from "@/components/shared/empty-state";
import { RaceBossCard } from "@/features/race/components/race-boss-card";
import { staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { MvpBoss, RaceSortOption } from "@/types/race";

interface RaceCardGridProps {
  data: MvpBoss[];
  sortBy: RaceSortOption;
}

const SORTING_BY_OPTION: Record<RaceSortOption, SortingState> = {
  "name-asc": [{ id: "name", desc: false }],
  "name-desc": [{ id: "name", desc: true }],
  race: [
    { id: "race", desc: false },
    { id: "name", desc: false },
  ],
};

const columns: ColumnDef<MvpBoss>[] = [{ accessorKey: "name" }, { accessorKey: "race" }];

export function RaceCardGrid({ data, sortBy }: RaceCardGridProps) {
  const reduce = useReducedMotion();
  const sorting = useMemo(() => SORTING_BY_OPTION[sortBy], [sortBy]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return (
      <EmptyState title="No bosses found" description="Try a different search term or race filter." />
    );
  }

  return (
    <motion.div
      variants={staggerContainer(reduce, 0.02)}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
    >
      {rows.map((row) => (
        <RaceBossCard key={row.original.name} boss={row.original} />
      ))}
    </motion.div>
  );
}
