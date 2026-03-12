import React, { useState } from 'react';
import { Card } from '../common';
import { Info, X, AlertTriangle, Heart, FileText, XCircle, RotateCcw } from 'lucide-react';

const PlannerLegend = () => {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm transition-colors hover:bg-sky-50"
        title="Show Legend"
      >
        <Info className="h-4 w-4" />
        <span>Legend</span>
      </button>
    );
  }

  return (
    <Card className="border border-sky-100 p-4 shadow-[0_16px_36px_rgba(14,165,233,0.08)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-500">Planner Guide</p>
          <h3 className="font-semibold text-gray-900">Color & Icon Legend</h3>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="rounded-full p-2 text-gray-400 transition-colors hover:bg-sky-50 hover:text-sky-700"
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