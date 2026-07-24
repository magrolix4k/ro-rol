"use client";

import { motion } from "framer-motion";
import type { ComponentProps } from "react";

import { fadeInUp } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface AnimatedCardProps extends ComponentProps<typeof motion.div> {
  glass?: boolean;
}

export function AnimatedCard({ glass = true, className, children, ...props }: AnimatedCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={fadeInUp(reduce)}
      className={cn(
        "rounded-2xl border border-border/60 p-5 shadow-sm",
        glass && "glass-panel",
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
