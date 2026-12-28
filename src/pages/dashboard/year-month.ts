/** The month of a date as YYYY-MM, in the user's time zone. */
export function toYearMonth(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}
