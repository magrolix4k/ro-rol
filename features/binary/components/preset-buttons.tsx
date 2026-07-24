"use client";

import { Button } from "@/components/ui/button";
import { useBinaryStore } from "@/store/binary-store";

const PRESETS = [135, 155, 175, 191, 223, 255];

export function PresetButtons() {
  const decimal = useBinaryStore((state) => state.decimal);
  const setDecimal = useBinaryStore((state) => state.setDecimal);

  return (
    <div className="flex flex-wrap gap-2">
      {PRESETS.map((preset) => (
        <Button
          key={preset}
          type="button"
          size="sm"
          variant={decimal === preset ? "default" : "outline"}
          className="rounded-full font-mono"
          onClick={() => setDecimal(preset)}
        >
          {preset}
        </Button>
      ))}
    </div>
  );
}
