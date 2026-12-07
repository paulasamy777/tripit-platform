"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { TRANSITION_BASE } from "~/lib/motion";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Global motion.dev configuration honoring OS-level reduced motion preferences.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user" transition={TRANSITION_BASE}>
      {children}
    </MotionConfig>
  );
}
