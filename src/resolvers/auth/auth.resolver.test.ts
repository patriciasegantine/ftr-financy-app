import type { ApolloServer } from "@apollo/server";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Context } from "../../context/context.js";
import { createServer } from "../../server.js";
import { resetDatabase } from "../../test/reset-database.js";

let server: ApolloServer<Context>;

beforeAll(async () => {
  server = await createServer();
});

beforeEach(async () => {
  await resetDatabase();
});

const SIGN_UP = `
  mutation SignUp($input: SignUpInput!) {
    signUp(input: $input) { user { name } }
  }
`;

async function signUp(name: string) {
  const response = await server.executeOperation(
    {
      query: SIGN_UP,
      variables: {
        input: { name, email: "ana@mail.com", password: "Financy@2026" },
      },
    },
    { contextValue: { userId: null } },
  );
  if (response.body.kind !== "single") {
    throw new Error("expected a single result");
  }
  return response.body.singleResult;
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
