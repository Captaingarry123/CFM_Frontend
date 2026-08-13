import React, { useState } from 'react';

const SCORES = { low: [1, 2, 3, 4], medium: [5, 6, 8, 9, 10], high: [12, 15, 16, 20, 25] };

function residual(l, s) {
  const v = l * s;
  if (v <= 4) return { label: 'Low', cls: 'status-good' };
  if (v <= 9) return { label: 'Medium', cls: 'status-warning' };
  return { label: 'High', cls: 'status-danger' };
}

const EtoRiskAssessmentForm = ({ onSubmit, onCancel }) => {
  const [rows, setRows] = useState([
    { id: 1, l: 3, s: 4 },
    { id: 2, l: 2, s: 4 },
  ]);

  const addRow = () => setRows((prev) => [...prev, { id: Date.now(), l: 3, s: 3 }]);
  const removeRow = (id) => setRows((prev) => prev.length > 1 ? prev.filter((r) => r.id !== id) : prev);

  return (
    <>
      <div className="form-grid">
        <div className="form-group">
          <label>Activity</label>
          <input type="text" placeholder="e.g., Main switchboard ACB maintenance" />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input type="text" placeholder="e.g., MSB Room" />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>Assessor</label>
          <input type="text" defaultValue="ETO" />
        </div>
      </div>

      <h4 style={{ margin: '16px 0 8px', fontSize: '13px', fontWeight: 700 }}>Hazard Identification</h4>
      <table>
        <thead>
          <tr>
            <th>Hazard</th>
            <th>Consequence</th>
            <th>L</th>
            <th>S</th>
            <th>Risk</th>
            <th>Controls</th>
            <th>Residual</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const score = row.l * row.s;
            const res = residual(row.l, row.s);
            return (
              <tr key={row.id}>
                <td><input type="text" placeholder="e.g., Electric shock" style={{ width: '100%' }} /></td>
                <td><input type="text" placeholder="e.g., Injury/death" style={{ width: '100%' }} /></td>
                <td>
                  <select defaultValue={row.l} onChange={(e) => setRows((p) => p.map((r) => r.id === row.id ? { ...r, l: Number(e.target.value) } : r))}>
                    {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
                  </select>
                </td>
                <td>
                  <select defaultValue={row.s} onChange={(e) => setRows((p) => p.map((r) => r.id === row.id ? { ...r, s: Number(e.target.value) } : r))}>
                    {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
                  </select>
                </td>
                <td><span className={`status ${score >= 12 ? 'status-danger' : score >= 6 ? 'status-warning' : 'status-good'}`}>{score}</span></td>
                <td><input type="text" placeholder="LOTO, PPE, barriers" style={{ width: '100%' }} /></td>
                <td><span className={`status ${res.cls}`}>{res.label}</span></td>
                <td>
                  <button type="button" className="btn btn-sm" style={{ padding: '2px 6px', color: 'var(--rd)' }} onClick={() => removeRow(row.id)}>&times;</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>PPE / Equipment Required</label>
        <input type="text" placeholder="e.g. Insulated gloves, face shield, LOTO kit..." />
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue="C/E — Chief Engineer (Approval Required)">
          <option>C/E — Chief Engineer (Approval Required)</option>
          <option>Master — Capt. Anderson</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-outline" onClick={addRow}>
          <i className="fa-solid fa-plus" /> Add Hazard Row
        </button>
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

export default EtoRiskAssessmentForm;
