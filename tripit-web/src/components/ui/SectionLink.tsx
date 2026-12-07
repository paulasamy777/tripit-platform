"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { scrollToSection } from "~/lib/scroll";
import type { SectionId } from "~/lib/sections";

interface SectionLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> {
  targetId: SectionId;
  /** Runs before the scroll starts (e.g. close the mobile menu). */
  onNavigate?: () => void;
}

/**
 * A real `<a href="#section">` that glides instead of jumping.
 * Without JS, or with ⌘/Ctrl/middle-click, the browser's native behaviour wins.
 */
export function SectionLink({
  targetId,
  onNavigate,
  onClick,
  ...props
}: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate?.();
    scrollToSection(targetId);
  };

  return <a {...props} href={`#${targetId}`} onClick={handleClick} />;
}
