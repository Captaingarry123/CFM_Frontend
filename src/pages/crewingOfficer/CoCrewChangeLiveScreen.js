import React, { useCallback, useEffect, useState } from 'react';
import { fetchCrewChanges, submitCrewChange } from '../../services/crewingPhase1Api';

const STATUS_TONE = {
  draft: 'o',
  pending_approval: 'w',
  approved: 'g',
  in_progress: 'bl',
  completed: 'g',
  cancelled: 'rd'
};

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return '—';
  }
};

/**
 * Live Crew Change Plan panel for Crewing Officer (Phase 1 wire).
 */
const CoCrewChangeLiveScreen = ({ vessels = [], onOpenCreate }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchCrewChanges({ limit: 50 });
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load crew changes');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (id) => {
    try {
      setBusyId(id);
      setError('');
      await submitCrewChange(id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Submit failed');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="co-crewchange-live">
      <div className="fg" style={{ marginBottom: 16 }}>
        <div className="sc" style={{ borderLeft: '3px solid var(--brand)' }}>
          <div className="sl">Active / Planned</div>
          <div className="sv">
            {rows.filter((r) => !['completed', 'cancelled'].includes(r.status)).length}
          </div>
          <div className="ss">Live from /api/crew-changes</div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--gold)' }}>
          <div className="sl">Pending Approval</div>
          <div className="sv" style={{ color: 'var(--gold)' }}>
            {rows.filter((r) => r.status === 'pending_approval').length}
          </div>
          <div className="ss">Awaiting Supt → Manager</div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--success)' }}>
          <div className="sl">Vessels in Scope</div>
          <div className="sv">{vessels.length || '—'}</div>
          <div className="ss">From fleet stats</div>
        </div>
      </div>

      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-right-left" style={{ marginRight: 8, color: 'var(--brand)' }} />
            Crew Change Plan
          </h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="tbtn" onClick={load} disabled={loading}>
              <i className="fa-solid fa-rotate" /> Refresh
            </button>
            <button type="button" className="tbtn tbtn-primary" onClick={onOpenCreate}>
              <i className="fa-solid fa-plus" /> New Crew Change
            </button>
          </div>
        </div>

        {error ? (
          <div style={{ padding: 12, color: 'var(--danger)', fontSize: 13 }}>{error}</div>
        ) : null}

        {loading ? (
          <div style={{ padding: 24, opacity: 0.7 }}>Loading crew changes…</div>
        ) : rows.length === 0 ? (
          <div style={{ padding: 24, opacity: 0.7 }}>
            No crew changes yet. Create a draft, then submit for Superintendent → Manager approval.
          </div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Vessel</th>
                  <th>Port</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>On</th>
                  <th>Off</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._id}>
                    <td>{row.vessel?.name || '—'}</td>
                    <td>{row.port}</td>
                    <td>{formatDate(row.plannedDate)}</td>
                    <td>{row.changeType || '—'}</td>
                    <td>{row.onSigners?.length || 0}</td>
                    <td>{row.offSigners?.length || 0}</td>
                    <td>
                      <span className={`b ${STATUS_TONE[row.status] || 'bl'}`}>
                        {String(row.status || '').replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td>
                      {row.status === 'draft' ? (
                        <button
                          type="button"
                          className="tbtn tbtn-primary"
                          disabled={busyId === row._id}
                          onClick={() => handleSubmit(row._id)}
                        >
                          {busyId === row._id ? 'Submitting…' : 'Submit'}
                        </button>
                      ) : (
                        <span style={{ opacity: 0.6, fontSize: 12 }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoCrewChangeLiveScreen;
