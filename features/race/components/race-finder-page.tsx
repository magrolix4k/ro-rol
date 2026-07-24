"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Skull } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { useRaceStore } from "@/store/race-store";
import { useRaceTableData } from "@/features/race/hooks/use-race-table-data";
import { RaceSearchBar } from "@/features/race/components/race-search-bar";
import { RaceFilterDropdown } from "@/features/race/components/race-filter-dropdown";
import { RaceSortSelect } from "@/features/race/components/race-sort-select";
import { RaceSummaryCards } from "@/features/race/components/race-summary-cards";
import { RaceCardGrid } from "@/features/race/components/race-card-grid";
import { RaceExportCsvButton } from "@/features/race/components/race-export-csv-button";

export function RaceFinderPage() {
  const searchParams = useSearchParams();
  const query = useRaceStore((state) => state.query);
  const raceFilter = useRaceStore((state) => state.raceFilter);
  const sortBy = useRaceStore((state) => state.sortBy);
  const setQuery = useRaceStore((state) => state.setQuery);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { data, filteredCount, distinctRaceCount } = useRaceTableData(query, raceFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Skull}
        title="Race Finder"
        description="Search any MVP or Boss by name and see its monster race at a glance."
        actions={<RaceExportCsvButton data={data} />}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <RaceSearchBar />
        </div>
        <div className="flex gap-3">
          <RaceFilterDropdown />
          <RaceSortSelect />
        </div>
      </div>

      <RaceSummaryCards totalBosses={filteredCount} raceCount={distinctRaceCount} />

      <RaceCardGrid data={data} sortBy={sortBy} />
    </div>
  );
}
