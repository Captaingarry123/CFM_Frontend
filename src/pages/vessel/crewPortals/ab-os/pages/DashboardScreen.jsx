import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { ABOS_USER, DASHBOARD_KPIS, TODAY_TASKS } from '../shared/data/abosPortalData';

const taskColumns = ['Time', 'Task', 'Location', 'With', 'PPE', 'Status'];

const DashboardScreen = () => (
  <PortalCard icon="fa-solid fa-chart-line" title="Dashboard">
    <AlertBox variant="info" icon="fa-solid fa-hard-hat">
      <strong>Good morning, {ABOS_USER.displayName}.</strong>
      You have <strong>3 tasks</strong> assigned today by Bosun Kim. Check your task list and report completion after each job.
    </AlertBox>

    <KpiGrid items={DASHBOARD_KPIS} />

    <PortalCard icon="fa-solid fa-list-check" title="Today's Tasks" tableBody padding="0">
      <DataTable
        columns={taskColumns}
        rows={TODAY_TASKS}
        renderCell={(col, row) => {
          if (col === 'Status') {
            return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          }
          const keyMap = { Time: 'time', Task: 'task', Location: 'location', With: 'with', PPE: 'ppe' };
          return row[keyMap[col]];
        }}
      />
    </PortalCard>

    <PortalCard icon="fa-solid fa-shield-halved" title="Today's Safety Briefing" padding="16px 22px">
      <AlertBox variant="warning" icon="fa-solid fa-exclamation-triangle">
        <strong>Toolbox Talk — 0800:</strong>
        Working Aloft Safety. Always use safety harness and lifeline. Buddy system mandatory. Stop work if wind exceeds BF 5.
      </AlertBox>
      <AlertBox variant="info" icon="fa-solid fa-cloud-sun">
        <strong>Weather:</strong>
        Wind NE 15 kt (BF 4), Sea moderate. All deck work permitted. Shanghai arrival ETA 21-Jun-2026.
      </AlertBox>
    </PortalCard>
  </PortalCard>
);

export default DashboardScreen;
