import { SWITCH_DEFINITIONS } from "@/features/binary/utils/binary-conversions";
import { SwitchCard } from "@/features/binary/components/switch-card";

export function SwitchGrid() {
  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
      {SWITCH_DEFINITIONS.map((def) => (
        <SwitchCard key={def.switchIndex} bitValue={def.bitValue} switchIndex={def.switchIndex} />
      ))}
    </div>
  );
}
