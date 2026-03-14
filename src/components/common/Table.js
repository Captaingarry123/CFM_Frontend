import React, { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import './clientTableTheme.css';

/**
 * Reusable Table Component with Header and Footer
 * @param {Object} props
 * @param {Array} props.columns - Array of column definitions [{key, label, render?, sortable?, align?}]
 * @param {Array} props.data - Array of data objects
 * @param {React.ReactNode} props.footer - Footer content
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onRowClick - Callback when row is clicked
 * @param {string} props.emptyMessage - Message to show when no data
 * @param {boolean} props.loading - Show loading state
 * @param {Function} props.onSort - Callback when column is sorted
 * @param {string} props.headerBgColor - Header background color (default: '#00AADB')
 */
const Table = ({
  columns = [],
  data = [],
  footer = null,
  className = '',
  onRowClick = null,
  emptyMessage = 'No data available',
  loading = false,
  onSort = null,
  headerBgColor = '#00AADB',
  resizable = true,
  variant = 'default'
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [columnWidths, setColumnWidths] = useState({});
  const [resizingColumn, setResizingColumn] = useState(null);

  // Handle sorting
  const handleSort = (column) => {
    if (!column.sortable) return;

    let direction = 'asc';
    if (sortConfig.key === column.key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const newSortConfig = { key: column.key, direction };
    setSortConfig(newSortConfig);

    // Call external sort handler if provided
    if (onSort) {
      onSort(newSortConfig);
    }
  };

  // Handle column resizing
  const handleMouseDown = (e, columnKey) => {
    if (!resizable) return;
    e.preventDefault();
    setResizingColumn(columnKey);
    const startX = e.pageX;
    const startWidth = columnWidths[columnKey] || 150;

    const handleMouseMove = (e) => {
      const diff = e.pageX - startX;
      const newWidth = Math.max(100, startWidth + diff);
      setColumnWidths(prev => ({
        ...prev,
        [columnKey]: newWidth
      }));
    };

    const handleMouseUp = () => {
      setResizingColumn(null);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Sort data internally - always sort regardless of onSort callback
  const sortedData = useMemo(() => {
    if (!sortConfig.key) {
      return data;
    }

    const sorted = [...data].sort((a, b) => {
      // Handle nested object properties (e.g., row.company, row.crewName)
      const getValue = (obj, key) => {
        if (key.includes('.')) {
          const keys = key.split('.');
          let value = obj;
          for (const k of keys) {
            value = value?.[k];
          }
          return value;
        }
        return obj[key];
      };

      const aValue = getValue(a, sortConfig.key);
      const bValue = getValue(b, sortConfig.key);

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      // Handle date strings
      const aDate = new Date(aValue);
      const bDate = new Date(bValue);
      if (!isNaN(aDate.getTime()) && !isNaN(bDate.getTime())) {
        return sortConfig.direction === 'asc'
          ? aDate.getTime() - bDate.getTime()
          : bDate.getTime() - aDate.getTime();
      }

      return sortConfig.direction === 'asc'
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });

    return sorted;
  }, [data, sortConfig]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading...</span>
      </div>
    );
  }

  const getAlignmentClass = (align) => {
    switch (align) {
      case 'center': return 'text-center';
      case 'right': return 'text-right';
      default: return 'text-left';
    }
  };

  // Helper function to darken color for hover effect
  const darkenColor = (hex, percent) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) - amt));
    const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) - amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) - amt));
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
  };

  // Determine if headerBgColor is a hex color or Tailwind class
  const isHexColor = headerBgColor && headerBgColor.startsWith('#');
  const isClientVariant = variant === 'client';
  const isVesselVariant = variant === 'vessel';
  const headerStyle = isHexColor && !isClientVariant && !isVesselVariant ? { backgroundColor: headerBgColor } : {};
  const headerClassName = `${isHexColor && !isClientVariant && !isVesselVariant ? '' : headerBgColor} ${isClientVariant ? 'client-table-theme-head' : ''} ${isVesselVariant ? 'bg-slate-50 border-b border-slate-200' : ''}`.trim();
  const hoverColor = isHexColor ? darkenColor(headerBgColor, 10) : 'hover:bg-blue-700';
  const borderColor = isHexColor ? darkenColor(headerBgColor, 15) : 'border-blue-500';

  return (
    <div className={`overflow-x-auto responsive-table-container ${isClientVariant ? 'client-table-theme' : ''} ${isVesselVariant ? 'vessel-table-theme' : ''} ${className}`}>
      <table className={`min-w-full bg-white responsive-table ${isClientVariant ? 'client-table-theme-table' : ''} ${isVesselVariant ? 'min-w-full divide-y divide-slate-100 border-0' : 'border border-gray-200 rounded-lg overflow-hidden'}`}>
        <thead className={headerClassName} style={headerStyle}>
          <tr>
            {columns.map((column, index) => {
              const isSorted = sortConfig.key === column.key;
              const align = column.align || 'left';

              const columnWidth = columnWidths[column.key] || column.width || 'auto';
              return (
                <th
                  key={column.key || index}
                  onClick={() => handleSort(column)}
                  className={`
                    relative
                    ${getAlignmentClass(align)}
                    ${column.sortable ? 'cursor-pointer transition-colors select-none' : ''}
                    ${isVesselVariant
                      ? 'px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200'
                      : `px-2 sm:px-2 md:px-3 py-1.5 sm:py-2 text-[11px] font-semibold text-white uppercase tracking-wider ${isHexColor && !isClientVariant ? '' : 'border-b border-blue-500'}`
                    }
                  `}
                  style={{
                    whiteSpace: 'nowrap',
                    width: columnWidth !== 'auto' ? `${columnWidth}px` : 'auto',
                    minWidth: columnWidth !== 'auto' ? `${columnWidth}px` : '100px',
                    ...(isHexColor && !isClientVariant && !isVesselVariant && column.sortable ? {
                      '--hover-color': hoverColor
                    } : {}),
                    ...(isHexColor && !isClientVariant && !isVesselVariant ? {
                      borderBottomColor: borderColor
                    } : {})
                  }}
                  onMouseEnter={(e) => {
                    if (isHexColor && !isClientVariant && !isVesselVariant && column.sortable) {
                      e.currentTarget.style.backgroundColor = hoverColor;
                    }
                    if (isVesselVariant && column.sortable) {
                      e.currentTarget.classList.add('bg-slate-100');
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (isHexColor && !isClientVariant && !isVesselVariant && column.sortable) {
                      e.currentTarget.style.backgroundColor = headerBgColor;
                    }
                    if (isVesselVariant) {
                      e.currentTarget.classList.remove('bg-slate-100');
                    }
                  }}
                >
                  <div className="flex items-center gap-1">
                    <span className={`flex-1 ${isVesselVariant ? 'text-slate-500' : ''}`}>{column.label}</span>
                    {column.sortable && (
                      <div className="flex flex-col items-center justify-center ml-1">
                        <ArrowUp
                          className={`h-3 w-3 transition-opacity ${isSorted && sortConfig.direction === 'asc'
                              ? isVesselVariant ? 'opacity-100 text-slate-600' : 'opacity-100 text-white'
                              : isVesselVariant ? 'opacity-40 text-slate-400' : 'opacity-40 text-white'
                            }`}
                        />
                        <ArrowDown
                          className={`h-3 w-3 -mt-1 transition-opacity ${isSorted && sortConfig.direction === 'desc'
                              ? isVesselVariant ? 'opacity-100 text-slate-600' : 'opacity-100 text-white'
                              : isVesselVariant ? 'opacity-40 text-slate-400' : 'opacity-40 text-white'
                            }`}
                        />
                      </div>
                    )}
                  </div>
                  {resizable && !isVesselVariant && (
                    <div
                      className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-white hover:bg-opacity-30"
                      onMouseDown={(e) => handleMouseDown(e, column.key)}
                      style={{
                        backgroundColor: resizingColumn === column.key ? 'rgba(255,255,255,0.5)' : 'transparent'
                      }}
                    />
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className={`bg-white ${isVesselVariant ? 'divide-y divide-slate-100' : `divide-y divide-gray-200 ${isClientVariant ? 'client-table-theme-body' : ''}`}`}>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={`px-6 py-12 text-center ${isVesselVariant ? 'text-slate-500 text-sm' : 'text-gray-500'}`}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={() => onRowClick && onRowClick(row, rowIndex)}
                className={isVesselVariant
                  ? `${onRowClick ? 'cursor-pointer ' : ''}hover:bg-slate-50/80 transition-colors`
                  : (onRowClick ? 'cursor-pointer hover:bg-gray-50 transition-colors' : 'hover:bg-gray-50 transition-colors')
                }
              >
                {columns.map((column, colIndex) => {
                  const align = column.align || 'left';
                  return (
                    <td
                      key={column.key || colIndex}
                      className={isVesselVariant
                        ? `px-6 py-4 text-sm text-slate-900 border-b border-slate-100 ${getAlignmentClass(align)}`
                        : `px-2 sm:px-2 md:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs text-gray-900 border-b border-gray-100 ${getAlignmentClass(align)}`
                      }
                      style={{
                        whiteSpace: 'nowrap',
                        width: columnWidths[column.key] ? `${columnWidths[column.key]}px` : column.width || 'auto',
                        minWidth: columnWidths[column.key] ? `${columnWidths[column.key]}px` : column.width || '100px'
                      }}
                    >
                      {column.render
                        ? column.render(row[column.key], row, rowIndex)
                        : row[column.key] || '-'}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
        {footer && (
          <tfoot className="bg-gray-50">
            {footer}
          </tfoot>
        )}
      </table>
      <style>{`
        .responsive-table-container {
          width: 100%;
          -webkit-overflow-scrolling: touch;
        }
        
        .responsive-table {
          width: 100%;
          min-width: 100%;
        }
        
        /* Mobile responsive adjustments */
        @media (max-width: 640px) {
          .responsive-table {
            min-width: 800px; /* Allow horizontal scroll on mobile */
          }
          
          .responsive-table thead th {
            font-size: 0.65rem;
            /* Padding handled by Tailwind classes: px-2 sm:px-3 md:px-4 py-2 sm:py-3 */
          }
          
          .responsive-table tbody td {
            font-size: 0.75rem;
            padding: 0.5rem 0.375rem;
          }
        }
        
        @media (min-width: 641px) and (max-width: 768px) {
          .responsive-table {
            min-width: 900px;
          }
        }
        
        /* Hide scrollbar but keep functionality */
        .responsive-table-container::-webkit-scrollbar {
          height: 8px;
        }
        
        .responsive-table-container::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        .responsive-table-container::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }
        
        .responsive-table-container::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default Table;