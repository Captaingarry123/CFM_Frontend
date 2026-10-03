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
  scheduled: 'Scheduled',
  declined: 'Declined',
};

export default function DemoRequestViewModal({
  open,
  request,
  onClose,
  onComposeEmail,
  onSetStatus,
  updatingStatus = false,
}) {
  if (!open || !request) return null;

  return (
    <div className="pp-access-view-modal" role="dialog" aria-modal="true" aria-labelledby="pp-demo-view-title">
      <button type="button" className="pp-access-view-modal__backdrop" aria-label="Close" onClick={onClose} />
      <div className="pp-access-view-modal__panel">
        <div className="pp-access-view-modal__header">
          <div>
            <p className="pp-access-view-modal__kicker">Book Your Demo</p>
            <h2 id="pp-demo-view-title">{request.fullName}</h2>
            <p className="pp-access-view-modal__sub">{request.company}</p>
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
              <p className="pp-access-view-modal__label">Job Title</p>
              <p className="pp-access-view-modal__value">{request.jobTitle || '—'}</p>
            </div>
            <div>
              <p className="pp-access-view-modal__label">Fleet Size</p>
              <p className="pp-access-view-modal__value">{request.fleetSize || '—'}</p>
            </div>
            <div className="pp-access-view-modal__full">
              <p className="pp-access-view-modal__label">Work Email</p>
              <p className="pp-access-view-modal__value">
                <a href={`mailto:${request.workEmail}`}>{request.workEmail}</a>
              </p>
            </div>
            <div className="pp-access-view-modal__full">
              <p className="pp-access-view-modal__label">Departments</p>
              <p className="pp-access-view-modal__value">
                {request.departments?.length ? request.departments.join(', ') : '—'}
              </p>
            </div>
            {request.notes ? (
              <div className="pp-access-view-modal__full">
                <p className="pp-access-view-modal__label">Notes</p>
                <p className="pp-access-view-modal__value pp-access-view-modal__note">{request.notes}</p>
              </div>
            ) : null}
            {request.lastEmailedAt ? (
              <div className="pp-access-view-modal__full">
                <p className="pp-access-view-modal__label">Last contacted</p>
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
          {onSetStatus && request.status !== 'scheduled' ? (
            <button
              type="button"
              className="pp-access-view-modal__btn secondary"
              disabled={updatingStatus}
              onClick={() => onSetStatus(request, 'scheduled')}
            >
              Mark scheduled
            </button>
          ) : null}
          {onSetStatus && request.status !== 'declined' ? (
            <button
              type="button"
              className="pp-access-view-modal__btn ghost"
              disabled={updatingStatus}
              onClick={() => onSetStatus(request, 'declined')}
            >
              Decline
            </button>
          ) : null}
          {onComposeEmail ? (
            <button
              type="button"
              className="pp-access-view-modal__btn primary"
              disabled={updatingStatus}
              onClick={() => onComposeEmail(request)}
            >
              <Mail aria-hidden="true" />
              Compose email
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
