import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { ACTIVE_TASKS, COMPLETED_TASKS_TODAY } from '../shared/data/oilerWiperPortalData';

const activeColumns = ['Task', 'Assigned By', 'Location', 'PPE Required', 'Permit Needed', 'Working With', 'Status'];
const completedColumns = ['Task', 'Completed', 'Reported To'];

const MyTasksScreen = () => (
  <PortalCard icon="fa-solid fa-list-check" title="My Tasks Today">
    <AlertBox variant="info" icon="fa-solid fa-list-check">
      <strong>Tasks assigned to you by Engineers.</strong>
      Complete each task and report back. If you find any deficiency while working, report it immediately.
    </AlertBox>

    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Active Tasks</h4>
    <DataTable
      columns={activeColumns}
      rows={ACTIVE_TASKS}
      renderCell={(col, row) => {
        if (col === 'Task') {
          return (
            <>
              <strong>{row.title}</strong>
              <br />
              <span style={{ color: 'var(--text2)', fontSize: '12px' }}>{row.detail}</span>
            </>
          );
        }
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          'Assigned By': 'assignedBy', Location: 'location', 'PPE Required': 'ppe',
          'Permit Needed': 'permit', 'Working With': 'workingWith',
        };
        return row[keyMap[col]];
      }}
    />

    <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>Completed Today</h4>
    <DataTable
      columns={completedColumns}
      rows={COMPLETED_TASKS_TODAY}
      renderCell={(col, row) => {
        const keyMap = { Task: 'task', Completed: 'completed', 'Reported To': 'reportedTo' };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default MyTasksScreen;
