import { useEffect, useState } from 'react';
import { submitPreviewAccessRequest } from '../utils/productPreviewAccess';
import './product-preview-modal.css';
import './request-access-modal.css';

const INITIAL_FORM = {
  fullName: '',
  positionRank: '',
  company: '',
  country: '',
  workEmail: '',
  note: '',
};

export default function RequestAccessModal({ open, requestedRank, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    setForm((current) => ({
      ...INITIAL_FORM,
      positionRank: requestedRank || current.positionRank,
    }));
    setError('');
    setSuccess(false);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, requestedRank, onClose]);

  if (!open) return null;

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setError('');
  };

  const isComplete =
    form.fullName.trim() &&
    form.positionRank.trim() &&
    form.company.trim() &&
    form.country.trim() &&
    form.workEmail.trim();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!requestedRank) {
      setError('Please close this form and select a product preview rank first.');
      return;
    }
    if (!isComplete || submitting) return;

    setSubmitting(true);
    setError('');

    try {
      await submitPreviewAccessRequest({
        ...form,
        fullName: form.fullName.trim(),
        positionRank: form.positionRank.trim(),
        company: form.company.trim(),
        country: form.country.trim(),
        workEmail: form.workEmail.trim(),
        note: form.note.trim(),
        requestedRank,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Could not submit your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="request-access-modal product-preview-modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ra-title"
    >
      <button type="button" className="pp-backdrop" aria-label="Close" onClick={onClose} />
      <div className="pp-panel ra-panel">
        <div className="pp-header ra-header">
          <div>
            <p className="pp-kicker">DexCentral</p>
            <h2 id="ra-title">Explore More of DexCentral</h2>
            <p className="pp-sub">
              Get access to additional product previews and discover how DexCentral can support your
              maritime operations.
            </p>
          </div>
          <button type="button" className="pp-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>

        {success ? (
          <div className="pp-body ra-success">
            <p className="ra-success-title">Request submitted</p>
            <p className="ra-success-text">
              Our team will review your request and contact you regarding access to additional
              product previews.
            </p>
          </div>
        ) : (
          <form id="ra-access-form" className="pp-body ra-form" onSubmit={handleSubmit}>
            {requestedRank ? (
              <div className="ra-requested-preview">
                <span className="pp-label">Product preview requested</span>
                <p className="ra-requested-preview-value">{requestedRank}</p>
                <p className="pp-hint ra-requested-preview-note">
                  Access, if approved, will be sent for this preview only.
                </p>
              </div>
            ) : null}

            <div className="ra-field">
              <label className="pp-label" htmlFor="ra-full-name">
                Full Name <span className="ra-required" aria-hidden="true">*</span>
              </label>
              <input
                id="ra-full-name"
                type="text"
                value={form.fullName}
                onChange={updateField('fullName')}
                placeholder="Enter your full name"
                className="pp-input"
                disabled={submitting}
                required
              />
            </div>

            <div className="ra-field">
              <label className="pp-label" htmlFor="ra-position">
                Your position / rank <span className="ra-required" aria-hidden="true">*</span>
              </label>
              <input
                id="ra-position"
                type="text"
                value={form.positionRank}
                onChange={updateField('positionRank')}
                placeholder="Your role at your company"
                className="pp-input"
                disabled={submitting}
                required
              />
            </div>

            <div className="ra-field">
              <label className="pp-label" htmlFor="ra-company">
                Company <span className="ra-required" aria-hidden="true">*</span>
              </label>
              <input
                id="ra-company"
                type="text"
                value={form.company}
                onChange={updateField('company')}
                placeholder="Enter your company name"
                className="pp-input"
                disabled={submitting}
                required
              />
            </div>

            <div className="ra-field">
              <label className="pp-label" htmlFor="ra-country">
                Country <span className="ra-required" aria-hidden="true">*</span>
              </label>
              <input
                id="ra-country"
                type="text"
                value={form.country}
                onChange={updateField('country')}
                placeholder="Select or enter your country"
                className="pp-input"
                disabled={submitting}
                required
              />
            </div>

            <div className="ra-field">
              <label className="pp-label" htmlFor="ra-email">
                Work Email <span className="ra-required" aria-hidden="true">*</span>
              </label>
              <input
                id="ra-email"
                type="email"
                value={form.workEmail}
                onChange={updateField('workEmail')}
                placeholder="name@company.com"
                className="pp-input"
                disabled={submitting}
                required
              />
            </div>

            <div className="ra-field">
              <label className="pp-label" htmlFor="ra-note">
                Note
              </label>
              <textarea
                id="ra-note"
                value={form.note}
                onChange={updateField('note')}
                placeholder="Tell us why you need access or any questions for our team (optional)"
                className="pp-input pp-textarea"
                rows={3}
                maxLength={1000}
                disabled={submitting}
              />
            </div>

            {error ? <p className="pp-error">{error}</p> : null}

            <p className="pp-hint ra-footer-note">
              Our team will review your request and contact you regarding access to additional
              product previews.
            </p>
          </form>
        )}

        <div className="pp-footer">
          {success ? (
            <button type="button" className="pp-btn primary" onClick={onClose}>
              Close
            </button>
          ) : (
            <>
              <button type="button" className="pp-btn ghost" onClick={onClose} disabled={submitting}>
                Cancel
              </button>
              <button
                type="submit"
                form="ra-access-form"
                className="pp-btn primary"
                disabled={!isComplete || submitting}
              >
                {submitting ? 'Submitting…' : 'Request Product Access'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
