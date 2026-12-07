import { describe, expect, it } from "vitest";
import { formatDateRange, formatEgp, padIndex } from "~/lib/format";

describe("formatDateRange", () => {
  it("collapses a same-month range", () => {
    expect(formatDateRange("2027-03-12", "2027-03-14")).toBe("12 – 14 Mar");
  });

  it("spells out both months when the range crosses one", () => {
    expect(formatDateRange("2027-03-30", "2027-04-01")).toBe("30 Mar – 1 Apr");
  });

  it("handles a single day", () => {
    expect(formatDateRange("2027-05-07", "2027-05-07")).toBe("7 May");
  });
});

describe("formatEgp", () => {
  it("adds thousands separators", () => {
    expect(formatEgp(14500)).toBe("EGP 14,500");
    expect(formatEgp(900)).toBe("EGP 900");
  });
});

describe("padIndex", () => {
  it("zero-pads to two digits", () => {
    expect(padIndex(1)).toBe("01");
    expect(padIndex(12)).toBe("12");
  });
});
