import React, { useCallback, useEffect, useState } from 'react';
import { fetchPhase1Manning } from '../../services/crewingPhase1Api';

/** Live vessel manning snapshot */
const Phase1ManningPanel = ({
  title = 'Vessel Manning Status (Live)',
  subtitle = 'Onboard headcount vs optional manning scale.',
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchPhase1Manning();
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load manning');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="phase1-manning card">
      <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-ship" style={{ marginRight: 8, color: 'var(--brand)' }} />
            {title}
          </h3>
          {subtitle ? (
            <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text2)' }}>{subtitle}</p>
          ) : null}
        </div>
        <button type="button" className="tbtn" onClick={load} disabled={loading}>
          Refresh
        </button>
      </div>
      {error ? <div className="info-bar">{error}</div> : null}
      {loading ? (
        <p style={{ fontSize: 13, color: 'var(--text2)' }}>Loading…</p>
      ) : rows.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--text2)' }}>No vessels found.</p>
      ) : (
        <div className="tw">
          <table className="tbl" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Vessel</th>
                <th>IMO</th>
                <th>Type</th>
                <th>Status</th>
                <th>On Board</th>
                <th>Required</th>
                <th>Gap</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.vesselId}>
                  <td>
                    <strong>{r.name}</strong>
                  </td>
                  <td>{r.imo || '—'}</td>
                  <td>{r.vesselType || '—'}</td>
                  <td>{r.status || '—'}</td>
                  <td>{r.onboard}</td>
                  <td>{r.required != null ? r.required : '—'}</td>
                  <td>
                    {r.gap == null ? (
                      '—'
                    ) : (
                      <span className={`b ${r.gap > 0 ? 'b-red' : r.gap < 0 ? 'b-gold' : 'b-green'}`}>
                        {r.gap > 0 ? `+${r.gap} short` : r.gap < 0 ? `${Math.abs(r.gap)} over` : 'OK'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Phase1ManningPanel;
