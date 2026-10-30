import React from 'react';
import { PortalCard, DataTable, StatusBadge } from '../../shared';
import { RECENT_TASK_REPORTS } from '../shared/data/abosPortalData';

const reportColumns = ['Date', 'Task', 'Status', 'Acknowledged'];

const TaskReportScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers || {};

  return (
    <PortalCard
      icon="fa-solid fa-clipboard-check"
      title="Task Completion Report"
      headerActions={
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenModal?.('m-task-report')}>
          <i className="fa-solid fa-plus" />
          Report Completion
        </button>
      }
      tableBody
      padding="0"
    >
      <DataTable
        columns={reportColumns}
        rows={RECENT_TASK_REPORTS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { Date: 'date', Task: 'task', Acknowledged: 'ack' };
          return row[keyMap[col]];
        }}
      />
    </PortalCard>
  );
};

export default TaskReportScreen;
