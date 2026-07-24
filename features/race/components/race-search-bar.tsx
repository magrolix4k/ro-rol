"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRaceStore } from "@/store/race-store";

export function RaceSearchBar() {
  const query = useRaceStore((state) => state.query);
  const setQuery = useRaceStore((state) => state.setQuery);

  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search MVP / Boss name…"
        className="rounded-full pl-9 pr-9"
        aria-label="Search boss name"
      />
      {query && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-1/2 right-1 size-7 -translate-y-1/2 rounded-full"
          aria-label="Clear search"
          onClick={() => setQuery("")}
        >
          <X className="size-3.5" />
        </Button>
      )}
    </div>
  );
}
