import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  formatStatusLabel,
  rankDisplay,
  signerDisplay,
  statusBadgeClass,
  vesselNameOf,
} from '../services/crewChangeWiring';

function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.crewing-co-portal') ||
    document.querySelector('.crewing-supt-portal') ||
    document.querySelector('.cm-portal-dom-root') ||
    document.querySelector('.cm-portal-app') ||
    document.querySelector('.crew-portal') ||
    document.body
  );
}

function formatDayHeading(dayKey) {
  if (!dayKey) return 'Crew Changes';
  const d = new Date(`${dayKey}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dayKey;
  return d.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Popup listing all crew changes on a calendar day (+ more click).
 */
export default function CrewChangeCalendarDayModal({
  open,
  dayKey = '',
  items = [],
  onClose,
  onViewItem,
}) {
  const [portalHost, setPortalHost] = useState(null);

  useEffect(() => {
    if (!open) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());
    return undefined;
  }, [open]);

  if (!open || !portalHost) return null;

  const heading = formatDayHeading(dayKey);
  const list = Array.isArray(items) ? items : [];

  return createPortal(
    <div
      className="co-modal-overlay open cc-cal-day-overlay"
      role="dialog"
      aria-modal="true"
      style={{
        display: 'flex',
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: 'rgba(4,12,24,.72)',
        backdropFilter: 'blur(6px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="co-modal-panel"
        style={{ width: '100%', maxWidth: 720, maxHeight: 'min(88vh, 820px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-calendar-day" style={{ color: 'var(--brand)' }} />{' '}
              {heading}
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body" style={{ overflowY: 'auto', maxHeight: 'min(60vh, 560px)' }}>
            <div className="info-bar" style={{ marginBottom: 12 }}>
              <i className="fa-solid fa-right-left" />{' '}
              <strong>{list.length}</strong> crew change{list.length === 1 ? '' : 's'} on this date
            </div>
            {list.length === 0 ? (
              <p style={{ color: 'var(--text2)', padding: '12px 0' }}>No crew changes for this day.</p>
            ) : (
              <div className="tw">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Change #</th>
                      <th>Vessel</th>
                      <th>Rank</th>
                      <th>Off</th>
                      <th>On</th>
                      <th>Port</th>
                      <th>Status</th>
                      {onViewItem ? <th>Action</th> : null}
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((item) => (
                      <tr key={item._id || item.referenceCode}>
                        <td>{item.referenceCode || item._id}</td>
                        <td>{vesselNameOf(item)}</td>
                        <td>{rankDisplay(item)}</td>
                        <td>{signerDisplay(item.offSigners)}</td>
                        <td>{signerDisplay(item.onSigners)}</td>
                        <td>{item.port || '—'}</td>
                        <td>
                          <span className={statusBadgeClass(item.status)}>
                            {formatStatusLabel(item.status)}
                          </span>
                        </td>
                        {onViewItem ? (
                          <td>
                            <button
                              type="button"
                              className="tbtn tbtn-sm"
                              onClick={() => onViewItem(item)}
                            >
                              <i className="fa-solid fa-eye" /> View
                            </button>
                          </td>
                        ) : null}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  );
}

export { formatDayHeading };
