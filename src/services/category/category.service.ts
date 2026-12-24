import { prisma } from "../../lib/prisma.js";
import type { CategoryModel } from "../../models/category.model.js";

export class CategoryService {
  /** The user's categories, in alphabetical order, ignoring upper and lower case. */
  list(userId: string): Promise<CategoryModel[]> {
    return prisma.category.findMany({
      where: { userId },
      orderBy: { titleKey: "asc" },
    });
  }
}
