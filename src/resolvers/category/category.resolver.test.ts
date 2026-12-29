import type { ApolloServer } from "@apollo/server";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Context } from "../../context/context.js";
import { CategoryColor, CategoryIcon } from "../../enums/category.enums.js";
import { prisma } from "../../lib/prisma.js";
import { createServer } from "../../server.js";
import { resetDatabase } from "../../test/reset-database.js";

// Runs the operations through Apollo Server, the same way the API does.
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

const CREATE_CATEGORY = `
  mutation CreateCategory($input: CategoryInput!) {
    createCategory(input: $input) { id title }
  }
`;

describe("createCategory", () => {
  const input = {
    title: "Food",
    description: "",
    icon: "UTENSILS",
    color: "BLUE",
  };

  it("rejects a request without a logged-in user", async () => {
    const result = await run(CREATE_CATEGORY, { userId: null }, { input });

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("rejects a blank title", async () => {
    const result = await run(CREATE_CATEGORY, await loggedInUser(), {
      input: { ...input, title: "   " },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });

  it("rejects a title longer than 50 characters", async () => {
    const result = await run(CREATE_CATEGORY, await loggedInUser(), {
      input: { ...input, title: "a".repeat(51) },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });

  it("rejects a description longer than 200 characters", async () => {
    const result = await run(CREATE_CATEGORY, await loggedInUser(), {
      input: { ...input, description: "a".repeat(201) },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });

  it("rejects an icon outside the list", async () => {
    const result = await run(CREATE_CATEGORY, await loggedInUser(), {
      input: { ...input, icon: "ROCKET" },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});

const UPDATE_CATEGORY = `
  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {
    updateCategory(id: $id, input: $input) { id title }
  }
`;

describe("updateCategory", () => {
  const input = {
    title: "Food",
    description: "",
    icon: "UTENSILS",
    color: "BLUE",
  };

  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      UPDATE_CATEGORY,
      { userId: null },
      { id: "any-id", input },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("rejects a blank title", async () => {
    const result = await run(UPDATE_CATEGORY, await loggedInUser(), {
      id: "any-id",
      input: { ...input, title: "   " },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});

const DELETE_CATEGORY = `
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`;

describe("deleteCategory", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      DELETE_CATEGORY,
      { userId: null },
      { id: "any-id" },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns true when the category is deleted", async () => {
    const context = await loggedInUser();
    const category = await prisma.category.create({
      data: {
        title: "Food",
        titleKey: "food",
        icon: CategoryIcon.UTENSILS,
        color: CategoryColor.BLUE,
        userId: context.userId!,
      },
    });

    const result = await run(DELETE_CATEGORY, context, { id: category.id });

    expect(result.errors).toBeUndefined();
    expect(result.data?.deleteCategory).toBe(true);
  });
});

const CATEGORY_SUMMARIES = `
  query CategorySummaries($limit: Int) {
    categorySummaries(limit: $limit) { id title color transactionCount totalInCents }
  }
`;

describe("categorySummaries", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(CATEGORY_SUMMARIES, { userId: null });

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns the user's categories with their count and total", async () => {
    const context = await loggedInUser();
    const category = await prisma.category.create({
      data: {
        title: "Food",
        titleKey: "food",
        icon: CategoryIcon.UTENSILS,
        color: CategoryColor.BLUE,
        userId: context.userId!,
      },
    });
    await prisma.transaction.create({
      data: {
        description: "Lunch",
        amountInCents: 2500,
        type: "EXPENSE",
        date: new Date(),
        userId: context.userId!,
        categoryId: category.id,
      },
    });

    const result = await run(CATEGORY_SUMMARIES, context);

    expect(result.errors).toBeUndefined();
    expect(result.data?.categorySummaries).toEqual([
      {
        id: category.id,
        title: "Food",
        color: "BLUE",
        transactionCount: 1,
        totalInCents: 2500,
      },
    ]);
  });

  it.each([0, 51])("rejects a limit of %i", async (limit) => {
    const result = await run(CATEGORY_SUMMARIES, await loggedInUser(), {
      limit,
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});
