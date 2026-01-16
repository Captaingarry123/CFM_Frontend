import React, { useState } from 'react';
import { Download, X, FileText, FileSpreadsheet } from 'lucide-react';
import { Modal, Button } from './common';
import toast from 'react-hot-toast';

const ExportModal = ({ isOpen, onClose, onExport, exportType = 'staff' }) => {
  const [format, setFormat] = useState('csv');
  const [includeHeaders, setIncludeHeaders] = useState(true);
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    try {
      setExporting(true);
      await onExport(format, includeHeaders);
      toast.success(`Data exported successfully as ${format.toUpperCase()}`);
      onClose();
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data');
    } finally {
      setExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Export Data"
    >
      <div className="space-y-4">
        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Export Format
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setFormat('csv')}
              className={`p-4 border-2 rounded-lg flex items-center gap-3 transition-colors ${
                format === 'csv'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FileSpreadsheet className={`h-6 w-6 ${format === 'csv' ? 'text-blue-600' : 'text-gray-400'}`} />
              <div className="text-left">
                <div className={`font-medium ${format === 'csv' ? 'text-blue-900' : 'text-gray-700'}`}>
                  CSV
                </div>
                <div className="text-xs text-gray-500">Comma separated values</div>
              </div>
            </button>
            <button
              onClick={() => setFormat('excel')}
              className={`p-4 border-2 rounded-lg flex items-center gap-3 transition-colors ${
                format === 'excel'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FileText className={`h-6 w-6 ${format === 'excel' ? 'text-blue-600' : 'text-gray-400'}`} />
              <div className="text-left">
                <div className={`font-medium ${format === 'excel' ? 'text-blue-900' : 'text-gray-700'}`}>
                  Excel
                </div>
                <div className="text-xs text-gray-500">Microsoft Excel format</div>
              </div>
            </button>
          </div>
        </div>

        {/* Options */}
        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeHeaders}
              onChange={(e) => setIncludeHeaders(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Include column headers</span>
          </label>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            {exportType === 'staff' 
              ? 'This will export all staff data matching your current filters.'
              : 'This will export the selected data.'}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 justify-end pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={exporting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={exporting}
          >
            <Download className="h-4 w-4 mr-2" />
            {exporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ExportModal;
