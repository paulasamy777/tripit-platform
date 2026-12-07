import { describe, expect, it } from "vitest";
import {
  DESTINATIONS,
  GALLERY_ITEMS,
  LEAVING_SOON_TRIPS,
  NAV_ITEMS,
} from "~/data/tripit";
import { SECTION_IDS } from "~/lib/sections";

const unique = (values: readonly string[]) =>
  new Set(values).size === values.length;

describe("content data integrity", () => {
  it("has unique ids", () => {
    expect(unique(DESTINATIONS.map((d) => d.id))).toBe(true);
    expect(unique(LEAVING_SOON_TRIPS.map((t) => t.id))).toBe(true);
    expect(unique(GALLERY_ITEMS.map((g) => g.id))).toBe(true);
  });

  it("only links the nav to sections that exist", () => {
    for (const item of NAV_ITEMS) expect(SECTION_IDS).toContain(item.targetId);
  });

  it("lists trips with valid, ordered ISO dates", () => {
    for (const trip of LEAVING_SOON_TRIPS) {
      expect(trip.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(trip.endDate >= trip.startDate).toBe(true);
    }
  });

  it("never gives two gallery tiles the same image *and* link", () => {
    const pairs = GALLERY_ITEMS.map((g) => `${g.image.src}|${g.instagramUrl}`);
    expect(unique(pairs)).toBe(true);
  });
});
