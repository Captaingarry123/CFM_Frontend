import React, { useCallback, useEffect, useState } from 'react';
import { actOnApproval, fetchApprovalsInbox } from '../../services/crewingPhase1Api';

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return '—';
  }
};

/**
 * Shared Phase-1 Approvals Inbox — used by Crewing Superintendent & Manager.
 */
const Phase1ApprovalsInbox = ({
  title = 'Pending Approvals (Live)',
  subtitle = 'Items waiting on your role right now. Step order is enforced by the API.',
  onCountChange,
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [commentById, setCommentById] = useState({});

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchApprovalsInbox();
      const list = res?.data || [];
      setRows(list);
      onCountChange?.(list.length);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load approvals');
      setRows([]);
      onCountChange?.(0);
    } finally {
      setLoading(false);
    }
  }, [onCountChange]);

  useEffect(() => {
    load();
  }, [load]);

  const handleAct = async (id, action) => {
    try {
      setBusyId(id);
      setError('');
      await actOnApproval(id, action, commentById[id] || '');
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || `${action} failed`);
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="phase1-approvals-inbox">
      <div className="fg" style={{ marginBottom: 16 }}>
        <div className="sc" style={{ borderLeft: '3px solid var(--gold, #f39c12)' }}>
          <div className="sl">Waiting on You</div>
          <div className="sv" style={{ color: 'var(--gold, #f39c12)' }}>
            {rows.length}
          </div>
          <div className="ss">Live /api/approvals/inbox</div>
        </div>
      </div>

      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-clipboard-check" style={{ marginRight: 8, color: 'var(--brand)' }} />
              {title}
            </h3>
            <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>{subtitle}</div>
          </div>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            <i className="fa-solid fa-rotate" /> Refresh
          </button>
        </div>

        {error ? (
          <div style={{ padding: 12, color: 'var(--danger, #e84545)', fontSize: 13 }}>{error}</div>
        ) : null}

        {loading ? (
          <div style={{ padding: 24, opacity: 0.7 }}>Loading approvals…</div>
        ) : rows.length === 0 ? (
          <div style={{ padding: 24, opacity: 0.7 }}>
            No approvals waiting on your role. When a Crewing Officer submits a crew change, step-1
            appears for Superintendent, then step-2 for Manager.
          </div>
        ) : (
          <div className="tbl-wrap tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Vessel</th>
                  <th>Current Step</th>
                  <th>Created</th>
                  <th>Comment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const step = (row.steps || []).find((s) => s.status === 'pending');
                  return (
                    <tr key={row._id}>
                      <td>{row.title}</td>
                      <td>
                        <span className="b b-teal">{String(row.entityType || '').replace(/_/g, ' ')}</span>
                      </td>
                      <td>{row.vessel?.name || '—'}</td>
                      <td>{step?.approverRole?.replace(/_/g, ' ') || '—'}</td>
                      <td>{formatDate(row.createdAt)}</td>
                      <td>
                        <input
                          type="text"
                          placeholder="Optional comment"
                          value={commentById[row._id] || ''}
                          onChange={(e) =>
                            setCommentById((prev) => ({ ...prev, [row._id]: e.target.value }))
                          }
                          style={{ minWidth: 140, fontSize: 12 }}
                        />
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <button
                          type="button"
                          className="tbtn tbtn-primary green"
                          disabled={busyId === row._id}
                          onClick={() => handleAct(row._id, 'approved')}
                        >
                          {busyId === row._id ? '…' : 'Approve'}
                        </button>{' '}
                        <button
                          type="button"
                          className="tbtn danger"
                          disabled={busyId === row._id}
                          onClick={() => handleAct(row._id, 'rejected')}
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Phase1ApprovalsInbox;
