import { describe, expect, it } from "vitest";
import { formatDate } from "./date";

describe("formatDate", () => {
  it("shows the day first", () => {
    expect(formatDate("2025-12-01T00:00:00.000Z")).toBe("01/12/25");
  });

  it("does not change the day because of the time zone", () => {
    expect(formatDate("2025-12-01T23:59:59.000Z")).toBe("01/12/25");
  });
});
