import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { fetchPmsSessionDetail } from '../../../../utils/pmsSessionService';
import './PmsLoginHistoryModal.css';

const formatDateTime = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const PmsSessionDetailModal = ({ open, sessionToken, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    if (!open || !sessionToken) {
      setDetail(null);
      setError('');
      return undefined;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchPmsSessionDetail(sessionToken);
        if (!cancelled) setDetail(data);
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Unable to load session details.');
          setDetail(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [open, sessionToken]);

  if (!open) return null;

  const session = detail?.session;
  const vessel = detail?.vesselProfile;
  const contract = detail?.contract;
  const activities = session?.activities || [];
  const isOnline = session?.status === 'online';

  return createPortal(
    <div
      className="pms-history-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="pms-history-modal-card pms-session-detail-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pms-session-detail-title"
      >
        <div className="pms-history-modal-header">
          <h3 id="pms-session-detail-title">
            <i className="fa-solid fa-ship" aria-hidden />
            Session &amp; Vessel Profile
          </h3>
          <div className="pms-history-modal-header-actions">
            <button type="button" className="pms-history-modal-close" onClick={onClose} aria-label="Close">
              <i className="fa-solid fa-xmark" aria-hidden />
            </button>
          </div>
        </div>

        <div className="pms-history-modal-body pms-session-detail-body">
          {loading ? (
            <div className="pms-history-modal-loading">
              <div className="pms-history-modal-spinner" aria-hidden />
              <span>Loading profile…</span>
            </div>
          ) : error ? (
            <div className="pms-history-modal-info error">
              <i className="fa-solid fa-circle-exclamation" aria-hidden />
              <span>{error}</span>
            </div>
          ) : session ? (
            <>
              <div className="pms-session-detail-grid">
                <section className="pms-session-detail-panel">
                  <h4>
                    <i className="fa-solid fa-user" aria-hidden />
                    Crew Member
                  </h4>
                  <dl>
                    <div>
                      <dt>Name</dt>
                      <dd>{session.crewMember || contract?.crewMemberFull || '—'}</dd>
                    </div>
                    <div>
                      <dt>Rank</dt>
                      <dd>{session.rank || contract?.rank || '—'}</dd>
                    </div>
                    <div>
                      <dt>Contract ID</dt>
                      <dd className="contract-id">{session.contractId || '—'}</dd>
                    </div>
                    <div>
                      <dt>Contract Status</dt>
                      <dd>{contract?.status || session.contractStatus || '—'}</dd>
                    </div>
                    <div>
                      <dt>Contract Period</dt>
                      <dd>
                        {formatDate(contract?.startDate || session.contractStartDate)} —{' '}
                        {formatDate(contract?.endDate || session.contractEndDate)}
                      </dd>
                    </div>
                  </dl>
                </section>

                <section className="pms-session-detail-panel">
                  <h4>
                    <i className="fa-solid fa-anchor" aria-hidden />
                    Vessel Profile
                  </h4>
                  <dl>
                    <div>
                      <dt>Vessel Name</dt>
                      <dd>{vessel?.name || session.vessel || '—'}</dd>
                    </div>
                    <div>
                      <dt>IMO</dt>
                      <dd>{vessel?.imo || '—'}</dd>
                    </div>
                    <div>
                      <dt>MMSI</dt>
                      <dd>{vessel?.mmsi || '—'}</dd>
                    </div>
                    <div>
                      <dt>Flag / Type</dt>
                      <dd>
                        {[vessel?.flagState, vessel?.vesselType].filter(Boolean).join(' · ') || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt>Port of Registry</dt>
                      <dd>{vessel?.portOfRegistry || '—'}</dd>
                    </div>
                    <div>
                      <dt>Class / Built</dt>
                      <dd>
                        {[vessel?.classSociety, vessel?.yearBuilt].filter(Boolean).join(' · ') || '—'}
                      </dd>
                    </div>
                  </dl>
                </section>

                <section className="pms-session-detail-panel">
                  <h4>
                    <i className="fa-solid fa-clock" aria-hidden />
                    Session
                  </h4>
                  <dl>
                    <div>
                      <dt>Status</dt>
                      <dd>
                        <span className={`pms-history-status ${isOnline ? 'online' : 'offline'}`}>
                          <span className="pms-history-status-dot" aria-hidden />
                          {isOnline ? 'Online' : 'Logged out'}
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt>Login</dt>
                      <dd>{formatDateTime(session.loginAt)}</dd>
                    </div>
                    <div>
                      <dt>Logout</dt>
                      <dd>{formatDateTime(session.logoutAt)}</dd>
                    </div>
                    <div>
                      <dt>IP Address</dt>
                      <dd>{session.ipAddress || '—'}</dd>
                    </div>
                  </dl>
                </section>
              </div>

              <section className="pms-session-activity-panel">
                <h4>
                  <i className="fa-solid fa-list-check" aria-hidden />
                  Activity Log
                </h4>
                {activities.length === 0 ? (
                  <p className="pms-session-activity-empty">No activity recorded for this session.</p>
                ) : (
                  <ul className="pms-session-activity-list">
                    {activities.map((item, index) => (
                      <li key={`${item.action}-${item.at}-${index}`}>
                        <div className="pms-session-activity-icon" aria-hidden>
                          <i
                            className={
                              item.action === 'pms_logout'
                                ? 'fa-solid fa-right-from-bracket'
                                : 'fa-solid fa-right-to-bracket'
                            }
                          />
                        </div>
                        <div className="pms-session-activity-content">
                          <strong>{item.label || item.action}</strong>
                          <span>{item.details || '—'}</span>
                          <time>{formatDateTime(item.at)}</time>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default PmsSessionDetailModal;
