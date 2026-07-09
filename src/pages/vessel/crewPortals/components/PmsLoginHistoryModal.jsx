import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { fetchPmsSessionHistory, PMS_SESSION_HISTORY_KEY } from '../../../../utils/pmsSessionService';
import './PmsLoginHistoryModal.css';

const formatDateTime = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const PmsLoginHistoryModal = ({ open, onClose }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchPmsSessionHistory(50);
      const rows = result.sessions || [];
      setSessions(rows);
      if (rows.length === 0) setError('');
    } catch (err) {
      setError(err?.message || err?.response?.data?.message || 'Unable to load PMS login history.');
      setSessions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    loadHistory();

    const refresh = () => loadHistory();
    const handleStorage = (event) => {
      if (
        event.key === 'crewdex:activePmsSession' ||
        event.key === PMS_SESSION_HISTORY_KEY ||
        event.key === 'crewdex:pmsSessionHistoryPing'
      ) {
        refresh();
      }
    };

    window.addEventListener('crewdex:pms-session-updated', refresh);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('crewdex:pms-session-updated', refresh);
      window.removeEventListener('storage', handleStorage);
    };
  }, [open, loadHistory]);

  if (!open) return null;

  const onlineCount = sessions.filter((row) => row.status === 'online').length;

  return createPortal(
    <div
      className="pms-history-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pms-history-modal-card" role="dialog" aria-modal="true" aria-labelledby="pms-history-title">
        <div className="pms-history-modal-header">
          <h3 id="pms-history-title">
            <i className="fa-solid fa-clock-rotate-left" aria-hidden />
            PMS Login History
          </h3>
          <div className="pms-history-modal-header-actions">
            <button
              type="button"
              className="pms-history-modal-refresh"
              onClick={loadHistory}
              disabled={loading}
              title="Refresh history"
            >
              <i className={`fa-solid fa-rotate-right${loading ? ' spinning' : ''}`} aria-hidden />
              <span>Refresh</span>
            </button>
            <button type="button" className="pms-history-modal-close" onClick={onClose} aria-label="Close">
              <i className="fa-solid fa-xmark" aria-hidden />
            </button>
          </div>
        </div>

        <div className="pms-history-modal-body">
          <p className="pms-history-modal-desc">
            Records each TechDex PMS launch via <strong>OPEN PMS</strong>, including login and logout date &amp; time.
          </p>

          {loading ? (
            <div className="pms-history-modal-loading">
              <div className="pms-history-modal-spinner" aria-hidden />
              <span>Loading PMS login history…</span>
            </div>
          ) : sessions.length === 0 ? (
            error ? (
              <div className="pms-history-modal-info error">
                <i className="fa-solid fa-circle-exclamation" aria-hidden />
                <span>{error}</span>
              </div>
            ) : (
              <div className="pms-history-modal-info">
                <i className="fa-solid fa-circle-info" aria-hidden />
                <span>
                  No PMS login records yet. Use <strong>OPEN PMS</strong> to launch TechDex PMS.
                </span>
              </div>
            )
          ) : (
            <>
              {error ? (
                <div className="pms-history-modal-info warning">
                  <i className="fa-solid fa-triangle-exclamation" aria-hidden />
                  <span>{error}</span>
                </div>
              ) : null}
              <div className="pms-history-modal-table-wrap">
                <table className="pms-history-modal-table">
                  <thead>
                    <tr>
                      <th className="col-crew">Crew Member</th>
                      <th className="col-rank">Rank</th>
                      <th className="col-contract">Contract ID</th>
                      <th className="col-login">Login Date &amp; Time</th>
                      <th className="col-logout">Logout Date &amp; Time</th>
                      <th className="col-status">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.map((row) => {
                      const loginAt = formatDateTime(row.loginAt);
                      const logoutAt = formatDateTime(row.logoutAt);
                      const isOnline = row.status === 'online';

                      return (
                        <tr key={row.id || row.sessionToken}>
                          <td>
                            <span className="crew-name">{row.crewMember || '—'}</span>
                          </td>
                          <td>{row.rank || '—'}</td>
                          <td>
                            {row.contractId ? (
                              <span className="contract-id">{row.contractId}</span>
                            ) : (
                              <span className="empty-val">—</span>
                            )}
                          </td>
                          <td>
                            {loginAt ? (
                              <span className="datetime">{loginAt}</span>
                            ) : (
                              <span className="empty-val">—</span>
                            )}
                          </td>
                          <td>
                            {logoutAt ? (
                              <span className="datetime">{logoutAt}</span>
                            ) : (
                              <span className="empty-val">—</span>
                            )}
                          </td>
                          <td>
                            <span className={`pms-history-status ${isOnline ? 'online' : 'offline'}`}>
                              <span className="pms-history-status-dot" aria-hidden />
                              {isOnline ? 'Online' : 'Logged out'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {!loading && sessions.length > 0 ? (
          <div className="pms-history-modal-footer">
            <span className="pms-history-modal-count">
              <i className="fa-solid fa-list" aria-hidden />
              {sessions.length} record{sessions.length !== 1 ? 's' : ''}
            </span>
            {onlineCount > 0 ? (
              <span>
                <span className="pms-history-status online">
                  <span className="pms-history-status-dot" aria-hidden />
                  {onlineCount} active session{onlineCount !== 1 ? 's' : ''}
                </span>
              </span>
            ) : (
              <span>No active sessions</span>
            )}
          </div>
        ) : null}
      </div>
    </div>,
    document.body
  );
};

export default PmsLoginHistoryModal;
