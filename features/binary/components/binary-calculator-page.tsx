"use client";

import { Binary } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { AnimatedCard } from "@/components/shared/animated-card";
import { DecimalInput } from "@/features/binary/components/decimal-input";
import { BinaryStringInput } from "@/features/binary/components/binary-string-input";
import { SwitchGrid } from "@/features/binary/components/switch-grid";
import { PresetButtons } from "@/features/binary/components/preset-buttons";
import { OpenSwitchSummaryView } from "@/features/binary/components/open-switch-summary";
import { CopyResultButton } from "@/features/binary/components/copy-result-button";
import { useBinaryStore } from "@/store/binary-store";
import { buildOpenSwitchSummary } from "@/features/binary/utils/binary-conversions";

export function BinaryCalculatorPage() {
  const decimal = useBinaryStore((state) => state.decimal);
  const summary = buildOpenSwitchSummary(decimal);

  return (
    <div className="space-y-8">
      <PageHeader
        icon={Binary}
        title="Binary Switch Calculator"
        description="Convert decimal socket values (0-255) into 8-bit switch states."
        actions={<CopyResultButton summary={summary} />}
      />

      <AnimatedCard initial="hidden" animate="visible" className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DecimalInput />
          <BinaryStringInput />
        </div>
        <SwitchGrid />
      </AnimatedCard>

      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Quick Values</p>
        <PresetButtons />
      </div>

      <OpenSwitchSummaryView summary={summary} />
    </div>
  );
}
