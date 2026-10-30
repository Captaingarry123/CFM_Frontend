import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CREW_LOCATIONS, CREW_MEMBERS, CREW_ROSTER, TIME_SLOTS } from '../shared/data/bosunPortalData';

const rosterColumns = ['Name', 'Rank', "Today's Assignment", 'Status', 'PPE', 'Action'];

const CrewAssignScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers || {};

  return (
    <PortalCard
      icon="fa-solid fa-users"
      title="AB/OS Work Assignment"
      headerActions={
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenModal?.('m-assign-task')}>
          <i className="fa-solid fa-user-plus" />
          Assign Task
        </button>
      }
    >
      <AlertBox variant="info">
        <strong>Deck Crew Roster:</strong>
        Assign daily tasks, track availability, and manage PPE requirements.
      </AlertBox>
      <DataTable
        columns={rosterColumns}
        rows={CREW_ROSTER}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') {
            return (
              <button type="button" className="btn btn-sm btn-outline" disabled={row.disabled}>
                Edit
              </button>
            );
          }
          const keyMap = {
            Name: 'name', Rank: 'rank', "Today's Assignment": 'todaysAssignment', PPE: 'ppe',
          };
          return row[keyMap[col]];
        }}
      />
    </PortalCard>
  );
};

export default CrewAssignScreen;
