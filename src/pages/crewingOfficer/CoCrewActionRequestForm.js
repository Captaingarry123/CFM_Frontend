import React, { useState } from 'react';

const INITIAL_FORM_STATE = {
  vessel: 'MV Nordic Spirit',
  crewMember: '',
  actionType: '',
  effectiveDate: '',
  priority: 'Normal',
  replacementNeeded: 'No',
  notes: '',
  notifySuperintendent: 'No',
  files: [],
};

const VESSEL_OPTIONS = [
  'MV Nordic Spirit',
  'MV Gulf Pioneer',
  'MV Sea Falcon',
  'MV Coral Voyager',
];

const ACTION_TYPE_OPTIONS = [
  'Select Action',
  'Sign On',
  'Sign Off',
  'Emergency Repatriation',
  'Medical Repatriation',
  'Promotion / Rank Change',
  'Transfer to Another Vessel',
  'Contract Extension',
  'Early Termination',
  'Disciplinary Action',
];

const PRIORITY_OPTIONS = ['Low', 'Normal', 'High', 'Urgent'];

const YES_NO_OPTIONS = ['No', 'Yes'];

export default function CoCrewActionRequestForm() {
  const [form, setForm] = useState(INITIAL_FORM_STATE);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    const value = event?.target?.value ?? '';
    setForm((prev) => ({ ...prev, [field]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleFileChange = (event) => {
    const fileList = event?.target?.files ? Array.from(event.target.files) : [];
    setForm((prev) => ({ ...prev, files: fileList }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.actionType || form.actionType === 'Select Action' || !form.notes.trim()) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setSubmitted(false);
  };

  return (
    <div className="card co-car-card" style={{ marginTop: '14px' }}>
      <div className="ch">
        <h3>
          <i className="fa-solid fa-clipboard-list" style={{ marginRight: '8px', color: 'var(--brand)' }} />
          Crew Action Request
        </h3>
        <div className="ca">
          <button type="button" className="tbtn" onClick={handleReset} title="Reset form">
            <i className="fa-solid fa-rotate-left" /> Reset
          </button>
        </div>
      </div>

      <form className="co-car-form" onSubmit={handleSubmit} autoComplete="off">
        <div className="form-row">
          <div className="fi">
            <label htmlFor="co-car-vessel">Vessel</label>
            <select id="co-car-vessel" value={form.vessel} onChange={updateField('vessel')}>
              {VESSEL_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="fi">
            <label htmlFor="co-car-crew">Crew Member</label>
            <input
              id="co-car-crew"
              type="text"
              placeholder="Search crew onboard..."
              value={form.crewMember}
              onChange={updateField('crewMember')}
            />
          </div>

          <div className="fi">
            <label htmlFor="co-car-action">
              Action Type <span style={{ color: 'var(--danger)' }}>*</span>
            </label>
            <select
              id="co-car-action"
              value={form.actionType}
              onChange={updateField('actionType')}
              required
            >
              {ACTION_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt === 'Select Action' ? '' : opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="fi">
            <label htmlFor="co-car-date">Effective Date</label>
            <input
              id="co-car-date"
              type="date"
              value={form.effectiveDate}
              onChange={updateField('effectiveDate')}
            />
          </div>

          <div className="fi">
            <label htmlFor="co-car-priority">Priority</label>
            <select id="co-car-priority" value={form.priority} onChange={updateField('priority')}>
              {PRIORITY_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="fi">
            <label htmlFor="co-car-replace">Replacement Needed?</label>
            <select
              id="co-car-replace"
              value={form.replacementNeeded}
              onChange={updateField('replacementNeeded')}
            >
              {YES_NO_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="fi co-car-full">
            <label htmlFor="co-car-notes">
              Notes / Reason <span style={{ color: 'var(--danger)' }}>*</span>
            </label>
            <textarea
              id="co-car-notes"
              rows={4}
              placeholder="Reason for this action, any special circumstances..."
              value={form.notes}
              onChange={updateField('notes')}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="fi">
            <label htmlFor="co-car-files">Supporting Documents</label>
            <input
              id="co-car-files"
              type="file"
              multiple
              onChange={handleFileChange}
              className="co-car-file-input"
            />
            {form.files.length > 0 ? (
              <div className="co-car-file-list">
                {form.files.map((f) => (
                  <span key={f.name} className="b bl">
                    <i className="fa-solid fa-paperclip" /> {f.name}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="fi">
            <label htmlFor="co-car-notify">Notify Superintendent?</label>
            <select
              id="co-car-notify"
              value={form.notifySuperintendent}
              onChange={updateField('notifySuperintendent')}
            >
              {YES_NO_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="co-car-actions">
          <button type="submit" className="tbtn pri co-car-submit">
            <i className="fa-solid fa-paper-plane" /> Submit Request
          </button>
          {submitted ? (
            <span className="co-car-success">
              <i className="fa-solid fa-circle-check" /> Request submitted for {form.vessel}.
            </span>
          ) : null}
        </div>
      </form>
    </div>
  );
}
