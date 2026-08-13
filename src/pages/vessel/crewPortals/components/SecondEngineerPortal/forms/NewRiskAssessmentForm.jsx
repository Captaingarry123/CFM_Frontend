import React, { useState } from 'react';

const NewRiskAssessmentForm = ({ onSubmit, onCancel }) => {
  const [rows, setRows] = useState([{ id: 1, hazard: '', risk: '', likelihood: '3', severity: '3' }]);

  const addRow = () =>
    setRows((prev) => [...prev, { id: Date.now(), hazard: '', risk: '', likelihood: '3', severity: '3' }]);

  const removeRow = (id) =>
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));

  const score = (r) => Number(r.likelihood) * Number(r.severity);

  return (
    <>
      <div className="form-grid">
        <div className="form-group">
          <label>Activity / Task</label>
          <input type="text" placeholder="Describe the activity" />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input type="text" placeholder="Where the work will take place" />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>Assessed By</label>
          <input className="se-readonly se-recorded-by" type="text" readOnly />
        </div>
      </div>

      <h4 style={{ margin: '16px 0 8px', fontSize: '13px', fontWeight: 700 }}>Hazard Identification</h4>
      <table>
        <thead>
          <tr>
            <th>Hazard</th>
            <th>Risk</th>
            <th>Likelihood (1-5)</th>
            <th>Severity (1-5)</th>
            <th>Risk Score</th>
            <th>Control Measures</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td><input className="se-inline-input" type="text" placeholder="Hazard" /></td>
              <td><input className="se-inline-input" type="text" placeholder="Potential harm" /></td>
              <td>
                <select className="se-inline-select" defaultValue="3">
                  {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
                </select>
              </td>
              <td>
                <select className="se-inline-select" defaultValue="3">
                  {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
                </select>
              </td>
              <td><strong>{score(row)}</strong></td>
              <td><input className="se-inline-input" type="text" placeholder="Controls" /></td>
              <td>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ padding: '2px 6px', color: 'var(--rd)' }}
                  onClick={() => removeRow(row.id)}
                >
                  &times;
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button type="button" className="btn btn-sm btn-outline" style={{ marginTop: '8px' }} onClick={addRow}>
        <i className="fa-solid fa-plus" /> Add Hazard Row
      </button>

      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Submit To</label>
        <select defaultValue="C/E — Chief Engineer (Approval Required)">
          <option>C/E — Chief Engineer (Approval Required)</option>
          <option>Master — Capt. Anderson</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
          <i className="fa-solid fa-paper-plane" /> Submit Risk Assessment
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
};

export default NewRiskAssessmentForm;
