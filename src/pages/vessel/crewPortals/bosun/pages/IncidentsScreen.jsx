import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import {
  BOSUN_USER,
  CREW_LOCATIONS,
  INC_CLOSE_CHECKLIST,
  RECENT_INCIDENTS,
  SUBMIT_TO_OPTIONS,
} from '../shared/data/bosunPortalData';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const recentTab = (
    <DataTable
      columns={['Inc No.', 'Date', 'Type', 'Description', 'Severity', 'Status', 'Action']}
      rows={RECENT_INCIDENTS}
      renderCell={(col, row) => {
        if (col === 'Severity') return <StatusBadge variant={row.severity}>{row.severityLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = { 'Inc No.': 'incNo', Date: 'date', Type: 'type', Description: 'description' };
        return row[keyMap[col]];
      }}
    />
  );

  const newTab = (
    <>
      <AlertBox variant="danger" icon="fa-solid fa-burst">
        <strong>Report any incident, near miss, or unsafe condition immediately.</strong>
        All reports are confidential and reviewed by C/O and Master.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Incident Type</label>
          <select defaultValue="Near Miss">
            {['Near Miss', 'Minor Injury', 'Major Injury', 'Property Damage', 'Environmental', 'Unsafe Condition'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Severity</label>
          <select defaultValue="Medium">
            {['Low', 'Medium', 'High', 'Critical'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Reported By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Date / Time</label>
          <input type="datetime-local" defaultValue="2026-06-19T10:00" />
        </div>
        <div className="form-group">
          <label>Location</label>
          <select defaultValue={CREW_LOCATIONS[0]}>
            {CREW_LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea placeholder="Describe what happened..." style={{ minHeight: '80px' }} />
      </div>
      <div className="form-group">
        <label>Immediate Action Taken</label>
        <textarea placeholder="Actions taken immediately..." style={{ minHeight: '70px' }} />
      </div>
      <div className="form-group">
        <label>Evidence</label>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Photo Evidence</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-camera" />
            Upload Photos
          </button>
        </div>
        <div className="form-group">
          <label>Documents</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-paperclip" />
            Attach Documents
          </button>
        </div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={SUBMIT_TO_OPTIONS[0]}>
          {SUBMIT_TO_OPTIONS.map((o) => <option key={o}>{o}</option>)}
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

  const closeTab = (
    <>
      <AlertBox variant="info">
        <strong>Close Incident:</strong> Document root cause, corrective actions, and submit for C/O acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Select Incident</label>
          <select defaultValue={RECENT_INCIDENTS[0].incNo}>
            {RECENT_INCIDENTS.map((i) => (
              <option key={i.incNo}>{i.incNo} — {i.type}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Closed By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Closure Date</label>
          <input type="date" defaultValue={BOSUN_USER.reportDate} />
        </div>
      </div>
      <div className="form-group">
        <label>Root Cause</label>
        <textarea placeholder="Identify and document the root cause..." style={{ minHeight: '70px' }} />
      </div>
      <div className="form-group">
        <label>Corrective Actions</label>
        <textarea placeholder="Corrective actions implemented..." style={{ minHeight: '70px' }} />
      </div>
      <div className="form-group">
        <label>Preventive Measures</label>
        <textarea placeholder="Preventive measures to avoid recurrence..." style={{ minHeight: '70px' }} />
      </div>
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Closure Checklist</h4>
      {INC_CLOSE_CHECKLIST.map((item) => (
        <div key={item} className="checklist-item">
          <input type="checkbox" />
          {item}
        </div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Evidence</label>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Supporting Evidence</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-camera" />
            Upload Photos
          </button>
        </div>
        <div className="form-group">
          <label>Documents</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-paperclip" />
            Attach Documents
          </button>
        </div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={`${SUBMIT_TO_OPTIONS[0]} (Acknowledgment)`}>
          <option>{SUBMIT_TO_OPTIONS[0]} (Acknowledgment)</option>
          {SUBMIT_TO_OPTIONS.slice(1).map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">
          <i className="fa-solid fa-check-circle" />
          Submit Incident Closure
        </button>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-save" />
          Save Draft
        </button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-burst" title="Incident Reporting" padding="0">
      <PortalTabPanel
        tabGroup="ir"
        tabPrefix="ir"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Recent', content: recentTab },
          { label: 'Report New', content: newTab },
          { label: 'Close Incident', content: closeTab },
        ]}
      />
    </PortalCard>
  );
};

export default IncidentsScreen;
