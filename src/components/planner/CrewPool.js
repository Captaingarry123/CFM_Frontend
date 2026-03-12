import React, { useState } from 'react';
import { Card } from '../common';
import { Users, Search } from 'lucide-react';

const CrewPool = ({ crew, ranks, selectedRank, onRankFilterChange, canEdit = true }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getCrewId = (crewMember) => crewMember._id || crewMember.id;
  const getCrewRank = (crewMember) => crewMember.rank || crewMember.rankOrRating || '';

  const filteredCrew = crew.filter(c => {
    if (selectedRank && getCrewRank(c) !== selectedRank) return false;
    if (searchTerm && !c.fullName.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleDragStart = (e, crewMember) => {
    // Always allow drag - permission check will happen on drop
    const crewId = getCrewId(crewMember);
    const crewRank = getCrewRank(crewMember);
    if (!crewId) {
      e.preventDefault();
      return;
    }
    
    // Set drag data
    e.dataTransfer.clearData();
    e.dataTransfer.setData('plannerDragType', 'crew');
    e.dataTransfer.setData('crewId', crewId.toString());
    e.dataTransfer.setData('rank', crewRank);
    e.dataTransfer.setData('text/plain', crewId.toString());
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.dropEffect = 'move';
    
    // Visual feedback
    e.currentTarget.style.opacity = '0.5';
    e.currentTarget.style.cursor = 'grabbing';
    
    // Note: vesselId will be determined by the drop target (timeline row)
  };

  const handleDragEnd = (e) => {
    // Reset opacity after drag
    e.currentTarget.style.opacity = '1';
    e.currentTarget.style.cursor = 'grab';
  };

  return (
    <Card className="overflow-hidden border border-sky-100 shadow-[0_16px_36px_rgba(14,165,233,0.08)]">
      <div className="border-b border-sky-100 bg-gradient-to-r from-sky-50 to-white px-4 py-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Available Crew Pool</h3>
              <span className="text-xs text-gray-500">Drag crew members to timeline rows to assign them</span>
            </div>
          </div>
          
          {/* Search and Filter - Horizontal */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search crew..."
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2.5 text-sm shadow-sm transition-all focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
              />
            </div>
            <div className="w-full sm:w-48">
              <select
                value={selectedRank || ''}
                onChange={(e) => onRankFilterChange(e.target.value || null)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm transition-all focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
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
      </div>

        {/* Crew List - Horizontal Scrollable */}
      <div className="p-4">
        <div className="flex gap-3 overflow-x-auto pb-2" style={{ maxHeight: '148px' }}>
          {filteredCrew.length === 0 ? (
            <div className="w-full rounded-2xl border border-dashed border-sky-200 bg-sky-50/60 py-6 text-center">
              <p className="text-sm text-gray-500 mb-2">No available crew found</p>
              <p className="text-xs text-gray-400">Drag crew members here to assign them to rotations</p>
            </div>
          ) : (
            filteredCrew.map(crewMember => {
              const crewId = getCrewId(crewMember);
              const isDraggable = Boolean(crewId);
              
              return (
              <div
                key={crewId || `crew-${crewMember.fullName}-${crewMember.rank}`}
                draggable={isDraggable}
                onDragStart={(e) => handleDragStart(e, crewMember)}
                onDragEnd={handleDragEnd}
                onMouseDown={(e) => {
                  // Visual feedback on mouse down
                  if (isDraggable) {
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
                className={`select-none flex-shrink-0 rounded-2xl border border-slate-200 bg-white p-3 transition-all shadow-sm ${
                  isDraggable
                    ? 'cursor-grab active:cursor-grabbing active:opacity-50 hover:-translate-y-1 hover:border-sky-300 hover:bg-sky-50/60 hover:shadow-md'
                    : 'cursor-grab hover:border-slate-300 hover:bg-gray-50'
                }`}
                style={{ 
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none',
                  touchAction: 'none',
                  minWidth: '152px',
                  maxWidth: '190px'
                }}
                title={isDraggable ? 'Click and drag to timeline to assign' : 'Crew member cannot be dragged'}
              >
                <div className="truncate text-sm font-semibold text-slate-900">{crewMember.fullName || 'Unknown'}</div>
                <div className="text-xs font-medium text-slate-600">{getCrewRank(crewMember) || 'No rank'}</div>
                {crewMember.nationality && (
                  <div className="text-xs text-slate-400">{crewMember.nationality}</div>
                )}
                {isDraggable && (
                  <div className="mt-2 inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">Drag</div>
                )}
              </div>
            );
            })
          )}
        </div>
      </div>
    </Card>
  );
};

export default CrewPool;