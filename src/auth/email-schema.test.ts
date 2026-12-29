import { describe, expect, it } from "vitest";
import { emailSchema } from "./email-schema";

const errorsFor = (email: string) =>
  emailSchema.safeParse(email).error?.issues.map(({ message }) => message) ??
  [];

describe("emailSchema", () => {
  it("accepts a valid email", () => {
    expect(errorsFor("ana@example.com")).toEqual([]);
  });

  it.each([
    ["", "Email is required"],
    ["ana@", "Enter a valid email, like mail@example.com"],
  ])("rejects %j", (email, message) => {
    expect(errorsFor(email)).toEqual([message]);
  });
});
