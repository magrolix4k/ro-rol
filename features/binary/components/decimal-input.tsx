"use client";

import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBinaryStore } from "@/store/binary-store";
import { clampDecimal } from "@/features/binary/utils/binary-conversions";

export function DecimalInput() {
  const decimal = useBinaryStore((state) => state.decimal);
  const setDecimal = useBinaryStore((state) => state.setDecimal);
  const [value, setValue] = useState(() => String(decimal));
  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) setValue(String(decimal));
  }, [decimal]);

  return (
    <div className="space-y-1.5">
      <Label htmlFor="decimal-input" className="text-xs text-muted-foreground">
        Decimal (0-255)
      </Label>
      <Input
        id="decimal-input"
        type="number"
        min={0}
        max={255}
        inputMode="numeric"
        value={value}
        onFocus={() => {
          focused.current = true;
        }}
        onBlur={() => {
          focused.current = false;
          setValue(String(decimal));
        }}
        onChange={(event) => {
          const raw = event.target.value;
          setValue(raw);
          if (raw === "") return;
          const parsed = Number(raw);
          if (!Number.isNaN(parsed)) setDecimal(clampDecimal(parsed));
        }}
        className="rounded-full text-center font-mono text-lg"
        aria-label="Decimal value"
      />
    </div>
  );
}
