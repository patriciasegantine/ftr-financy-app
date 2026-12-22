import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/button/button";
import { Input } from "../../components/input/input";
import type { PageAction } from "../../components/page-header/page-header";
import { useIsStuck } from "./use-is-stuck";

const MORE_FILTERS_ID = "more-filters";

interface TransactionsFiltersProps {
  action?: PageAction;
}

// Layout only: the filters are disabled until the API supports them.
export function TransactionsFilters({ action }: TransactionsFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { markerRef, isStuck } = useIsStuck();
  const chevron = <ChevronDown className="size-4 text-gray-400" />;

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
                disabled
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
              <Input
                label="Type"
                defaultValue="All"
                endContent={chevron}
                disabled
              />
              <Input
                label="Category"
                defaultValue="All"
                endContent={chevron}
                disabled
              />
              <Input
                label="Period"
                defaultValue="November / 2025"
                endContent={chevron}
                disabled
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
