const MONTH_FORMAT = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  timeZone: "UTC",
});

const EGP_FORMAT = new Intl.NumberFormat("en-US");

/** 14500 → "EGP 14,500" */
export function formatEgp(amount: number): string {
  return `EGP ${EGP_FORMAT.format(amount)}`;
}

/**
 * Formats an ISO date range for display.
 *   ("2027-03-12", "2027-03-14") → "12 – 14 Mar"
 *   ("2027-03-30", "2027-04-01") → "30 Mar – 1 Apr"
 * Works in UTC so the label never shifts with the build machine's timezone.
 */
export function formatDateRange(startIso: string, endIso: string): string {
  const start = new Date(`${startIso}T00:00:00Z`);
  const end = new Date(`${endIso}T00:00:00Z`);

  const startDay = start.getUTCDate();
  const endDay = end.getUTCDate();
  const startMonth = MONTH_FORMAT.format(start);
  const endMonth = MONTH_FORMAT.format(end);

  if (startIso === endIso) return `${startDay} ${startMonth}`;
  if (startMonth === endMonth) return `${startDay} – ${endDay} ${endMonth}`;
  return `${startDay} ${startMonth} – ${endDay} ${endMonth}`;
}

/** 7 → "07" */
export function padIndex(index: number): string {
  return String(index).padStart(2, "0");
}
