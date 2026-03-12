import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Card } from '../common';
import CrewRotationBar from './CrewRotationBar';
import { ChevronDown, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

// Hide scrollbar styles
const hideScrollbarStyle = {
  scrollbarWidth: 'none', // Firefox
  msOverflowStyle: 'none', // IE and Edge
};

// Add global style for WebKit browsers
if (typeof document !== 'undefined') {
  const styleId = 'timeline-table-hide-scrollbar';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .hide-scrollbar::-webkit-scrollbar {
        display: none;
      }
    `;
    document.head.appendChild(style);
  }
}

const TimelineTable = ({
  vessels,
  ranks,
  rotations,
  compliance,
  vacancies,
  rotationConflicts,
  startDate,
  endDate,
  periodFilter = 'monthly', // daily, weekly, monthly, yearly
  onRotationClick,
  onDrop,
  onDragMove, // Handler for dragging existing rotations
  canEdit
}) => {
  const [expandedVessels, setExpandedVessels] = useState(new Set());
  const [expandedRanks, setExpandedRanks] = useState(new Map());
  const headerScrollRef = useRef(null);
  const contentScrollRef = useRef(null);

  // Debug: Log props when rotations change
  React.useEffect(() => {
    // Props logging removed
  }, [vessels, ranks, rotations, startDate, endDate]);

  // Auto-expand all vessels when they load (only if not already set)
  useEffect(() => {
    if (vessels && vessels.length > 0 && expandedVessels.size === 0) {
      const newExpanded = new Set();
      vessels.forEach(v => {
        const vesselId = v._id?.toString() || v._id || v.id?.toString() || v.id;
        if (vesselId) {
          newExpanded.add(vesselId);
        }
      });
      if (newExpanded.size > 0) {
        setExpandedVessels(newExpanded);
      }
    }
  }, [vessels]);

  // Helper function to get day abbreviation (first character)
  const getDayAbbreviation = (date) => {
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S']; // Sunday=0, Monday=1, ..., Saturday=6
    return dayNames[date.getDay()];
  };

  // Generate date headers based on period filter
  const dateHeaders = useMemo(() => {
    const headers = [];
    const current = new Date(startDate);
    const end = new Date(endDate);

    if (periodFilter === 'daily') {
      // Generate daily headers - Maximum 12 months only
      const maxDate = new Date(startDate);
      maxDate.setMonth(maxDate.getMonth() + 12);
      const actualEnd = end < maxDate ? end : maxDate;

      while (current <= actualEnd) {
        headers.push(new Date(current));
        current.setDate(current.getDate() + 1); // Add 1 day for daily
      }
    } else if (periodFilter === 'weekly') {
      // Generate weekly headers - start from the first Sunday of the start date's week
      const startWeek = new Date(current);
      const dayOfWeek = startWeek.getDay(); // 0 = Sunday, 1 = Monday, etc.
      // Move to the start of the week (Sunday)
      startWeek.setDate(startWeek.getDate() - dayOfWeek);

      let weekCurrent = new Date(startWeek);
      while (weekCurrent <= end) {
        headers.push(new Date(weekCurrent));
        weekCurrent.setDate(weekCurrent.getDate() + 7); // Add 1 week
      }
    } else if (periodFilter === 'yearly') {
      // Generate yearly headers
      while (current <= end) {
        headers.push(new Date(current));
        current.setFullYear(current.getFullYear() + 1); // Add 1 year
      }
    } else {
      // Default: monthly headers
      while (current <= end) {
        headers.push(new Date(current));
        current.setMonth(current.getMonth() + 1);
      }
    }

    return headers;
  }, [startDate, endDate, periodFilter]);

  // Generate date markers based on period filter
  const getDateMarkers = (date) => {
    const markers = [];
    const year = date.getFullYear();
    const month = date.getMonth();

    if (periodFilter === 'daily') {
      // For daily view, show only this specific date
      markers.push(new Date(date));
    } else if (periodFilter === 'weekly') {
      // For weekly view, show only the week itself (single marker, no day breakdown)
      markers.push(new Date(date));
    } else if (periodFilter === 'yearly') {
      // For yearly view, show quarters (every 3 months)
      for (let q = 0; q < 4; q++) {
        const quarterMonth = q * 3;
        if (quarterMonth < 12) {
          markers.push(new Date(year, quarterMonth, 1));
        }
      }
    } else {
      // Default: monthly view - COMPAS style weekly dates
      // Dynamically calculate all weeks in the month (can be 4, 5, or 6 weeks)
      const firstDayOfMonth = new Date(year, month, 1);
      const lastDayOfMonth = new Date(year, month + 1, 0); // Last day of the month
      const dayOfWeek = firstDayOfMonth.getDay(); // 0 = Sunday, 1 = Monday, etc.

      let startDate;

      // If month starts on weekend (Saturday=6 or Sunday=0), use first day
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        startDate = new Date(year, month, 1);
      } else {
        // Otherwise, find the first Sunday of the month
        startDate = new Date(year, month, 1);
        const daysUntilSunday = 7 - dayOfWeek;
        startDate.setDate(1 + daysUntilSunday);
      }

      // Generate all weekly dates that have at least one day in this month
      let weekDate = new Date(startDate);

      // Continue adding weeks until we're completely past the month
      // A week is included if its start date is in the month OR if it starts before month end
      while (weekDate <= lastDayOfMonth) {
        // Only add if the week start date is in the current month
        if (weekDate.getMonth() === month) {
          markers.push(new Date(weekDate));
        }

        // Move to next week
        weekDate.setDate(weekDate.getDate() + 7);

        // Safety check: prevent infinite loop (max 6 weeks per month)
        if (markers.length > 6) break;

        // Stop if we've gone past the last day of the month
        if (weekDate > lastDayOfMonth) break;
      }
    }

    return markers;
  };

  // Calculate position and width for a rotation bar
  const calculateBarPosition = (rotation) => {
    const rotationStart = new Date(rotation.startDate);
    const rotationEnd = new Date(rotation.endDate);
    const rangeStart = new Date(startDate);
    const rangeEnd = new Date(endDate);

    const totalDays = (rangeEnd - rangeStart) / (1000 * 60 * 60 * 24);
    const startOffset = (rotationStart - rangeStart) / (1000 * 60 * 60 * 24);
    const duration = (rotationEnd - rotationStart) / (1000 * 60 * 60 * 24);

    // Calculate percentage positions
    let leftOffset = (startOffset / totalDays) * 100;
    let width = (duration / totalDays) * 100;

    // Clamp to visible range (0-100%)
    if (leftOffset < 0) {
      width = width + leftOffset; // Reduce width if starts before range
      leftOffset = 0;
    }
    if (leftOffset + width > 100) {
      width = 100 - leftOffset; // Reduce width if extends beyond range
    }

    const result = {
      leftOffset: Math.max(0, Math.min(100, leftOffset)),
      width: Math.max(0.5, Math.min(100, width)) // Minimum 0.5% width for very compact display (like 90-day bars)
    };

    return result;
  };

  // Get rotations for a specific vessel and rank
  const getRotationsForPosition = (vesselId, rank) => {
    const vesselIdStr = vesselId?.toString() || vesselId;
    const filtered = rotations.filter(r => {
      const rotationVesselId = r.vessel?._id?.toString() || r.vessel?._id || r.vessel;
      const matches = rotationVesselId === vesselIdStr && r.rank === rank;
      return matches;
    });
    return filtered;
  };

  // Get vacancy info for a specific vessel and rank
  const getVacancyInfo = (vesselId, rank) => {
    const vesselIdStr = vesselId?.toString() || vesselId;
    return vacancies.find(v =>
      v.vesselId === vesselIdStr && v.rank === rank
    );
  };

  // Get vacancy message with countdown
  const getVacancyMessage = (vacancyInfo) => {
    if (!vacancyInfo) return null;

    const days = vacancyInfo.daysSinceSignOff;
    let severity = 'normal';
    let message = `⚠️ Relief required in ${days} days`;

    if (days >= 30) {
      severity = 'normal';
      message = `⚠️ Relief required in ${days} days`;
    } else if (days >= 15) {
      severity = 'warning';
      message = `⚠️ Relief required in ${days} days`;
    } else if (days >= 7) {
      severity = 'critical';
      message = `⚠️ Relief required in ${days} days - URGENT`;
    } else {
      severity = 'critical';
      message = `⚠️ Relief required NOW (${days} days overdue)`;
    }

    return { message, severity };
  };

  // Toggle vessel expansion
  const toggleVessel = (vesselId) => {
    const vesselIdStr = vesselId?.toString() || vesselId;
    const newExpanded = new Set(expandedVessels);
    if (newExpanded.has(vesselIdStr)) {
      newExpanded.delete(vesselIdStr);
    } else {
      newExpanded.add(vesselIdStr);
    }
    setExpandedVessels(newExpanded);
  };

  // Toggle rank expansion
  const toggleRank = (vesselId, rank) => {
    const key = `${vesselId}-${rank}`;
    const newExpanded = new Map(expandedRanks);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.set(key, true);
    }
    setExpandedRanks(newExpanded);
  };

  const handleDrop = (e, vesselId, rank) => {
    // Check if this is a rotation drag (not a crew pool drag)
    const isRotationDrag = e.dataTransfer.getData('rotationDrag') === 'true';

    if (isRotationDrag) {
      // Ignore rotation drags - they are handled by CrewRotationBar's handleDragEnd
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (!onDrop) {
      toast.error('You do not have permission to assign crew. Please contact admin to enable assignmentEdit permission.');
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const crewId = e.dataTransfer.getData('crewId');

    if (!crewId) {
      toast.error('Please drag a crew member from the Crew Pool');
      return;
    }

    if (!vesselId || !rank) {
      toast.error('Invalid drop location');
      return;
    }

    // Calculate drop date based on mouse position
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const totalWidth = rect.width;
    const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
    const daysOffset = Math.max(0, Math.floor((x / totalWidth) * totalDays));
    const dropDate = new Date(startDate);
    dropDate.setDate(dropDate.getDate() + daysOffset);

    // Call the drop handler
    onDrop(crewId, vesselId, rank, dropDate);

    // Reset visual state
    e.currentTarget.classList.remove('bg-blue-200', 'border-blue-500', 'border-solid');
    e.currentTarget.style.transform = 'scale(1)';
  };

  const handleDragOver = (e) => {
    // Check if this is a rotation drag
    const isRotationDrag = e.dataTransfer.types.includes('rotationDrag') ||
      e.dataTransfer.getData('rotationDrag') === 'true';

    if (isRotationDrag) {
      // Allow rotation drags to pass through
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = 'move';
      return;
    }

    // Always allow drag over - permission check happens in handleDrop
    e.preventDefault();
    e.stopPropagation();
    if (onDrop) {
      e.dataTransfer.dropEffect = 'move';
    } else {
      e.dataTransfer.dropEffect = 'none';
    }
  };

  // Calculate minimum width for the timeline based on the active period view
  const calculateTimelineMinWidth = () => {
    if (periodFilter === 'daily') {
      // For daily view, each day needs approximately 35-40px width
      const baseWidthPerDay = 35;
      return Math.max(600, dateHeaders.length * baseWidthPerDay);
    } else if (periodFilter === 'weekly') {
      // For weekly view, each week needs approximately 7 days * 35px = 245px width
      const baseWidthPerWeek = 245;
      return Math.max(600, dateHeaders.length * baseWidthPerWeek);
    }
    const monthsCount = dateHeaders.length;
    // Each month needs approximately 120-150px width (reduced because we show only 3-4 dates per month)
    // For 6 months, we need at least 720-900px (reduced from 1200-1500px)
    const baseWidthPerMonth = 150;
    return Math.max(600, monthsCount * baseWidthPerMonth); // Minimum 600px for 3 months (reduced from 800px)
  };

  const timelineMinWidth = calculateTimelineMinWidth();

  return (
    <Card className="overflow-hidden border border-sky-100 shadow-[0_20px_40px_rgba(14,165,233,0.08)]" style={{ width: '100%', maxWidth: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="border-b border-sky-100 bg-gradient-to-r from-sky-50 to-white px-4 py-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-500">Timeline Planner</p>
            <h3 className="text-lg font-semibold text-slate-900">Vessel assignment timeline</h3>
            <p className="text-sm text-slate-500">Track rotations, vacancies, and crew movements across all selected vessels.</p>
          </div>
          <div className="inline-flex items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-semibold text-sky-700 shadow-sm">
            {periodFilter.charAt(0).toUpperCase() + periodFilter.slice(1)} view
          </div>
        </div>
      </div>
      {/* Calendar Header - Fixed */}
      <div
        ref={headerScrollRef}
        className="border-b border-sky-100 bg-slate-50/90 overflow-x-auto hide-scrollbar"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
        onScroll={(e) => {
          if (contentScrollRef.current) {
            contentScrollRef.current.scrollLeft = e.target.scrollLeft;
          }
        }}
      >
        <div className="min-w-full" style={{ minWidth: `${160 + timelineMinWidth}px` }}>
          {periodFilter === 'daily' ? (
            // Daily view: Two-row header structure
            <div className="flex flex-col border-b border-sky-100 bg-slate-50/90">
              {/* Month Header Row */}
              <div className="flex">
                <div className="w-40 flex-shrink-0 border-r border-sky-100 p-3 font-semibold text-sm text-slate-700 sticky left-0 bg-slate-50 z-30">
                  Vessel / Rank
                </div>
                {(() => {
                  // Group dates by month
                  const monthGroups = [];
                  let currentMonth = null;
                  let currentGroup = null;

                  dateHeaders.forEach((date, idx) => {
                    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
                    if (monthKey !== currentMonth) {
                      if (currentGroup) {
                        monthGroups.push(currentGroup);
                      }
                      currentMonth = monthKey;
                      currentGroup = {
                        month: date.toLocaleDateString('en-US', { month: 'short' }),
                        year: date.getFullYear(),
                        startIdx: idx,
                        dates: []
                      };
                    }
                    currentGroup.dates.push(date);
                  });
                  if (currentGroup) {
                    monthGroups.push(currentGroup);
                  }

                  return (
                    <div className="flex" style={{ minWidth: `${timelineMinWidth}px` }}>
                      {monthGroups.map((group, groupIdx) => {
                        const dayWidth = timelineMinWidth / dateHeaders.length;
                        return (
                          <div
                            key={groupIdx}
                            className="border-r border-sky-100 border-b border-sky-100 p-3 text-center font-semibold text-sm text-slate-700"
                            style={{
                              minWidth: `${group.dates.length * dayWidth}px`,
                              width: `${group.dates.length * dayWidth}px`
                            }}
                          >
                            {group.month}
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
              {/* Day Header Row */}
              <div className="flex">
                <div className="w-40 flex-shrink-0 border-r border-sky-100 sticky left-0 bg-slate-50 z-30" style={{ isolation: 'isolate' }}></div>
                <div className="flex" style={{ minWidth: `${timelineMinWidth}px` }}>
                  {dateHeaders.map((period, idx) => (
                    <div
                      key={idx}
                      className="border-r border-sky-100 p-1 text-xs text-slate-500 text-center whitespace-nowrap"
                      style={{ minWidth: `${timelineMinWidth / dateHeaders.length}px` }}
                    >
                      {periodFilter === 'daily' ? (
                        <div className="flex flex-col items-center">
                          <span>{period.getDate()}</span>
                          <span className="text-[10px] font-semibold text-gray-500">{getDayAbbreviation(period)}</span>
                        </div>
                      ) : (
                        period.getDate()
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Other views: Original single-row header structure
            <div className="flex">
              <div className="w-40 flex-shrink-0 border-r border-sky-100 p-3 font-semibold text-sm text-slate-700 sticky left-0 bg-slate-50 z-30" style={{ isolation: 'isolate' }}>
                Vessel / Rank
              </div>
              <div className="flex" style={{ minWidth: `${timelineMinWidth}px` }}>
                {(() => {
                  // For monthly view, calculate total markers to ensure consistent spacing
                  let totalMarkers = 0;
                  const markersPerPeriod = dateHeaders.map(period => {
                    const markers = getDateMarkers(period);
                    totalMarkers += markers.length;
                    return markers;
                  });

                  // Calculate width per marker for consistent spacing
                  const widthPerMarker = periodFilter === 'monthly'
                    ? timelineMinWidth / totalMarkers
                    : (periodFilter === 'weekly' || periodFilter === 'yearly')
                      ? timelineMinWidth / dateHeaders.length
                      : timelineMinWidth / dateHeaders.length;

                  return dateHeaders.map((period, idx) => {
                    const dateMarkers = markersPerPeriod[idx];
                    const periodLabel = periodFilter === 'yearly'
                      ? period.toLocaleDateString('en-US', { year: 'numeric' })
                      : periodFilter === 'daily'
                        ? period.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : periodFilter === 'weekly'
                          ? (() => {
                            const weekEnd = new Date(period);
                            weekEnd.setDate(period.getDate() + 6);
                            const startMonth = period.toLocaleDateString('en-US', { month: 'short' });
                            const endMonth = weekEnd.toLocaleDateString('en-US', { month: 'short' });
                            const year = period.getFullYear();
                            if (startMonth === endMonth) {
                              return `${startMonth} ${period.getDate()}-${weekEnd.getDate()}, ${year}`;
                            } else {
                              return `${startMonth} ${period.getDate()} - ${endMonth} ${weekEnd.getDate()}, ${year}`;
                            }
                          })()
                          : period.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

                    // For monthly view, calculate column width based on number of markers
                    // For weekly view, use equal width per week (no markers breakdown)
                    const columnWidth = periodFilter === 'monthly'
                      ? dateMarkers.length * widthPerMarker
                      : timelineMinWidth / dateHeaders.length;

                    return (
                      <div key={idx} className="border-r border-sky-100" style={{
                        minWidth: `${columnWidth}px`,
                        width: `${columnWidth}px`
                      }}>
                        <div className="border-b border-sky-100 p-3 text-center font-semibold text-sm text-slate-700 whitespace-nowrap">
                          {periodLabel}
                        </div>
                        {periodFilter !== 'weekly' && (
                          <div className="flex">
                            {dateMarkers.map((marker, markerIdx) => (
                              <div
                                key={markerIdx}
                                className="p-1 text-xs text-slate-500 text-center border-r border-sky-50 whitespace-nowrap"
                                style={{
                                  minWidth: `${widthPerMarker}px`,
                                  width: `${widthPerMarker}px`,
                                  flexShrink: 0
                                }}
                              >
                                {marker.getDate()}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rotation Bars - Scrollable */}
      <div
        ref={contentScrollRef}
        className="overflow-x-auto overflow-y-auto"
        style={{
          scrollBehavior: 'smooth',
          width: '100%',
          maxWidth: '100%',
          minHeight: '400px',
          maxHeight: '80vh',
          flex: 1
        }}
        onScroll={(e) => {
          if (headerScrollRef.current) {
            headerScrollRef.current.scrollLeft = e.target.scrollLeft;
          }
        }}
      >
        <div className="min-w-full" style={{ minWidth: `${160 + timelineMinWidth}px` }}>
          {/* Rows */}
          <div className="divide-y divide-sky-100">
            {vessels.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <p>No vessels found. Please add vessels to your fleet first.</p>
              </div>
            ) : (
              vessels.map(vessel => {
                const vesselId = vessel._id?.toString() || vessel._id || vessel.id?.toString() || vessel.id;
                // Check if vessel is in expanded set (if set is empty, default to expanded)
                const isVesselExpanded = expandedVessels.size === 0 ? true : expandedVessels.has(vesselId);

                return (
                  <div key={vesselId}>
                    {/* Vessel Header */}
                    <div className="flex bg-slate-50/90 hover:bg-sky-50/70">
                      <div className="w-40 flex-shrink-0 border-r border-sky-100 p-3 sticky left-0 bg-slate-50 z-30" style={{ isolation: 'isolate' }}>
                        <button
                          onClick={() => toggleVessel(vesselId)}
                          className="flex items-center gap-2 text-sm font-semibold text-gray-900 w-full text-left"
                        >
                          {isVesselExpanded ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                          {vessel.name}
                        </button>
                      </div>
                      <div className="flex-1" style={{ minWidth: `${timelineMinWidth}px` }} />
                    </div>

                    {/* Rank Rows */}
                    {isVesselExpanded && ranks && ranks.length > 0 && ranks.map(rank => {
                      const key = `${vesselId}-${rank}`;
                      // Default to expanded (true) - only collapse if explicitly set to false
                      const isRankExpanded = expandedRanks.has(key) ? expandedRanks.get(key) : true;
                      const positionRotations = getRotationsForPosition(vesselId, rank);

                      // Check if any rotation in this position is currently active
                      const isActiveRow = positionRotations.some(r => r.status === 'active');

                      const vacancyInfo = getVacancyInfo(vesselId, rank);
                      const vacancyMessage = getVacancyMessage(vacancyInfo);


                      return (
                        <div key={key}>
                          <div className={`flex hover:bg-sky-50/40 ${isActiveRow ? 'bg-emerald-50/70' : ''}`}>
                            <div className={`w-40 flex-shrink-0 border-r border-sky-100 p-3 pl-8 sticky left-0 z-30 ${isActiveRow ? 'bg-emerald-50' : 'bg-white'}`} style={{ isolation: 'isolate' }}>
                              <span className={`text-sm ${isActiveRow ? 'text-green-800 font-medium' : 'text-gray-700'}`}>{rank}</span>
                            </div>
                            <div
                              className={`relative h-10 timeline-row ${canEdit ? 'cursor-pointer' : ''} ${canEdit && positionRotations.length === 0
                                  ? 'hover:bg-sky-50 border-2 border-dashed border-sky-200 hover:border-sky-400 hover:shadow-md'
                                  : ''
                                } transition-all`}
                              style={{ minHeight: '40px', overflow: 'visible', position: 'relative', minWidth: `${timelineMinWidth}px`, zIndex: 1 }}
                              data-vessel-id={vesselId}
                              data-rank={rank}
                              onDrop={(e) => handleDrop(e, vesselId, rank)}
                              onDragOver={handleDragOver}
                              onDragEnter={(e) => {
                                if (!onDrop) {
                                  e.dataTransfer.dropEffect = 'none';
                                  return;
                                }
                                e.preventDefault();
                                e.stopPropagation();
                                e.currentTarget.classList.add('bg-sky-100', 'border-sky-500', 'border-solid');
                                e.currentTarget.style.transform = 'scale(1.02)';
                              }}
                              onDragLeave={(e) => {
                                e.preventDefault();
                                e.currentTarget.classList.remove('bg-blue-200', 'border-blue-500', 'border-solid');
                                e.currentTarget.style.transform = 'scale(1)';
                              }}
                              onClick={(e) => {
                                // Prevent click if clicking on a rotation bar
                                if (e.target.closest('.crew-rotation-bar')) {
                                  return;
                                }

                                // If clicking on empty area and can edit, open modal to add rotation
                                if (canEdit && positionRotations.length === 0 && onRotationClick) {
                                  e.preventDefault();
                                  e.stopPropagation();

                                  // Calculate click position to determine start date
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  const x = e.clientX - rect.left;
                                  const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
                                  const daysOffset = Math.max(0, Math.floor((x / rect.width) * totalDays));
                                  const clickDate = new Date(startDate);
                                  clickDate.setDate(clickDate.getDate() + daysOffset);

                                  // Open modal with pre-filled data
                                  onRotationClick({
                                    vessel: { _id: vesselId, name: vessel.name },
                                    rank: rank,
                                    startDate: clickDate.toISOString(),
                                    isNew: true
                                  });
                                }
                              }}
                            >
                              <div className="timeline-content absolute inset-0" style={{ minWidth: `${timelineMinWidth}px` }}>
                                {isRankExpanded && (
                                  <>
                                    {positionRotations.length > 0 ? (
                                      positionRotations.map(rotation => {
                                        const { leftOffset, width } = calculateBarPosition(rotation);
                                        const rotationCompliance = compliance?.find(
                                          c => {
                                            const cId = c.rotationId?.toString();
                                            const rId = rotation._id?.toString();
                                            return cId === rId || cId === rotation._id || c.rotationId === rotation._id;
                                          }
                                        );
                                        const hasConflict = rotationConflicts?.has(rotation._id?.toString());

                                        return (
                                          <CrewRotationBar
                                            key={rotation._id}
                                            rotation={rotation}
                                            compliance={rotationCompliance}
                                            hasConflict={hasConflict}
                                            startDate={startDate}
                                            endDate={endDate}
                                            leftOffset={leftOffset}
                                            width={width}
                                            onClick={onRotationClick}
                                            onDrop={onDrop}
                                            onDragMove={onDragMove}
                                            canEdit={canEdit}
                                            vesselId={vesselId}
                                            rank={rank}
                                          />
                                        );
                                      })
                                    ) : (
                                      <div className={`absolute inset-0 flex items-center justify-center text-xs pointer-events-none ${vacancyMessage?.severity === 'critical' ? 'text-red-600 font-semibold bg-red-50' :
                                          vacancyMessage?.severity === 'warning' ? 'text-amber-600 font-medium bg-amber-50' :
                                            canEdit ? 'text-sky-700 font-medium bg-sky-50/50' : 'text-gray-400'
                                        } transition-colors rounded px-2`}>
                                        {vacancyMessage ? (
                                          vacancyMessage.message
                                        ) : (
                                          canEdit ? (
                                            <span className="flex items-center gap-2">
                                              <span>📥</span>
                                              <span>Drop crew here or click to add</span>
                                            </span>
                                          ) : (
                                            'No crew assigned'
                                          )
                                        )}
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {isVesselExpanded && ranks.length === 0 && (
                      <div className="p-4 text-center text-sm text-gray-500">
                        No ranks available
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TimelineTable;