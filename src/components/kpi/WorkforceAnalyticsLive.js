import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchCrewingKpis } from '../../services/crewingPhase1Api';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import KpiPaginatedTable from './KpiPaginatedTable';
import { statusBadgeClass } from './kpiUiHelpers';
import LiveSocketBadge from '../common/LiveSocketBadge';
import KpiLoadingSkeleton from './KpiLoadingSkeleton';
import { formatPct } from '../../utils/formatters';
import './kpiDashboard.css';

const COLORS = ['var(--brand)', '#f59e0b', 'var(--gold)', '#0fc4b5', 'var(--purple)', '#1a8fe3', '#e84545', '#2ecc71'];

export default function WorkforceAnalyticsLive({ onKpisLoaded }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[WorkforceAnalyticsLive] load failed', err);
      toast.error('Failed to load workforce analytics');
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
      console.error('[WorkforceAnalyticsLive] silent refresh failed', err);
    }
  }, [onKpisLoaded]);

  useLiveSocketRefresh(silentRefresh, KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const wf = data?.workforce;

  if (loading) {
    return (
      <div className="screen active kpi-dashboard-shell">
        <KpiLoadingSkeleton variant="stats" />
      </div>
    );
  }

  if (!wf) {
    return (
      <div className="screen active">
        <div className="info-bar">
          Workforce analytics unavailable. <button type="button" className="tbtn" onClick={load}>Retry</button>
        </div>
      </div>
    );
  }

  const donutGradient = (wf.nationalityMix || []).length
    ? (() => {
        let cursor = 0;
        const stops = wf.nationalityMix.map((item, idx) => {
          const start = cursor;
          cursor += item.pct;
          return `${COLORS[idx % COLORS.length]} ${start}% ${cursor}%`;
        });
        return `conic-gradient(${stops.join(', ')})`;
      })()
    : 'conic-gradient(var(--brand) 0% 100%)';

  return (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Workforce Intelligence Center</h2>
          <div className="sub">Live workforce analysis from crew database, assignments, and certificates</div>
        </div>
        <div className="sh-actions">
          <LiveSocketBadge />
        </div>
      </div>

      <div className="kpi-row" style={{ marginTop: 0 }}>
        <div className="kpi"><div className="kl">Retention Rate</div><div className="kv" style={{ color: 'var(--success)' }}>{wf.retentionRatePct}%</div><div className="kd">Live from assignments</div></div>
        <div className="kpi"><div className="kl">Active Crew</div><div className="kv" style={{ color: 'var(--brand)' }}>{wf.activeCrew.toLocaleString()}</div><div className="kd">Managed seafarers</div></div>
        <div className="kpi"><div className="kl">Manning Compliance</div><div className="kv" style={{ color: 'var(--success)' }}>{wf.manningCompliancePct}%</div><div className="pb"><div className="pf g" style={{ width: `${wf.manningCompliancePct}%` }} /></div></div>
        <div className="kpi"><div className="kl">Open Requisitions</div><div className="kv" style={{ color: 'var(--gold)' }}>{wf.openRequisitions}</div><div className="kd">Open crew changes</div></div>
        <div className="kpi"><div className="kl">Cert Expiring (60d)</div><div className="kv" style={{ color: 'var(--danger)' }}>{wf.certExpiring60d}</div><div className="kd">{wf.certCritical30d} critical/expired</div></div>
        <div className="kpi"><div className="kl">Cost Efficiency</div><div className="kv" style={{ color: 'var(--success)' }}>{wf.costEfficiencyPct}%</div><div className="kd">Budget variance derived</div></div>
      </div>

      <div className="row">
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-chart-pie" style={{ color: 'var(--brand)', marginRight: 6 }} /> Global Nationality Mix</h3></div>
          <div className="donut-wrap">
            <div className="donut" style={{ background: donutGradient }}>
              <div className="donut-center">
                <span style={{ fontSize: 10, color: 'var(--text2)', fontWeight: 400 }}>Total Active</span>
                <br />{wf.activeCrew.toLocaleString()}
              </div>
            </div>
            <div className="donut-legend">
              {(wf.nationalityMix || []).map((item, idx) => (
                <div className="dl" key={item.nationality}>
                  <div className="dot" style={{ background: COLORS[idx % COLORS.length] }} />
                  {item.nationality || 'Unknown'} — {item.count.toLocaleString()} ({item.pct}%)
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch"><h3><i className="fa-solid fa-chart-column" style={{ color: 'var(--brand)', marginRight: 6 }} /> Attrition Reasons (Top 5)</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 10 }}>
            {(wf.attritionReasons || []).length ? (
              wf.attritionReasons.map((item) => (
                <div key={item.reason}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 6 }}>
                    <span>{item.reason}</span><span>{item.pct}%</span>
                  </div>
                  <div className="pb"><div className="pf d" style={{ width: `${item.pct}%`, background: 'var(--danger)' }} /></div>
                </div>
              ))
            ) : (
              <div style={{ color: 'var(--text2)' }}>No attrition reasons recorded yet.</div>
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="c3 card">
          <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: 6 }} /> Manning Utilization</h3></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--brand)', marginTop: 8 }}>{formatPct(wf.manningUtilizationPct)}</div>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6 }}>{wf.vesselsBelowMin} vessels below minimum manning</div>
        </div>
        <div className="c3 card">
          <div className="ch"><h3><i className="fa-solid fa-graduation-cap" style={{ color: 'var(--brand)', marginRight: 6 }} /> Training Completion</h3></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--success)', marginTop: 8 }}>{formatPct(wf.trainingCompletionPct)}</div>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6 }}>From shared training records</div>
        </div>
        <div className="c3 card">
          <div className="ch"><h3><i className="fa-solid fa-list-check" style={{ color: 'var(--brand)', marginRight: 6 }} /> Task Completion</h3></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--success)', marginTop: 8 }}>{formatPct(wf.taskCompletionPct)}</div>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6 }}>{wf.taskCompletionPct == null ? 'No tasks in window' : `${wf.activeTasks} active tasks`}</div>
        </div>
      </div>

      {(data?.strategic || []).length ? (
        <div className="card kpi-table-card" style={{ marginTop: 14 }}>
          <div className="ch"><h3>Executive KPI Alignment</h3></div>
          <div className="tw">
            <KpiPaginatedTable
              rows={data.strategic}
              rowKey="kpi"
              pageSize={8}
              emptyMessage="No executive KPI alignment data."
              columns={[
                { key: 'kpi', label: 'KPI', render: (row) => <strong>{row.kpi}</strong> },
                { key: 'target', label: 'Target' },
                { key: 'actual', label: 'Actual' },
                {
                  key: 'status',
                  label: 'Status',
                  render: (row) => (
                    <span className={statusBadgeClass(row.status)}>{row.status?.label}</span>
                  ),
                },
                { key: 'owner', label: 'Owner' },
              ]}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
