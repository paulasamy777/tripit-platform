"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type UseScrollOptions,
} from "motion/react";
import { cn } from "~/lib/cn";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Vertical travel across the scroll range, e.g. ["-6%", "6%"]. */
  y: readonly [string, string];
  scale?: readonly [number, number];
  offset: NonNullable<UseScrollOptions["offset"]>;
  /** Classes for the moving inner layer. */
  className?: string;
}

/**
 * Scroll-linked background. The outer box is static (it tracks the parent
 * section's bounds), only the inner layer moves, so progress never feeds
 * back into itself. Because the image is passed as `children`, the section
 * that uses this can stay a Server Component.
 */
export function ParallaxLayer({
  children,
  y,
  scale,
  offset,
  className,
}: ParallaxLayerProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset });

  const translateY = useTransform(scrollYProgress, [0, 1], [...y]);
  const scaleValue = useTransform(
    scrollYProgress,
    [0, 1],
    [...(scale ?? [1, 1])],
  );

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: translateY, scale: scaleValue }}
        className={cn("absolute", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}
