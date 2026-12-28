import { beforeEach, describe, expect, it } from "vitest";
import { CategoryColor, CategoryIcon } from "../../enums/category.enums.js";
import { TransactionType } from "../../enums/transaction.enums.js";
import type { TransactionFilterInput } from "../../inputs/transaction-filter.input.js";
import { prisma } from "../../lib/prisma.js";
import { resetDatabase } from "../../test/reset-database.js";
import { TransactionService } from "./transaction.service.js";

const transactionService = new TransactionService();

let anaId: string;
let anaCategoryId: string;
let beaId: string;
let beaCategoryId: string;

async function createUserWithCategory(name: string) {
  const user = await prisma.user.create({
    data: { name, email: `${name}@mail.com`, passwordHash: "hash" },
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
  return { userId: user.id, categoryId: category.id };
}

async function createTransaction(
  userId: string,
  categoryId: string,
  description: string,
  date: string,
) {
  await prisma.transaction.create({
    data: {
      description,
      amountInCents: 2500,
      type: TransactionType.EXPENSE,
      date: new Date(date),
      userId,
      categoryId,
    },
  });
}

beforeEach(async () => {
  await resetDatabase();
  ({ userId: anaId, categoryId: anaCategoryId } =
    await createUserWithCategory("ana"));
  ({ userId: beaId, categoryId: beaCategoryId } =
    await createUserWithCategory("bea"));
});

describe("list", () => {
  it("returns only the user's own transactions", async () => {
    await createTransaction(anaId, anaCategoryId, "Lunch", "2025-11-01");
    await createTransaction(beaId, beaCategoryId, "Taxi", "2025-11-01");

    const result = await transactionService.list(anaId, {
      page: 1,
      pageSize: 10,
    });

    expect(result.items.map((item) => item.description)).toEqual(["Lunch"]);
    expect(result.total).toBe(1);
  });

  it("returns the category's title, icon and color", async () => {
    await createTransaction(anaId, anaCategoryId, "Lunch", "2025-11-01");

    const { items } = await transactionService.list(anaId, {
      page: 1,
      pageSize: 10,
    });

    expect(items[0]?.category).toEqual({
      id: anaCategoryId,
      title: "Food",
      icon: CategoryIcon.UTENSILS,
      color: CategoryColor.BLUE,
    });
  });

  it("sorts by date, the most recent first", async () => {
    await createTransaction(anaId, anaCategoryId, "Old", "2025-10-01");
    await createTransaction(anaId, anaCategoryId, "New", "2025-11-30");
    await createTransaction(anaId, anaCategoryId, "Middle", "2025-11-15");

    const { items } = await transactionService.list(anaId, {
      page: 1,
      pageSize: 10,
    });

    expect(items.map((item) => item.description)).toEqual([
      "New",
      "Middle",
      "Old",
    ]);
  });

  it("returns the requested page and the total of all pages", async () => {
    for (let day = 1; day <= 5; day++) {
      await createTransaction(
        anaId,
        anaCategoryId,
        `Day ${day}`,
        `2025-11-0${day}`,
      );
    }

    const result = await transactionService.list(anaId, {
      page: 2,
      pageSize: 2,
    });

    expect(result.items.map((item) => item.description)).toEqual([
      "Day 3",
      "Day 2",
    ]);
    expect(result).toMatchObject({ total: 5, page: 2, pageSize: 2 });
  });

  it("does not repeat a transaction across pages when dates are equal", async () => {
    for (const description of ["A", "B", "C", "D"]) {
      await createTransaction(anaId, anaCategoryId, description, "2025-11-01");
    }

    const first = await transactionService.list(anaId, {
      page: 1,
      pageSize: 2,
    });
    const second = await transactionService.list(anaId, {
      page: 2,
      pageSize: 2,
    });

    const ids = [...first.items, ...second.items].map((item) => item.id);
    expect(new Set(ids).size).toBe(4);
  });

  it("returns an empty page past the last one, with the total", async () => {
    await createTransaction(anaId, anaCategoryId, "Lunch", "2025-11-01");

    const result = await transactionService.list(anaId, {
      page: 3,
      pageSize: 10,
    });

    expect(result.items).toEqual([]);
    expect(result.total).toBe(1);
  });
});

describe("list with a filter", () => {
  async function add(
    description: string,
    type: TransactionType,
    date: string,
    categoryId = anaCategoryId,
  ) {
    await prisma.transaction.create({
      data: {
        description,
        amountInCents: 1000,
        type,
        date: new Date(date),
        userId: anaId,
        categoryId,
      },
    });
  }

  async function descriptions(filter: TransactionFilterInput) {
    const { items } = await transactionService.list(anaId, {
      page: 1,
      pageSize: 10,
      filter,
    });
    return items.map((item) => item.description);
  }

  it("finds part of the description, ignoring upper and lower case", async () => {
    await add("Lunch at work", TransactionType.EXPENSE, "2025-11-01");
    await add("Salary", TransactionType.INCOME, "2025-11-02");

    expect(await descriptions({ search: "  LUNCH " })).toEqual([
      "Lunch at work",
    ]);
  });

  it("ignores a blank search", async () => {
    await add("Lunch", TransactionType.EXPENSE, "2025-11-01");

    expect(await descriptions({ search: "   " })).toEqual(["Lunch"]);
  });

  it("keeps only the given type", async () => {
    await add("Lunch", TransactionType.EXPENSE, "2025-11-01");
    await add("Salary", TransactionType.INCOME, "2025-11-02");

    expect(await descriptions({ type: TransactionType.INCOME })).toEqual([
      "Salary",
    ]);
  });

  it("keeps only the given category", async () => {
    const travel = await prisma.category.create({
      data: {
        title: "Travel",
        titleKey: "travel",
        icon: CategoryIcon.BAGGAGE_CLAIM,
        color: CategoryColor.BLUE,
        userId: anaId,
      },
    });
    await add("Lunch", TransactionType.EXPENSE, "2025-11-01");
    await add("Train", TransactionType.EXPENSE, "2025-11-02", travel.id);

    expect(await descriptions({ categoryId: travel.id })).toEqual(["Train"]);
  });

  it("keeps the whole month, from the first to the last day", async () => {
    await add("October", TransactionType.EXPENSE, "2025-10-31");
    await add("First day", TransactionType.EXPENSE, "2025-11-01");
    await add("Last day", TransactionType.EXPENSE, "2025-11-30");
    await add("December", TransactionType.EXPENSE, "2025-12-01");

    expect(await descriptions({ month: "2025-11" })).toEqual([
      "Last day",
      "First day",
    ]);
  });

  it("combines the filters", async () => {
    await add("Lunch", TransactionType.EXPENSE, "2025-11-01");
    await add("Lunch refund", TransactionType.INCOME, "2025-11-02");
    await add("Lunch", TransactionType.EXPENSE, "2025-10-01");

    expect(
      await descriptions({
        search: "lunch",
        type: TransactionType.EXPENSE,
        month: "2025-11",
      }),
    ).toEqual(["Lunch"]);
  });

  it("counts only the matching transactions in the total", async () => {
    await add("Lunch", TransactionType.EXPENSE, "2025-11-01");
    await add("Salary", TransactionType.INCOME, "2025-11-02");

    const { total } = await transactionService.list(anaId, {
      page: 1,
      pageSize: 10,
      filter: { type: TransactionType.EXPENSE },
    });

    expect(total).toBe(1);
  });

  it("finds nothing with another user's category", async () => {
    await createTransaction(beaId, beaCategoryId, "Taxi", "2025-11-01");

    expect(await descriptions({ categoryId: beaCategoryId })).toEqual([]);
  });

  it("treats null fields as no filter", async () => {
    await add("Lunch", TransactionType.EXPENSE, "2025-11-01");

    expect(
      await descriptions({
        search: null,
        type: null,
        categoryId: null,
        month: null,
      }),
    ).toEqual(["Lunch"]);
  });
});

describe("create", () => {
  const input = {
    description: "  Lunch  ",
    amountInCents: 2500,
    type: TransactionType.EXPENSE,
    date: new Date("2025-11-30"),
  };

  it("saves the transaction for the user and returns it with its category", async () => {
    const created = await transactionService.create(anaId, {
      ...input,
      categoryId: anaCategoryId,
    });

    expect(created).toEqual({
      id: expect.any(String),
      description: "Lunch",
      amountInCents: 2500,
      type: TransactionType.EXPENSE,
      date: new Date("2025-11-30T00:00:00.000Z"),
      category: {
        id: anaCategoryId,
        title: "Food",
        icon: CategoryIcon.UTENSILS,
        color: CategoryColor.BLUE,
      },
    });
    const saved = await prisma.transaction.findUniqueOrThrow({
      where: { id: created.id },
    });
    expect(saved.userId).toBe(anaId);
  });

  it("rejects a category of another user", async () => {
    await expect(
      transactionService.create(anaId, { ...input, categoryId: beaCategoryId }),
    ).rejects.toMatchObject({ extensions: { code: "CATEGORY_NOT_FOUND" } });
    expect(await prisma.transaction.count()).toBe(0);
  });

  it("rejects a category that does not exist", async () => {
    await expect(
      transactionService.create(anaId, { ...input, categoryId: "missing" }),
    ).rejects.toMatchObject({ extensions: { code: "CATEGORY_NOT_FOUND" } });
  });
});

describe("update", () => {
  let transactionId: string;

  const input = {
    description: "  Dinner  ",
    amountInCents: 4000,
    type: TransactionType.INCOME,
    date: new Date("2025-12-01"),
  };

  beforeEach(async () => {
    await createTransaction(anaId, anaCategoryId, "Lunch", "2025-11-01");
    ({ id: transactionId } = await prisma.transaction.findFirstOrThrow());
  });

  it("saves every field and returns the transaction with its new category", async () => {
    const travel = await prisma.category.create({
      data: {
        title: "Travel",
        titleKey: "travel",
        icon: CategoryIcon.BAGGAGE_CLAIM,
        color: CategoryColor.GREEN,
        userId: anaId,
      },
    });

    const updated = await transactionService.update(anaId, transactionId, {
      ...input,
      categoryId: travel.id,
    });

    expect(updated).toEqual({
      id: transactionId,
      description: "Dinner",
      amountInCents: 4000,
      type: TransactionType.INCOME,
      date: new Date("2025-12-01T00:00:00.000Z"),
      category: {
        id: travel.id,
        title: "Travel",
        icon: CategoryIcon.BAGGAGE_CLAIM,
        color: CategoryColor.GREEN,
      },
    });
  });

  it("returns NOT_FOUND for a transaction of another user and leaves it unchanged", async () => {
    await expect(
      transactionService.update(beaId, transactionId, {
        ...input,
        categoryId: beaCategoryId,
      }),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });

    const saved = await prisma.transaction.findUniqueOrThrow({
      where: { id: transactionId },
    });
    expect(saved.description).toBe("Lunch");
  });

  it("returns NOT_FOUND for a transaction that does not exist", async () => {
    await expect(
      transactionService.update(anaId, "missing", {
        ...input,
        categoryId: anaCategoryId,
      }),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });
  });

  it("returns CATEGORY_NOT_FOUND for a category of another user and leaves the transaction unchanged", async () => {
    await expect(
      transactionService.update(anaId, transactionId, {
        ...input,
        categoryId: beaCategoryId,
      }),
    ).rejects.toMatchObject({ extensions: { code: "CATEGORY_NOT_FOUND" } });

    const saved = await prisma.transaction.findUniqueOrThrow({
      where: { id: transactionId },
    });
    expect(saved).toMatchObject({
      description: "Lunch",
      categoryId: anaCategoryId,
    });
  });
});

describe("delete", () => {
  let transactionId: string;

  beforeEach(async () => {
    await createTransaction(anaId, anaCategoryId, "Lunch", "2025-11-01");
    ({ id: transactionId } = await prisma.transaction.findFirstOrThrow());
  });

  it("deletes the user's transaction", async () => {
    await transactionService.delete(anaId, transactionId);

    expect(await prisma.transaction.count()).toBe(0);
  });

  it("returns NOT_FOUND for a transaction of another user and keeps it", async () => {
    await expect(
      transactionService.delete(beaId, transactionId),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });

    expect(await prisma.transaction.count()).toBe(1);
  });

  it("returns NOT_FOUND for a transaction that does not exist", async () => {
    await expect(
      transactionService.delete(anaId, "missing"),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });
  });
});

describe("summary", () => {
  async function add(
    userId: string,
    categoryId: string,
    type: TransactionType,
    amountInCents: number,
    date: string,
  ) {
    await prisma.transaction.create({
      data: {
        description: "Any",
        amountInCents,
        type,
        date: new Date(date),
        userId,
        categoryId,
      },
    });
  }

  it("returns zeros when the user has no transactions", async () => {
    const summary = await transactionService.summary(anaId, {
      month: "2025-11",
    });

    expect(summary).toEqual({
      balanceInCents: 0,
      monthIncomeInCents: 0,
      monthExpensesInCents: 0,
    });
  });

  it("returns the balance of every month and the totals of the requested month", async () => {
    await add(
      anaId,
      anaCategoryId,
      TransactionType.INCOME,
      100000,
      "2025-10-15",
    );
    await add(
      anaId,
      anaCategoryId,
      TransactionType.INCOME,
      50000,
      "2025-11-10",
    );
    await add(
      anaId,
      anaCategoryId,
      TransactionType.EXPENSE,
      2000,
      "2025-11-12",
    );
    await add(
      anaId,
      anaCategoryId,
      TransactionType.EXPENSE,
      3000,
      "2025-11-20",
    );

    const summary = await transactionService.summary(anaId, {
      month: "2025-11",
    });

    expect(summary).toEqual({
      balanceInCents: 100000 + 50000 - 2000 - 3000,
      monthIncomeInCents: 50000,
      monthExpensesInCents: 5000,
    });
  });

  it("counts the first and last day of the month, and no day outside it", async () => {
    await add(anaId, anaCategoryId, TransactionType.EXPENSE, 1, "2025-10-31");
    await add(anaId, anaCategoryId, TransactionType.EXPENSE, 10, "2025-11-01");
    await add(anaId, anaCategoryId, TransactionType.EXPENSE, 100, "2025-11-30");
    await add(
      anaId,
      anaCategoryId,
      TransactionType.EXPENSE,
      1000,
      "2025-12-01",
    );

    const summary = await transactionService.summary(anaId, {
      month: "2025-11",
    });

    expect(summary.monthExpensesInCents).toBe(110);
  });

  it("moves to the next year after December", async () => {
    await add(anaId, anaCategoryId, TransactionType.INCOME, 10, "2025-12-31");
    await add(anaId, anaCategoryId, TransactionType.INCOME, 100, "2026-01-01");

    const summary = await transactionService.summary(anaId, {
      month: "2025-12",
    });

    expect(summary.monthIncomeInCents).toBe(10);
  });

  it("ignores the transactions of other users", async () => {
    await add(beaId, beaCategoryId, TransactionType.INCOME, 5000, "2025-11-10");

    const summary = await transactionService.summary(anaId, {
      month: "2025-11",
    });

    expect(summary).toEqual({
      balanceInCents: 0,
      monthIncomeInCents: 0,
      monthExpensesInCents: 0,
    });
  });
});
