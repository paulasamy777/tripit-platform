import { animate, type AnimationPlaybackControls } from "motion/react";
import { EASE_EDITORIAL } from "~/lib/motion";
import type { SectionId } from "~/lib/sections";

const USER_INPUT_EVENTS = ["wheel", "touchstart", "keydown"] as const;

let activeScroll: AnimationPlaybackControls | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Where the page should end up for a section. The fixed-header offset comes
 * from the section's CSS `scroll-margin-top` so CSS stays the single source.
 */
function resolveTargetY(targetId: SectionId): number | null {
  if (targetId === "top") return 0;

  const el = document.getElementById(targetId);
  if (!el) return null;

  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return Math.max(0, window.scrollY + el.getBoundingClientRect().top - offset);
}

function syncHash(targetId: SectionId): void {
  const { pathname, search } = window.location;
  window.history.replaceState(
    null,
    "",
    targetId === "top" ? `${pathname}${search}` : `#${targetId}`,
  );
}

/**
 * Glides the viewport to a section. Cancels any scroll already in flight,
 * yields immediately to wheel/touch/keyboard input, and honours
 * `prefers-reduced-motion`.
 */
export function scrollToSection(targetId: SectionId): void {
  if (typeof window === "undefined") return;

  const targetY = resolveTargetY(targetId);
  if (targetY === null) return;

  activeScroll?.stop();
  syncHash(targetId);

  if (prefersReducedMotion()) {
    window.scrollTo({ top: targetY, behavior: "auto" });
    return;
  }

  const startY = window.scrollY;
  const duration = Math.min(
    1.05,
    Math.max(0.55, Math.abs(targetY - startY) / 2400),
  );

  const detach = () => {
    USER_INPUT_EVENTS.forEach((type) =>
      window.removeEventListener(type, interrupt),
    );
    activeScroll = null;
  };

  const interrupt = () => {
    controls.stop();
    detach();
  };

  const controls = animate(startY, targetY, {
    duration,
    ease: EASE_EDITORIAL,
    onUpdate: (y) => window.scrollTo({ top: y, behavior: "instant" }),
    onComplete: detach,
  });

  activeScroll = controls;
  USER_INPUT_EVENTS.forEach((type) =>
    window.addEventListener(type, interrupt, { passive: true }),
  );
}
