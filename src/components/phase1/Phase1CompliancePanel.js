import React, { useCallback, useEffect, useState } from 'react';
import { fetchCompliance } from '../../services/crewingPhase1Api';

const Phase1CompliancePanel = ({
  title = 'Compliance Status (Live)',
  subtitle = 'Rollup from Certificate collection — STCW / medical / flag / etc.',
}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchCompliance();
      setData(res?.data || null);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="phase1-compliance">
      <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-clipboard-check" style={{ marginRight: 8, color: 'var(--brand)' }} />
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
      ) : !data ? (
        <p style={{ fontSize: 13, color: 'var(--text2)' }}>No compliance data.</p>
      ) : (
        <>
          <div className="row" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
            <div className="sc" style={{ flex: 1, minWidth: 110 }}>
              <div className="sl">Score</div>
              <div className="sv">{data.score}%</div>
            </div>
            <div className="sc" style={{ flex: 1, minWidth: 110 }}>
              <div className="sl">Certificates</div>
              <div className="sv">{data.total}</div>
            </div>
            <div className="sc" style={{ flex: 1, minWidth: 110 }}>
              <div className="sl">Expired</div>
              <div className="sv" style={{ color: 'var(--danger, #e84545)' }}>
                {data.expired}
              </div>
            </div>
            <div className="sc" style={{ flex: 1, minWidth: 110 }}>
              <div className="sl">≤30 days</div>
              <div className="sv">{data.expiring30}</div>
            </div>
            <div className="sc" style={{ flex: 1, minWidth: 110 }}>
              <div className="sl">≤90 days</div>
              <div className="sv">{data.expiring90}</div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <h3 style={{ marginTop: 0 }}>By category</h3>
            <div className="tw">
              <table className="tbl" style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Total</th>
                    <th>Expired</th>
                    <th>Expiring 90d</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.byCategory || []).map((c) => (
                    <tr key={c.category}>
                      <td>{c.category}</td>
                      <td>{c.total}</td>
                      <td>{c.expired}</td>
                      <td>{c.expiring90}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginTop: 0 }}>Critical (≤30 days / expired)</h3>
            {(data.critical || []).length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text2)' }}>None.</p>
            ) : (
              <div className="tw">
                <table className="tbl" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Crew / Vessel</th>
                      <th>Expiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.critical.map((c) => (
                      <tr key={c._id}>
                        <td>{c.name}</td>
                        <td>{c.category}</td>
                        <td>{c.crew?.fullName || c.vessel?.name || '—'}</td>
                        <td>
                          {c.expiryDate
                            ? new Date(c.expiryDate).toISOString().slice(0, 10)
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Phase1CompliancePanel;
