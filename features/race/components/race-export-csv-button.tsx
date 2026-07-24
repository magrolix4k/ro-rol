"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { exportBossesToCsv } from "@/features/race/utils/csv-export";
import type { MvpBoss } from "@/types/race";

interface RaceExportCsvButtonProps {
  data: MvpBoss[];
}

export function RaceExportCsvButton({ data }: RaceExportCsvButtonProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-1.5 rounded-full"
      disabled={data.length === 0}
      onClick={() => {
        exportBossesToCsv(data);
        toast.success(`Exported ${data.length} boss${data.length === 1 ? "" : "es"} to CSV`);
      }}
    >
      <Download className="size-3.5" />
      Export CSV
    </Button>
  );
}
