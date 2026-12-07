/**
 * Single source of truth for on-page section ids.
 * Order = order on the page (the scroll-spy relies on it).
 */
export const SECTION_IDS = [
  "top",
  "who-we-are",
  "destinations",
  "for-schools",
  "how-it-works",
  "past-trips",
  "after-the-trip",
  "request-trip",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
