const formatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-07-22" becomes "Jul 22, 2026". */
export function formatDate(isoDate: string) {
  return formatter.format(new Date(isoDate));
}
