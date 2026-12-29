import { describe, expect, it } from "vitest";
import { nameSchema } from "./name-schema";

const errorsFor = (name: string) =>
  nameSchema.safeParse(name).error?.issues.map(({ message }) => message) ?? [];

describe("nameSchema", () => {
  it("trims the name", () => {
    expect(nameSchema.parse("  Ana Souza  ")).toBe("Ana Souza");
  });

  it("requires a name that is not only spaces", () => {
    expect(errorsFor("   ")).toEqual(["Full name is required"]);
  });

  it("accepts 100 characters and rejects 101", () => {
    expect(errorsFor("a".repeat(100))).toEqual([]);
    expect(errorsFor("a".repeat(101))).toEqual(["Use at most 100 characters"]);
  });
});
