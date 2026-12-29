/** A month as YYYY-MM. */
export const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

const monthName = new Intl.DateTimeFormat("en-GB", { month: "long" });

/** The month of a date as YYYY-MM, in the user's time zone. */
export function toYearMonth(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}

/** The month of a date and the ones before it, the most recent first. */
export function lastMonths(date: Date, count: number) {
  return Array.from({ length: count }, (_, index) =>
    toYearMonth(new Date(date.getFullYear(), date.getMonth() - index, 1)),
  );
}

/** "2026-12" as "December / 2026". */
export function formatYearMonth(yearMonth: string) {
  const [year, month] = yearMonth.split("-").map(Number);
  return `${monthName.format(new Date(year, month - 1, 1))} / ${year}`;
}
