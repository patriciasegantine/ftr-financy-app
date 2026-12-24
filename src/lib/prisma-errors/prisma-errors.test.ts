import { beforeEach, describe, expect, it } from "vitest";
import { CategoryColor, CategoryIcon } from "../../generated/prisma/enums.js";
import { prisma } from "../prisma.js";
import { resetDatabase } from "../../test/reset-database.js";
import { isPrismaError, PrismaErrorCode } from "./prisma-errors.js";

// Runs against the real test database: the codes come from the SQLite driver adapter.
let userId: string;

beforeEach(async () => {
  await resetDatabase();
  const user = await prisma.user.create({
    data: { name: "Ana", email: "ana@mail.com", passwordHash: "hash" },
  });
  userId = user.id;
});

const food = {
  title: "Food",
  titleKey: "food",
  icon: CategoryIcon.UTENSILS,
  color: CategoryColor.BLUE,
};

async function errorOf(action: () => Promise<unknown>): Promise<unknown> {
  try {
    await action();
  } catch (error) {
    return error;
  }
  throw new Error("expected the action to fail");
}

describe("isPrismaError", () => {
  it("recognizes a repeated title as a unique constraint failure", async () => {
    await prisma.category.create({ data: { ...food, userId } });

    const error = await errorOf(() =>
      prisma.category.create({ data: { ...food, title: "FOOD", userId } }),
    );

    expect(isPrismaError(error, PrismaErrorCode.UniqueConstraintFailed)).toBe(
      true,
    );
    expect(isPrismaError(error, PrismaErrorCode.RecordNotFound)).toBe(false);
  });

  it("recognizes a missing record on update", async () => {
    const error = await errorOf(() =>
      prisma.category.update({
        where: { id: "missing-id", userId },
        data: { title: "Food" },
      }),
    );

    expect(isPrismaError(error, PrismaErrorCode.RecordNotFound)).toBe(true);
  });

  it("ignores errors that do not come from Prisma", () => {
    expect(
      isPrismaError(new Error("P2002"), PrismaErrorCode.UniqueConstraintFailed),
    ).toBe(false);
  });
});
