"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Binary, Home, Search, Skull } from "lucide-react";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useCommandPaletteStore } from "@/store/command-palette-store";
import { raceFuse } from "@/features/race/data/fuse-index";

export function CommandPalette() {
  const router = useRouter();
  const open = useCommandPaletteStore((state) => state.open);
  const setOpen = useCommandPaletteStore((state) => state.setOpen);
  const [search, setSearch] = useState("");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        useCommandPaletteStore.getState().toggle();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  const bossMatches = useMemo(() => {
    const trimmed = search.trim();
    if (!trimmed) return [];
    return raceFuse
      .search(trimmed)
      .slice(0, 6)
      .map((result) => result.item);
  }, [search]);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Command Palette"
      description="Search tools or jump to an MVP boss"
    >
      <Command shouldFilter={false}>
        <CommandInput
          placeholder="Search tools or type a boss name…"
          value={search}
          onValueChange={setSearch}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigate">
            <CommandItem onSelect={() => go("/")}>
              <Home />
              Home
            </CommandItem>
            <CommandItem onSelect={() => go("/race")}>
              <Skull />
              Race Finder
            </CommandItem>
            <CommandItem onSelect={() => go("/binary")}>
              <Binary />
              Binary Calculator
            </CommandItem>
          </CommandGroup>
          {bossMatches.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Jump to boss">
                {bossMatches.map((boss) => (
                  <CommandItem
                    key={boss.name}
                    onSelect={() => go(`/race?q=${encodeURIComponent(boss.name)}`)}
                  >
                    <Search />
                    {boss.name}
                    <span className="ml-auto text-xs text-muted-foreground">{boss.race}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
