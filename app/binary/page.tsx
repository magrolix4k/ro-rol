import type { Metadata } from "next";

import { BinaryCalculatorPage } from "@/features/binary/components/binary-calculator-page";

export const metadata: Metadata = {
  title: "Binary Switch Calculator",
};

export default function BinaryPage() {
  return <BinaryCalculatorPage />;
}
