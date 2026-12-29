export type PageItem = number | "gap";

const MAX_ITEMS = 7;

export function pageNumbers(page: number, pageCount: number): PageItem[] {
  if (pageCount <= MAX_ITEMS) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  if (page <= 4) {
    return [1, 2, 3, 4, 5, "gap", pageCount];
  }

  if (page >= pageCount - 3) {
    return [
      1,
      "gap",
      pageCount - 4,
      pageCount - 3,
      pageCount - 2,
      pageCount - 1,
      pageCount,
    ];
  }

  return [1, "gap", page - 1, page, page + 1, "gap", pageCount];
}
