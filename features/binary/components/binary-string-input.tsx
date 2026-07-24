"use client";

import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBinaryStore } from "@/store/binary-store";
import { decimalToBinaryString } from "@/features/binary/utils/binary-conversions";

export function BinaryStringInput() {
  const decimal = useBinaryStore((state) => state.decimal);
  const setFromBinaryString = useBinaryStore((state) => state.setFromBinaryString);
  const [value, setValue] = useState(() => decimalToBinaryString(decimal));
  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) setValue(decimalToBinaryString(decimal));
  }, [decimal]);

  return (
    <div className="space-y-1.5">
      <Label htmlFor="binary-input" className="text-xs text-muted-foreground">
        Binary (8-bit)
      </Label>
      <Input
        id="binary-input"
        value={value}
        maxLength={8}
        inputMode="numeric"
        onFocus={() => {
          focused.current = true;
        }}
        onBlur={() => {
          focused.current = false;
          setValue(decimalToBinaryString(decimal));
        }}
        onChange={(event) => {
          const next = event.target.value;
          if (!/^[01]{0,8}$/.test(next)) return;
          setValue(next);
          if (next.length > 0) setFromBinaryString(next);
        }}
        className="rounded-full text-center font-mono text-lg tracking-[0.3em]"
        aria-label="Binary value"
      />
    </div>
  );
}
