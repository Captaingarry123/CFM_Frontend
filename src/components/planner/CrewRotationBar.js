import React from 'react';
import ComplianceOverlay from './ComplianceOverlay';

const CrewRotationBar = ({
  rotation,
  compliance,
  startDate,
  endDate,
  leftOffset,
  width,
  onClick,
  onDrop,
  onDragMove, // Handler for dragging existing rotations (supports vessel/rank change)
  canEdit,
  hasConflict = false,
  vesselId, // Current vessel ID
  rank // Current rank
}) => {
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragOffset, setDragOffset] = React.useState(0);
  const [targetVesselId, setTargetVesselId] = React.useState(null);
  const [targetRank, setTargetRank] = React.useState(null);
  const barRef = React.useRef(null);
  const dragStartX = React.useRef(0);
  const dragStartY = React.useRef(0);
  const initialLeftOffset = React.useRef(leftOffset);
  const getBarColor = () => {
    if (!rotation) return 'bg-gray-300'; // Vacancy
    
    // Compliance is already a single object passed from TimelineTable
    const rotationCompliance = compliance;
    
    if (hasConflict) return 'bg-red-600'; // Conflict - darker red
    if (rotationCompliance?.status === 'error') return 'bg-red-500';
    if (rotationCompliance?.status === 'warning') return 'bg-yellow-500';
    if (rotation.status === 'on_leave') return 'bg-blue-500'; // Blue - On leave
    if (rotation.status === 'planned') return 'bg-yellow-400';
    if (rotation.status === 'active') return 'bg-green-500';
    if (rotation.status === 'completed') return 'bg-gray-400';
    if (rotation.status === 'cancelled') return 'bg-gray-300';
    
    return 'bg-blue-500'; // Default
  };

  const getBarText = () => {
    if (!rotation) return 'Vacancy';
    const crewName = rotation.crew?.fullName || 'Unknown';
    // Calculate duration in days
    if (rotation.startDate && rotation.endDate) {
      const start = new Date(rotation.startDate);
      const end = new Date(rotation.endDate);
      const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      // For long durations, show shorter format
      if (duration >= 180) {
        // Show only first name or initials for very long bars
        const nameParts = crewName.split(' ');
        const shortName = nameParts.length > 1 ? `${nameParts[0]} ${nameParts[nameParts.length - 1].charAt(0)}.` : crewName;
        return `${shortName} (${duration}d)`;
      }
      return `${crewName} (${duration}d)`;
    }
    return crewName;
  };

  const handleClick = (e) => {
    // Don't open modal if we're dragging
    if (isDragging) {
      return;
    }
    if (onClick && rotation) {
      onClick(rotation);
    }
  };

  // Handle drag start for existing rotations
  const handleDragStart = (e) => {
    if (!rotation || !canEdit || !onDragMove) {
      e.preventDefault();
      return;
    }
    
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    initialLeftOffset.current = leftOffset;
    setTargetVesselId(vesselId);
    setTargetRank(rank);
    e.dataTransfer.effectAllowed = 'move';
    // Set identifier to distinguish rotation drag from crew pool drag
    e.dataTransfer.setData('rotationDrag', 'true');
    e.dataTransfer.setData('rotationId', rotation._id?.toString() || '');
    e.dataTransfer.setData('vesselId', vesselId || '');
    e.dataTransfer.setData('rank', rank || '');
    e.dataTransfer.setData('text/plain', ''); // Required for Firefox
    
    // Stop propagation to prevent timeline-row drop handler from triggering
    e.stopPropagation();
    
    // Make bar semi-transparent while dragging
    if (barRef.current) {
      barRef.current.style.opacity = '0.6';
    }
  };

  // Handle drag end - calculate new dates and vessel/rank
  const handleDragEnd = (e) => {
    // Stop propagation to prevent timeline-row drop handler from triggering
    e.stopPropagation();
    
    // Remove visual feedback from all rows
    document.querySelectorAll('.timeline-row').forEach(row => {
      row.classList.remove('bg-blue-100', 'border-blue-400');
      row.style.borderWidth = '';
    });
    
    if (!isDragging || !rotation || !onDragMove) {
      setIsDragging(false);
      if (barRef.current) {
        barRef.current.style.opacity = '1';
      }
      setDragOffset(0);
      setTargetVesselId(null);
      setTargetRank(null);
      return;
    }

    setIsDragging(false);
    
    // Restore opacity
    if (barRef.current) {
      barRef.current.style.opacity = '1';
    }

    // Find the target timeline row (where the bar was dropped)
    const elementBelow = document.elementFromPoint(e.clientX, e.clientY);
    const targetRow = elementBelow?.closest('.timeline-row');
    
    // Get target vessel and rank
    const finalVesselId = targetRow?.getAttribute('data-vessel-id') || targetVesselId || vesselId;
    const finalRank = targetRow?.getAttribute('data-rank') || targetRank || rank;
    
    // Determine which timeline content to use for date calculation
    const timelineContent = (targetRow || barRef.current?.closest('.timeline-row'))?.querySelector('.timeline-content');
    if (!timelineContent) {
      setDragOffset(0);
      setTargetVesselId(null);
      setTargetRank(null);
      return;
    }

    const timelineRect = timelineContent.getBoundingClientRect();
    const mouseX = e.clientX;
    const relativeX = mouseX - timelineRect.left;
    const timelineWidth = timelineRect.width;
    
    // Ensure we're within bounds
    const clampedX = Math.max(0, Math.min(timelineWidth, relativeX));
    
    // Calculate new left offset percentage
    const newLeftOffsetPercent = (clampedX / timelineWidth) * 100;
    const clampedLeftOffset = Math.max(0, Math.min(100 - width, newLeftOffsetPercent));
    
    // Calculate new start date based on new position
    const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
    const daysOffset = (clampedLeftOffset / 100) * totalDays;
    const newStartDate = new Date(startDate);
    newStartDate.setDate(newStartDate.getDate() + Math.floor(daysOffset));
    
    // Calculate new end date (maintain same duration)
    const rotationDuration = rotation.startDate && rotation.endDate
      ? Math.ceil((new Date(rotation.endDate) - new Date(rotation.startDate)) / (1000 * 60 * 60 * 24))
      : 180; // Default 6 months
    
    const newEndDate = new Date(newStartDate);
    newEndDate.setDate(newEndDate.getDate() + rotationDuration);

    // Check if position or vessel/rank changed significantly
    const oldStartDate = new Date(rotation.startDate);
    const daysDifference = Math.abs((newStartDate - oldStartDate) / (1000 * 60 * 60 * 24));
    const vesselChanged = finalVesselId !== vesselId;
    const rankChanged = finalRank !== rank;
    
    // Update if position changed (more than 0.5 days) OR vessel/rank changed
    if ((daysDifference >= 0.5 || vesselChanged || rankChanged) && onDragMove) {
      onDragMove(rotation, newStartDate, newEndDate, finalVesselId, finalRank);
    }
    
    setDragOffset(0);
    setTargetVesselId(null);
    setTargetRank(null);
  };

  // Handle drag - track both horizontal and vertical movement
  const handleDrag = (e) => {
    if (!isDragging || !rotation) return;
    
    // Stop propagation to prevent timeline-row drag handlers from interfering
    e.stopPropagation();
    
    const deltaX = e.clientX - dragStartX.current;
    const deltaY = e.clientY - dragStartY.current;
    
    // Update horizontal offset for visual feedback
    const timelineRow = barRef.current?.closest('.timeline-row');
    if (!timelineRow) return;
    
    const timelineRect = timelineRow.querySelector('.timeline-content')?.getBoundingClientRect();
    if (!timelineRect) return;
    
    const deltaPercent = (deltaX / timelineRect.width) * 100;
    const newOffset = Math.max(0, Math.min(100 - width, initialLeftOffset.current + deltaPercent));
    setDragOffset(newOffset - initialLeftOffset.current);
    
    // Detect vertical movement - find which timeline row we're over
    // Use a slight offset to avoid detecting the bar itself
    const checkY = e.clientY + (deltaY > 0 ? 20 : -20);
    const elementBelow = document.elementFromPoint(e.clientX, checkY);
    const targetRow = elementBelow?.closest('.timeline-row');
    
    // Remove previous highlights
    document.querySelectorAll('.timeline-row').forEach(row => {
      if (row !== targetRow) {
        row.classList.remove('bg-blue-100', 'border-blue-400', 'ring-2', 'ring-blue-500');
        row.style.borderWidth = '';
      }
    });
    
    if (targetRow && targetRow !== timelineRow) {
      // Extract vessel and rank from data attributes
      const newVesselId = targetRow.getAttribute('data-vessel-id');
      const newRank = targetRow.getAttribute('data-rank');
      
      if (newVesselId && newRank) {
        setTargetVesselId(newVesselId);
        setTargetRank(newRank);
        
        // Visual feedback - highlight target row with ring
        targetRow.classList.add('bg-blue-100', 'border-blue-400', 'ring-2', 'ring-blue-500');
        targetRow.style.borderWidth = '2px';
      }
    } else if (Math.abs(deltaY) < 5) {
      // Reset to original if not over a valid row and vertical movement is minimal
      setTargetVesselId(vesselId);
      setTargetRank(rank);
    }
  };

  const handleDrop = (e) => {
    if (onDrop && !rotation) {
      e.preventDefault();
      e.stopPropagation();
      const crewId = e.dataTransfer.getData('crewId');
      const rank = e.dataTransfer.getData('rank');
      const vesselId = e.dataTransfer.getData('vesselId');
      
      if (crewId && rank && vesselId) {
        // Calculate drop date based on position
        const rect = e.currentTarget.getBoundingClientRect();
        const parentRect = e.currentTarget.closest('.timeline-row')?.getBoundingClientRect();
        if (parentRect) {
          const x = e.clientX - parentRect.left;
          const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
          const daysOffset = Math.floor((x / parentRect.width) * totalDays);
          const dropDate = new Date(startDate);
          dropDate.setDate(dropDate.getDate() + daysOffset);
          
          onDrop(crewId, vesselId, rank, dropDate);
        }
      }
    }
  };

  const handleDragOver = (e) => {
    if (onDrop && !rotation) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    }
  };

  // Calculate duration for tooltip
  const getDuration = () => {
    if (!rotation || !rotation.startDate || !rotation.endDate) return '';
    const start = new Date(rotation.startDate);
    const end = new Date(rotation.endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const tooltipText = rotation 
    ? `${rotation.crew?.fullName || 'Unknown'} - ${getDuration()} days\n${rotation.startDate ? new Date(rotation.startDate).toLocaleDateString() : ''} to ${rotation.endDate ? new Date(rotation.endDate).toLocaleDateString() : ''}`
    : 'Drop crew here';

  // Calculate duration for compact display
  const duration = rotation && rotation.startDate && rotation.endDate
    ? Math.ceil((new Date(rotation.endDate) - new Date(rotation.startDate)) / (1000 * 60 * 60 * 24))
    : 0;
  
  // Adjust bar height and text size based on duration
  const isLongDuration = duration >= 180;
  const barHeight = isLongDuration ? 'h-5' : 'h-6';
  const textSize = isLongDuration ? 'text-[10px]' : 'text-[11px]';
  const padding = isLongDuration ? 'px-1.5' : 'px-2';

  // Calculate current left offset (including drag offset)
  const currentLeftOffset = leftOffset + (dragOffset || 0);

  return (
        <div
          ref={barRef}
          className={`crew-rotation-bar absolute ${barHeight} rounded ${getBarColor()} text-white ${textSize} flex items-center ${padding} transition-opacity ${
            !rotation && canEdit ? 'border-2 border-dashed border-gray-400 cursor-pointer' : ''
          } ${rotation && canEdit && onDragMove ? 'cursor-move hover:opacity-90' : rotation ? 'cursor-pointer hover:opacity-80' : ''} ${
            hasConflict ? 'ring-2 ring-red-800 ring-offset-1' : ''
          } ${isDragging ? 'z-50' : 'z-0'}`}
          style={{
            left: `${currentLeftOffset}%`,
            width: `${width}%`,
            minWidth: isLongDuration ? '25px' : '30px',
            maxWidth: '100%',
            top: '2px',
            pointerEvents: 'auto',
            userSelect: 'none',
            zIndex: isDragging ? 50 : 1
          }}
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          draggable={rotation && canEdit && onDragMove ? true : false}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrag={handleDrag}
          title={tooltipText}
        >
      <span className="truncate flex-1 font-medium pr-1 leading-tight">{getBarText()}</span>
      {rotation && compliance && compliance.alerts && Array.isArray(compliance.alerts) && compliance.alerts.length > 0 && (
        <div className="flex-shrink-0 ml-auto">
          <ComplianceOverlay
            alerts={compliance.alerts}
          />
        </div>
      )}
    </div>
  );
};

export default CrewRotationBar;
