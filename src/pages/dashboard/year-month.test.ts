import { describe, expect, it } from "vitest";
import { toYearMonth } from "./year-month";

describe("toYearMonth", () => {
  it("pads single-digit months", () => {
    expect(toYearMonth(new Date(2026, 0, 15))).toBe("2026-01");
  });

  it("uses the local date, not UTC", () => {
    expect(toYearMonth(new Date(2026, 11, 31, 23, 59))).toBe("2026-12");
    expect(toYearMonth(new Date(2027, 0, 1, 0, 0))).toBe("2027-01");
  });
});
