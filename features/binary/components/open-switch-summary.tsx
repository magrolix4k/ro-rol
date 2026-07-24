import type { OpenSwitchSummary } from "@/types/binary";

interface OpenSwitchSummaryViewProps {
  summary: OpenSwitchSummary;
}

export function OpenSwitchSummaryView({ summary }: OpenSwitchSummaryViewProps) {
  return (
    <div className="glass-panel space-y-3 rounded-2xl border border-border/60 p-5">
      <h2 className="text-sm font-semibold text-muted-foreground">Open Switch Summary</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Switches ON</p>
          <p className="text-lg font-semibold">{summary.onCount} / 8</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Open Values</p>
          <p className="font-mono font-medium">{summary.openValues.join(", ") || "—"}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Switch Index</p>
          <p className="font-mono font-medium">
            {summary.openSwitchIndices.map((index) => `#${index}`).join(", ") || "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
