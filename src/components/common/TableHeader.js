import React from 'react';
import { Search, Filter, Download } from 'lucide-react';

/**
 * Reusable Table Header Component
 * @param {Object} props
 * @param {string} props.title - Header title
 * @param {string} props.searchValue - Search input value
 * @param {Function} props.onSearchChange - Search input change handler
 * @param {Function} props.onFilter - Filter button handler
 * @param {Function} props.onDownload - Download button handler
 * @param {React.ReactNode} props.children - Additional content (buttons, etc.)
 * @param {string} props.className - Additional CSS classes
 */
const TableHeader = ({
  title = '',
  searchValue = '',
  onSearchChange = null,
  onFilter = null,
  onDownload = null,
  children = null,
  className = ''
}) => {
  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {title && (
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        )}
        
        <div className="flex flex-wrap items-center gap-2">
          {onSearchChange && (
            <div className="relative flex-1 sm:flex-initial min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          )}

          {onFilter && (
            <button
              onClick={onFilter}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700"
            >
              <Filter className="h-4 w-4" />
              Filter
            </button>
          )}

          {onDownload && (
            <button
              onClick={onDownload}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700"
            >
              <Download className="h-4 w-4" />
              Download
            </button>
          )}

          {children}
        </div>
      </div>
    </div>
  );
};

export default TableHeader;

