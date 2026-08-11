import React from 'react';

const NoonReportForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Time</label>
        <input type="time" defaultValue="12:00" />
      </div>
      <div className="form-group">
        <label>M/E Speed (RPM)</label>
        <input type="number" placeholder="RPM" />
      </div>
      <div className="form-group">
        <label>M/E Power (kW)</label>
        <input type="number" placeholder="kW" />
      </div>
      <div className="form-group">
        <label>M/E Running Hours (24h)</label>
        <input type="number" placeholder="hrs" />
      </div>
      <div className="form-group">
        <label>Slip (%)</label>
        <input type="number" step="0.1" placeholder="%" />
      </div>
      <div className="form-group">
        <label>HFO Consumption (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>MDO Consumption (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>HFO ROB (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>MDO ROB (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>ME Cyl Oil Cons (L)</label>
        <input type="number" placeholder="L" />
      </div>
      <div className="form-group">
        <label>ME System Oil ROB (L)</label>
        <input type="number" placeholder="L" />
      </div>
      <div className="form-group">
        <label>FW Produced (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>FW Consumed (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>FW ROB (MT)</label>
        <input type="number" step="0.1" placeholder="MT" />
      </div>
      <div className="form-group">
        <label>Avg Exhaust Temp (°C)</label>
        <input type="number" placeholder="°C" />
      </div>
      <div className="form-group">
        <label>Scav Air Pressure (bar)</label>
        <input type="number" step="0.1" placeholder="bar" />
      </div>
      <div className="form-group">
        <label>A/E Running Hours (24h)</label>
        <input type="number" placeholder="All A/E combined" />
      </div>
      <div className="form-group full">
        <label>Engineer's Remarks</label>
        <textarea placeholder="Any notable events, machinery issues, maintenance conducted..." />
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit Noon Report
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Save Draft
      </button>
    </div>
  </>
);

export default NoonReportForm;
