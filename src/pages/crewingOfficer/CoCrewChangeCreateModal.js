import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { createCrewChange, submitCrewChange } from '../../services/crewingPhase1Api';

const CHANGE_TYPES = [
  'Planned Rotation',
  'Emergency Replacement',
  'Contract Completion',
  'Medical Repatriation',
  'Other'
];

const CoCrewChangeCreateModal = ({ open, onClose, vessels = [], onCreated }) => {
  const [vessel, setVessel] = useState('');
  const [port, setPort] = useState('');
  const [plannedDate, setPlannedDate] = useState('');
  const [changeType, setChangeType] = useState(CHANGE_TYPES[0]);
  const [remarks, setRemarks] = useState('');
  const [offSignerName, setOffSignerName] = useState('');
  const [onSignerName, setOnSignerName] = useState('');
  const [submitAfterCreate, setSubmitAfterCreate] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const vesselOptions = useMemo(
    () =>
      (vessels || [])
        .map((v) => ({ id: v._id, name: v.name || 'Unnamed' }))
        .filter((v) => v.id),
    [vessels]
  );

  if (!open) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!vessel || !port || !plannedDate) {
      setError('Vessel, port and target date are required.');
      return;
    }

    try {
      setSaving(true);
      setError('');

      const onSigners = onSignerName.trim()
        ? [{ rank: onSignerName.trim(), travelStatus: 'pending' }]
        : [];
      const offSigners = offSignerName.trim()
        ? [{ rank: offSignerName.trim(), travelStatus: 'pending' }]
        : [];

      const created = await createCrewChange({
        vessel,
        port: port.trim(),
        plannedDate,
        changeType,
        remarks: remarks.trim(),
        onSigners,
        offSigners
      });

      if (submitAfterCreate && created?.data?._id) {
        await submitCrewChange(created.data._id);
      }

      onCreated?.(created?.data);
      onClose?.();
      setPort('');
      setPlannedDate('');
      setRemarks('');
      setOffSignerName('');
      setOnSignerName('');
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to create crew change');
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <div className="co-modal-overlay open" role="dialog" aria-modal="true">
      <div className="co-modal-panel" style={{ maxWidth: 720 }}>
        <form onSubmit={handleSubmit}>
          <div className="co-modal-content">
            <div className="co-modal-header">
              <h3>
                <i className="fa-solid fa-people-arrows" style={{ color: 'var(--brand)' }} /> Quick
                Crew Change
              </h3>
              <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="co-modal-body">
              {error ? (
                <div style={{ marginBottom: 12, color: 'var(--danger)', fontSize: 13 }}>{error}</div>
              ) : null}
              <div className="form-row">
                <div className="fi">
                  <label>Vessel</label>
                  <select value={vessel} onChange={(e) => setVessel(e.target.value)} required>
                    <option value="">Select vessel</option>
                    {vesselOptions.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="fi">
                  <label>Change Type</label>
                  <select value={changeType} onChange={(e) => setChangeType(e.target.value)}>
                    {CHANGE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="fi">
                  <label>Port</label>
                  <input
                    type="text"
                    placeholder="e.g. Singapore, Fujairah"
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="fi">
                  <label>Sign-Off Crew (name / rank note)</label>
                  <input
                    type="text"
                    placeholder="e.g. Capt. Smith / Master"
                    value={offSignerName}
                    onChange={(e) => setOffSignerName(e.target.value)}
                  />
                </div>
                <div className="fi">
                  <label>Replacement Crew (name / rank note)</label>
                  <input
                    type="text"
                    placeholder="e.g. Capt. Lee / Master"
                    value={onSignerName}
                    onChange={(e) => setOnSignerName(e.target.value)}
                  />
                </div>
                <div className="fi">
                  <label>Target Date</label>
                  <input
                    type="date"
                    value={plannedDate}
                    onChange={(e) => setPlannedDate(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="fi" style={{ flex: 3 }}>
                  <label>Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Special instructions..."
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                  />
                </div>
              </div>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}>
                <input
                  type="checkbox"
                  checked={submitAfterCreate}
                  onChange={(e) => setSubmitAfterCreate(e.target.checked)}
                />
                Submit for approval immediately (Supt → Manager)
              </label>
            </div>
            <div className="co-modal-footer">
              <button type="submit" className="tbtn tbtn-primary" disabled={saving}>
                <i className="fa-solid fa-save" />{' '}
                {saving ? 'Saving…' : submitAfterCreate ? 'Create & Submit' : 'Create Draft'}
              </button>
              <button type="button" className="tbtn co-modal-cancel" onClick={onClose}>
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default CoCrewChangeCreateModal;
