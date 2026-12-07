export interface TripInquiry {
  school: string;
  groupSize: string;
  destination: string;
  preferredDates: string;
}

/** Turns the inquiry form into the WhatsApp message the planner receives. */
export function buildInquiryMessage(inquiry: TripInquiry): string {
  return [
    "Hi Tripit! I'd like to request a senior trip quote:",
    `• School: ${inquiry.school.trim() || "TBD"}`,
    `• Group size: ${inquiry.groupSize.trim() || "TBD"} students`,
    `• Destination: ${inquiry.destination}`,
    `• Preferred dates: ${inquiry.preferredDates.trim() || "Flexible"}`,
  ].join("\n");
}
