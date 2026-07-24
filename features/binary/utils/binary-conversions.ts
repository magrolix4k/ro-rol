import type { BitValue, OpenSwitchSummary, SwitchDefinition, SwitchIndex } from "@/types/binary";

// Switch 1 = bit value 128 (MSB) … Switch 8 = bit value 1 (LSB).
export const SWITCH_DEFINITIONS: SwitchDefinition[] = [
  { switchIndex: 1, bitValue: 128, bitPosition: 7 },
  { switchIndex: 2, bitValue: 64, bitPosition: 6 },
  { switchIndex: 3, bitValue: 32, bitPosition: 5 },
  { switchIndex: 4, bitValue: 16, bitPosition: 4 },
  { switchIndex: 5, bitValue: 8, bitPosition: 3 },
  { switchIndex: 6, bitValue: 4, bitPosition: 2 },
  { switchIndex: 7, bitValue: 2, bitPosition: 1 },
  { switchIndex: 8, bitValue: 1, bitPosition: 0 },
];

export const MIN_DECIMAL = 0;
export const MAX_DECIMAL = 255;

export function clampDecimal(value: number): number {
  if (Number.isNaN(value)) return MIN_DECIMAL;
  return Math.min(MAX_DECIMAL, Math.max(MIN_DECIMAL, Math.trunc(value)));
}

export function decimalToBinaryString(decimal: number): string {
  return clampDecimal(decimal).toString(2).padStart(8, "0");
}

export function binaryStringToDecimal(binary: string): number {
  if (!/^[01]{1,8}$/.test(binary)) return MIN_DECIMAL;
  return clampDecimal(parseInt(binary, 2));
}

export function toggleBit(decimal: number, bitValue: BitValue): number {
  return clampDecimal(decimal ^ bitValue);
}

export function isBitOn(decimal: number, bitValue: BitValue): boolean {
  return (decimal & bitValue) === bitValue;
}

export function getOpenBitValues(decimal: number): BitValue[] {
  return SWITCH_DEFINITIONS.filter((def) => isBitOn(decimal, def.bitValue)).map(
    (def) => def.bitValue,
  );
}

export function getOpenSwitchIndices(decimal: number): SwitchIndex[] {
  return SWITCH_DEFINITIONS.filter((def) => isBitOn(decimal, def.bitValue)).map(
    (def) => def.switchIndex,
  );
}

export function buildOpenSwitchSummary(decimal: number): OpenSwitchSummary {
  const clamped = clampDecimal(decimal);
  const openValues = getOpenBitValues(clamped);
  return {
    decimal: clamped,
    binary: decimalToBinaryString(clamped),
    openValues,
    openSwitchIndices: getOpenSwitchIndices(clamped),
    onCount: openValues.length,
  };
}

export function formatCopySummary(summary: OpenSwitchSummary): string {
  return [
    `Decimal: ${summary.decimal}`,
    `Binary: ${summary.binary}`,
    `Switches ON: ${summary.onCount}`,
    `Open Values: ${summary.openValues.join(", ") || "None"}`,
    `Switch Index: ${summary.openSwitchIndices.map((i) => `Switch ${i}`).join(", ") || "None"}`,
  ].join("\n");
}
