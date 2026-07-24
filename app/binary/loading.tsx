import { Binary } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export default function BinaryLoading() {
  return (
    <div className="space-y-8">
      <PageHeader icon={Binary} title="Binary Switch Calculator" description="Loading…" />
      <Skeleton className="h-48 w-full rounded-2xl" />
      <Skeleton className="h-24 w-full rounded-2xl" />
    </div>
  );
}
