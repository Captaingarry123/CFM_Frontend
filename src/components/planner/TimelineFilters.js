import React, { useState } from 'react';
import { Card, Button } from '../common';
import { Search, Filter, FileSpreadsheet, Settings, X, Calendar } from 'lucide-react';
import MultiSelectDropdown from './MultiSelectDropdown';

const TimelineFilters = ({
  vessels,
  ranks,
  selectedVessels = [],
  selectedRanks = [],
  crewSearch,
  showAlertsOnly,
  timelineZoom,
  periodFilter = 'monthly', // daily, weekly, monthly, yearly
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
  onExportExcel
}) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  return (
    <Card className="overflow-visible border border-sky-100 shadow-[0_16px_36px_rgba(14,165,233,0.08)]">
      <div className="border-b border-sky-100 bg-gradient-to-r from-sky-50 to-white px-4 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-500">Planner Filters</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">Refine timeline view</h3>
            <p className="mt-1 text-sm text-slate-500">Filter vessels, ranks, and planning periods to focus on the right crew rotations.</p>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-4 bg-white">
        {/* Top Bar - COMPAS Style */}
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          {/* Left Side - Filters */}
          <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-[minmax(170px,0.9fr)_minmax(170px,0.9fr)_minmax(260px,1.3fr)_minmax(160px,0.8fr)]">
            {/* Vessel Multi-Select */}
            <div className="min-w-[170px]">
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
            <div className="min-w-[170px]">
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
            <div className="min-w-[260px]">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Find crew by name
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={crewSearch}
                  onChange={(e) => onCrewSearchChange(e.target.value)}
                  placeholder="Search crew..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2.5 text-sm shadow-sm transition-all focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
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
            <div className="min-w-[160px]">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Period View
              </label>
              <select
                value={periodFilter}
                onChange={(e) => onPeriodFilterChange && onPeriodFilterChange(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm shadow-sm transition-all focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              >
                <option value="daily">Day wise</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>

          {/* Right Side - Actions */}
          <div className="flex flex-wrap items-center gap-2 xl:mt-0">
            {/* Q FILTER Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="flex items-center gap-2 rounded-xl border-sky-200 bg-white px-4 py-2 text-sky-700 shadow-sm hover:bg-sky-50"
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

            {/* Export Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={onExportExcel}
              className="flex items-center gap-2 rounded-xl border-sky-200 bg-white px-4 py-2 text-sky-700 shadow-sm hover:bg-sky-50"
            >
              <FileSpreadsheet className="h-4 w-4" />
              Excel
            </Button>
          </div>
        </div>

        {/* Advanced Filters (Collapsible) */}
        {showAdvancedFilters && (
          <div className="space-y-3 rounded-2xl border border-sky-100 bg-sky-50/50 p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Timeline Zoom */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Timeline View
                </label>
                <select
                  value={timelineZoom}
                  onChange={(e) => onTimelineZoomChange(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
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
                      className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2.5 shadow-sm focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                    />
                  </div>
                  <span className="text-gray-500">to</span>
                  <div className="relative flex-1">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      value={endDate ? new Date(endDate).toISOString().split('T')[0] : ''}
                      onChange={(e) => onEndDateChange && onEndDateChange(new Date(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2.5 shadow-sm focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                    />
                  </div>
                </div>
              </div>

              {/* Alerts Only */}
              <div className="flex items-center pt-6 md:pl-8">
                <label className="flex items-center gap-2 cursor-pointer rounded-xl bg-white px-4 py-3 shadow-sm">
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