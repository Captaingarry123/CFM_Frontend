import React, { useState } from 'react';
import { Card } from '../common';
import { Info, X, AlertTriangle, Heart, FileText, XCircle, RotateCcw } from 'lucide-react';

const PlannerLegend = () => {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
        title="Show Legend"
      >
        <Info className="h-4 w-4" />
        <span>Legend</span>
      </button>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Color & Icon Legend</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Color Legend */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Rotation Bar Colors</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-16 h-6 bg-green-500 rounded"></div>
              <span className="text-gray-700">Green - Active & Compliant</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-6 bg-yellow-400 rounded"></div>
              <span className="text-gray-700">Yellow - Planned / Nominee Required</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-6 bg-red-500 rounded"></div>
              <span className="text-gray-700">Red - Compliance Issue / Overdue</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-6 bg-blue-500 rounded"></div>
              <span className="text-gray-700">Blue - On Leave</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-6 bg-gray-300 rounded"></div>
              <span className="text-gray-700">Grey - Vacancy / No Crew</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-6 bg-red-600 ring-2 ring-red-800 ring-offset-1 rounded"></div>
              <span className="text-gray-700">Red with Outline - Conflict Detected</span>
            </div>
          </div>
        </div>

        {/* Icon Legend */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Compliance Icons</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <span className="text-gray-700">⚠️ Visa Expiring</span>
            </div>
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 text-red-600" />
              <span className="text-gray-700">🟢 Medical Expiring</span>
            </div>
            <div className="flex items-center gap-3">
              <FileText className="h-4 w-4 text-red-600" />
              <span className="text-gray-700">📜 Certificate Expired (STCW/COC/Passport)</span>
            </div>
            <div className="flex items-center gap-3">
              <XCircle className="h-4 w-4 text-red-600" />
              <span className="text-gray-700">⛔ Rotation Limit Exceeded</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="h-4 w-4 text-yellow-600" />
              <span className="text-gray-700">🔁 Relief Crew Missing</span>
            </div>
          </div>
        </div>

        {/* Vacancy Legend */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Vacancy Indicators</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-gray-500">⚠️ Relief required in XX days</span>
              <span className="text-gray-600">- Normal (30+ days)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-yellow-600 font-medium">⚠️ Relief required in XX days</span>
              <span className="text-gray-600">- Warning (15-30 days)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-red-600 font-semibold">⚠️ Relief required in XX days - URGENT</span>
              <span className="text-gray-600">- Critical (7-15 days)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-red-600 font-semibold">⚠️ Relief required NOW</span>
              <span className="text-gray-600">- Overdue (&lt;7 days)</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PlannerLegend;
