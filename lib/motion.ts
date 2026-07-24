import type { Variants } from "framer-motion";

/**
 * All shared variants are functions of `reduce` so callers can pipe in
 * `useReducedMotion()` and get near-instant, non-translating transitions
 * for users who asked the OS for reduced motion.
 */

export function fadeInUp(reduce: boolean): Variants {
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

export function scaleIn(reduce: boolean): Variants {
  return {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: reduce ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

export function staggerContainer(reduce: boolean, stagger = 0.06): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : stagger,
        delayChildren: reduce ? 0 : 0.05,
      },
    },
  };
}
