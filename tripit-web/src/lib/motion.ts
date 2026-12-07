import type { Transition, Variants } from "motion/react";

/**
 * Signature editorial easing curve — silky deceleration with zero bounce.
 */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_BASE: Transition = {
  duration: 0.65,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.35,
  ease: EASE_EDITORIAL,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};
