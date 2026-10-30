import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { DASHBOARD_KPIS, DASHBOARD_TASKS } from '../shared/data/bosunPortalData';

const columns = ['Priority', 'Task', 'Location', 'Crew', 'Status', 'Action'];

const DashboardScreen = () => (
  <PortalCard icon="fa-solid fa-chart-line" title="Dashboard">
    <KpiGrid items={DASHBOARD_KPIS} />
    <DataTable
      columns={columns}
      rows={DASHBOARD_TASKS}
      renderCell={(col, row) => {
        if (col === 'Priority') return <StatusBadge variant={row.priority || 'warning'}>{row.priorityLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">Go</button>;
        const keyMap = { Task: 'task', Location: 'location', Crew: 'crew' };
        return row[keyMap[col]];
      }}
    />
    <div style={{ marginTop: '16px' }}>
      <AlertBox variant="info" icon="fa-solid fa-cloud-sun">
        <strong>Weather:</strong>
        Wind NE 15 kt (BF 4), Sea moderate, Swell 1.5m NE. All deck work permitted. Monitor for BF 5+ before working aloft.
      </AlertBox>
    </div>
  </PortalCard>
);

export default DashboardScreen;
