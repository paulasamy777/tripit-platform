"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "~/lib/sections";

/**
 * Scroll-spy: returns the section that currently crosses a thin horizontal
 * band ~35% down the viewport.
 *
 * We keep a Set of every section crossing the band (IntersectionObserver only
 * reports *changed* entries, so ranking a single callback's entries by ratio
 * can pick the wrong section) and resolve ties by page order.
 */
export function useActiveSection(sectionIds: readonly SectionId[]): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? "top");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const crossing = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target.id);
          else crossing.delete(entry.target.id);
        }
        const next = sectionIds.find((id) => crossing.has(id));
        if (next) setActiveId(next);
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
