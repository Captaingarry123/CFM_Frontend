import React from 'react';
import KpiDashboardScreen from '../../pages/crewingOfficer/KpiDashboardScreen';
import StrategicKpiTable from './StrategicKpiTable';

export default function ExecutiveKpiTargetsScreen({ screenRootId = 'kpi-targets', onKpisLoaded }) {
  return (
    <div className="screen active" id={`sc-${screenRootId}`}>
      <div className="sh">
        <div>
          <h2>KPI &amp; Targets</h2>
          <div className="sub">Strategic KPIs — live targets, performance, and quarterly review</div>
        </div>
      </div>
      <StrategicKpiTable
        rowsKey="strategic"
        title="Strategic KPIs — Live Performance"
        onKpisLoaded={onKpisLoaded}
      />
      <div style={{ marginTop: 14 }}>
        <KpiDashboardScreen screenRootId={`${screenRootId}-detail`} onKpisLoaded={onKpisLoaded} />
      </div>
    </div>
  );
}
