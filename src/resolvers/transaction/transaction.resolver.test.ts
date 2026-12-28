import type { ApolloServer } from "@apollo/server";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Context } from "../../context/context.js";
import { CategoryColor, CategoryIcon } from "../../enums/category.enums.js";
import { TransactionType } from "../../enums/transaction.enums.js";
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

async function userWithTransactions(count: number): Promise<Context> {
  const user = await prisma.user.create({
    data: { name: "Ana", email: "ana@mail.com", passwordHash: "hash" },
  });
  const category = await prisma.category.create({
    data: {
      title: "Food",
      titleKey: "food",
      icon: CategoryIcon.UTENSILS,
      color: CategoryColor.BLUE,
      userId: user.id,
    },
  });
  for (let index = 0; index < count; index++) {
    await prisma.transaction.create({
      data: {
        description: `Lunch ${index}`,
        amountInCents: 8950,
        type: TransactionType.EXPENSE,
        date: new Date("2025-11-30T00:00:00.000Z"),
        userId: user.id,
        categoryId: category.id,
      },
    });
  }
  return { userId: user.id };
}

const TRANSACTIONS = `
  query Transactions($page: Int, $pageSize: Int) {
    transactions(page: $page, pageSize: $pageSize) {
      items {
        id description amountInCents type date
        category { id title icon color }
      }
      total page pageSize
    }
  }
`;

describe("transactions", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(TRANSACTIONS, { userId: null });

    expect(result.data).toBeNull();
    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns the fields the list shows, with the date as YYYY-MM-DD", async () => {
    const context = await userWithTransactions(1);

    const result = await run(TRANSACTIONS, context);

    expect(result.errors).toBeUndefined();
    expect(result.data?.transactions).toEqual({
      items: [
        {
          id: expect.any(String),
          description: "Lunch 0",
          amountInCents: 8950,
          type: "EXPENSE",
          date: "2025-11-30",
          category: {
            id: expect.any(String),
            title: "Food",
            icon: "UTENSILS",
            color: "BLUE",
          },
        },
      ],
      total: 1,
      page: 1,
      pageSize: 10,
    });
  });

  it("returns 10 transactions when no page size is sent", async () => {
    const context = await userWithTransactions(12);

    const result = await run(TRANSACTIONS, context);

    const page = result.data?.transactions as {
      items: unknown[];
      total: number;
    };
    expect(page.items).toHaveLength(10);
    expect(page.total).toBe(12);
  });

  it.each([
    { page: 0, pageSize: 10 },
    { page: 1, pageSize: 0 },
    { page: 1, pageSize: 51 },
  ])("rejects page $page with page size $pageSize", async (variables) => {
    const context = await userWithTransactions(0);

    const result = await run(TRANSACTIONS, context, variables);

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});

const CREATE_TRANSACTION = `
  mutation CreateTransaction($input: TransactionInput!) {
    createTransaction(input: $input) {
      id description amountInCents type date
      category { id title icon color }
    }
  }
`;

async function userWithCategory(): Promise<{
  context: Context;
  categoryId: string;
}> {
  const context = await userWithTransactions(0);
  const category = await prisma.category.findFirstOrThrow({
    where: { userId: context.userId! },
  });
  return { context, categoryId: category.id };
}

const FILTERED_TRANSACTIONS = `
  query Transactions($filter: TransactionFilterInput) {
    transactions(filter: $filter) {
      items { description }
      total
    }
  }
`;

describe("transactions with a filter", () => {
  it("returns only the matching transactions", async () => {
    const context = await userWithTransactions(2);

    const result = await run(FILTERED_TRANSACTIONS, context, {
      filter: { search: "lunch 1", type: "EXPENSE", month: "2025-11" },
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.transactions).toEqual({
      items: [{ description: "Lunch 1" }],
      total: 1,
    });
  });

  it.each(["2025-13", "2025-1", "11-2025"])(
    "rejects the month %j",
    async (month) => {
      const result = await run(
        FILTERED_TRANSACTIONS,
        await userWithTransactions(0),
        { filter: { month } },
      );

      expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
    },
  );

  it("rejects a search longer than 100 characters", async () => {
    const result = await run(
      FILTERED_TRANSACTIONS,
      await userWithTransactions(0),
      { filter: { search: "a".repeat(101) } },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});

describe("createTransaction", () => {
  const input = {
    description: "Lunch",
    amountInCents: 8950,
    type: "EXPENSE",
    date: "2025-11-30",
  };

  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      CREATE_TRANSACTION,
      { userId: null },
      { input: { ...input, categoryId: "any" } },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("creates the transaction and returns the date as sent", async () => {
    const { context, categoryId } = await userWithCategory();

    const result = await run(CREATE_TRANSACTION, context, {
      input: { ...input, categoryId },
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.createTransaction).toEqual({
      id: expect.any(String),
      description: "Lunch",
      amountInCents: 8950,
      type: "EXPENSE",
      date: "2025-11-30",
      category: {
        id: categoryId,
        title: "Food",
        icon: "UTENSILS",
        color: "BLUE",
      },
    });
  });

  it("returns CATEGORY_NOT_FOUND for a category the user does not have", async () => {
    const { context } = await userWithCategory();

    const result = await run(CREATE_TRANSACTION, context, {
      input: { ...input, categoryId: "missing" },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("CATEGORY_NOT_FOUND");
  });

  it.each([
    { field: "a blank description", change: { description: "   " } },
    { field: "a long description", change: { description: "a".repeat(101) } },
    { field: "a zero amount", change: { amountInCents: 0 } },
    { field: "a date with time", change: { date: "2025-11-30T10:00:00Z" } },
    { field: "a day that does not exist", change: { date: "2025-02-30" } },
  ])("rejects $field", async ({ change }) => {
    const { context, categoryId } = await userWithCategory();

    const result = await run(CREATE_TRANSACTION, context, {
      input: { ...input, categoryId, ...change },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
  });
});

const UPDATE_TRANSACTION = `
  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      id description amountInCents type date
      category { id title icon color }
    }
  }
`;

describe("updateTransaction", () => {
  const input = {
    description: "Dinner",
    amountInCents: 4000,
    type: "INCOME",
    date: "2025-12-01",
  };

  async function userWithOneTransaction() {
    const context = await userWithTransactions(1);
    const transaction = await prisma.transaction.findFirstOrThrow({
      where: { userId: context.userId! },
    });
    return { context, transaction };
  }

  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      UPDATE_TRANSACTION,
      { userId: null },
      { id: "any", input: { ...input, categoryId: "any" } },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns the transaction with the new values", async () => {
    const { context, transaction } = await userWithOneTransaction();

    const result = await run(UPDATE_TRANSACTION, context, {
      id: transaction.id,
      input: { ...input, categoryId: transaction.categoryId },
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.updateTransaction).toEqual({
      id: transaction.id,
      description: "Dinner",
      amountInCents: 4000,
      type: "INCOME",
      date: "2025-12-01",
      category: {
        id: transaction.categoryId,
        title: "Food",
        icon: "UTENSILS",
        color: "BLUE",
      },
    });
  });

  it("returns NOT_FOUND for a transaction the user does not have", async () => {
    const { context, transaction } = await userWithOneTransaction();

    const result = await run(UPDATE_TRANSACTION, context, {
      id: "missing",
      input: { ...input, categoryId: transaction.categoryId },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("NOT_FOUND");
  });

  it("returns CATEGORY_NOT_FOUND for a category the user does not have", async () => {
    const { context, transaction } = await userWithOneTransaction();

    const result = await run(UPDATE_TRANSACTION, context, {
      id: transaction.id,
      input: { ...input, categoryId: "missing" },
    });

    expect(result.errors?.[0]?.extensions?.code).toBe("CATEGORY_NOT_FOUND");
  });
});

const DELETE_TRANSACTION = `
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id)
  }
`;

describe("deleteTransaction", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      DELETE_TRANSACTION,
      { userId: null },
      { id: "any" },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns true after deleting the transaction", async () => {
    const context = await userWithTransactions(1);
    const transaction = await prisma.transaction.findFirstOrThrow();

    const result = await run(DELETE_TRANSACTION, context, {
      id: transaction.id,
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.deleteTransaction).toBe(true);
    expect(await prisma.transaction.count()).toBe(0);
  });

  it("returns NOT_FOUND for a transaction the user does not have", async () => {
    const context = await userWithTransactions(0);

    const result = await run(DELETE_TRANSACTION, context, { id: "missing" });

    expect(result.errors?.[0]?.extensions?.code).toBe("NOT_FOUND");
  });
});

const TRANSACTION_SUMMARY = `
  query TransactionSummary($month: String!) {
    transactionSummary(month: $month) {
      balanceInCents monthIncomeInCents monthExpensesInCents
    }
  }
`;

describe("transactionSummary", () => {
  it("rejects a request without a logged-in user", async () => {
    const result = await run(
      TRANSACTION_SUMMARY,
      { userId: null },
      { month: "2025-11" },
    );

    expect(result.errors?.[0]?.extensions?.code).toBe("UNAUTHENTICATED");
  });

  it("returns the summary of the month", async () => {
    const context = await userWithTransactions(2);

    const result = await run(TRANSACTION_SUMMARY, context, {
      month: "2025-11",
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.transactionSummary).toEqual({
      balanceInCents: -17900,
      monthIncomeInCents: 0,
      monthExpensesInCents: 17900,
    });
  });

  it.each(["2025-13", "2025-00", "2025-1", "11-2025", "2025-11-01"])(
    "rejects the month %s",
    async (month) => {
      const context = await userWithTransactions(0);

      const result = await run(TRANSACTION_SUMMARY, context, { month });

      expect(result.errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
    },
  );
});
