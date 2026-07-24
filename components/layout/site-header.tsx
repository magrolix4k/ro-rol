"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NAV_ITEMS, APP_NAME } from "@/lib/constants";
import { useCommandPaletteStore } from "@/store/command-palette-store";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const setOpen = useCommandPaletteStore((state) => state.setOpen);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="glass-panel border-b-0 mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] text-primary-foreground shadow-lg shadow-primary/20">
            <Sparkles className="size-4" />
          </span>
          <span className="hidden gradient-text text-lg sm:inline">{APP_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="hidden items-center gap-2 rounded-full text-muted-foreground sm:flex"
            onClick={() => setOpen(true)}
          >
            <Search className="size-3.5" />
            <span className="text-xs">Search</span>
            <kbd className="ml-2 rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">
              &#8984;K
            </kbd>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full sm:hidden"
            aria-label="Open search"
            onClick={() => setOpen(true)}
          >
            <Search className="size-4" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
