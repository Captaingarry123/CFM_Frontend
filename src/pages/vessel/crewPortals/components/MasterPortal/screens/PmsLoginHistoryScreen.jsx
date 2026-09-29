import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import PmsSessionDetailModal from '../../PmsSessionDetailModal';
import {
  deletePmsSession,
  fetchPmsSessionHistory,
  notifyPmsSessionUpdated,
  PMS_SESSION_HISTORY_KEY,
} from '../../../../../../utils/pmsSessionService';
import '../../PmsLoginHistoryModal.css';
import { appConfirm } from '../../../../../../utils/appDialog';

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

const emptyStats = { totalLogins: 0, activeSessions: 0, totalVessels: 0 };
const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

const getPageNumbers = (current, total) => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set([1, total, current, current - 1, current + 1]);
  return [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
};

const PmsLoginHistoryScreen = () => {
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingToken, setDeletingToken] = useState('');
  const [detailToken, setDetailToken] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchPmsSessionHistory(100);
      setSessions(result.sessions || []);
      setStats(result.stats || emptyStats);
    } catch (err) {
      setError(err?.message || 'Unable to load PMS login history.');
      setSessions([]);
      setStats(emptyStats);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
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
  }, [loadHistory]);

  const displayStats = useMemo(() => {
    if (sessions.length === 0) return stats;
    const vesselNames = new Set(sessions.map((row) => row.vessel).filter(Boolean));
    return {
      totalLogins: stats.totalLogins || sessions.length,
      activeSessions: stats.activeSessions ?? sessions.filter((row) => row.status === 'online').length,
      totalVessels: stats.totalVessels || vesselNames.size,
    };
  }, [sessions, stats]);

  const totalPages = Math.max(1, Math.ceil(sessions.length / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const paginatedSessions = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sessions.slice(start, start + pageSize);
  }, [sessions, safePage, pageSize]);

  const rangeStart = sessions.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const rangeEnd = Math.min(safePage * pageSize, sessions.length);
  const pageNumbers = useMemo(() => getPageNumbers(safePage, totalPages), [safePage, totalPages]);

  const handleDelete = async (row) => {
    const token = row.sessionToken || row.id;
    if (!token) return;

    const confirmed = await appConfirm(
      `Delete PMS login record for ${row.crewMember || 'this crew member'}?`
    );
    if (!confirmed) return;

    setDeletingToken(token);
    try {
      await deletePmsSession(token);
      setSessions((prev) => prev.filter((item) => (item.sessionToken || item.id) !== token));
      setStats((prev) => ({
        ...prev,
        totalLogins: Math.max(0, (prev.totalLogins || sessions.length) - 1),
        activeSessions:
          row.status === 'online'
            ? Math.max(0, (prev.activeSessions || 0) - 1)
            : prev.activeSessions || 0,
      }));
      notifyPmsSessionUpdated();
      toast.success('PMS login record deleted');
    } catch (err) {
      toast.error(err?.message || 'Unable to delete record');
    } finally {
      setDeletingToken('');
    }
  };

  return (
    <>
      <div className="kpi-row pms-history-kpi-row">
        <div className="kpi">
          <div className="ki" style={{ background: '#E3F2FD', color: 'var(--bl)' }}>
            <i className="fa-solid fa-right-to-bracket" aria-hidden />
          </div>
          <div>
            <div className="kv">{displayStats.totalLogins}</div>
            <div className="kl">Total Logins</div>
          </div>
        </div>
        <div className="kpi">
          <div className="ki" style={{ background: '#E8F5E9', color: 'var(--gn)' }}>
            <i className="fa-solid fa-ship" aria-hidden />
          </div>
          <div>
            <div className="kv">{displayStats.totalVessels}</div>
            <div className="kl">Total Vessels</div>
          </div>
        </div>
        <div className="kpi">
          <div className="ki" style={{ background: '#FFF3E0', color: 'var(--yl)' }}>
            <i className="fa-solid fa-signal" aria-hidden />
          </div>
          <div>
            <div className="kv">{displayStats.activeSessions}</div>
            <div className="kl">Active Sessions</div>
          </div>
        </div>
      </div>

      <div className="card pms-history-screen-card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--text2)' }} aria-hidden />
            PMS Login History
          </h3>
          <div className="ca">
            <button
              type="button"
              className="tbtn tbtn-s"
              onClick={loadHistory}
              disabled={loading}
            >
              <i className={`fa-solid fa-rotate-right${loading ? ' pms-history-spin' : ''}`} aria-hidden />
              Refresh
            </button>
          </div>
        </div>

        <div className="pms-history-screen-body">
          <div className="info-bar bl">
            <i className="fa-solid fa-circle-info" aria-hidden />
            <span>
              Records each TechDex PMS launch via <strong>OPEN PMS</strong>, including login and
              logout date &amp; time.
            </span>
          </div>

          {loading ? (
            <div className="pms-history-screen-loading">
              <div className="pms-history-screen-spinner" aria-hidden />
              <span>Loading PMS login history…</span>
            </div>
          ) : sessions.length === 0 ? (
            error ? (
              <div className="info-bar" style={{ borderLeftColor: 'var(--rd)', background: '#FFEBEE' }}>
                <i className="fa-solid fa-circle-exclamation" aria-hidden />
                <span>{error}</span>
              </div>
            ) : (
              <div className="info-bar">
                <i className="fa-solid fa-circle-info" aria-hidden />
                <span>
                  No PMS login records yet. Use <strong>OPEN PMS</strong> to launch TechDex PMS.
                </span>
              </div>
            )
          ) : (
            <>
              {error ? (
                <div
                  className="info-bar"
                  style={{ borderLeftColor: 'var(--yl)', background: '#FFF3E0', marginBottom: 14 }}
                >
                  <i className="fa-solid fa-triangle-exclamation" aria-hidden />
                  <span>{error}</span>
                </div>
              ) : null}

              <div className="pms-history-table-wrap">
                <table className="tbl pms-history-tbl">
                  <thead>
                    <tr>
                      <th>Crew Member</th>
                      <th>Rank</th>
                      <th>Contract ID</th>
                      <th>Login Date &amp; Time</th>
                      <th>Logout Date &amp; Time</th>
                      <th>Status</th>
                      <th className="pms-history-col-actions">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedSessions.map((row) => {
                      const token = row.sessionToken || row.id;
                      const loginAt = formatDateTime(row.loginAt);
                      const logoutAt = formatDateTime(row.logoutAt);
                      const isOnline = row.status === 'online';
                      const isDeleting = deletingToken === token;

                      return (
                        <tr key={token}>
                          <td>
                            <strong>{row.crewMember || '—'}</strong>
                          </td>
                          <td>{row.rank || '—'}</td>
                          <td>
                            {row.contractId ? (
                              <span className="pms-history-contract">{row.contractId}</span>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td className="pms-history-datetime">{loginAt || '—'}</td>
                          <td className="pms-history-datetime">{logoutAt || '—'}</td>
                          <td>
                            <span className={`pms-history-status ${isOnline ? 'online' : 'offline'}`}>
                              <span className="pms-history-status-dot" aria-hidden />
                              {isOnline ? 'Online' : 'Logged out'}
                            </span>
                          </td>
                          <td className="pms-history-col-actions">
                            <div className="pms-history-row-actions">
                              <button
                                type="button"
                                className="tbtn tbtn-s tbtn-sm"
                                onClick={() => setDetailToken(token)}
                                title="View profile & activity"
                              >
                                <i className="fa-solid fa-eye" aria-hidden />
                                View
                              </button>
                              <button
                                type="button"
                                className="tbtn tbtn-d tbtn-sm"
                                onClick={() => handleDelete(row)}
                                disabled={isDeleting}
                                title="Delete record"
                              >
                                <i className="fa-solid fa-trash" aria-hidden />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="pms-history-screen-footer">
                <div className="pms-history-footer-meta">
                  <span className="pms-history-footer-count">
                    <i className="fa-solid fa-list" aria-hidden />
                    {sessions.length} record{sessions.length !== 1 ? 's' : ''}
                  </span>
                  <span className="pms-history-footer-range">
                    Showing {rangeStart}–{rangeEnd} of {sessions.length}
                  </span>
                </div>

                <div className="pms-history-pagination" aria-label="Table pagination">
                  <label className="pms-history-page-size">
                    <span>Rows</span>
                    <select
                      value={pageSize}
                      onChange={(event) => {
                        setPageSize(Number(event.target.value));
                        setPage(1);
                      }}
                    >
                      {PAGE_SIZE_OPTIONS.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="pms-history-page-controls">
                    <button
                      type="button"
                      className="pms-history-page-btn"
                      onClick={() => setPage((current) => Math.max(1, current - 1))}
                      disabled={safePage <= 1}
                      aria-label="Previous page"
                    >
                      <i className="fa-solid fa-chevron-left" aria-hidden />
                    </button>

                    <div className="pms-history-page-numbers">
                      {pageNumbers.map((pageNumber, index) => {
                        const prev = pageNumbers[index - 1];
                        const showEllipsis = prev && pageNumber - prev > 1;

                        return (
                          <React.Fragment key={pageNumber}>
                            {showEllipsis ? (
                              <span className="pms-history-page-ellipsis" aria-hidden>
                                …
                              </span>
                            ) : null}
                            <button
                              type="button"
                              className={`pms-history-page-btn${safePage === pageNumber ? ' active' : ''}`}
                              onClick={() => setPage(pageNumber)}
                              aria-label={`Page ${pageNumber}`}
                              aria-current={safePage === pageNumber ? 'page' : undefined}
                            >
                              {pageNumber}
                            </button>
                          </React.Fragment>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="pms-history-page-btn"
                      onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                      disabled={safePage >= totalPages}
                      aria-label="Next page"
                    >
                      <i className="fa-solid fa-chevron-right" aria-hidden />
                    </button>
                  </div>
                </div>

                <div className="pms-history-footer-status">
                  {displayStats.activeSessions > 0 ? (
                    <span className="pms-history-status online">
                      <span className="pms-history-status-dot" aria-hidden />
                      {displayStats.activeSessions} active session
                      {displayStats.activeSessions !== 1 ? 's' : ''}
                    </span>
                  ) : (
                    <span className="pms-history-footer-idle">No active sessions</span>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <PmsSessionDetailModal
        open={Boolean(detailToken)}
        sessionToken={detailToken}
        onClose={() => setDetailToken('')}
      />
    </>
  );
};

export default PmsLoginHistoryScreen;
