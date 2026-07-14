import React from 'react';
import { LogIn, X } from 'lucide-react';
import './PmsLaunchLoginModal.css';

const PmsLaunchLoginModal = ({
  open,
  session,
  loginId,
  onLoginIdChange,
  onSubmit,
  onClose,
  submitting
}) => {
  if (!open) return null;

  const rank = session?.rank || 'Crew Member';
  const vessel = session?.vessel || '';

  return (
    <div
      className="pms-launch-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div className="pms-launch-modal-card" role="dialog" aria-modal="true">
        <button
          type="button"
          className="pms-launch-modal-close"
          onClick={onClose}
          aria-label="Close"
          disabled={submitting}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pms-launch-modal-header">
          <div className="pms-launch-modal-logo">
            <img src="/logo_dex.png?v=2" alt="DexCentral" />
          </div>
          <h2 className="pms-launch-modal-title">Launch TechDex PMS</h2>
          <p className="pms-launch-modal-subtitle">
            Re-enter your Contract ID to open the maintenance system
          </p>
        </div>

        <div className="pms-launch-modal-context">
          <div className="min-w-0">
            <p className="pms-launch-modal-context-label">Signed in as</p>
            <p className="pms-launch-modal-context-rank">{rank}</p>
            {vessel ? <p className="pms-launch-modal-context-vessel">{vessel}</p> : null}
          </div>
        </div>

        <form
          className="pms-launch-modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="pms-launch-modal-field">
            <label htmlFor="pms-launch-login-id">CONTRACT ID *</label>
            <input
              id="pms-launch-login-id"
              type="text"
              autoComplete="username"
              value={loginId}
              onChange={(e) => onLoginIdChange(e.target.value)}
              placeholder="e.g. SEA-2026-0451"
              disabled={submitting}
              autoFocus
            />
          </div>

          <div className="pms-launch-modal-actions">
            <button
              type="button"
              className="pms-launch-modal-cancel"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="pms-launch-modal-submit" disabled={submitting}>
              {submitting ? (
                <span className="pms-launch-modal-spinner" />
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>OPEN PMS</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PmsLaunchLoginModal;
