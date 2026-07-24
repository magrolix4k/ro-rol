"use client";

import { motion } from "framer-motion";

import { useBinaryStore } from "@/store/binary-store";
import { isBitOn } from "@/features/binary/utils/binary-conversions";
import type { BitValue, SwitchIndex } from "@/types/binary";
import { cn } from "@/lib/utils";

interface SwitchCardProps {
  bitValue: BitValue;
  switchIndex: SwitchIndex;
}

export function SwitchCard({ bitValue, switchIndex }: SwitchCardProps) {
  const decimal = useBinaryStore((state) => state.decimal);
  const toggleBit = useBinaryStore((state) => state.toggleBit);
  const on = isBitOn(decimal, bitValue);

  return (
    <button
      type="button"
      onClick={() => toggleBit(bitValue)}
      aria-pressed={on}
      aria-label={`Switch ${switchIndex} (value ${bitValue}), currently ${on ? "on" : "off"}`}
      className={cn(
        "flex flex-col items-center gap-2 rounded-2xl border p-3 transition-colors",
        on
          ? "border-green-500/40 bg-green-500/10"
          : "border-border/60 bg-muted/30 hover:bg-muted/50",
      )}
    >
      <motion.span
        animate={{
          boxShadow: on ? "0 0 18px 4px rgba(34,197,94,0.55)" : "0 0 0px 0px rgba(34,197,94,0)",
          backgroundColor: on ? "#22c55e" : "#6b7280",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex size-11 items-center justify-center rounded-full text-sm font-bold text-black"
      >
        {bitValue}
      </motion.span>
      <span className="text-[11px] text-muted-foreground">Switch {switchIndex}</span>
      <span className={cn("text-[10px] font-semibold", on ? "text-green-400" : "text-muted-foreground")}>
        {on ? "ON" : "OFF"}
      </span>
    </button>
  );
}
