import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../../../components/button/button";
import { Input } from "../../../components/input/input";
import type { PageAction } from "../../../components/page-header/page-header";
import { Select } from "../../../components/select/select";
import { useCategories } from "../../../categories/use-categories";
import {
  formatYearMonth,
  lastMonths,
} from "../../../lib/year-month/year-month";
import type {
  TransactionFilter,
  TransactionKind,
} from "../../../transactions/transaction.types";
import { useIsStuck } from "./use-is-stuck";

const MORE_FILTERS_ID = "more-filters";
const SEARCH_DELAY_MS = 300;
// Radix Select has no empty value, so "All" needs its own.
const ALL = "ALL";

const TYPE_OPTIONS = [
  { value: ALL, label: "All" },
  { value: "INCOME", label: "Income" },
  { value: "EXPENSE", label: "Expense" },
];

interface TransactionsFiltersProps {
  filter: TransactionFilter;
  onFilterChange: (changes: TransactionFilter) => void;
  action?: PageAction;
}

export function TransactionsFilters({
  filter,
  onFilterChange,
  action,
}: TransactionsFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { markerRef, isStuck } = useIsStuck();
  const { categories } = useCategories();
  const [months] = useState(() => lastMonths(new Date(), 12));

  const [search, setSearch] = useState(filter.search ?? "");
  // The search sent last, to tell typing apart from a change in the URL,
  // such as "Clear filters" or the back button.
  const [sentSearch, setSentSearch] = useState(filter.search);
  if (filter.search !== sentSearch) {
    setSentSearch(filter.search);
    setSearch(filter.search ?? "");
  }

  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(searchTimer.current), []);

  function changeSearch(text: string) {
    setSearch(text);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      const next = text.trim() || undefined;
      setSentSearch(next);
      onFilterChange({ search: next });
    }, SEARCH_DELAY_MS);
  }

  const categoryOptions = [
    { value: ALL, label: "All" },
    ...(categories ?? []).map(({ id, title }) => ({ value: id, label: title })),
  ];
  // A link can point to a month older than the list.
  const periodOptions = [
    { value: ALL, label: "All periods" },
    ...(filter.month && !months.includes(filter.month)
      ? [filter.month, ...months]
      : months
    ).map((month) => ({ value: month, label: formatYearMonth(month) })),
  ];
  const fromAll = (value: string) => (value === ALL ? undefined : value);

  // Phones and tablets always use the compact bar; desktops switch to it once
  // the bar is stuck, so the list keeps most of the screen.
  const compact = (stuckClasses: string, classes: string) =>
    isStuck ? stuckClasses : classes;

  return (
    <>
      {/* Moved up by the header height and the frame, so it leaves the screen
          exactly when the bar sticks. */}
      <div
        ref={markerRef}
        aria-hidden="true"
        className="relative -top-header -mb-px h-px -translate-y-2"
      />
      <div className="sticky top-header z-5 -my-2 bg-gray-100 py-2">
        <section
          className={`rounded-xl border border-gray-200 bg-white p-3 ${compact("", "lg:px-6 lg:pt-5 lg:pb-6")}`}
        >
          <h2 className="sr-only">Filters</h2>

          <div
            className={compact(
              "flex flex-col gap-3",
              "grid gap-3 lg:grid-cols-4 lg:gap-4 lg:gap-x-3",
            )}
          >
            <div className="flex items-end gap-2">
              <Input
                label="Search"
                labelClassName={compact("sr-only", "max-lg:sr-only")}
                placeholder="Search by description"
                icon={<Search />}
                type="search"
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
              />
              <Button
                variant="outline"
                aria-label={isOpen ? "Hide filters" : "Show filters"}
                aria-expanded={isOpen}
                aria-controls={MORE_FILTERS_ID}
                onClick={() => setIsOpen((open) => !open)}
                className={`size-12 shrink-0 px-0 aria-expanded:text-brand-base aria-expanded:inset-ring-brand-base ${compact("", "lg:hidden")}`}
              >
                <SlidersHorizontal />
              </Button>
              {/* Phones and tablets have the floating button instead. */}
              {isStuck && action && (
                <Button
                  onClick={action.onClick}
                  disabled={action.disabled}
                  className="shrink-0 max-lg:hidden"
                >
                  {action.icon}
                  {action.label}
                </Button>
              )}
            </div>

            {/* From 1024px up, "contents" puts these fields back in the grid. */}
            <div
              id={MORE_FILTERS_ID}
              className={`${isOpen ? "grid gap-3 sm:grid-cols-3" : "hidden"} ${compact("", "lg:contents")}`}
            >
              <Select
                label="Type"
                options={TYPE_OPTIONS}
                value={filter.type ?? ALL}
                onValueChange={(value) =>
                  onFilterChange({ type: fromAll(value) as TransactionKind })
                }
              />
              <Select
                label="Category"
                options={categoryOptions}
                value={filter.categoryId ?? ALL}
                onValueChange={(value) =>
                  onFilterChange({ categoryId: fromAll(value) })
                }
              />
              <Select
                label="Period"
                options={periodOptions}
                value={filter.month ?? ALL}
                onValueChange={(value) =>
                  onFilterChange({ month: fromAll(value) })
                }
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
