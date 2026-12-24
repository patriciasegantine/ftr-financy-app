import { ApolloServer } from "@apollo/server";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Context } from "../context/context.js";
import { CategoryColor, CategoryIcon } from "../enums/category.enums.js";
import { prisma } from "../lib/prisma.js";
import { createSchema } from "../schema.js";
import { resetDatabase } from "../test/reset-database.js";

// Runs the operations through Apollo Server, the same way the API does.
let server: ApolloServer<Context>;

beforeAll(async () => {
  server = new ApolloServer<Context>({ schema: await createSchema() });
});

beforeEach(async () => {
  await resetDatabase();
});

async function run(query: string, context: Context) {
  const response = await server.executeOperation(
    { query },
    { contextValue: context },
  );
  if (response.body.kind !== "single") {
    throw new Error("expected a single result");
  }
  return response.body.singleResult;
}

const CATEGORIES = `
  query {
    categories { id title description icon color transactionCount }
  }
`;

describe("categories", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(CATEGORIES, { userId: null });

    expect(result.data).toBeNull();
    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns the user's categories with the enum values", async () => {
    const user = await prisma.user.create({
      data: { name: "Ana", email: "ana@mail.com", passwordHash: "hash" },
    });
    await prisma.category.create({
      data: {
        title: "Food",
        titleKey: "food",
        icon: CategoryIcon.UTENSILS,
        color: CategoryColor.BLUE,
        userId: user.id,
      },
    });

    const result = await run(CATEGORIES, { userId: user.id });

    expect(result.errors).toBeUndefined();
    expect(result.data?.categories).toEqual([
      expect.objectContaining({
        title: "Food",
        description: "",
        icon: "UTENSILS",
        color: "BLUE",
        transactionCount: 0,
      }),
    ]);
  });
});
