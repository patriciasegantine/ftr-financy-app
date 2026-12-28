import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaginationButton } from "../../../components/pagination-button/pagination-button";
import { pageNumbers } from "./page-numbers";

interface TransactionsPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function TransactionsPagination({
  page,
  pageSize,
  total,
  onPageChange,
}: TransactionsPaginationProps) {
  const pageCount = Math.ceil(total / pageSize);
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-4 py-4 sm:px-6 lg:py-5">
      <p className="text-sm text-gray-700">
        <span className="font-medium">{first}</span> to{" "}
        <span className="font-medium">{last}</span>{" "}
        <span className="text-gray-300" aria-hidden="true">
          |
        </span>{" "}
        <span className="font-medium">{total}</span> results
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-2">
        <PaginationButton
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft />
        </PaginationButton>
        <span className="px-2 text-sm text-gray-700 sm:hidden">
          Page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">{pageCount}</span>
        </span>
        {pageNumbers(page, pageCount).map((item, index) =>
          item === "gap" ? (
            <span
              key={`gap-${index}`}
              aria-hidden="true"
              className="inline-flex size-8 items-center justify-center text-sm text-gray-500 max-sm:hidden"
            >
              …
            </span>
          ) : (
            <PaginationButton
              key={item}
              isActive={item === page}
              aria-label={`Page ${item}`}
              onClick={() => onPageChange(item)}
              className="max-sm:hidden"
            >
              {item}
            </PaginationButton>
          ),
        )}
        <PaginationButton
          aria-label="Next page"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight />
        </PaginationButton>
      </nav>
    </div>
  );
}
