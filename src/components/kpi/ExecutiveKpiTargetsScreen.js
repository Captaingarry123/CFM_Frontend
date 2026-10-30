import React from 'react';
import KpiDashboardScreen from '../../pages/hr-crewing/crewing-officer/pages/KpiDashboardScreen';
import StrategicKpiTable from './StrategicKpiTable';

export default function ExecutiveKpiTargetsScreen({ screenRootId = 'kpi-targets', onKpisLoaded }) {
  return (
    <div className="screen active kpi-executive-stack" id={`sc-${screenRootId}`}>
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
      <KpiDashboardScreen screenRootId={`${screenRootId}-detail`} onKpisLoaded={onKpisLoaded} />
    </div>
  );
}
