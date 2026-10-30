import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { DASHBOARD_KPIS, DASHBOARD_TASKS } from '../shared/data/oilerWiperPortalData';

const taskColumns = ['#', 'Task', 'Assigned By', 'Time', 'PPE', 'Status'];

const DashboardScreen = () => (
  <PortalCard icon="fa-solid fa-chart-line" title="Dashboard">
    <KpiGrid items={DASHBOARD_KPIS} />

    <div className="ch">
      <h3>
        <i className="fa-solid fa-list-check" />
        Today&apos;s Tasks — 19-Jun-2026
      </h3>
    </div>
    <div style={{ padding: '16px 22px' }}>
      <DataTable
        columns={taskColumns}
        rows={DASHBOARD_TASKS}
        renderCell={(col, row) => {
          if (col === '#') return row.id;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { Task: 'task', 'Assigned By': 'assignedBy', Time: 'time', PPE: 'ppe' };
          return row[keyMap[col]];
        }}
      />
    </div>

    <PortalCard icon="fa-solid fa-shield-halved" title="Safety Briefing" padding="16px 22px">
      <AlertBox variant="warning" icon="fa-solid fa-ear-listen">
        <strong>Hearing Protection:</strong>
        Always wear ear protection in engine room. Noise levels exceed 90 dB. Double protection (plugs + muffs) near generators.
      </AlertBox>
      <AlertBox variant="info" icon="fa-solid fa-temperature-high">
        <strong>Hot Surfaces:</strong>
        Exhaust pipes, turbocharger casings, and steam lines exceed 200°C. Maintain safe distance. Report any missing lagging.
      </AlertBox>
    </PortalCard>
  </PortalCard>
);

export default DashboardScreen;
