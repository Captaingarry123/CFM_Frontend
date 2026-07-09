import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { TE_USER, INCIDENTS_RECENT_ROWS, INCIDENTS_CLOSURE_CHECKLIST } from '../data/thirdEngineerPortalData';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  const recentTab = (
    <>
      <AlertBox variant="warning" icon="fa-solid fa-triangle-exclamation">
        <strong>ISM Code:</strong>
        All incidents, near-misses, and hazardous occurrences must be reported within 24 hours. Near-misses are critical for safety improvement.
      </AlertBox>
      <DataTable
        columns={['Inc. No.', 'Type', 'Description', 'Date', 'Severity', 'Status', 'Action']}
        rows={INCIDENTS_RECENT_ROWS}
        renderCell={(col, row) => {
          if (col === 'Type') return <StatusBadge variant={row.type}>{row.typeLabel}</StatusBadge>;
          if (col === 'Severity') return <StatusBadge variant={row.severity}>{row.severityLabel}</StatusBadge>;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') {
            return <button type="button" className="btn btn-sm btn-outline" onClick={() => onOpenModal('m-viewinc')}>View</button>;
          }
          const keyMap = { 'Inc. No.': 'incNo', Description: 'description', Date: 'date' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const reportTab = (
    <>
      <div className="form-grid">
        <div className="form-group"><label>Incident No.</label><input type="text" defaultValue="INC-E-2026-009" readOnly /></div>
        <div className="form-group">
          <label>Type</label>
          <select defaultValue="Near Miss">
            {['Near Miss', 'Hazardous Occurrence', 'Accident — No Injury', 'Accident — Injury', 'Environmental', 'Equipment Failure'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group"><label>Date/Time</label><input type="datetime-local" defaultValue="2026-06-19T06:00" /></div>
        <div className="form-group"><label>Location</label><input type="text" placeholder="e.g. E/R lower platform" /></div>
        <div className="form-group"><label>Reported By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group">
          <label>Severity</label>
          <select defaultValue="Medium">
            {['Low', 'Medium', 'High', 'Critical'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group"><label>Description</label><textarea placeholder="What happened? Include sequence of events..." style={{ minHeight: '80px' }} /></div>
      <div className="form-group"><label>Immediate Action Taken</label><textarea placeholder="What was done immediately to control the situation..." /></div>
      <div className="form-group"><label>Photo Evidence</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-camera" /> Upload Photos</button></div>
      <div className="form-group">
        <label>Report To</label>
        <select defaultValue={TE_USER.secondEngineer}>
          <option>{TE_USER.secondEngineer}</option>
          <option>{TE_USER.chiefEngineer}</option>
          <option>{TE_USER.master}</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Report</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-clipboard-check">
        <strong>Close Incident:</strong>
        Complete investigation findings, root cause analysis, corrective/preventive actions, and submit for acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Incident No.</label>
          <select defaultValue="Select open incident...">
            <option>Select open incident...</option>
            <option>INC-E-2026-008 — LO spray near miss</option>
          </select>
        </div>
        <div className="form-group"><label>Closed By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>Investigation Date</label><input type="date" defaultValue={TE_USER.reportDate} /></div>
      </div>
      <div className="form-group"><label>Root Cause Analysis</label><textarea placeholder="Identify the root cause(s)..." style={{ minHeight: '70px' }} /></div>
      <div className="form-group"><label>Corrective Actions Taken</label><textarea placeholder="What was done to correct the situation..." /></div>
      <div className="form-group"><label>Preventive Measures</label><textarea placeholder="What will prevent recurrence..." /></div>
      {INCIDENTS_CLOSURE_CHECKLIST.map((item) => (
        <div key={item.label} className="checklist-item"><input type="checkbox" defaultChecked={item.checked} />{item.label}</div>
      ))}
      <div className="form-group" style={{ marginTop: '10px' }}><label>Evidence / Investigation Documents</label></div>
      <div className="form-grid">
        <div className="form-group"><label>Photos</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-camera" /> Upload</button></div>
        <div className="form-group"><label>Documents</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-paperclip" /> Attach</button></div>
      </div>
      <div className="form-group">
        <label>Submit Closure To</label>
        <select defaultValue={TE_USER.secondEngineer}>
          <option>{TE_USER.secondEngineer}</option>
          <option>{TE_USER.chiefEngineer}</option>
          <option>{TE_USER.master}</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Incident Closure</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  return (
    <PortalCard
      icon="fa-solid fa-gear"
      title="Incident Reporting"
      padding="0"
      headerActions={
        <button type="button" className="btn btn-primary" onClick={() => onTab('ir', 1)}>
          <i className="fa-solid fa-plus" /> Report Incident
        </button>
      }
    >
      <PortalTabPanel tabGroup="ir" tabPrefix="ir" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Recent', content: recentTab },
        { label: 'Report New', content: reportTab },
        { label: 'Close Incident', content: closeTab },
      ]} />
    </PortalCard>
  );
};

export default IncidentsScreen;
