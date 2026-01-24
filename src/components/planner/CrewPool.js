import React, { useState } from 'react';
import { Card } from '../common';
import { Users, Search } from 'lucide-react';

const CrewPool = ({ crew, ranks, selectedRank, onRankFilterChange, canEdit = true }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCrew = crew.filter(c => {
    if (selectedRank && c.rank !== selectedRank) return false;
    if (searchTerm && !c.fullName.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleDragStart = (e, crewMember) => {
    // Always allow drag - permission check will happen on drop
    const crewId = crewMember._id || crewMember.id;
    if (!crewId) {
      console.error('Crew member missing ID:', crewMember);
      e.preventDefault();
      return;
    }
    
    // Set drag data
    e.dataTransfer.setData('crewId', crewId.toString());
    e.dataTransfer.setData('rank', crewMember.rank || '');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.dropEffect = 'move';
    
    // Visual feedback
    e.currentTarget.style.opacity = '0.5';
    e.currentTarget.style.cursor = 'grabbing';
    
    console.log('Drag started:', {
      crewId: crewId.toString(),
      name: crewMember.fullName,
      rank: crewMember.rank,
      canEdit: canEdit
    });
    
    // Note: vesselId will be determined by the drop target (timeline row)
  };

  const handleDragEnd = (e) => {
    // Reset opacity after drag
    e.currentTarget.style.opacity = '1';
  };

  return (
    <Card>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Available Crew Pool</h3>
            <span className="text-xs text-gray-500">(Drag crew members to timeline rows to assign them)</span>
          </div>
          
          {/* Search and Filter - Horizontal */}
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search crew..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
            <div className="w-48">
              <select
                value={selectedRank || ''}
                onChange={(e) => onRankFilterChange(e.target.value || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option value="">All Ranks</option>
                {ranks.map(rank => (
                  <option key={rank} value={rank}>
                    {rank}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Crew List - Horizontal Scrollable */}
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ maxHeight: '120px' }}>
          {filteredCrew.length === 0 ? (
            <div className="text-center py-4 w-full">
              <p className="text-sm text-gray-500 mb-2">No available crew found</p>
              <p className="text-xs text-gray-400">Drag crew members here to assign them to rotations</p>
            </div>
          ) : (
            filteredCrew.map(crewMember => (
              <div
                key={crewMember._id || crewMember.id || `crew-${crewMember.fullName}-${crewMember.rank}`}
                draggable={true}
                onDragStart={(e) => handleDragStart(e, crewMember)}
                onDragEnd={handleDragEnd}
                onMouseDown={(e) => {
                  // Visual feedback on mouse down
                  if (canEdit) {
                    e.currentTarget.style.transform = 'scale(0.98)';
                  }
                }}
                onMouseUp={(e) => {
                  // Reset transform
                  e.currentTarget.style.transform = 'scale(1)';
                }}
                onMouseLeave={(e) => {
                  // Reset transform when mouse leaves
                  e.currentTarget.style.transform = 'scale(1)';
                }}
                className={`p-2 border-2 border-gray-200 rounded-lg transition-all select-none flex-shrink-0 ${
                  canEdit 
                    ? 'hover:bg-blue-50 hover:border-blue-400 cursor-grab active:cursor-grabbing active:opacity-50 hover:shadow-md hover:scale-105' 
                    : 'cursor-grab hover:bg-gray-50 hover:border-gray-300'
                }`}
                style={{ 
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none',
                  touchAction: 'none',
                  minWidth: '140px',
                  maxWidth: '180px'
                }}
                title={canEdit ? 'Click and drag to timeline to assign' : 'Drag to timeline (permission will be checked on drop)'}
              >
                <div className="font-medium text-xs text-gray-900 truncate">{crewMember.fullName || 'Unknown'}</div>
                <div className="text-xs text-gray-600">{crewMember.rank || 'No rank'}</div>
                {crewMember.nationality && (
                  <div className="text-xs text-gray-500">{crewMember.nationality}</div>
                )}
                {canEdit && (
                  <div className="text-xs text-blue-600 mt-1">👆 Drag</div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </Card>
  );
};

export default CrewPool;
