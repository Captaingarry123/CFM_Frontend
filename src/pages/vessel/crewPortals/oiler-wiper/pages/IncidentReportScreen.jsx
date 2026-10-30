import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { OW_USER, INCIDENT_REPORTS, INCIDENT_LOCATIONS } from '../shared/data/oilerWiperPortalData';

const reportColumns = ['ID', 'Date', 'Type', 'Description', 'Injury', 'Status'];

const IncidentReportScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const listTab = (
  <>
    <AlertBox variant="info" icon="fa-solid fa-burst">
      <strong>Report any engine room incidents immediately.</strong>
      Burns, falls, machinery contact, chemical exposure, near misses. Notify 3/E and 2/E.
    </AlertBox>
    <DataTable
      columns={reportColumns}
      rows={INCIDENT_REPORTS}
      renderCell={(col, row) => {
        if (col === 'Type') return <StatusBadge variant={row.type}>{row.typeLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = { ID: 'id', Date: 'date', Description: 'description', Injury: 'injury' };
        return row[keyMap[col]];
      }}
    />
  </>
  );

  const newTab = (
  <>
    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Report Incident / Near Miss</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Date</label>
        <input type="date" defaultValue={OW_USER.reportDate} />
      </div>
      <div className="form-group">
        <label>Time</label>
        <input type="time" defaultValue="10:00" />
      </div>
      <div className="form-group">
        <label>Type</label>
        <select defaultValue="Near Miss">
          {['Near Miss', 'Minor Injury (first aid)', 'Major Injury', 'Slip / Fall', 'Burn (heat/chemical)', 'Machinery Contact', 'Falling Object', 'Chemical Exposure', 'Confined Space Incident'].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Location</label>
        <select defaultValue={INCIDENT_LOCATIONS[0]}>
          {INCIDENT_LOCATIONS.map((loc) => <option key={loc}>{loc}</option>)}
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>What Happened?</label>
      <textarea placeholder="Describe the incident — be specific about what, where, when..." />
    </div>
    <div className="form-group">
      <label>Was Anyone Hurt?</label>
      <select defaultValue="No — near miss only">
        <option>No — near miss only</option>
        <option>Yes — minor injury (first aid)</option>
        <option>Yes — medical attention needed</option>
        <option>Yes — serious injury</option>
      </select>
    </div>
    <div className="form-group">
      <label>Person Injured (if applicable)</label>
      <input type="text" placeholder="Name and rank" />
    </div>
    <div className="form-group">
      <label>What Did You Do Right Away?</label>
      <textarea placeholder="First aid, area secured, machinery stopped, informed OOW..." />
    </div>
    <div className="form-group">
      <label>Why Did It Happen? (if you know)</label>
      <textarea placeholder="e.g. Oil on floor plates, missing guard, poor lighting, fatigue..." />
    </div>
    <div className="form-group">
      <label>How to Prevent It?</label>
      <textarea placeholder="e.g. More frequent cleaning, better lighting, warning signs..." />
    </div>
    <div className="form-group"><label>Evidence</label></div>
    <div className="form-grid">
      <div className="form-group">
        <label>Photo Evidence</label>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-camera" /> Upload Photos
        </button>
      </div>
      <div className="form-group">
        <label>Documents</label>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-paperclip" /> Attach Documents
        </button>
      </div>
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue={OW_USER.thirdEngineer}>
        <option>{OW_USER.thirdEngineer}</option>
        <option>{OW_USER.secondEngineer}</option>
        <option>{OW_USER.chiefEngineer}</option>
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-danger">
        <i className="fa-solid fa-paper-plane" />
        Submit Incident Report
      </button>
      <button type="button" className="btn btn-outline">
        <i className="fa-solid fa-save" />
        Save Draft
      </button>
    </div>
  </>
  );

  return (
    <PortalCard icon="fa-solid fa-burst" title="Incident / Near Miss" padding="0">
      <PortalTabPanel
        tabGroup="ic"
        tabPrefix="ic"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Recent Incidents', content: listTab },
          { label: 'Report New', content: newTab },
        ]}
      />
    </PortalCard>
  );
};

export default IncidentReportScreen;
