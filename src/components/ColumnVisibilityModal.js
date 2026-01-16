import React, { useState } from 'react';
import { X, Check, Eye, EyeOff } from 'lucide-react';
import { Modal, Button } from './common';
import toast from 'react-hot-toast';

const ColumnVisibilityModal = ({ isOpen, onClose, columns, visibleColumns, onSave }) => {
  const [selectedColumns, setSelectedColumns] = useState(visibleColumns);

  React.useEffect(() => {
    if (isOpen) {
      setSelectedColumns(visibleColumns);
    }
  }, [isOpen, visibleColumns]);

  const toggleColumn = (columnKey) => {
    if (selectedColumns.includes(columnKey)) {
      setSelectedColumns(prev => prev.filter(key => key !== columnKey));
    } else {
      setSelectedColumns(prev => [...prev, columnKey]);
    }
  };

  const handleSelectAll = () => {
    const allKeys = columns.map(col => col.key).filter(key => key !== 'actions');
    setSelectedColumns(allKeys);
  };

  const handleDeselectAll = () => {
    setSelectedColumns(['select']); // Keep select column always visible
  };

  const handleSave = () => {
    if (selectedColumns.length === 0) {
      toast.error('At least one column must be visible');
      return;
    }
    onSave(selectedColumns);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Column Visibility"
    >
      <div className="space-y-4">
        {/* Actions */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleSelectAll}
          >
            Select All
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleDeselectAll}
          >
            Deselect All
          </Button>
        </div>

        {/* Column List */}
        <div className="max-h-96 overflow-y-auto border border-gray-200 rounded-lg">
          <div className="divide-y divide-gray-200">
            {columns.map((column) => {
              if (column.key === 'actions') return null; // Actions column always visible
              const isVisible = selectedColumns.includes(column.key);
              const isSelectColumn = column.key === 'select';
              
              return (
                <label
                  key={column.key}
                  className={`flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer ${
                    isSelectColumn ? 'bg-gray-50' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isVisible}
                    onChange={() => !isSelectColumn && toggleColumn(column.key)}
                    disabled={isSelectColumn}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {isVisible ? (
                        <Eye className="h-4 w-4 text-green-600" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      )}
                      <span className={`text-sm ${isVisible ? 'text-gray-900' : 'text-gray-500'}`}>
                        {typeof column.label === 'string' ? column.label : column.key}
                      </span>
                      {isSelectColumn && (
                        <span className="text-xs text-gray-400">(Always visible)</span>
                      )}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 justify-end pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
          >
            Save
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ColumnVisibilityModal;
