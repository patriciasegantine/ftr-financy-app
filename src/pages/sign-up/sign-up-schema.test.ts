import { describe, expect, it } from "vitest";
import { signUpSchema, type SignUpFormValues } from "./sign-up-schema";

const valid: SignUpFormValues = {
  name: "Ana Souza",
  email: "ana@example.com",
  password: "Financy@2026",
};

/** The messages for one field, or an empty list when it is valid. */
function errorsFor(field: keyof SignUpFormValues, value: string) {
  const result = signUpSchema.safeParse({ ...valid, [field]: value });
  if (result.success) return [];

  return result.error.issues
    .filter((issue) => issue.path[0] === field)
    .map((issue) => issue.message);
}

describe("sign-up form", () => {
  it("accepts valid data and trims the name", () => {
    const result = signUpSchema.parse({ ...valid, name: "  Ana Souza  " });

    expect(result.name).toBe("Ana Souza");
  });

  it("requires a name that is not only spaces", () => {
    expect(errorsFor("name", "   ")).toEqual(["Full name is required"]);
  });

  it.each([
    ["", "Email is required"],
    ["ana@", "Enter a valid email, like mail@example.com"],
  ])("rejects the email %j", (email, message) => {
    expect(errorsFor("email", email)).toEqual([message]);
  });

  it("asks only for a password when it is empty", () => {
    expect(errorsFor("password", "")).toEqual(["Password is required"]);
  });

  it.each([
    ["shorter than 8 characters", "Fin@26"],
    ["no uppercase letter", "financy@2026"],
    ["no lowercase letter", "FINANCY@2026"],
    ["no number", "Financy@abcd"],
    ["no symbol", "Financy2026"],
  ])("rejects a password with %s", (_, password) => {
    expect(errorsFor("password", password)).toEqual([
      "Password doesn't meet all the rules",
    ]);
  });

  // bcrypt reads only the first 72 bytes, and "ã" takes 2 bytes.
  it.each([
    ["72 plain letters", `Aa1@${"a".repeat(68)}`, []],
    ["73 plain letters", `Aa1@${"a".repeat(69)}`, ["Password is too long"]],
    ["36 accented letters", `Aa1@${"ã".repeat(34)}`, []],
    ["37 accented letters", `Aa1@${"ã".repeat(35)}`, ["Password is too long"]],
  ])("checks the byte limit with %s", (_, password, messages) => {
    expect(errorsFor("password", password)).toEqual(messages);
  });
});
