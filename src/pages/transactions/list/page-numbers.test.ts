import { describe, expect, it } from "vitest";
import { pageNumbers } from "./page-numbers";

describe("pageNumbers", () => {
  it("lists every page up to seven", () => {
    expect(pageNumbers(1, 1)).toEqual([1]);
    expect(pageNumbers(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("returns no pages when there are none", () => {
    expect(pageNumbers(1, 0)).toEqual([]);
  });

  it("shows the first pages near the start", () => {
    expect(pageNumbers(1, 20)).toEqual([1, 2, 3, 4, 5, "gap", 20]);
    expect(pageNumbers(4, 20)).toEqual([1, 2, 3, 4, 5, "gap", 20]);
  });

  it("shows the last pages near the end", () => {
    expect(pageNumbers(17, 20)).toEqual([1, "gap", 16, 17, 18, 19, 20]);
    expect(pageNumbers(20, 20)).toEqual([1, "gap", 16, 17, 18, 19, 20]);
  });

  it("shows the neighbours in the middle", () => {
    expect(pageNumbers(5, 20)).toEqual([1, "gap", 4, 5, 6, "gap", 20]);
    expect(pageNumbers(10, 20)).toEqual([1, "gap", 9, 10, 11, "gap", 20]);
  });

  it("always returns seven items above seven pages", () => {
    for (let page = 1; page <= 8; page++) {
      expect(pageNumbers(page, 8)).toHaveLength(7);
    }
  });
});
