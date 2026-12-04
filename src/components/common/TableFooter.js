/**
 * TableFooter — kept for the admin/client pages that already import it.
 *
 * WHY: There must be one pagination pattern. This used to be a separate
 * implementation; it now renders the standard src/ui/Pagination with the same
 * props it always had, so existing pages get the standard look without edits.
 * New code: import { Pagination } from 'src/ui' directly.
 */
import React from 'react';
import Pagination from '../../ui/Pagination';

const TableFooter = ({
  currentPage = 1,
  totalPages,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange = null,
  onItemsPerPageChange = null,
  itemsPerPageOptions = [10, 20, 50, 100],
  className = '',
}) => (
  <Pagination
    page={currentPage}
    pageSize={itemsPerPage}
    total={totalItems}
    totalPages={totalPages}
    onPageChange={onPageChange || undefined}
    onPageSizeChange={onItemsPerPageChange || undefined}
    pageSizeOptions={itemsPerPageOptions}
    className={`rounded-b-lg ${className}`}
  />
);

export default TableFooter;
