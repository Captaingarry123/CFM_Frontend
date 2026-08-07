import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  completeCrewChange,
  fetchCrewChanges,
  submitCrewChange
} from '../../services/crewingPhase1Api';

const STATUS_CLASS = {
  draft: 'b-gold',
  pending_approval: 'b-gold',
  approved: 'b-green',
  in_progress: 'b-blue',
  completed: 'b-green',
  cancelled: 'b-red'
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
 * Shared Phase-1 crew changes list.
 * mode: 'office' | 'master'
 */
const Phase1CrewChangesList = ({
  title = 'Crew Changes (Live)',
  mode = 'office',
  statusFilter = '',
  onCountChange,
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = { limit: 100 };
      if (statusFilter) params.status = statusFilter;
      const res = await fetchCrewChanges(params);
      const list = res?.data || [];
      setRows(list);
      onCountChange?.(list.length);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load crew changes');
      setRows([]);
      onCountChange?.(0);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, onCountChange]);

  useEffect(() => {
    load();
  }, [load]);

  const visible = useMemo(() => {
    if (mode !== 'master') return rows;
    return rows.filter((r) =>
      ['pending_approval', 'approved', 'in_progress', 'completed'].includes(r.status)
    );
  }, [rows, mode]);

  const runAction = async (row, action) => {
    try {
      setBusyId(row._id);
      setError('');
      if (action === 'submit') await submitCrewChange(row._id);
      if (action === 'complete') await completeCrewChange(row._id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Action failed');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="phase1-crewchanges-list">
      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-right-left" style={{ marginRight: 8, color: 'var(--brand)' }} />
            {title}
          </h3>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            <i className="fa-solid fa-rotate" /> Refresh
          </button>
        </div>

        {error ? (
          <div style={{ padding: 12, color: 'var(--danger, #e84545)', fontSize: 13 }}>{error}</div>
        ) : null}

        {loading ? (
          <div style={{ padding: 24, opacity: 0.7 }}>Loading…</div>
        ) : visible.length === 0 ? (
          <div style={{ padding: 24, opacity: 0.7 }}>No crew changes to show.</div>
        ) : (
          <div className="tbl-wrap tw">
            <table className="tbl" style={{ width: '100%' }}>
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
                {visible.map((row) => (
                  <tr key={row._id}>
                    <td>{row.vessel?.name || '—'}</td>
                    <td>{row.port}</td>
                    <td>{formatDate(row.plannedDate)}</td>
                    <td>{row.changeType || '—'}</td>
                    <td>{row.onSigners?.length || 0}</td>
                    <td>{row.offSigners?.length || 0}</td>
                    <td>
                      <span className={`b ${STATUS_CLASS[row.status] || 'b-blue'}`}>
                        {String(row.status || '').replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {mode === 'office' && row.status === 'draft' ? (
                        <button
                          type="button"
                          className="tbtn tbtn-primary"
                          disabled={busyId === row._id}
                          onClick={() => runAction(row, 'submit')}
                        >
                          Submit
                        </button>
                      ) : null}
                      {mode === 'master' && ['approved', 'in_progress'].includes(row.status) ? (
                        <button
                          type="button"
                          className="tbtn tbtn-primary green"
                          disabled={busyId === row._id}
                          onClick={() => runAction(row, 'complete')}
                        >
                          {busyId === row._id ? '…' : 'Complete'}
                        </button>
                      ) : null}
                      {!(
                        (mode === 'office' && row.status === 'draft') ||
                        (mode === 'master' && ['approved', 'in_progress'].includes(row.status))
                      ) ? (
                        <span style={{ opacity: 0.55, fontSize: 12 }}>—</span>
                      ) : null}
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

export default Phase1CrewChangesList;
