import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { COOK_USER, OPEN_DEFICIENCIES } from '../data/cookStewardPortalData';

const GALLEY_LOCATIONS = [
  'Main Galley', 'Scullery', 'Dry Store', 'Cold Store', 'Frozen Store',
  'Officers Mess Room', 'Crew Mess Room', 'Pantry', 'Laundry',
];

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const openTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-triangle-exclamation">
        <strong>Report galley deficiencies to C/O / Master.</strong>
        Equipment breakdowns, hygiene issues, structural damage in galley spaces.
      </AlertBox>
      <DataTable
        columns={['ID', 'Date', 'Location', 'Description', 'Severity', 'Status']}
        rows={OPEN_DEFICIENCIES}
        renderCell={(col, row) => {
          if (col === 'Severity') return <StatusBadge variant={row.severity}>{row.severityLabel}</StatusBadge>;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { ID: 'id', Date: 'date', Location: 'location', Description: 'description' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const newTab = (
    <>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Report New Deficiency</h4>
      <div className="form-grid">
        <div className="form-group"><label>Date Found</label><input type="date" defaultValue={COOK_USER.reportDate} /></div>
        <div className="form-group">
          <label>Location</label>
          <select defaultValue="Main Galley">{GALLEY_LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
        </div>
        <div className="form-group">
          <label>Severity</label>
          <select defaultValue="Medium — Affects operations">
            <option>Low — Inconvenience</option>
            <option>Medium — Affects operations</option>
            <option>High — Safety concern</option>
            <option>Critical — Immediate risk</option>
          </select>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select defaultValue="Equipment breakdown">
            {['Equipment breakdown', 'Structural damage', 'Hygiene/Sanitation', 'Pest/Infestation', 'Ventilation/HVAC', 'Plumbing', 'Electrical', 'Fire safety equipment'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-group"><label>Description</label><textarea placeholder="Describe the deficiency in detail..." /></div>
      <div className="form-group"><label>Immediate Action Taken</label><textarea placeholder="What did you do to mitigate the issue?" /></div>
      <div className="form-group"><label>Photo Evidence</label><input type="file" accept="image/*" /></div>
      <div className="form-group">
        <label>Report To</label>
        <select defaultValue="C/O — Chief Officer (galley maintenance)">
          <option>C/O — Chief Officer (galley maintenance)</option>
          <option>C/E — Chief Engineer (equipment repair)</option>
          <option>Master — Capt. Anderson</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Report</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Close Resolved Deficiency</h4>
      <div className="form-grid">
        <div className="form-group">
          <label>Select Deficiency</label>
          <select defaultValue="DEF-G-012 — Dishwasher noise (Scullery)">
            <option>DEF-G-012 — Dishwasher noise (Scullery)</option>
          </select>
        </div>
        <div className="form-group"><label>Date Resolved</label><input type="date" defaultValue={COOK_USER.reportDate} /></div>
      </div>
      <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Closure Checklist</h4>
      {['Repair/fix verified by Chief Cook', 'Equipment tested and operational', 'Area cleaned and safe', 'No further risk identified'].map((item) => (
        <div key={item} className="checklist-item"><input type="checkbox" />{item}</div>
      ))}
      <div className="form-group" style={{ marginTop: '10px' }}>
        <label>Resolution Summary</label>
        <textarea placeholder="Describe how the deficiency was resolved..." />
      </div>
      <div className="form-group"><label>After Photo</label><input type="file" accept="image/*" /></div>
      <div className="form-group">
        <label>Submit Closure To</label>
        <select defaultValue="C/O — Chief Officer (for acknowledgment)">
          <option>C/O — Chief Officer (for acknowledgment)</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-check-circle" /> Close Deficiency</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-triangle-exclamation" title="Deficiency Report" padding="0">
      <PortalTabPanel tabGroup="df" tabPrefix="df" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Open Deficiencies', content: openTab },
        { label: 'Report New', content: newTab },
        { label: 'Close Deficiency', content: closeTab },
      ]} />
    </PortalCard>
  );
};

export default DeficiencyScreen;
