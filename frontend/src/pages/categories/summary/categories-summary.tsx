import { ArrowUpDown, CircleDashed, Tag } from "lucide-react";
import { CategoryIcon } from "../../../components/category-icon/category-icon";
import { CategoryStatCard } from "./category-stat-card";
import type { Category } from "../../../categories/category.types";

interface CategoriesSummaryProps {
  categories: Category[];
}

export function CategoriesSummary({ categories }: CategoriesSummaryProps) {
  const transactionCount = categories.reduce(
    (total, category) => total + category.transactionCount,
    0,
  );
  const mostUsed = categories.reduce<Category | undefined>(
    (top, category) =>
      category.transactionCount > (top?.transactionCount ?? 0) ? category : top,
    undefined,
  );

  return (
    <div className="grid gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-6">
      <CategoryStatCard
        icon={<Tag className="text-gray-700" />}
        label="Total categories"
        value={categories.length}
      />
      <CategoryStatCard
        icon={<ArrowUpDown className="text-purple-base" />}
        label="Total transactions"
        value={transactionCount}
      />
      <CategoryStatCard
        icon={
          mostUsed ? (
            <CategoryIcon
              icon={mostUsed.icon}
              color={mostUsed.color}
              variant="plain"
            />
          ) : (
            <CircleDashed className="text-gray-400" />
          )
        }
        label="Most used category"
        value={
          mostUsed?.title ?? (
            <>
              <span aria-hidden>—</span>
              <span className="sr-only">None</span>
            </>
          )
        }
      />
    </div>
  );
}
