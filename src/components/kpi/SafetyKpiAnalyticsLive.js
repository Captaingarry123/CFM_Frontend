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

export default function SafetyKpiAnalyticsLive({ onKpisLoaded }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[SafetyKpiAnalyticsLive] load failed', err);
      toast.error('Failed to load safety KPI analytics');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  const silentRefresh = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[SafetyKpiAnalyticsLive] silent refresh failed', err);
    }
  }, [onKpisLoaded]);

  useLiveSocketRefresh(silentRefresh, KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const safety = data?.safety;

  if (loading) {
    return (
      <div className="screen active kpi-dashboard-shell">
        <KpiLoadingSkeleton variant="stats" />
      </div>
    );
  }

  if (!safety) {
    return (
      <div className="screen active">
        <div className="info-bar">
          Safety KPI data unavailable. <button type="button" className="tbtn" onClick={load}>Retry</button>
        </div>
      </div>
    );
  }

  const maxIncidents = Math.max(...(safety.incidentTrend || []).map((m) => m.count), 1);

  return (
    <div className="screen active kpi-dashboard-shell">
      <div className="sh">
        <div>
          <h2>Safety KPI &amp; Analytics</h2>
          <div className="sub">Leading &amp; lagging indicators from live tasks, training, and compliance data</div>
        </div>
        <div className="sh-actions">
          <LiveSocketBadge />
        </div>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">Fleet Safety Score</div><div className="kv" style={{ color: 'var(--brand)' }}>{safety.fleetSafetyScore}%</div><div className="pb"><div className="pf brand" style={{ width: `${safety.fleetSafetyScore}%` }} /></div></div>
        <div className="kpi"><div className="kl">Open Safety Tasks</div><div className="kv" style={{ color: 'var(--danger)' }}>{safety.openIncidents}</div><div className="kd">Safety-tagged active tasks</div></div>
        <div className="kpi"><div className="kl">Escalations (MTD)</div><div className="kv" style={{ color: 'var(--gold)' }}>{safety.openEscalations}</div><div className="kd">From notification stream</div></div>
        <div className="kpi"><div className="kl">Drill Completion</div><div className="kv" style={{ color: 'var(--success)' }}>{safety.drillCompletionPct}%</div><div className="kd">Training records</div></div>
      </div>

      <div className="row">
        <div className="c2 card kpi-table-card">
          <div className="ch"><h3>Leading Indicators</h3></div>
          <div className="tw">
            <KpiPaginatedTable
              rows={safety.leading || []}
              rowKey="kpi"
              emptyMessage="No leading indicators."
              columns={[
                { key: 'kpi', label: 'KPI' },
                { key: 'target', label: 'Target' },
                { key: 'actual', label: 'Actual' },
                {
                  key: 'trend',
                  label: 'Trend',
                  render: (row) => <span className={statusBadgeClass(row.status)}>{row.trend}</span>,
                },
              ]}
            />
          </div>
        </div>
        <div className="c2 card kpi-table-card">
          <div className="ch"><h3>Lagging Indicators</h3></div>
          <div className="tw">
            <KpiPaginatedTable
              rows={safety.lagging || []}
              rowKey="kpi"
              emptyMessage="No lagging indicators."
              columns={[
                { key: 'kpi', label: 'KPI' },
                { key: 'target', label: 'Target' },
                { key: 'actual', label: 'Actual' },
                {
                  key: 'trend',
                  label: 'Trend',
                  render: (row) => <span className={statusBadgeClass(row.status)}>{row.trend}</span>,
                },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="card" style={{ flex: 1 }}>
          <div className="ch"><h3>Safety Task Trend (12 Months)</h3></div>
          <div className="chart-bars">
            {(safety.incidentTrend || []).map((row) => (
              <div className="bar-col" key={row.month}>
                <div className="bar-val">{row.count}</div>
                <div
                  className="bar"
                  style={{
                    height: `${Math.max((row.count / maxIncidents) * 100, 8)}%`,
                    background: row.count >= 5 ? 'var(--danger)' : row.count >= 3 ? 'var(--gold)' : 'var(--brand)',
                  }}
                />
                <div className="bar-lbl">{row.label.split(' ')[0]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
