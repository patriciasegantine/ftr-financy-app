import { beforeEach, describe, expect, it } from "vitest";
import { CategoryColor, CategoryIcon } from "../../enums/category.enums.js";
import { TransactionType } from "../../generated/prisma/enums.js";
import { prisma } from "../../lib/prisma.js";
import { resetDatabase } from "../../test/reset-database.js";
import { CategoryService } from "./category.service.js";

const categoryService = new CategoryService();

let anaId: string;
let beaId: string;

async function createUser(name: string): Promise<string> {
  const user = await prisma.user.create({
    data: { name, email: `${name}@mail.com`, passwordHash: "hash" },
  });
  return user.id;
}

async function createCategory(userId: string, title: string): Promise<string> {
  const category = await prisma.category.create({
    data: {
      title,
      titleKey: title.toLowerCase(),
      icon: CategoryIcon.UTENSILS,
      color: CategoryColor.BLUE,
      userId,
    },
  });
  return category.id;
}

async function createTransaction(userId: string, categoryId: string) {
  await prisma.transaction.create({
    data: {
      description: "Lunch",
      amountInCents: 2500,
      type: TransactionType.EXPENSE,
      date: new Date(),
      userId,
      categoryId,
    },
  });
}

beforeEach(async () => {
  await resetDatabase();
  anaId = await createUser("ana");
  beaId = await createUser("bea");
});

describe("list", () => {
  it("returns only the user's own categories", async () => {
    await createCategory(anaId, "Food");
    await createCategory(beaId, "Travel");

    const categories = await categoryService.list(anaId);

    expect(categories.map((category) => category.title)).toEqual(["Food"]);
  });

  it("sorts by title, ignoring upper and lower case", async () => {
    await createCategory(anaId, "market");
    await createCategory(anaId, "Food");
    await createCategory(anaId, "Bills");

    const categories = await categoryService.list(anaId);

    expect(categories.map((category) => category.title)).toEqual([
      "Bills",
      "Food",
      "market",
    ]);
  });

  it("counts the transactions of each category", async () => {
    const foodId = await createCategory(anaId, "Food");
    await createCategory(anaId, "Travel");
    await createTransaction(anaId, foodId);
    await createTransaction(anaId, foodId);

    const categories = await categoryService.list(anaId);

    expect(
      categories.map(({ title, transactionCount }) => ({
        title,
        transactionCount,
      })),
    ).toEqual([
      { title: "Food", transactionCount: 2 },
      { title: "Travel", transactionCount: 0 },
    ]);
  });

  it("returns an empty description when there is none", async () => {
    await createCategory(anaId, "Food");

    const [category] = await categoryService.list(anaId);

    expect(category?.description).toBe("");
  });

  it("returns an empty list for a user with no categories", async () => {
    expect(await categoryService.list(anaId)).toEqual([]);
  });
});

describe("create", () => {
  const food = {
    title: "  Food  ",
    description: "  Meals and groceries  ",
    icon: CategoryIcon.UTENSILS,
    color: CategoryColor.BLUE,
  };

  it("saves the category for the user, without spaces at the ends", async () => {
    const category = await categoryService.create(anaId, food);

    expect(category).toMatchObject({
      title: "Food",
      description: "Meals and groceries",
      icon: CategoryIcon.UTENSILS,
      color: CategoryColor.BLUE,
      transactionCount: 0,
    });
    const saved = await prisma.category.findUniqueOrThrow({
      where: { id: category.id },
    });
    expect(saved).toMatchObject({ userId: anaId, titleKey: "food" });
  });

  it("rejects a title the user already has, ignoring upper and lower case", async () => {
    await categoryService.create(anaId, food);

    await expect(
      categoryService.create(anaId, { ...food, title: "FOOD" }),
    ).rejects.toMatchObject({
      extensions: { code: "CATEGORY_TITLE_IN_USE" },
    });
  });

  it("lets another user use the same title", async () => {
    await categoryService.create(anaId, food);

    await expect(categoryService.create(beaId, food)).resolves.toMatchObject({
      title: "Food",
    });
  });
});

describe("update", () => {
  const market = {
    title: "  Market  ",
    description: "  Groceries  ",
    icon: CategoryIcon.SHOPPING_CART,
    color: CategoryColor.GREEN,
  };

  it("saves the changes, without spaces at the ends", async () => {
    const foodId = await createCategory(anaId, "Food");

    const category = await categoryService.update(anaId, foodId, market);

    expect(category).toMatchObject({
      id: foodId,
      title: "Market",
      description: "Groceries",
      icon: CategoryIcon.SHOPPING_CART,
      color: CategoryColor.GREEN,
    });
    const saved = await prisma.category.findUniqueOrThrow({
      where: { id: foodId },
    });
    expect(saved.titleKey).toBe("market");
  });

  it("does not change another user's category", async () => {
    const travelId = await createCategory(beaId, "Travel");

    await expect(
      categoryService.update(anaId, travelId, market),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });
    const saved = await prisma.category.findUniqueOrThrow({
      where: { id: travelId },
    });
    expect(saved.title).toBe("Travel");
  });

  it("rejects an id that does not exist", async () => {
    await expect(
      categoryService.update(anaId, "missing-id", market),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });
  });

  it("rejects the title of another of the user's categories", async () => {
    await createCategory(anaId, "Market");
    const foodId = await createCategory(anaId, "Food");

    await expect(
      categoryService.update(anaId, foodId, { ...market, title: "MARKET" }),
    ).rejects.toMatchObject({
      extensions: { code: "CATEGORY_TITLE_IN_USE" },
    });
  });

  it("lets the user change only the case of the category's own title", async () => {
    const marketId = await createCategory(anaId, "market");

    await expect(
      categoryService.update(anaId, marketId, market),
    ).resolves.toMatchObject({ title: "Market" });
  });
});

describe("delete", () => {
  it("deletes the user's category", async () => {
    const foodId = await createCategory(anaId, "Food");

    await categoryService.delete(anaId, foodId);

    expect(
      await prisma.category.findUnique({ where: { id: foodId } }),
    ).toBeNull();
  });

  it("does not delete another user's category", async () => {
    const travelId = await createCategory(beaId, "Travel");

    await expect(categoryService.delete(anaId, travelId)).rejects.toMatchObject(
      {
        extensions: { code: "NOT_FOUND" },
      },
    );
    expect(
      await prisma.category.findUnique({ where: { id: travelId } }),
    ).not.toBeNull();
  });

  it("rejects an id that does not exist", async () => {
    await expect(
      categoryService.delete(anaId, "missing-id"),
    ).rejects.toMatchObject({ extensions: { code: "NOT_FOUND" } });
  });

  it("keeps a category that still has transactions", async () => {
    const foodId = await createCategory(anaId, "Food");
    await createTransaction(anaId, foodId);

    await expect(categoryService.delete(anaId, foodId)).rejects.toMatchObject({
      extensions: { code: "CATEGORY_IN_USE" },
    });
    expect(
      await prisma.category.findUnique({ where: { id: foodId } }),
    ).not.toBeNull();
  });
});

describe("summaries", () => {
  async function add(
    userId: string,
    categoryId: string,
    type: TransactionType,
    amountInCents: number,
  ) {
    await prisma.transaction.create({
      data: {
        description: "Any",
        amountInCents,
        type,
        date: new Date(),
        userId,
        categoryId,
      },
    });
  }

  it("returns the count and the total of each category, adding income and expenses", async () => {
    const foodId = await createCategory(anaId, "Food");
    await add(anaId, foodId, TransactionType.EXPENSE, 2500);
    await add(anaId, foodId, TransactionType.INCOME, 1000);

    const summaries = await categoryService.summaries(anaId, { limit: 10 });

    expect(summaries).toEqual([
      {
        id: foodId,
        title: "Food",
        color: CategoryColor.BLUE,
        transactionCount: 2,
        totalInCents: 3500,
      },
    ]);
  });

  it("puts the most used categories first, then the highest total", async () => {
    const foodId = await createCategory(anaId, "Food");
    const travelId = await createCategory(anaId, "Travel");
    const billsId = await createCategory(anaId, "Bills");
    await add(anaId, foodId, TransactionType.EXPENSE, 100);
    await add(anaId, travelId, TransactionType.EXPENSE, 100);
    await add(anaId, travelId, TransactionType.EXPENSE, 100);
    await add(anaId, billsId, TransactionType.EXPENSE, 5000);

    const summaries = await categoryService.summaries(anaId, { limit: 10 });

    expect(summaries.map((summary) => summary.title)).toEqual([
      "Travel",
      "Bills",
      "Food",
    ]);
  });

  it("returns at most the limit", async () => {
    const foodId = await createCategory(anaId, "Food");
    const travelId = await createCategory(anaId, "Travel");
    await add(anaId, foodId, TransactionType.EXPENSE, 100);
    await add(anaId, travelId, TransactionType.EXPENSE, 100);

    const summaries = await categoryService.summaries(anaId, { limit: 1 });

    expect(summaries).toHaveLength(1);
  });

  it("leaves out categories without transactions", async () => {
    await createCategory(anaId, "Food");

    const summaries = await categoryService.summaries(anaId, { limit: 10 });

    expect(summaries).toEqual([]);
  });

  it("counts only the user's own transactions", async () => {
    const foodId = await createCategory(anaId, "Food");
    const beaFoodId = await createCategory(beaId, "Food");
    await add(anaId, foodId, TransactionType.EXPENSE, 100);
    await add(beaId, beaFoodId, TransactionType.EXPENSE, 900);

    const summaries = await categoryService.summaries(anaId, { limit: 10 });

    expect(summaries).toEqual([
      expect.objectContaining({ id: foodId, totalInCents: 100 }),
    ]);
  });
});
