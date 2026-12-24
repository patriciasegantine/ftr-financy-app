import { beforeEach, describe, expect, it } from "vitest";
import { CategoryColor, CategoryIcon } from "../../enums/category.enums.js";
import { prisma } from "../../lib/prisma.js";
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

async function createCategory(userId: string, title: string): Promise<void> {
  await prisma.category.create({
    data: {
      title,
      titleKey: title.toLowerCase(),
      icon: CategoryIcon.UTENSILS,
      color: CategoryColor.BLUE,
      userId,
    },
  });
}

beforeEach(async () => {
  await prisma.user.deleteMany();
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

  it("returns an empty list for a user with no categories", async () => {
    expect(await categoryService.list(anaId)).toEqual([]);
  });
});
