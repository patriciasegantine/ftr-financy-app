import type { ApolloServer } from "@apollo/server";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Context } from "../../context/context.js";
import { prisma } from "../../lib/prisma.js";
import { createServer } from "../../server.js";
import { resetDatabase } from "../../test/reset-database.js";

let server: ApolloServer<Context>;

beforeAll(async () => {
  server = await createServer();
});

beforeEach(async () => {
  await resetDatabase();
});

async function run(
  query: string,
  context: Context,
  variables?: Record<string, unknown>,
) {
  const response = await server.executeOperation(
    { query, variables },
    { contextValue: context },
  );
  if (response.body.kind !== "single") {
    throw new Error("expected a single result");
  }
  return response.body.singleResult;
}

async function loggedInUser(): Promise<Context> {
  const user = await prisma.user.create({
    data: { name: "Ana", email: "ana@mail.com", passwordHash: "hash" },
  });
  return { userId: user.id };
}

const UPDATE_PROFILE = `
  mutation UpdateProfile($input: ProfileInput!) {
    updateProfile(input: $input) { id name email }
  }
`;

describe("updateProfile", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      UPDATE_PROFILE,
      { userId: null },
      { input: { name: "Ana" } },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns the user with the new name", async () => {
    const context = await loggedInUser();

    const result = await run(UPDATE_PROFILE, context, {
      input: { name: "Ana Lima" },
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.updateProfile).toEqual({
      id: context.userId,
      name: "Ana Lima",
      email: "ana@mail.com",
    });
  });

  it("does not accept an email", async () => {
    const result = await run(UPDATE_PROFILE, await loggedInUser(), {
      input: { name: "Ana", email: "other@mail.com" },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });

  it.each([
    ["a blank name", "   "],
    ["a name longer than 100 characters", "a".repeat(101)],
  ])("rejects %s", async (_, name) => {
    const result = await run(UPDATE_PROFILE, await loggedInUser(), {
      input: { name },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});
