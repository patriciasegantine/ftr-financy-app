import { beforeEach, describe, expect, it } from "vitest";
import { CategoryColor, CategoryIcon } from "../../enums/category.enums.js";
import { TransactionType } from "../../enums/transaction.enums.js";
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
