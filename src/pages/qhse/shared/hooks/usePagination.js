import { useEffect, useState } from "react";

/** Paginate an array; resets to page 1 when length / pageSize change. */
export function usePagination(items, pageSize = 8) {
  const list = Array.isArray(items) ? items : [];
  const [page, setPage] = useState(1);
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / pageSize) || 1);

  useEffect(() => {
    setPage(1);
  }, [total, pageSize]);

  const safePage = Math.min(Math.max(1, page), pages);
  const startIdx = (safePage - 1) * pageSize;
  const slice = list.slice(startIdx, startIdx + pageSize);
  const start = total === 0 ? 0 : startIdx + 1;
  const end = Math.min(startIdx + pageSize, total);

  return { slice, page: safePage, setPage, pages, start, end, total, pageSize };
}
