import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { createUserRecord } from '../../services/usersWiring';
import { isPasswordCompliant, PASSWORD_POLICY_DESCRIPTION } from '../../utils/passwordPolicy';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  password: '',
  vesselId: '',
};

export default function AddSuperintendentModal({ open, onClose, onSaved, fleetVessels = [] }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) {
      setForm(EMPTY_FORM);
      setSaving(false);
    }
  }, [open]);

  if (!open) return null;

  const vesselOptions = fleetVessels.map((v) => ({
    id: String(v._id || v.id || ''),
    label: `${v.name || 'Vessel'}${v.vesselType ? ` — ${v.vesselType}` : ''}`,
  }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const password = form.password;

    if (!name || !email || !password) {
      toast.error('Name, email and password are required');
      return;
    }
    if (!phone) {
      toast.error('Phone number is required');
      return;
    }
    if (!isPasswordCompliant(password)) {
      toast.error(PASSWORD_POLICY_DESCRIPTION);
      return;
    }

    setSaving(true);
    try {
      await createUserRecord({
        name,
        email,
        phone,
        password,
        role: 'crewing_superintendent',
        vesselId: form.vesselId || undefined,
      });
      onSaved?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.message || 'Could not save superintendent');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="modal-overlay open fd-supt-modal-overlay"
      onClick={(e) => e.target.classList.contains('modal-overlay') && !saving && onClose?.()}
    >
      <form
        id="modal-add-superintendent"
        className="modal show fd-supt-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-supt-title"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mhdr fd-supt-mhdr">
          <h3 id="add-supt-title">
            <i className="fa-solid fa-user-plus fd-supt-mhdr-icon" aria-hidden />
            {' '}Add Crew Superintendent
          </h3>
          <button type="button" className="fd-supt-icon-btn" onClick={onClose} disabled={saving} aria-label="Close">
            <i className="fa-solid fa-times" aria-hidden />
          </button>
        </div>

        <div className="mbody fd-supt-form-body">
          <p className="fd-supt-form-intro">
            Creates a live portal account with the <strong>Crew Superintendent</strong> role. Assign an
            initial vessel now, or use <strong>Reassign Vessel</strong> after saving.
          </p>

          <div className="fd-supt-form-grid">
            <div className="fgroup">
              <label htmlFor="add-supt-name">Full name *</label>
              <input
                id="add-supt-name"
                className="fc"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="e.g. Hiroshi Nakamura"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="fgroup">
              <label htmlFor="add-supt-email">Work email *</label>
              <input
                id="add-supt-email"
                className="fc"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="name@dexcentral.com"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>

            <div className="fgroup">
              <label htmlFor="add-supt-phone">Phone *</label>
              <input
                id="add-supt-phone"
                className="fc"
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="+61 400 000 000"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                required
              />
            </div>

            <div className="fgroup">
              <label htmlFor="add-supt-vessel">Initial vessel (optional)</label>
              <select
                id="add-supt-vessel"
                className="fc"
                name="vesselId"
                value={form.vesselId}
                onChange={(e) => setForm((prev) => ({ ...prev, vesselId: e.target.value }))}
              >
                <option value="">No vessel yet — assign later</option>
                {vesselOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="fgroup fd-supt-form-full">
              <label htmlFor="add-supt-password">Temporary password *</label>
              <input
                id="add-supt-password"
                className="fc"
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Share securely with the superintendent"
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                required
              />
              <p className="fd-supt-form-hint">{PASSWORD_POLICY_DESCRIPTION}</p>
            </div>

            <div className="fgroup fd-supt-form-full">
              <label>Role</label>
              <div className="fd-supt-role-pill">
                <i className="fa-solid fa-user-shield" aria-hidden />
                Crew Superintendent
              </div>
            </div>
          </div>
        </div>

        <div className="mfoot fd-supt-mfoot">
          <button type="button" className="fd-supt-btn fd-supt-btn-ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="fd-supt-btn fd-supt-btn-primary" disabled={saving}>
            <i className="fa-solid fa-check" aria-hidden />
            {saving ? 'Saving…' : 'Save Superintendent'}
          </button>
        </div>
      </form>
    </div>
  );
}
