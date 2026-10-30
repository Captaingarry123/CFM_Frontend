import React from 'react';
import { PortalCard, AlertBox } from '../../shared';
import { TE_USER } from '../shared/data/thirdEngineerPortalData';

const DailyReportScreen = () => (
  <PortalCard icon="fa-solid fa-gear" title="Daily Report (3/E)">
    <AlertBox variant="info" icon="fa-solid fa-file-lines">
      <strong>Daily Report:</strong>
      Submit end-of-watch report to 2/E covering machinery status, work done, readings, and pending items.
    </AlertBox>
    <div className="form-grid">
      <div className="form-group"><label>Date</label><input type="date" defaultValue={TE_USER.reportDate} /></div>
      <div className="form-group">
        <label>Watch Period</label>
        <select defaultValue="0400-0800 (Morning)">
          <option>0400-0800 (Morning)</option>
          <option>1600-2000 (Evening)</option>
        </select>
      </div>
      <div className="form-group"><label>Reported By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
    </div>
    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Machinery Status</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Main Engine</label>
        <select defaultValue="Running — Normal">
          <option>Running — Normal</option>
          <option>Running — Abnormal</option>
          <option>Standby</option>
        </select>
      </div>
      <div className="form-group">
        <label>Generator in Use</label>
        <select defaultValue="Gen No.1">
          <option>Gen No.1</option>
          <option>Gen No.2</option>
          <option>Gen No.3</option>
        </select>
      </div>
      <div className="form-group">
        <label>Boiler Status</label>
        <select defaultValue="EG Boiler — Running">
          <option>EG Boiler — Running</option>
          <option>Composite — Running</option>
          <option>Both Running</option>
        </select>
      </div>
      <div className="form-group">
        <label>FO Purifier</label>
        <select defaultValue="FO Pur No.2 — Running">
          <option>FO Pur No.2 — Running</option>
          <option>FO Pur No.1 — Standby (Defective)</option>
        </select>
      </div>
    </div>
    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Work Completed This Watch</h4>
    <div className="form-group">
      <label>Work Description</label>
      <textarea placeholder="List all work done during this watch period..." style={{ minHeight: '80px' }} />
    </div>
    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Key Readings</h4>
    <div className="form-grid">
      <div className="form-group"><label>M/E RPM</label><input type="number" placeholder="105" /></div>
      <div className="form-group"><label>Gen Load (kW)</label><input type="number" placeholder="380" /></div>
      <div className="form-group"><label>FO ROB (MT)</label><input type="number" step="0.1" placeholder="285.5" /></div>
      <div className="form-group"><label>FW ROB (MT)</label><input type="number" step="0.1" placeholder="120.0" /></div>
    </div>
    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Pending / Handover Items</h4>
    <div className="form-group">
      <label>Items for Next Watch / 2/E Attention</label>
      <textarea placeholder="Items requiring attention, follow-up, or handover to next watch..." />
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue={TE_USER.secondEngineer}>
        <option>{TE_USER.secondEngineer}</option>
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Daily Report</button>
      <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
    </div>
  </PortalCard>
);

export default DailyReportScreen;
