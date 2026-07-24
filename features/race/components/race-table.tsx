"use client";

import { useMemo } from "react";
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import { CopyButton } from "@/components/shared/copy-button";
import { RaceBadge } from "@/features/race/components/race-badge";
import type { MvpBoss, RaceSortOption } from "@/types/race";

interface RaceTableProps {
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

const columns: ColumnDef<MvpBoss>[] = [
  {
    accessorKey: "name",
    header: "Boss Name",
    cell: ({ getValue }) => <span className="font-medium">{getValue<string>()}</span>,
  },
  {
    accessorKey: "race",
    header: "Race",
    cell: ({ getValue }) => <RaceBadge race={getValue<MvpBoss["race"]>()} />,
  },
  {
    id: "actions",
    header: "",
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <CopyButton
          text={`${row.original.name} : ${row.original.race}`}
          label="Copy"
          successMessage="Copied “Boss : Race”"
        />
      </div>
    ),
  },
];

export function RaceTable({ data, sortBy }: RaceTableProps) {
  const sorting = useMemo(() => SORTING_BY_OPTION[sortBy], [sortBy]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (data.length === 0) {
    return <EmptyState title="No bosses found" description="Try a different search term or race filter." />;
  }

  return (
    <div className="glass-panel overflow-hidden rounded-2xl border border-border/60">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
