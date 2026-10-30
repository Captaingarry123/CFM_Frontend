import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { MY_TASKS, COMPLETED_TASKS } from '../shared/data/abosPortalData';

const myTaskColumns = ['#', 'Time', 'Task Description', 'Location', 'Working With', 'PPE Required', 'Related Permit', 'Status'];
const completedColumns = ['Time', 'Task', 'Location', 'Status'];

const MyTasksScreen = () => (
  <PortalCard icon="fa-solid fa-list-check" title="My Tasks Today">
    <AlertBox variant="info" icon="fa-solid fa-list-check">
      <strong>Tasks assigned by Bosun Kim, Dong-hyun.</strong>
      View your assignments. When done, go to <strong>Task Completion Report</strong> to report.
    </AlertBox>

    <DataTable
      columns={myTaskColumns}
      rows={MY_TASKS}
      renderCell={(col, row) => {
        if (col === '#') return row.id;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          Time: 'time',
          'Task Description': 'task',
          Location: 'location',
          'Working With': 'with',
          'PPE Required': 'ppe',
          'Related Permit': 'permit',
        };
        return row[keyMap[col]];
      }}
    />

    <div style={{ marginTop: '16px' }}>
      <AlertBox variant="success" icon="fa-solid fa-check-circle">
        <strong>Completed Earlier:</strong>
      </AlertBox>
      <DataTable
        columns={completedColumns}
        rows={COMPLETED_TASKS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant="good">Done ✓</StatusBadge>;
          return row[col.toLowerCase()];
        }}
      />
    </div>
  </PortalCard>
);

export default MyTasksScreen;
