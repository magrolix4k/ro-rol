"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { RACE_COLORS } from "@/features/race/data/race-colors";
import type { RaceCount } from "@/types/race";

interface RaceDistributionPieChartProps {
  data: RaceCount[];
}

export function RaceDistributionPieChart({ data }: RaceDistributionPieChartProps) {
  return (
    <div className="space-y-3">
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="race"
              innerRadius="55%"
              outerRadius="85%"
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.race} fill={RACE_COLORS[entry.race].chartColor} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                color: "var(--popover-foreground)",
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5">
        {data.map((entry) => (
          <span key={entry.race} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: RACE_COLORS[entry.race].chartColor }}
            />
            {entry.race} ({entry.count})
          </span>
        ))}
      </div>
    </div>
  );
}
