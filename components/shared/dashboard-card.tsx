"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock, type LucideIcon } from "lucide-react";

import { fadeInUp } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
  disabled?: boolean;
}

export function DashboardCard({ title, description, icon: Icon, href, disabled }: DashboardCardProps) {
  const reduce = useReducedMotion();

  const content = (
    <div
      className={cn(
        "group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-border/60 p-6 transition-all",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "glass-panel hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10",
      )}
    >
      {!disabled && (
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--gradient-from)]/0 via-transparent to-[var(--gradient-to)]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
      )}

      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl text-primary-foreground shadow-lg",
            disabled
              ? "bg-muted text-muted-foreground shadow-none"
              : "bg-gradient-to-br from-[var(--gradient-from)] to-[var(--gradient-to)] shadow-primary/20",
          )}
        >
          <Icon className="size-6" />
        </span>
        {disabled ? (
          <Lock className="size-4 text-muted-foreground" />
        ) : (
          <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
        )}
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {disabled && (
        <span className="mt-auto w-fit rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
          Coming soon
        </span>
      )}
    </div>
  );

  return (
    <motion.div variants={fadeInUp(reduce)} className="h-full">
      {disabled || !href ? (
        <div aria-disabled="true" className="h-full">
          {content}
        </div>
      ) : (
        <Link href={href} className="block h-full">
          {content}
        </Link>
      )}
    </motion.div>
  );
}
