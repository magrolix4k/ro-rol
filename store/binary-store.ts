import { create } from "zustand";

import type { BitValue } from "@/types/binary";
import {
  binaryStringToDecimal,
  clampDecimal,
  toggleBit as toggleBitValue,
} from "@/features/binary/utils/binary-conversions";

interface BinaryState {
  decimal: number;
  setDecimal: (value: number) => void;
  toggleBit: (bitValue: BitValue) => void;
  setFromBinaryString: (binary: string) => void;
  reset: () => void;
}

export const useBinaryStore = create<BinaryState>((set) => ({
  decimal: 0,
  setDecimal: (value) => set({ decimal: clampDecimal(value) }),
  toggleBit: (bitValue) => set((state) => ({ decimal: toggleBitValue(state.decimal, bitValue) })),
  setFromBinaryString: (binary) => set({ decimal: binaryStringToDecimal(binary) }),
  reset: () => set({ decimal: 0 }),
}));
