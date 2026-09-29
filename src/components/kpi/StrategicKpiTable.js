import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchCrewingKpis } from '../../services/crewingPhase1Api';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import KpiPaginatedTable from './KpiPaginatedTable';
import { statusBadgeClass } from './kpiUiHelpers';
import LiveSocketBadge from '../common/LiveSocketBadge';
import KpiLoadingSkeleton from './KpiLoadingSkeleton';
import './kpiDashboard.css';

export default function StrategicKpiTable({ rowsKey = 'strategic', title = 'Strategic KPIs', onKpisLoaded }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setRows(kpis?.[rowsKey] || []);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[StrategicKpiTable] load failed', err);
      toast.error('Failed to load live KPIs');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [rowsKey, onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  const silentRefresh = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      setRows(kpis?.[rowsKey] || []);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[StrategicKpiTable] silent refresh failed', err);
    }
  }, [rowsKey, onKpisLoaded]);

  useLiveSocketRefresh(silentRefresh, KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  if (loading) {
    return (
      <div className="kpi-dashboard-shell">
        <KpiLoadingSkeleton variant="table" />
      </div>
    );
  }

  return (
    <div className="card kpi-table-card">
      <div className="ch">
        <h3>{title}</h3>
        <div className="ca">
          <LiveSocketBadge compact />
        </div>
      </div>
      <div className="tw">
        <KpiPaginatedTable
          rows={rows}
          rowKey="kpi"
          pageSize={8}
          emptyMessage="No live KPI data available."
          columns={[
            { key: 'kpi', label: 'KPI', render: (row) => <strong>{row.kpi}</strong> },
            { key: 'target', label: 'Target' },
            { key: 'actual', label: 'Actual' },
            { key: 'variance', label: 'Variance' },
            { key: 'trend', label: 'Trend' },
            {
              key: 'status',
              label: 'Status',
              render: (row) => (
                <span className={statusBadgeClass(row.status)}>{row.status?.label || '—'}</span>
              ),
            },
            { key: 'owner', label: 'Owner' },
          ]}
        />
      </div>
    </div>
  );
}
