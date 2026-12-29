import type {
  TransactionFilter,
  TransactionKind,
} from "../../../transactions/transaction.types";
import { YEAR_MONTH } from "../../../lib/year-month/year-month";

const TYPES: TransactionKind[] = ["INCOME", "EXPENSE"];

// A link can be edited by hand, so values the API would reject are ignored.
export function readFilter(params: URLSearchParams): TransactionFilter {
  const type = params.get("type") as TransactionKind;
  const month = params.get("month") ?? "";
  return {
    search: params.get("search")?.trim() || undefined,
    type: TYPES.includes(type) ? type : undefined,
    categoryId: params.get("category") || undefined,
    month: YEAR_MONTH.test(month) ? month : undefined,
  };
}

export function readPage(params: URLSearchParams) {
  const page = Number(params.get("page"));
  return Number.isInteger(page) && page > 0 ? page : 1;
}

/** Page 1 and empty filters are left out, so the plain list has a clean URL. */
export function toParams(filter: TransactionFilter, page = 1) {
  const entries = {
    search: filter.search,
    type: filter.type,
    category: filter.categoryId,
    month: filter.month,
    page: page > 1 ? String(page) : undefined,
  };
  return new URLSearchParams(
    Object.entries(entries).filter((entry): entry is [string, string] =>
      Boolean(entry[1]),
    ),
  );
}

export function hasFilter(filter: TransactionFilter) {
  return Object.values(filter).some(Boolean);
}
