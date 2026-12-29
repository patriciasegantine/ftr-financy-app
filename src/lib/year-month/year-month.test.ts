import { describe, expect, it } from "vitest";
import { formatYearMonth, lastMonths, toYearMonth } from "./year-month";

describe("toYearMonth", () => {
  it("pads single-digit months", () => {
    expect(toYearMonth(new Date(2026, 0, 15))).toBe("2026-01");
  });

  it("uses the local date, not UTC", () => {
    expect(toYearMonth(new Date(2026, 11, 31, 23, 59))).toBe("2026-12");
    expect(toYearMonth(new Date(2027, 0, 1, 0, 0))).toBe("2027-01");
  });
});

describe("lastMonths", () => {
  it("goes back across the year", () => {
    expect(lastMonths(new Date(2026, 1, 28), 4)).toEqual([
      "2026-02",
      "2026-01",
      "2025-12",
      "2025-11",
    ]);
  });

  it("does not skip a month from the 31st", () => {
    expect(lastMonths(new Date(2026, 2, 31), 2)).toEqual([
      "2026-03",
      "2026-02",
    ]);
  });
});

describe("formatYearMonth", () => {
  it("shows the month name and the year", () => {
    expect(formatYearMonth("2026-12")).toBe("December / 2026");
    expect(formatYearMonth("2027-01")).toBe("January / 2027");
  });
});
