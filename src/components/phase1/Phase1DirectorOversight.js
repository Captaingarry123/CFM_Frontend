import React, { useCallback, useEffect, useState } from 'react';
import Phase1ApprovalsInbox from './Phase1ApprovalsInbox';
import Phase1CrewChangesList from './Phase1CrewChangesList';
import {
  fetchApprovals,
  fetchCrewingDashboard
} from '../../services/crewingPhase1Api';

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return '—';
  }
};

/**
 * Director / DPA oversight panel: KPIs + all pending approvals + crew changes.
 * Includes role inbox so if they are the current step they can still act.
 */
const Phase1DirectorOversight = ({
  title = 'Phase 1 Oversight',
  showInbox = true,
  showCrewChanges = true,
}) => {
  const [kpis, setKpis] = useState(null);
  const [pendingAll, setPendingAll] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [dash, approvals] = await Promise.allSettled([
        fetchCrewingDashboard(),
        fetchApprovals({ status: 'pending', limit: 50 })
      ]);
      if (dash.status === 'fulfilled') setKpis(dash.value?.data || null);
      if (approvals.status === 'fulfilled') setPendingAll(approvals.value?.data || []);
      if (dash.status === 'rejected' && approvals.status === 'rejected') {
        setError('Failed to load Phase 1 oversight data');
      }
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Load failed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="phase1-director-oversight">
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-layer-group" style={{ marginRight: 8, color: 'var(--brand)' }} />
            {title}
          </h3>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            <i className="fa-solid fa-rotate" /> Refresh
          </button>
        </div>
        {error ? (
          <div style={{ padding: 12, color: 'var(--danger, #e84545)', fontSize: 13 }}>{error}</div>
        ) : null}
        <div className="fg" style={{ padding: 12 }}>
          <div className="sc" style={{ borderLeft: '3px solid var(--brand)' }}>
            <div className="sl">Active Vessels</div>
            <div className="sv">{kpis?.activeVessels ?? '—'}</div>
          </div>
          <div className="sc" style={{ borderLeft: '3px solid var(--success, #2ecc71)' }}>
            <div className="sl">Total Crew</div>
            <div className="sv">{kpis?.totalCrew ?? '—'}</div>
          </div>
          <div className="sc" style={{ borderLeft: '3px solid var(--gold, #f39c12)' }}>
            <div className="sl">Active Crew Changes</div>
            <div className="sv">{kpis?.activeCrewChanges ?? '—'}</div>
          </div>
          <div className="sc" style={{ borderLeft: '3px solid var(--danger, #e84545)' }}>
            <div className="sl">Pending Approvals</div>
            <div className="sv">{kpis?.pendingApprovals ?? pendingAll.length}</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="ch">
          <h3 style={{ margin: 0 }}>All Pending Approvals (Fleet)</h3>
        </div>
        {loading ? (
          <div style={{ padding: 16, opacity: 0.7 }}>Loading…</div>
        ) : pendingAll.length === 0 ? (
          <div style={{ padding: 16, opacity: 0.7 }}>No pending approvals across the fleet.</div>
        ) : (
          <div className="tbl-wrap tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Vessel</th>
                  <th>Waiting On</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {pendingAll.map((row) => {
                  const step = (row.steps || []).find((s) => s.status === 'pending');
                  return (
                    <tr key={row._id}>
                      <td>{row.title}</td>
                      <td>{String(row.entityType || '').replace(/_/g, ' ')}</td>
                      <td>{row.vessel?.name || '—'}</td>
                      <td>{step?.approverRole?.replace(/_/g, ' ') || '—'}</td>
                      <td>{formatDate(row.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showInbox ? (
        <div style={{ marginBottom: 16 }}>
          <Phase1ApprovalsInbox
            title="Your Approval Inbox"
            subtitle="Only items where you are the current step. Crew-change chain is Supt → Manager."
          />
        </div>
      ) : null}

      {showCrewChanges ? (
        <Phase1CrewChangesList title="Crew Changes — Oversight" mode="office" />
      ) : null}
    </div>
  );
};

export default Phase1DirectorOversight;
