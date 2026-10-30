import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { AI_ALERTS, AI_ALERT_KPIS } from '../shared/data/bosunPortalData';

const AiAlertsScreen = () => (
  <PortalCard icon="fa-solid fa-robot" title="AI Alerts">
    <AlertBox variant="info" icon="fa-solid fa-robot">
      <strong>TechDex AI:</strong>
      Monitoring deck equipment, maintenance schedules, and safety compliance.
    </AlertBox>
    <KpiGrid items={AI_ALERT_KPIS} />
    <DataTable
      columns={['Time', 'Level', 'Area', 'Alert', 'Action']}
      rows={AI_ALERTS}
      renderCell={(col, row) => {
        if (col === 'Level') return <StatusBadge variant={row.level}>{row.levelLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">Acknowledge</button>;
        const keyMap = { Time: 'time', Area: 'area', Alert: 'alert' };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default AiAlertsScreen;
