"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { EASE_EDITORIAL } from "~/lib/motion";

interface CountUpProps {
  value: number;
  className?: string;
  duration?: number;
}

const format = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * Counts up to `value` when scrolled into view.
 * Writes straight to the DOM node (no React re-render per frame) and exposes
 * only the final number to assistive tech.
 */
export function CountUp({ value, className, duration = 1.2 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView || reduceMotion) return;

    const controls = animate(0, value, {
      duration,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        node.textContent = format(latest);
      },
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, value, duration]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {format(value)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
