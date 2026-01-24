import React, { useState } from 'react';
import { Card, Button } from '../common';
import { Search, Filter, FileText, FileSpreadsheet, Settings, X, Calendar } from 'lucide-react';
import MultiSelectDropdown from './MultiSelectDropdown';

const TimelineFilters = ({
  vessels,
  ranks,
  selectedVessels = [],
  selectedRanks = [],
  crewSearch,
  showAlertsOnly,
  timelineZoom,
  periodFilter = 'monthly', // weekly, monthly, yearly
  startDate,
  endDate,
  onVesselsChange,
  onRanksChange,
  onCrewSearchChange,
  onShowAlertsOnlyChange,
  onTimelineZoomChange,
  onPeriodFilterChange,
  onStartDateChange,
  onEndDateChange,
  onExportPDF,
  onExportExcel,
  canExport
}) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  return (
    <Card>
      <div className="p-4 space-y-4">
        {/* Top Bar - COMPAS Style */}
        <div className="flex items-center justify-between gap-4">
          {/* Left Side - Filters */}
          <div className="flex items-center gap-3 flex-1">
            {/* Vessel Multi-Select */}
            <div className="flex-1 min-w-[200px]">
              <MultiSelectDropdown
                label="VESSEL"
                options={vessels}
                selectedValues={selectedVessels}
                onChange={onVesselsChange}
                placeholder="Select vessels..."
                maxDisplayItems={2}
                getOptionLabel={(v) => v.name}
                getOptionValue={(v) => v._id}
              />
            </div>

            {/* Rank Multi-Select */}
            <div className="flex-1 min-w-[200px]">
              <MultiSelectDropdown
                label="RANK"
                options={ranks.map(r => ({ name: r, _id: r }))}
                selectedValues={selectedRanks}
                onChange={onRanksChange}
                placeholder="Select ranks..."
                maxDisplayItems={2}
                getOptionLabel={(r) => r.name}
                getOptionValue={(r) => r._id}
              />
            </div>

            {/* Search Crew */}
            <div className="flex-1 min-w-[250px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Find crew by name
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={crewSearch}
                  onChange={(e) => onCrewSearchChange(e.target.value)}
                  placeholder="Search crew..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {crewSearch && (
                  <button
                    onClick={() => onCrewSearchChange('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Period Filter */}
            <div className="flex-1 min-w-[180px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Period View
              </label>
              <select
                value={periodFilter}
                onChange={(e) => onPeriodFilterChange && onPeriodFilterChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>

          {/* Right Side - Actions */}
          <div className="flex items-center gap-2">
            {/* Q FILTER Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Q FILTER
            </Button>

            {/* SETTINGS Button */}
            {/* <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              SETTINGS
            </Button> */}

            {/* Export Buttons */}
            {canExport && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onExportPDF}
                  className="flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" />
                  PDF
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onExportExcel}
                  className="flex items-center gap-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Excel
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Advanced Filters (Collapsible) */}
        {showAdvancedFilters && (
          <div className="pt-4 border-t border-gray-200 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  <option value={48}>48 Months</option>
                </select>
              </div>

              {/* Date Range Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Range
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      value={startDate ? new Date(startDate).toISOString().split('T')[0] : ''}
                      onChange={(e) => onStartDateChange && onStartDateChange(new Date(e.target.value))}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <span className="text-gray-500">to</span>
                  <div className="relative flex-1">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      value={endDate ? new Date(endDate).toISOString().split('T')[0] : ''}
                      onChange={(e) => onEndDateChange && onEndDateChange(new Date(e.target.value))}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Alerts Only */}
              <div className="flex items-center pt-6 ml-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showAlertsOnly}
                    onChange={(e) => onShowAlertsOnlyChange(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Show alerts only</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default TimelineFilters;
