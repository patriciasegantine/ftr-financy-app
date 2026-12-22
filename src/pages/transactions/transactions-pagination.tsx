import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaginationButton } from "../../components/pagination-button/pagination-button";

interface TransactionsPaginationProps {
  page: number;
  pageSize: number;
  total: number;
}

// Layout only: the buttons are disabled until the API supports pagination.
export function TransactionsPagination({
  page,
  pageSize,
  total,
}: TransactionsPaginationProps) {
  const pageCount = Math.ceil(total / pageSize);
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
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

      <nav aria-label="Pagination" className="flex gap-2">
        <PaginationButton aria-label="Previous page" disabled>
          <ChevronLeft />
        </PaginationButton>
        {pages.map((number) => (
          <PaginationButton
            key={number}
            isActive={number === page}
            aria-label={`Page ${number}`}
            disabled={number !== page}
          >
            {number}
          </PaginationButton>
        ))}
        <PaginationButton aria-label="Next page" disabled>
          <ChevronRight />
        </PaginationButton>
      </nav>
    </div>
  );
}
