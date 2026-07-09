import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { AI_ALERTS } from '../data/oilerWiperPortalData';

const alertColumns = ['Time', 'Level', 'Alert'];

const AiAlertsScreen = () => (
  <PortalCard icon="fa-solid fa-robot" title="AI Alerts">
    <AlertBox variant="info" icon="fa-solid fa-robot">
      <strong>TechDex AI:</strong>
      Safety reminders and maintenance alerts relevant to your assigned tasks.
    </AlertBox>

    <DataTable
      columns={alertColumns}
      rows={AI_ALERTS}
      renderCell={(col, row) => {
        if (col === 'Level') return <StatusBadge variant={row.level}>{row.levelLabel}</StatusBadge>;
        if (col === 'Alert') {
          return (
            <>
              <strong>{row.message}</strong> {row.detail}
            </>
          );
        }
        return row.time;
      }}
    />
  </PortalCard>
);

export default AiAlertsScreen;
