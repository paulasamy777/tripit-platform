"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Subtle Tripit yellow scroll progress hairline pinned to the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-brand-yellow fixed inset-x-0 top-0 z-50 h-[2px] origin-left"
    />
  );
}
