"use client";

import { CopyButton } from "@/components/shared/copy-button";
import { formatCopySummary } from "@/features/binary/utils/binary-conversions";
import type { OpenSwitchSummary } from "@/types/binary";

interface CopyResultButtonProps {
  summary: OpenSwitchSummary;
}

export function CopyResultButton({ summary }: CopyResultButtonProps) {
  return (
    <CopyButton
      text={formatCopySummary(summary)}
      label="Copy Result"
      successMessage="Copied binary switch summary"
      variant="default"
      size="sm"
    />
  );
}
