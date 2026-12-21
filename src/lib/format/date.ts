// British format, like the money: day/month/year.
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "2-digit",
  // A transaction has a day, not a time. In the local time zone, midnight UTC
  // could show as the day before.
  timeZone: "UTC",
});

export function formatDate(isoDate: string) {
  return dateFormat.format(new Date(isoDate));
}
