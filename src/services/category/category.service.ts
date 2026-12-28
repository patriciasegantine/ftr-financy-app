import { GraphQLError } from "graphql";
import type { Category } from "../../generated/prisma/client.js";
import type { CategorySummariesArgs } from "../../inputs/category-summaries.args.js";
import type { CategoryInput } from "../../inputs/category.input.js";
import { prisma } from "../../lib/prisma.js";
import {
  isPrismaError,
  PrismaErrorCode,
} from "../../lib/prisma-errors/prisma-errors.js";
import type { CategorySummaryModel } from "../../models/category-summary.model.js";
import type { CategoryModel } from "../../models/category.model.js";

const withTransactionCount = {
  _count: { select: { transactions: true } },
} as const;

type CategoryWithCount = Category & { _count: { transactions: number } };

function toCategoryModel(category: CategoryWithCount): CategoryModel {
  return {
    id: category.id,
    title: category.title,
    description: category.description ?? "",
    icon: category.icon,
    color: category.color,
    transactionCount: category._count.transactions,
  };
}

function toCategoryData(input: CategoryInput) {
  const title = input.title.trim();
  return {
    title,
    titleKey: title.toLowerCase(),
    description: input.description.trim(),
    icon: input.icon,
    color: input.color,
  };
}

function titleInUse(): GraphQLError {
  return new GraphQLError("category title is already in use", {
    extensions: { code: "CATEGORY_TITLE_IN_USE" },
  });
}

function categoryInUse(): GraphQLError {
  return new GraphQLError("category still has transactions", {
    extensions: { code: "CATEGORY_IN_USE" },
  });
}

function categoryNotFound(): GraphQLError {
  return new GraphQLError("category not found", {
    extensions: { code: "NOT_FOUND" },
  });
}

export class CategoryService {
  /** The user's categories, in alphabetical order, ignoring upper and lower case. */
  async list(userId: string): Promise<CategoryModel[]> {
    const categories = await prisma.category.findMany({
      where: { userId },
      orderBy: { titleKey: "asc" },
      include: withTransactionCount,
    });
    return categories.map(toCategoryModel);
  }

  /** Throws CATEGORY_TITLE_IN_USE when the user already has this title, in any case. */
  async create(userId: string, input: CategoryInput): Promise<CategoryModel> {
    try {
      const category = await prisma.category.create({
        data: { ...toCategoryData(input), userId },
        include: withTransactionCount,
      });
      return toCategoryModel(category);
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.UniqueConstraintFailed)) {
        throw titleInUse();
      }
      throw error;
    }
  }

  /**
   * Throws NOT_FOUND when the category does not exist or belongs to another user,
   * and CATEGORY_TITLE_IN_USE when another of the user's categories has this title.
   */
  async update(
    userId: string,
    id: string,
    input: CategoryInput,
  ): Promise<CategoryModel> {
    try {
      const category = await prisma.category.update({
        where: { id, userId },
        data: toCategoryData(input),
        include: withTransactionCount,
      });
      return toCategoryModel(category);
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        throw categoryNotFound();
      }
      if (isPrismaError(error, PrismaErrorCode.UniqueConstraintFailed)) {
        throw titleInUse();
      }
      throw error;
    }
  }

  /**
   * Throws NOT_FOUND when the category does not exist or belongs to another user,
   * and CATEGORY_IN_USE when it still has transactions.
   */
  async delete(userId: string, id: string): Promise<void> {
    try {
      await prisma.category.delete({ where: { id, userId } });
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        throw categoryNotFound();
      }
      if (isPrismaError(error, PrismaErrorCode.ForeignKeyConstraintFailed)) {
        throw categoryInUse();
      }
      throw error;
    }
  }

  /**
   * The user's most used categories: most transactions first, then the highest total.
   * Categories without transactions are left out.
   */
  async summaries(
    userId: string,
    { limit }: CategorySummariesArgs,
  ): Promise<CategorySummaryModel[]> {
    const groups = await prisma.transaction.groupBy({
      by: ["categoryId"],
      where: { userId },
      _count: { _all: true },
      _sum: { amountInCents: true },
      // The id only breaks full ties, so the order is the same on every call.
      orderBy: [
        { _count: { categoryId: "desc" } },
        { _sum: { amountInCents: "desc" } },
        { categoryId: "asc" },
      ],
      take: limit,
    });

    const categories = await prisma.category.findMany({
      where: { userId, id: { in: groups.map((group) => group.categoryId) } },
      select: { id: true, title: true, color: true },
    });
    const categoryById = new Map(
      categories.map((category) => [category.id, category]),
    );

    return groups.flatMap((group) => {
      const category = categoryById.get(group.categoryId);
      if (!category) return [];
      return [
        {
          ...category,
          transactionCount: group._count._all,
          totalInCents: group._sum.amountInCents ?? 0,
        },
      ];
    });
  }
}
