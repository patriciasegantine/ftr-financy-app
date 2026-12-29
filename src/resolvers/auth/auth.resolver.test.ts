import { beforeEach, describe, expect, it } from "vitest";
import { resetDatabase } from "../../test/reset-database.js";
import { runOperation } from "../../test/run-operation.js";

beforeEach(async () => {
  await resetDatabase();
});

const SIGN_UP = `
  mutation SignUp($input: SignUpInput!) {
    signUp(input: $input) { user { name } }
  }
`;

function signUp(name: string) {
  return runOperation(
    SIGN_UP,
    { userId: null },
    { input: { name, email: "ana@mail.com", password: "Financy@2026" } },
  );
}

describe("signUp", () => {
  it("accepts a name of 100 characters", async () => {
    const result = await signUp("a".repeat(100));

    expect(result.errors).toBeUndefined();
  });

  it("rejects a name longer than 100 characters", async () => {
    const result = await signUp("a".repeat(101));

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});
