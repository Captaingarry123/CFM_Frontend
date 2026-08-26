/**
 * STEP 31 — Shared Audit Log / Activity History screen
 *
 * Used by: MD, Directors, DPA, Crewing Manager
 * GET /api/audit — same HttpAudit collection for every permitted portal.
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import {
  loadAuditLog,
  formatTimestamp,
  statusTone,
  methodTone,
  previewBody,
  roleLabel,
} from '../../services/auditWiring';

function Badge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(100,116,139,.15)', color: '#64748b' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        background: c.bg,
        color: c.color,
        textTransform: 'uppercase',
      }}
    >
      {children}
    </span>
  );
}

const TABS = [
  { id: 'activity', label: 'Activity History' },
  { id: 'all', label: 'All Writes' },
];

export default function AuditActivityHistoryScreen({
  title = 'Audit Log',
  subtitle = 'Activity History — every POST / PUT / PATCH / DELETE, including failed attempts',
  embedded = false,
}) {
  const [tab, setTab] = useState('activity');
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [expanded, setExpanded] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const result = await loadAuditLog({ limit: 100 });
      setRows(Array.isArray(result.items) ? result.items : []);
      setTotal(result.meta?.total || 0);
    } catch (err) {
      const status = err?.response?.status;
      const message = err?.response?.data?.message || err?.message || 'Failed to load Audit Log';
      toast.error(status === 403 ? 'Not authorized to view Audit Log' : message);
      setRows([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const visible = tab === 'activity'
    ? rows.slice(0, 50)
    : rows;

  return (
    <div className={embedded ? '' : 'screen active'}>
      {!embedded && (
        <div className="sh">
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
          <div className="sh-actions">
            <button type="button" className="tbtn" onClick={refresh} disabled={loading}>
              <i className="fa-solid fa-rotate" /> Refresh
            </button>
          </div>
        </div>
      )}

      <ScreenTabs
        tabs={TABS}
        current={tab}
        onChange={setTab}
        actions={embedded ? (
          <button type="button" className="tbtn" onClick={refresh} disabled={loading}>
            <i className="fa-solid fa-rotate" /> Refresh
          </button>
        ) : null}
      />

      <div className="card">
        <div className="ch">
          <h3>{tab === 'activity' ? 'Recent Activity' : 'All Write Actions'}</h3>
          <div className="ca" style={{ fontSize: 12, opacity: 0.7 }}>
            {loading ? 'Loading…' : `${visible.length} of ${total} records`}
          </div>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User ID</th>
                <th>Role</th>
                <th>Method</th>
                <th>Path</th>
                <th>Status</th>
                <th>Duration</th>
                <th>Body</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 16, opacity: 0.7 }}>
                    Loading audit records…
                  </td>
                </tr>
              )}
              {!loading && visible.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 16, opacity: 0.7 }}>
                    No audit records yet. Write actions (POST / PUT / PATCH / DELETE) appear here.
                  </td>
                </tr>
              )}
              {!loading && visible.map((row) => {
                const open = expanded === row.id;
                return (
                  <React.Fragment key={row.id}>
                    <tr
                      style={{ cursor: 'pointer' }}
                      onClick={() => setExpanded(open ? null : row.id)}
                    >
                      <td>{formatTimestamp(row.createdAt)}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{row.userId || '—'}</td>
                      <td>{roleLabel(row.role)}</td>
                      <td><Badge tone={methodTone(row.method)}>{row.method}</Badge></td>
                      <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{row.path}</td>
                      <td><Badge tone={statusTone(row.statusCode)}>{row.statusCode}</Badge></td>
                      <td>{row.durationMs != null ? `${row.durationMs} ms` : '—'}</td>
                      <td style={{ fontSize: 11, maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {previewBody(row.body)}
                      </td>
                    </tr>
                    {open && (
                      <tr>
                        <td colSpan={8} style={{ background: 'var(--card2, rgba(0,0,0,.04))', fontSize: 12 }}>
                          <div style={{ padding: 10 }}>
                            <div><strong>Audit ID:</strong> {row.id}</div>
                            <pre style={{ margin: '8px 0 0', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                              {JSON.stringify(row.body || {}, null, 2)}
                            </pre>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
