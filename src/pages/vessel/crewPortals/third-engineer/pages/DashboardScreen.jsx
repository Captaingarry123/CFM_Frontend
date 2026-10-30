import React from 'react';
import { PortalCard, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { DASH_KPIS, DASH_PENDING_ACTIONS, DASH_MACHINERY_STATUS } from '../shared/data/thirdEngineerPortalData';

const DashboardScreen = () => (
  <PortalCard icon="fa-solid fa-gear" title="Dashboard">
    <KpiGrid items={DASH_KPIS} />
    <div className="card">
      <div className="ch">
        <h3><i className="fa-solid fa-exclamation-triangle" /> Pending Actions</h3>
      </div>
      <DataTable
        columns={['Priority', 'Task', 'Equipment', 'Due', 'Action']}
        rows={DASH_PENDING_ACTIONS}
        renderCell={(col, row) => {
          if (col === 'Priority') return <StatusBadge variant={row.priority}>{row.priorityLabel}</StatusBadge>;
          if (col === 'Action') return <button type="button" className={`btn btn-sm btn-${row.actionBtn}`}>Go</button>;
          const keyMap = { Task: 'task', Equipment: 'equipment', Due: 'due' };
          return row[keyMap[col]];
        }}
      />
    </div>
    <div className="card">
      <div className="ch">
        <h3><i className="fa-solid fa-bolt" /> Machinery Status</h3>
      </div>
      <DataTable
        columns={['Equipment', 'Status', 'Running Hours', 'Load/Output', 'Next PMS']}
        rows={DASH_MACHINERY_STATUS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Next PMS' && row.nextPmsBold) return <strong>{row.nextPms}</strong>;
          const keyMap = { Equipment: 'equipment', 'Running Hours': 'runningHours', 'Load/Output': 'loadOutput', 'Next PMS': 'nextPms' };
          return row[keyMap[col]];
        }}
      />
    </div>
  </PortalCard>
);

export default DashboardScreen;
