import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { DASHBOARD_KPIS, DASHBOARD_MEAL_SCHEDULE } from '../shared/data/cookStewardPortalData';

const DashboardScreen = () => (
  <PortalCard icon="fa-solid fa-chart-line" title="Dashboard">
    <KpiGrid items={DASHBOARD_KPIS} />
    <div className="ch">
      <h3><i className="fa-solid fa-clock" /> Today&apos;s Meal Schedule — 19-Jun-2026</h3>
    </div>
    <div style={{ padding: '16px 22px' }}>
      <DataTable
        columns={['Meal', 'Time', 'Menu', 'Special Diets', 'Status']}
        rows={DASHBOARD_MEAL_SCHEDULE}
        renderCell={(col, row) => {
          if (col === 'Meal') return <strong>{row.meal}</strong>;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { Time: 'time', Menu: 'menu', 'Special Diets': 'specialDiets' };
          return row[keyMap[col]];
        }}
      />
    </div>
    <AlertBox variant="warning" icon="fa-solid fa-exclamation-triangle">
      <strong>Provision Alert:</strong>
      Fresh vegetables and eggs running low. Shanghai provisioning scheduled 21-Jun — submit order to Master by 20-Jun 1200.
    </AlertBox>
  </PortalCard>
);

export default DashboardScreen;
