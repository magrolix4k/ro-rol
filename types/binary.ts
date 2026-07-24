export type BitValue = 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1;

export type SwitchIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface SwitchDefinition {
  switchIndex: SwitchIndex;
  bitValue: BitValue;
  /** 7 = MSB … 0 = LSB */
  bitPosition: number;
}

export interface OpenSwitchSummary {
  decimal: number;
  binary: string;
  openValues: BitValue[];
  openSwitchIndices: SwitchIndex[];
  onCount: number;
}
