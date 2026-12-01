import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import KpiPaginatedTable from '../../../../components/kpi/KpiPaginatedTable';
import KpiLoadingSkeleton from '../../../../components/kpi/KpiLoadingSkeleton';
import { fetchCrewingKpis } from '../../../../services/crewingPhase1Api';
import useLiveSocketRefresh from '../../../../hooks/useLiveSocketRefresh';
import { KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../../../services/socket';
import LiveSocketBadge from '../../../../components/common/LiveSocketBadge';
import { formatPct } from '../../../../utils/formatters';
import '../../../../components/kpi/kpiDashboard.css';

const TAB_STATE_KEY = 'co-portal-tab-state';
const SCREEN_ID = 's-kpi';

const TABS = [
  { id: 'current', label: 'Current KPIs', skeleton: 'stats' },
  { id: 'trend', label: 'Monthly Trend', skeleton: 'table' },
  { id: 'targets', label: 'Targets', skeleton: 'table' },
];

function getStoredTab() {
  try {
    const raw = localStorage.getItem(TAB_STATE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const idx = parsed?.[SCREEN_ID];
    return typeof idx === 'number' ? Math.min(Math.max(idx, 0), TABS.length - 1) : 0;
  } catch {
    return 0;
  }
}

function storeTab(index) {
  try {
    const raw = localStorage.getItem(TAB_STATE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[SCREEN_ID] = index;
    localStorage.setItem(TAB_STATE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
}

function toneClass(tone) {
  if (tone === 'rd') return 'danger';
  if (tone === 'yl') return 'gold';
  if (tone === 'gn') return 'green';
  return 'gray';
}

function CurrentKpisTab({ current }) {
  if (!current) {
    return (
      <div className="kpi-empty-state">
        <i className="fa-solid fa-chart-simple" aria-hidden />
        <div>No current KPI metrics yet.</div>
      </div>
    );
  }

  const cards = [
    {
      label: 'Crew Changes Completed',
      value: current.crewChangesCompleted,
      sub: `Target: ${current.crewChangesTarget}`,
      color: 'var(--brand)',
    },
    {
      label: 'Avg Crew Change Time',
      value: current.avgCrewChangeTimeDays != null ? `${current.avgCrewChangeTimeDays} days` : '—',
      sub: 'Target: <5 days',
      color: 'var(--success)',
    },
    {
      label: 'Certificate Compliance',
      value: formatPct(current.certCompliancePct),
      sub: 'Target: >95%',
      color: 'var(--success)',
    },
    {
      label: 'Task Completion Rate',
      value: formatPct(current.taskCompletionPct),
      sub: current.taskCompletionPct == null ? 'No tasks in window · Target: >90%' : 'Target: >90%',
      color: 'var(--success)',
    },
    {
      label: 'Escalation Rate',
      value: formatPct(current.escalationRatePct),
      sub: 'Target: <10%',
      color: '#FF9800',
    },
    {
      label: 'Agent Fill Rate',
      value: formatPct(current.agentFillRatePct),
      sub: 'Target: >85%',
      color: 'var(--success)',
    },
    {
      label: 'Budget Variance',
      value: formatPct(current.budgetVariancePct, '—', true),
      sub: 'Under budget is positive',
      color: 'var(--success)',
    },
    {
      label: 'Crew Satisfaction',
      value: current.crewSatisfaction != null ? `${current.crewSatisfaction}/5` : '—',
      sub: 'Target: >4.0',
      color: 'var(--success)',
    },
  ];

  return (
    <>
      <div className="kpi-stat-grid">
        {cards.slice(0, 4).map((card) => (
          <div className="sc" key={card.label}>
            <div className="sl">{card.label}</div>
            <div className="sv" style={{ color: card.color }}>
              {card.value}
            </div>
            <small>{card.sub}</small>
          </div>
        ))}
      </div>
      <div className="kpi-stat-grid">
        {cards.slice(4).map((card) => (
          <div className="sc" key={card.label}>
            <div className="sl">{card.label}</div>
            <div className="sv" style={{ color: card.color }}>
              {card.value}
            </div>
            <small>{card.sub}</small>
          </div>
        ))}
      </div>
    </>
  );
}

function TrendTab({ trend }) {
  return (
    <div className="card kpi-table-card">
      <div className="ch">
        <h4 style={{ margin: 0 }}>Monthly KPI Trend</h4>
      </div>
      <div className="tw">
        <KpiPaginatedTable
          rows={trend || []}
          rowKey="month"
          pageSize={6}
          emptyMessage="No monthly trend data yet."
          columns={[
            { key: 'label', label: 'Month' },
            { key: 'crewChanges', label: 'Crew Changes' },
            { key: 'avgTimeDays', label: 'Avg Time' },
            { key: 'certCompliance', label: 'Cert Compliance' },
            { key: 'taskRate', label: 'Task Rate', render: (row) => row.taskRate ?? '—' },
            { key: 'escalationRate', label: 'Escalation %' },
            { key: 'budgetVariance', label: 'Budget Var' },
            {
              key: 'overall',
              label: 'Overall',
              render: (row) => (
                <span className={`b ${toneClass(row.overallTone)}`}>{row.overall}</span>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}

function TargetsTab({ targets }) {
  return (
    <div className="card kpi-table-card">
      <div className="ch">
        <h4 style={{ margin: 0 }}>KPI Targets — Set by Superintendent</h4>
      </div>
      <div className="tw">
        <KpiPaginatedTable
          rows={targets || []}
          rowKey="id"
          pageSize={8}
          emptyMessage="No KPI targets configured."
          columns={[
            { key: 'name', label: 'KPI', render: (row) => <strong>{row.name}</strong> },
            { key: 'description', label: 'Description' },
            { key: 'target', label: 'Target' },
            { key: 'weight', label: 'Weight' },
            { key: 'currentDisplay', label: 'Current' },
            {
              key: 'status',
              label: 'Status',
              render: (row) => (
                <span className={`b ${toneClass(row.status?.tone)}`}>{row.status?.label}</span>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}

function KpiTabPanel({ activeTab, loading, data, onRetry }) {
  const tab = TABS[activeTab];

  if (loading) {
    return (
      <div className="kpi-tab-panel" key={`loading-${tab.id}`}>
        <KpiLoadingSkeleton variant={tab.skeleton} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="kpi-tab-panel kpi-empty-state" key="empty">
        <i className="fa-solid fa-triangle-exclamation" aria-hidden />
        <div>Live KPI data unavailable.</div>
        <button type="button" className="tbtn pri" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="kpi-tab-panel" key={tab.id}>
      {activeTab === 0 && <CurrentKpisTab current={data.current} />}
      {activeTab === 1 && <TrendTab trend={data.trend} />}
      {activeTab === 2 && <TargetsTab targets={data.targets} />}
    </div>
  );
}

export default function KpiDashboardScreen({ screenRootId = SCREEN_ID, onKpisLoaded }) {
  const [activeTab, setActiveTab] = useState(getStoredTab);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[KpiDashboardScreen] load failed', err);
      toast.error('Failed to load live KPIs');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  const syncLiveFromSocket = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      setLoading(false);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[KpiDashboardScreen] live sync failed', err);
    }
  }, [onKpisLoaded]);

  useLiveSocketRefresh(syncLiveFromSocket, KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const setTab = useCallback((index) => {
    setActiveTab(index);
    storeTab(index);
  }, []);

  const tabButtons = useMemo(
    () => TABS.map((tab, index) => (
      <button
        key={tab.id}
        type="button"
        className={`tb${activeTab === index ? ' active' : ''}`}
        onClick={() => setTab(index)}
        aria-selected={activeTab === index}
        role="tab"
      >
        {tab.label}
      </button>
    )),
    [activeTab, setTab]
  );

  return (
    <div className="screen active kpi-dashboard-shell" id={screenRootId}>
      <div className="card kpi-dashboard-header">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-chart-line" style={{ color: 'var(--brand)' }} /> KPI Dashboard
          </h3>
          <div className="ca">
            <LiveSocketBadge compact />
          </div>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label="KPI dashboard sections">
        {tabButtons}
      </div>

      <KpiTabPanel
        activeTab={activeTab}
        loading={loading}
        data={data}
        onRetry={load}
      />
    </div>
  );
}
