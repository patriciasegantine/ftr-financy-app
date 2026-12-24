import { GraphQLError } from "graphql";
import type { Category } from "../../generated/prisma/client.js";
import type { CategoryInput } from "../../inputs/category.input.js";
import { prisma } from "../../lib/prisma.js";
import {
  isPrismaError,
  PrismaErrorCode,
} from "../../lib/prisma-errors/prisma-errors.js";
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
}
