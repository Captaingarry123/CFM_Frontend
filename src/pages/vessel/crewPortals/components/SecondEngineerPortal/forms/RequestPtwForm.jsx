import React from 'react';

const CHECKLIST = [
  'Area inspected and safe',
  'Gas testing completed (if enclosed space)',
  'Fire extinguisher placed nearby (if hot work)',
  'Fire watch assigned (if hot work)',
  'LOTO applied where required',
  'PPE issued and confirmed',
  'Communication devices provided',
  'Rescue plan briefed',
];

const RequestPtwForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>PTW Type</label>
        <select defaultValue="Hot Work">
          <option>Hot Work</option>
          <option>Enclosed Space Entry</option>
          <option>Working Aloft / Overside</option>
          <option>Electrical Isolation</option>
          <option>Cold Work</option>
          <option>Pressure Testing</option>
        </select>
      </div>
      <div className="form-group">
        <label>Location</label>
        <input type="text" placeholder="Exact location of work" />
      </div>
      <div className="form-group full">
        <label>Work Description</label>
        <textarea placeholder="Detailed description of work to be carried out..." />
      </div>
      <div className="form-group">
        <label>Start Date/Time</label>
        <input type="datetime-local" />
      </div>
      <div className="form-group">
        <label>End Date/Time</label>
        <input type="datetime-local" />
      </div>
      <div className="form-group">
        <label>Person in Charge</label>
        <select defaultValue="2/E">
          <option>2/E</option>
          <option>3/E</option>
          <option>4/E</option>
          <option>Motorman</option>
        </select>
      </div>
      <div className="form-group">
        <label>Workers</label>
        <input type="text" placeholder="Names of workers" />
      </div>
    </div>

    <h4 style={{ margin: '16px 0 8px', fontSize: '13px', fontWeight: 700 }}>Safety Checklist</h4>
    {CHECKLIST.map((item) => (
      <div key={item} className="checklist-item">
        <input type="checkbox" />
        <span>{item}</span>
      </div>
    ))}

    <div className="form-group" style={{ marginTop: '14px' }}>
      <label>Related Risk Assessment</label>
      <input type="text" placeholder="e.g., RA-E-2026-042 (optional)" />
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue="C/E — Chief Engineer (Approval Required)">
        <option>C/E — Chief Engineer (Approval Required)</option>
        <option>Master — Capt. Anderson</option>
      </select>
    </div>

    <div className="form-actions">
      <button
        type="button"
        className="btn btn-primary"
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        <i className="fa-solid fa-paper-plane" /> Submit PTW Request
      </button>
      <button type="button" className="btn btn-outline">
        <i className="fa-solid fa-save" /> Save Draft
      </button>
      {onCancel && (
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
      )}
    </div>
  </>
);

export default RequestPtwForm;
