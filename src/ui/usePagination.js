/**
 * usePagination — client-side paging for a list already in memory.
 *
 * WHY: 57 files each did their own slice/page maths, with different page
 * sizes and off-by-one bugs. Use this with <Pagination> so every table pages
 * the same way. For server-side paging, keep page/pageSize in state and pass
 * the server's total to <Pagination> instead.
 */
import { useEffect, useMemo, useState } from 'react';

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
export const DEFAULT_PAGE_SIZE = 10;

export default function usePagination(items = [], initialPageSize = DEFAULT_PAGE_SIZE) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // If filters shrink the list, don't leave the user on an empty page.
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageItems = useMemo(
    () => items.slice((page - 1) * pageSize, page * pageSize),
    [items, page, pageSize]
  );

  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  return { page, setPage, pageSize, setPageSize: changePageSize, total, totalPages, pageItems };
}
