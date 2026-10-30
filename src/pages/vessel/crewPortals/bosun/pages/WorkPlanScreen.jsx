import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CREW_LOCATIONS, CREW_MEMBERS, TIME_SLOTS, WORK_PLAN_SCHEDULE } from '../shared/data/bosunPortalData';

const scheduleColumns = ['Time', 'Task', 'Location', 'Crew Assigned', 'Equipment', 'Status'];

const WorkPlanScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers || {};

  return (
    <PortalCard
      icon="fa-solid fa-clipboard-list"
      title="Daily Work Plan"
      headerActions={
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenModal?.('m-add-task')}>
          <i className="fa-solid fa-plus" />
          Add Task
        </button>
      }
    >
      <AlertBox variant="info">
        <strong>Day Work Hours:</strong>
        0600-1800. Plan tasks for deck crew considering weather, port proximity, and ongoing PMS jobs.
      </AlertBox>
      <DataTable
        columns={scheduleColumns}
        rows={WORK_PLAN_SCHEDULE}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = {
            Time: 'time', Task: 'task', Location: 'location',
            'Crew Assigned': 'crewAssigned', Equipment: 'equipment',
          };
          return row[keyMap[col]];
        }}
      />
    </PortalCard>
  );
};

export default WorkPlanScreen;
