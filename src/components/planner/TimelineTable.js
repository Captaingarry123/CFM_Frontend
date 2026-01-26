import React, { useMemo, useState, useEffect } from 'react';
import { Card } from '../common';
import CrewRotationBar from './CrewRotationBar';
import { ChevronDown, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const TimelineTable = ({
  vessels,
  ranks,
  rotations,
  compliance,
  vacancies,
  rotationConflicts,
  startDate,
  endDate,
  periodFilter = 'monthly', // weekly, monthly, yearly
  onRotationClick,
  onDrop,
  onDragMove, // Handler for dragging existing rotations
  canEdit
}) => {
  const [expandedVessels, setExpandedVessels] = useState(new Set());
  const [expandedRanks, setExpandedRanks] = useState(new Map());
  
  // Debug: Log props when rotations change
  React.useEffect(() => {
    console.log('TimelineTable received props:', {
      vesselsCount: vessels?.length || 0,
      ranksCount: ranks?.length || 0,
      rotationsCount: rotations?.length || 0,
      startDate: startDate?.toISOString(),
      endDate: endDate?.toISOString()
    });
    if (rotations && rotations.length > 0) {
      console.log('Sample rotation:', {
        id: rotations[0]._id,
        vessel: rotations[0].vessel,
        rank: rotations[0].rank,
        crew: rotations[0].crew?.fullName
      });
    }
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
        console.log('Auto-expanding vessels:', Array.from(newExpanded));
        setExpandedVessels(newExpanded);
      }
    }
  }, [vessels]);

  // Generate date headers based on period filter
  const dateHeaders = useMemo(() => {
    const headers = [];
    const current = new Date(startDate);
    const end = new Date(endDate);
    
    if (periodFilter === 'daily') {
      // Generate daily headers - Maximum 3 months only
      const maxDate = new Date(startDate);
      maxDate.setMonth(maxDate.getMonth() + 3);
      const actualEnd = end < maxDate ? end : maxDate;
      
      while (current <= actualEnd) {
        headers.push(new Date(current));
        current.setDate(current.getDate() + 1); // Add 1 day for daily
      }
    } else if (periodFilter === 'weekly') {
      // Generate weekly headers
      while (current <= end) {
        headers.push(new Date(current));
        current.setDate(current.getDate() + 7); // Add 7 days for weekly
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
      // For weekly view, show dates for this specific week (7 days starting from the period date)
      const weekStart = new Date(date);
      // Get the start of the week (Sunday = 0, Monday = 1, etc.)
      const dayOfWeek = weekStart.getDay();
      // Adjust to start of week (Sunday)
      weekStart.setDate(weekStart.getDate() - dayOfWeek);
      
      // Generate 7 dates for this week
      for (let i = 0; i < 7; i++) {
        const weekDate = new Date(weekStart);
        weekDate.setDate(weekStart.getDate() + i);
        markers.push(weekDate);
      }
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
      // Show 4 dates per month: first weekend day (or first day if weekend), then every 7 days
      const firstDayOfMonth = new Date(year, month, 1);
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
      
      // Generate 4 weekly dates (every 7 days)
      for (let week = 0; week < 4; week++) {
        const weekDate = new Date(startDate);
        weekDate.setDate(startDate.getDate() + (week * 7));
        
        // Only add if date is within the current month
        if (weekDate.getMonth() === month) {
          markers.push(weekDate);
        }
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
    
    console.log('Calculated bar position:', {
      rotationId: rotation._id,
      crewName: rotation.crew?.fullName,
      rotationStart: rotationStart.toISOString(),
      rotationEnd: rotationEnd.toISOString(),
      rangeStart: rangeStart.toISOString(),
      rangeEnd: rangeEnd.toISOString(),
      startOffset,
      duration,
      totalDays,
      leftOffset: result.leftOffset,
      width: result.width
    });
    
    return result;
  };

  // Get rotations for a specific vessel and rank
  const getRotationsForPosition = (vesselId, rank) => {
    const vesselIdStr = vesselId?.toString() || vesselId;
    const filtered = rotations.filter(r => {
      const rotationVesselId = r.vessel?._id?.toString() || r.vessel?._id || r.vessel;
      const matches = rotationVesselId === vesselIdStr && r.rank === rank;
      if (matches) {
        console.log('Found rotation for position:', {
          vesselId: vesselIdStr,
          rank,
          rotationId: r._id,
          crewName: r.crew?.fullName,
          startDate: r.startDate,
          endDate: r.endDate
        });
      }
      return matches;
    });
    if (filtered.length === 0 && rotations.length > 0) {
      console.log('No rotations found for:', { vesselId: vesselIdStr, rank, totalRotations: rotations.length });
      console.log('Available rotations:', rotations.map(r => ({
        vesselId: r.vessel?._id?.toString(),
        rank: r.rank,
        crewName: r.crew?.fullName
      })));
    }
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
    console.log('Drop event triggered:', { vesselId, rank, hasOnDrop: !!onDrop, canEdit });
    
    // Check if this is a rotation drag (not a crew pool drag)
    const isRotationDrag = e.dataTransfer.getData('rotationDrag') === 'true';
    if (isRotationDrag) {
      // Ignore rotation drags - they are handled by CrewRotationBar's handleDragEnd
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    
    if (!onDrop) {
      console.warn('onDrop handler not available');
      toast.error('You do not have permission to assign crew. Please contact admin to enable assignmentEdit permission.');
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    
    e.preventDefault();
    e.stopPropagation();
    
    const crewId = e.dataTransfer.getData('crewId');
    console.log('Drop data:', { crewId, vesselId, rank });
    
    if (!crewId) {
      console.error('No crewId in dataTransfer');
      toast.error('Please drag a crew member from the Crew Pool');
      return;
    }
    
    if (!vesselId || !rank) {
      console.error('Missing vesselId or rank:', { vesselId, rank });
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
    
    console.log('Calling onDrop with:', { crewId, vesselId, rank, dropDate: dropDate.toISOString() });
    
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

  // Calculate minimum width for timeline based on number of months
  const calculateTimelineMinWidth = () => {
    if (periodFilter === 'daily') {
      // For daily view, each day needs approximately 35-40px width
      const baseWidthPerDay = 35;
      return Math.max(600, dateHeaders.length * baseWidthPerDay);
    }
    const monthsCount = dateHeaders.length;
    // Each month needs approximately 120-150px width (reduced because we show only 3-4 dates per month)
    // For 6 months, we need at least 720-900px (reduced from 1200-1500px)
    const baseWidthPerMonth = 150;
    return Math.max(600, monthsCount * baseWidthPerMonth); // Minimum 600px for 3 months (reduced from 800px)
  };

  const timelineMinWidth = calculateTimelineMinWidth();

  return (
    <Card style={{ width: '100%', maxWidth: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div 
        className="overflow-x-auto overflow-y-visible" 
        style={{ 
          scrollBehavior: 'smooth', 
          width: '100%', 
          maxWidth: '100%',
          minHeight: '400px',
          flex: 1
        }}
      >
        <div className="min-w-full" style={{ minWidth: `${256 + timelineMinWidth}px` }}>
          {/* Header Row */}
          {periodFilter === 'daily' ? (
            // Daily view: Two-row header structure
            <div className="flex flex-col border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
              {/* Month Header Row */}
              <div className="flex">
                <div className="w-64 flex-shrink-0 border-r border-gray-200 p-2 font-semibold text-sm text-gray-700 sticky left-0 bg-gray-50 z-20">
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
                            className="border-r border-gray-200 p-2 text-center font-semibold text-sm text-gray-700 border-b border-gray-200"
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
                <div className="w-64 flex-shrink-0 border-r border-gray-200 sticky left-0 bg-gray-50 z-20"></div>
                <div className="flex" style={{ minWidth: `${timelineMinWidth}px` }}>
                  {dateHeaders.map((period, idx) => (
                    <div
                      key={idx}
                      className="border-r border-gray-200 p-1 text-xs text-gray-600 text-center whitespace-nowrap"
                      style={{ minWidth: `${timelineMinWidth / dateHeaders.length}px` }}
                    >
                      {period.getDate()}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Other views: Original single-row header structure
            <div className="flex border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
              <div className="w-64 flex-shrink-0 border-r border-gray-200 p-2 font-semibold text-sm text-gray-700 sticky left-0 bg-gray-50 z-20">
                Vessel / Rank
              </div>
              <div className="flex" style={{ minWidth: `${timelineMinWidth}px` }}>
                {dateHeaders.map((period, idx) => {
                  const dateMarkers = getDateMarkers(period);
                  const periodLabel = periodFilter === 'weekly' 
                    ? `Week ${Math.ceil((period.getDate() - 1) / 7) + 1}`
                    : periodFilter === 'yearly'
                    ? period.toLocaleDateString('en-US', { year: 'numeric' })
                    : period.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
                  
                  return (
                    <div key={idx} className="border-r border-gray-200" style={{ minWidth: `${timelineMinWidth / dateHeaders.length}px` }}>
                      <div className="p-2 text-center font-semibold text-sm text-gray-700 border-b border-gray-200 whitespace-nowrap">
                        {periodLabel}
                      </div>
                      <div className="flex">
                        {dateMarkers.map((marker, markerIdx) => (
                          <div
                            key={markerIdx}
                            className="flex-1 p-1 text-xs text-gray-600 text-center border-r border-gray-100 whitespace-nowrap"
                            style={{ minWidth: '35px' }}
                          >
                            {marker.getDate()}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Rows */}
          <div className="divide-y divide-gray-200">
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
                    <div className="flex bg-gray-50 hover:bg-gray-100">
                      <div className="w-64 flex-shrink-0 border-r border-gray-200 p-2 sticky left-0 bg-gray-50 z-10">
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
                      const vacancyInfo = getVacancyInfo(vesselId, rank);
                      const vacancyMessage = getVacancyMessage(vacancyInfo);
                      
                      // Debug logging
                      if (positionRotations.length > 0) {
                        console.log(`Rendering ${positionRotations.length} rotation(s) for ${vessel.name} - ${rank}`, {
                          isRankExpanded,
                          expandedRanksSize: expandedRanks.size,
                          keyInMap: expandedRanks.has(key),
                          rotations: positionRotations.map(r => ({
                            id: r._id,
                            crew: r.crew?.fullName,
                            startDate: r.startDate,
                            endDate: r.endDate
                          }))
                        });
                      }
                    
                    return (
                      <div key={key}>
                        <div className="flex hover:bg-gray-50">
                          <div className="w-64 flex-shrink-0 border-r border-gray-200 p-2 pl-8 sticky left-0 bg-white z-10">
                            <span className="text-sm text-gray-700">{rank}</span>
                          </div>
                          <div
                            className={`relative h-10 timeline-row ${canEdit ? 'cursor-pointer' : ''} ${
                              canEdit && positionRotations.length === 0 
                                ? 'hover:bg-blue-50 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:shadow-md' 
                                : ''
                            } transition-all`}
                            style={{ minHeight: '40px', overflow: 'visible', position: 'relative', minWidth: `${timelineMinWidth}px` }}
                            onDrop={(e) => handleDrop(e, vesselId, rank)}
                            onDragOver={handleDragOver}
                            onDragEnter={(e) => {
                              if (!onDrop) {
                                e.dataTransfer.dropEffect = 'none';
                                return;
                              }
                              e.preventDefault();
                              e.stopPropagation();
                              e.currentTarget.classList.add('bg-blue-200', 'border-blue-500', 'border-solid');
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
                                        />
                                      );
                                    })
                                  ) : (
                                    <div className={`absolute inset-0 flex items-center justify-center text-xs pointer-events-none ${
                                      vacancyMessage?.severity === 'critical' ? 'text-red-600 font-semibold bg-red-50' :
                                      vacancyMessage?.severity === 'warning' ? 'text-yellow-600 font-medium bg-yellow-50' :
                                      canEdit ? 'text-gray-600 font-medium' : 'text-gray-400'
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
