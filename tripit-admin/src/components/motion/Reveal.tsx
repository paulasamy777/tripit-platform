"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "~/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  /** Animate on mount (above the fold) instead of when scrolled into view. */
  immediate?: boolean;
}

/** Fade + short vertical glide, on mount or when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.65,
  immediate = false,
}: RevealProps) {
  const target = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
