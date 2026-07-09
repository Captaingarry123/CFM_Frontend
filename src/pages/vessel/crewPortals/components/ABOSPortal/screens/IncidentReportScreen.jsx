import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { ABOS_USER, DEFICIENCY_LOCATIONS, PREVIOUS_INCIDENT_REPORTS } from '../data/abosPortalData';

const INCIDENT_LOCATIONS = [...DEFICIENCY_LOCATIONS.slice(0, 6), 'Engine Room', 'Galley'];
const reportColumns = ['Date', 'Type', 'Description', 'Status'];

const IncidentReportScreen = () => (
  <PortalCard icon="fa-solid fa-burst" title="Incident / Near Miss">
    <AlertBox variant="danger" icon="fa-solid fa-burst">
      <strong>Report ANY incident, near miss, or unsafe condition IMMEDIATELY.</strong>
      No matter how small — your report helps keep everyone safe. All reports are confidential.
    </AlertBox>

    <div className="form-grid">
      <div className="form-group">
        <label>What Happened?</label>
        <select defaultValue="Near Miss — Almost happened">
          <option>Near Miss — Almost happened</option>
          <option>Minor Injury — First aid only</option>
          <option>Injury — Medical attention needed</option>
          <option>Property Damage</option>
          <option>Unsafe Condition — Hazard found</option>
          <option>Environmental — Spill / leak</option>
        </select>
      </div>
      <div className="form-group">
        <label>Reported By</label>
        <input type="text" defaultValue={ABOS_USER.name} readOnly />
      </div>
      <div className="form-group">
        <label>Date / Time</label>
        <input type="datetime-local" defaultValue="2026-06-19T09:00" />
      </div>
      <div className="form-group">
        <label>Location</label>
        <select defaultValue={INCIDENT_LOCATIONS[0]}>
          {INCIDENT_LOCATIONS.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </select>
      </div>
    </div>

    <div className="form-group">
      <label>Describe What Happened</label>
      <textarea placeholder="Tell us what happened step by step — who was involved, what were they doing, what went wrong..." style={{ minHeight: '100px' }} />
    </div>
    <div className="form-group">
      <label>Was Anyone Hurt?</label>
      <select defaultValue="No — No injury">
        <option>No — No injury</option>
        <option>Yes — Minor (first aid only)</option>
        <option>Yes — Needed medical attention</option>
      </select>
    </div>
    <div className="form-group">
      <label>What Did You Do Right Away?</label>
      <textarea placeholder="First aid applied, area secured, told Bosun, stopped work..." />
    </div>
    <div className="form-group">
      <label>Witnesses</label>
      <input type="text" placeholder="Names of anyone who saw what happened" />
    </div>

    <div className="form-grid">
      <div className="form-group">
        <label>Photo Evidence</label>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-camera" />
          Take / Upload Photo
        </button>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={ABOS_USER.bosun}>
          <option>{ABOS_USER.bosun}</option>
          <option>C/O — Chief Officer (if serious)</option>
        </select>
      </div>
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

    <div style={{ marginTop: '20px' }}>
      <PortalCard icon="fa-solid fa-history" title="My Previous Reports" tableBody padding="0">
        <DataTable
          columns={reportColumns}
          rows={PREVIOUS_INCIDENT_REPORTS}
          renderCell={(col, row) => {
            if (col === 'Type') return <StatusBadge variant={row.type}>{row.typeLabel}</StatusBadge>;
            if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
            const keyMap = { Date: 'date', Description: 'description' };
            return row[keyMap[col]];
          }}
        />
      </PortalCard>
    </div>
  </PortalCard>
);

export default IncidentReportScreen;
