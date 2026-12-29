import { describe, expect, it } from "vitest";
import { hasFilter, readFilter, readPage, toParams } from "./filter-params";

const params = (query: string) => new URLSearchParams(query);

describe("readFilter", () => {
  it("reads every filter", () => {
    expect(
      readFilter(
        params("search=uber&type=EXPENSE&category=c1&month=2026-12&page=2"),
      ),
    ).toEqual({
      search: "uber",
      type: "EXPENSE",
      categoryId: "c1",
      month: "2026-12",
    });
  });

  it("ignores values the API would reject", () => {
    expect(
      readFilter(params("search=%20%20&type=OTHER&category=&month=2026-13")),
    ).toEqual({});
  });
});

describe("readPage", () => {
  it.each([
    ["", 1],
    ["page=3", 3],
    ["page=0", 1],
    ["page=2.5", 1],
    ["page=abc", 1],
  ])("reads %j as page %i", (query, page) => {
    expect(readPage(params(query))).toBe(page);
  });
});

describe("toParams", () => {
  it("leaves out page 1 and empty filters", () => {
    expect(toParams({}).toString()).toBe("");
    expect(toParams({ type: "INCOME" }, 1).toString()).toBe("type=INCOME");
  });

  it("writes the filters and the page", () => {
    expect(
      toParams(
        { search: "rent", categoryId: "c1", month: "2026-11" },
        3,
      ).toString(),
    ).toBe("search=rent&category=c1&month=2026-11&page=3");
  });

  it("is read back as the same filter", () => {
    const filter = {
      search: "a b",
      type: "EXPENSE" as const,
      month: "2026-01",
    };
    expect(readFilter(toParams(filter))).toEqual(filter);
  });
});

describe("hasFilter", () => {
  it("is false only without filters", () => {
    expect(hasFilter({})).toBe(false);
    expect(hasFilter({ month: "2026-12" })).toBe(true);
  });
});
