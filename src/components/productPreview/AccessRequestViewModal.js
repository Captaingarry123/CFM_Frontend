import React from 'react';
import { Loader2, Mail, X } from 'lucide-react';
import './access-request-view-modal.css';

const formatDateTime = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return '—';
  }
};

const STATUS_LABELS = {
  pending: 'Pending',
  contacted: 'Contacted',
  granted: 'Granted',
  declined: 'Declined',
};

export default function AccessRequestViewModal({
  open,
  request,
  onClose,
  onReEmail,
  reEmailing = false,
  canManage = false,
}) {
  if (!open || !request) return null;

  return (
    <div className="pp-access-view-modal" role="dialog" aria-modal="true" aria-labelledby="pp-access-view-title">
      <button type="button" className="pp-access-view-modal__backdrop" aria-label="Close" onClick={onClose} />
      <div className="pp-access-view-modal__panel">
        <div className="pp-access-view-modal__header">
          <div>
            <p className="pp-access-view-modal__kicker">Access Request</p>
            <h2 id="pp-access-view-title">{request.fullName}</h2>
            <p className="pp-access-view-modal__sub">{request.requestedRank} product preview</p>
          </div>
          <button type="button" className="pp-access-view-modal__close" aria-label="Close" onClick={onClose}>
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="pp-access-view-modal__body">
          <div className="pp-access-view-modal__grid">
            <div>
              <p className="pp-access-view-modal__label">Submitted</p>
              <p className="pp-access-view-modal__value">{formatDateTime(request.createdAt)}</p>
            </div>
            <div>
              <p className="pp-access-view-modal__label">Status</p>
              <span className={`pp-access-view-modal__status pp-access-view-modal__status--${request.status}`}>
                {STATUS_LABELS[request.status] || request.status}
              </span>
            </div>
            <div>
              <p className="pp-access-view-modal__label">Position / Rank</p>
              <p className="pp-access-view-modal__value">{request.positionRank || '—'}</p>
            </div>
            <div>
              <p className="pp-access-view-modal__label">Requested Preview</p>
              <p className="pp-access-view-modal__value pp-access-view-modal__value-strong">
                {request.requestedRank}
              </p>
            </div>
            <div>
              <p className="pp-access-view-modal__label">Company</p>
              <p className="pp-access-view-modal__value">{request.company || '—'}</p>
            </div>
            <div>
              <p className="pp-access-view-modal__label">Country</p>
              <p className="pp-access-view-modal__value">{request.country || '—'}</p>
            </div>
            <div className="pp-access-view-modal__full">
              <p className="pp-access-view-modal__label">Work Email</p>
              <p className="pp-access-view-modal__value">
                <a href={`mailto:${request.workEmail}`}>{request.workEmail}</a>
              </p>
            </div>
            {request.note ? (
              <div className="pp-access-view-modal__full">
                <p className="pp-access-view-modal__label">Note</p>
                <p className="pp-access-view-modal__value pp-access-view-modal__note">{request.note}</p>
              </div>
            ) : null}
            {request.lastEmailedAt ? (
              <div className="pp-access-view-modal__full">
                <p className="pp-access-view-modal__label">Last Emailed</p>
                <p className="pp-access-view-modal__value">
                  {formatDateTime(request.lastEmailedAt)}
                  {request.lastEmailedByName ? ` · ${request.lastEmailedByName}` : ''}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="pp-access-view-modal__footer">
          <button type="button" className="pp-access-view-modal__btn ghost" onClick={onClose}>
            Close
          </button>
          {canManage ? (
            <button
              type="button"
              className="pp-access-view-modal__btn primary"
              onClick={() => onReEmail?.(request)}
              disabled={reEmailing}
            >
              {reEmailing ? (
                <Loader2 className="pp-access-view-modal__spin" aria-hidden="true" />
              ) : (
                <Mail aria-hidden="true" />
              )}
              {request.emailCount > 0 ? 'Re-email Access Code' : 'Email Access Code'}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
