import { describe, expect, it } from "vitest";
import { buildInquiryMessage } from "~/lib/inquiry";

describe("buildInquiryMessage", () => {
  it("includes every field the planner needs", () => {
    const message = buildInquiryMessage({
      school: " MES ",
      groupSize: "120",
      destination: "Fayoum",
      preferredDates: "Mid-March",
    });

    expect(message).toContain("• School: MES");
    expect(message).toContain("• Group size: 120 students");
    expect(message).toContain("• Destination: Fayoum");
    expect(message).toContain("• Preferred dates: Mid-March");
  });

  it("falls back to sensible defaults for blank optional fields", () => {
    const message = buildInquiryMessage({
      school: "",
      groupSize: "",
      destination: "Galala",
      preferredDates: "   ",
    });

    expect(message).toContain("• School: TBD");
    expect(message).toContain("• Preferred dates: Flexible");
  });
});
