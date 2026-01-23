import React from 'react';
import { Card } from '../common';
import { Search, Filter, Download, FileText, FileSpreadsheet } from 'lucide-react';
import { Button } from '../common';

const TimelineFilters = ({
  vessels,
  ranks,
  selectedVessel,
  selectedRank,
  crewSearch,
  showAlertsOnly,
  timelineZoom,
  onVesselChange,
  onRankChange,
  onCrewSearchChange,
  onShowAlertsOnlyChange,
  onTimelineZoomChange,
  onExportPDF,
  onExportExcel,
  canExport
}) => {
  return (
    <Card>
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Vessel Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vessel
            </label>
            <select
              value={selectedVessel || ''}
              onChange={(e) => onVesselChange(e.target.value || null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Vessels</option>
              {vessels.map(vessel => (
                <option key={vessel._id} value={vessel._id}>
                  {vessel.name}
                </option>
              ))}
            </select>
          </div>

          {/* Rank Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rank
            </label>
            <select
              value={selectedRank || ''}
              onChange={(e) => onRankChange(e.target.value || null)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Ranks</option>
              {ranks.map(rank => (
                <option key={rank} value={rank}>
                  {rank}
                </option>
              ))}
            </select>
          </div>

          {/* Crew Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Crew
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={crewSearch}
                onChange={(e) => onCrewSearchChange(e.target.value)}
                placeholder="Search by name..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Timeline Zoom */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Timeline View
            </label>
            <select
              value={timelineZoom}
              onChange={(e) => onTimelineZoomChange(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value={3}>3 Months</option>
              <option value={6}>6 Months</option>
              <option value={12}>12 Months</option>
              <option value={24}>24 Months</option>
            </select>
          </div>
        </div>

        {/* Alerts Filter and Export */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showAlertsOnly}
              onChange={(e) => onShowAlertsOnlyChange(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Show alerts only</span>
          </label>

          {canExport && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onExportPDF}
                className="flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                Export PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onExportExcel}
                className="flex items-center gap-2"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Export Excel
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default TimelineFilters;
