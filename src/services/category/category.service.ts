import type { Category } from "../../generated/prisma/client.js";
import { prisma } from "../../lib/prisma.js";
import type { CategoryModel } from "../../models/category.model.js";

// Counts the transactions in the same query, instead of one query per category.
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
}
