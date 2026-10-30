import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { COOK_USER, RECENT_INCIDENTS } from '../shared/data/cookStewardPortalData';

const INCIDENT_LOCATIONS = ['Main Galley', 'Scullery', 'Mess Room', 'Dry Store', 'Cold Store', 'Pantry'];

const IncidentScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const recentTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-burst">
        <strong>Report any galley incidents immediately.</strong>
        Burns, cuts, slips, near misses, fire events. Notify Master and C/O.
      </AlertBox>
      <DataTable
        columns={['ID', 'Date', 'Type', 'Description', 'Injury', 'Status']}
        rows={RECENT_INCIDENTS}
        renderCell={(col, row) => {
          if (col === 'Type') return <StatusBadge variant={row.type}>{row.typeLabel}</StatusBadge>;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { ID: 'id', Date: 'date', Description: 'description', Injury: 'injury' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const reportTab = (
    <>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Report Incident / Near Miss</h4>
      <div className="form-grid">
        <div className="form-group"><label>Date</label><input type="date" defaultValue={COOK_USER.reportDate} /></div>
        <div className="form-group"><label>Time</label><input type="time" defaultValue="12:00" /></div>
        <div className="form-group">
          <label>Type</label>
          <select defaultValue="Near Miss">
            {['Near Miss', 'Minor Injury', 'Major Injury', 'Fire / Smoke', 'Chemical Spill (cleaning agents)', 'Slip / Fall', 'Equipment Accident'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Location</label>
          <select defaultValue="Main Galley">{INCIDENT_LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
        </div>
      </div>
      <div className="form-group"><label>Description</label><textarea placeholder="What happened? Be specific..." /></div>
      <div className="form-group">
        <label>Was Anyone Hurt?</label>
        <select defaultValue="No — near miss only">
          <option>No — near miss only</option>
          <option>Yes — minor injury (first aid)</option>
          <option>Yes — medical attention needed</option>
          <option>Yes — serious injury</option>
        </select>
      </div>
      <div className="form-group"><label>Person Injured (if applicable)</label><input type="text" placeholder="Name and rank" /></div>
      <div className="form-group"><label>Immediate Action Taken</label><textarea placeholder="First aid applied, area secured, equipment shut down..." /></div>
      <div className="form-group"><label>Root Cause (if known)</label><textarea placeholder="e.g. Wet floor without warning sign, dull knife, distraction..." /></div>
      <div className="form-group"><label>Preventive Measures</label><textarea placeholder="What should be done to prevent this from happening again?" /></div>
      <div className="form-group"><label>Evidence</label></div>
      <div className="form-grid">
        <div className="form-group">
          <label>Photo Evidence</label>
          <button type="button" className="btn btn-outline"><i className="fa-solid fa-camera" /> Upload Photos</button>
        </div>
        <div className="form-group">
          <label>Documents</label>
          <button type="button" className="btn btn-outline"><i className="fa-solid fa-paperclip" /> Attach Documents</button>
        </div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue="Master — Capt. Anderson">
          <option>Master — Capt. Anderson</option>
          <option>C/O — Chief Officer</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-danger"><i className="fa-solid fa-paper-plane" /> Submit Incident Report</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-burst" title="Incident Report" padding="0">
      <PortalTabPanel tabGroup="ic" tabPrefix="ic" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Recent Incidents', content: recentTab },
        { label: 'Report New', content: reportTab },
      ]} />
    </PortalCard>
  );
};

export default IncidentScreen;
