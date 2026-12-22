import { describe, expect, it } from "vitest";
import { getInitials } from "./initials";

describe("getInitials", () => {
  it("uses the first letter of the first and last names", () => {
    expect(getInitials("Patricia Segantine")).toBe("PS");
  });

  it("uses one letter for a single name", () => {
    expect(getInitials("Patricia")).toBe("P");
  });

  it("ignores extra spaces", () => {
    expect(getInitials("  patricia   segantine ")).toBe("PS");
  });

  it("returns an empty text for an empty name", () => {
    expect(getInitials("   ")).toBe("");
  });
});
