import { X } from "lucide-react";
import { useCategories } from "../../../categories/use-categories";
import { formatYearMonth } from "../../../lib/year-month/year-month";
import type { TransactionFilter } from "../../../transactions/transaction.types";

interface ActiveFiltersProps {
  filter: TransactionFilter;
  onFilterChange: (changes: TransactionFilter) => void;
  onClear: () => void;
}

export function ActiveFilters({
  filter,
  onFilterChange,
  onClear,
}: ActiveFiltersProps) {
  const { categories } = useCategories();
  const category = categories?.find(({ id }) => id === filter.categoryId);

  const chips = [
    filter.search && {
      key: "search",
      label: `Search: “${filter.search}”`,
      remove: { search: undefined },
    },
    filter.type && {
      key: "type",
      label: `Type: ${filter.type === "INCOME" ? "Income" : "Expense"}`,
      remove: { type: undefined },
    },
    filter.categoryId && {
      key: "category",
      label: `Category: ${category?.title ?? "Unknown"}`,
      remove: { categoryId: undefined },
    },
    filter.month && {
      key: "month",
      label: `Period: ${formatYearMonth(filter.month)}`,
      remove: { month: undefined },
    },
  ].filter((chip) => !!chip);

  if (chips.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <h2 className="sr-only">Active filters</h2>
      {chips.map(({ key, label, remove }) => (
        <button
          key={key}
          type="button"
          aria-label={`Remove filter ${label}`}
          onClick={() => onFilterChange(remove)}
          className="flex h-8 max-w-full cursor-pointer items-center gap-1.5 rounded-full bg-gray-200 pr-2 pl-3 text-sm font-medium text-gray-700 hover:bg-gray-300"
        >
          <span className="truncate">{label}</span>
          <X aria-hidden className="size-4 shrink-0" />
        </button>
      ))}
      {chips.length > 1 && (
        <button
          type="button"
          onClick={onClear}
          className="cursor-pointer px-1 text-sm font-medium text-brand-base underline-offset-4 hover:underline"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
