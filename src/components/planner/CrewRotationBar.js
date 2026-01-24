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
  canEdit,
  hasConflict = false
}) => {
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

  const handleClick = () => {
    if (onClick && rotation) {
      onClick(rotation);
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

  return (
        <div
          className={`crew-rotation-bar absolute ${barHeight} rounded ${getBarColor()} text-white ${textSize} flex items-center ${padding} cursor-pointer hover:opacity-80 transition-opacity ${
            !rotation && canEdit ? 'border-2 border-dashed border-gray-400' : ''
          } ${hasConflict ? 'ring-2 ring-red-800 ring-offset-1' : ''}`}
          style={{
            left: `${leftOffset}%`,
            width: `${width}%`,
            minWidth: isLongDuration ? '25px' : '30px',
            maxWidth: '100%',
            top: '2px',
            zIndex: 10,
            pointerEvents: 'auto'
          }}
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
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
