import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchCrewingKpis } from '../../services/crewingPhase1Api';

const TAB_STATE_KEY = 'co-portal-tab-state';
const SCREEN_ID = 's-kpi';

function getStoredTab() {
  try {
    const raw = localStorage.getItem(TAB_STATE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const idx = parsed?.[SCREEN_ID];
    return typeof idx === 'number' ? Math.min(Math.max(idx, 0), 2) : 0;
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
  if (!current) return null;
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
      value: `${current.certCompliancePct}%`,
      sub: 'Target: >95%',
      color: 'var(--success)',
    },
    {
      label: 'Task Completion Rate',
      value: `${current.taskCompletionPct}%`,
      sub: 'Target: >90%',
      color: 'var(--success)',
    },
    {
      label: 'Escalation Rate',
      value: `${current.escalationRatePct}%`,
      sub: 'Target: <10%',
      color: '#FF9800',
    },
    {
      label: 'Agent Fill Rate',
      value: `${current.agentFillRatePct}%`,
      sub: 'Target: >85%',
      color: 'var(--success)',
    },
    {
      label: 'Budget Variance',
      value: `${current.budgetVariancePct > 0 ? '+' : ''}${current.budgetVariancePct}%`,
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
      <div className="fg">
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
      <div className="fg">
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
    <div className="card">
      <div className="ch">
        <h4 style={{ margin: 0 }}>Monthly KPI Trend</h4>
      </div>
      <div className="tw">
        <table className="tbl">
          <thead>
            <tr>
              <th>Month</th>
              <th>Crew Changes</th>
              <th>Avg Time</th>
              <th>Cert Compliance</th>
              <th>Task Rate</th>
              <th>Escalation %</th>
              <th>Budget Var</th>
              <th>Overall</th>
            </tr>
          </thead>
          <tbody>
            {(trend || []).map((row) => (
              <tr key={row.month}>
                <td>{row.label}</td>
                <td>{row.crewChanges}</td>
                <td>{row.avgTimeDays}</td>
                <td>{row.certCompliance}</td>
                <td>{row.taskRate}</td>
                <td>{row.escalationRate}</td>
                <td>{row.budgetVariance}</td>
                <td>
                  <span className={`b ${toneClass(row.overallTone)}`}>{row.overall}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TargetsTab({ targets }) {
  return (
    <div className="card">
      <div className="ch">
        <h4 style={{ margin: 0 }}>KPI Targets — Set by Superintendent</h4>
      </div>
      <div className="tw">
        <table className="tbl">
          <thead>
            <tr>
              <th>KPI</th>
              <th>Description</th>
              <th>Target</th>
              <th>Weight</th>
              <th>Current</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {(targets || []).map((row) => (
              <tr key={row.id}>
                <td style={{ fontWeight: 600 }}>{row.name}</td>
                <td>{row.description}</td>
                <td>{row.target}</td>
                <td>{row.weight}</td>
                <td>{row.currentDisplay}</td>
                <td>
                  <span className={`b ${toneClass(row.status?.tone)}`}>{row.status?.label}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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

  const setTab = (index) => {
    setActiveTab(index);
    storeTab(index);
  };

  return (
    <div className="screen active" id={screenRootId}>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-chart-line" style={{ color: 'var(--brand)' }} /> KPI Dashboard
          </h3>
          <div className="ca">
            <button type="button" className="tbtn" onClick={load}>
              <i className="fa-solid fa-arrow-rotate-right" /> Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="tabs">
        <button type="button" className={`tb${activeTab === 0 ? ' active' : ''}`} onClick={() => setTab(0)}>
          Current KPIs
        </button>
        <button type="button" className={`tb${activeTab === 1 ? ' active' : ''}`} onClick={() => setTab(1)}>
          Monthly Trend
        </button>
        <button type="button" className={`tb${activeTab === 2 ? ' active' : ''}`} onClick={() => setTab(2)}>
          Targets
        </button>
      </div>

      <div className={`tp${activeTab === 0 ? ' active' : ''}`}>
        {loading ? (
          <div className="info-bar">Loading live KPIs…</div>
        ) : !data ? (
          <div className="info-bar">Live KPI data unavailable.</div>
        ) : (
          <CurrentKpisTab current={data.current} />
        )}
      </div>

      <div className={`tp${activeTab === 1 ? ' active' : ''}`}>
        {loading ? (
          <div className="info-bar">Loading monthly trend…</div>
        ) : (
          <TrendTab trend={data?.trend} />
        )}
      </div>

      <div className={`tp${activeTab === 2 ? ' active' : ''}`}>
        {loading ? (
          <div className="info-bar">Loading KPI targets…</div>
        ) : (
          <TargetsTab targets={data?.targets} />
        )}
      </div>
    </div>
  );
}
