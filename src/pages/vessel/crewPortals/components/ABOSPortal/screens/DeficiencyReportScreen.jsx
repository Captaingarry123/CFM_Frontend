import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { ABOS_USER, DEFICIENCY_LOCATIONS, PREVIOUS_DEFICIENCY_REPORTS } from '../data/abosPortalData';

const reportColumns = ['Date', 'Location', 'Description', 'Severity', 'Status'];

const DeficiencyReportScreen = () => (
  <PortalCard icon="fa-solid fa-triangle-exclamation" title="Deficiency Report">
    <AlertBox variant="warning" icon="fa-solid fa-triangle-exclamation">
      <strong>Report any equipment defect, damage, or unsafe condition you find during work.</strong>
      Your report goes directly to Bosun for action.
    </AlertBox>

    <div className="form-grid">
      <div className="form-group">
        <label>Area / Location</label>
        <select defaultValue={DEFICIENCY_LOCATIONS[0]}>
          {DEFICIENCY_LOCATIONS.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Reported By</label>
        <input type="text" defaultValue={ABOS_USER.name} readOnly />
      </div>
      <div className="form-group">
        <label>Date Found</label>
        <input type="date" defaultValue={ABOS_USER.reportDate} />
      </div>
      <div className="form-group">
        <label>Time Found</label>
        <input type="time" defaultValue="09:30" />
      </div>
    </div>

    <div className="form-group">
      <label>What Did You Find?</label>
      <textarea placeholder="Describe what's wrong — broken, damaged, leaking, corroded, loose, missing..." style={{ minHeight: '100px' }} />
    </div>
    <div className="form-group">
      <label>How Serious Is It?</label>
      <select defaultValue="Low — Cosmetic / minor, no safety risk">
        <option>Low — Cosmetic / minor, no safety risk</option>
        <option>Medium — Needs repair but not urgent</option>
        <option>Urgent — Safety risk, needs immediate attention</option>
      </select>
    </div>
    <div className="form-group">
      <label>What Did You Do Immediately?</label>
      <textarea placeholder="Any temporary fix, area secured, warning sign placed, told someone..." />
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
        </select>
      </div>
    </div>

    <div className="form-actions">
      <button type="button" className="btn btn-primary">
        <i className="fa-solid fa-paper-plane" />
        Submit Deficiency Report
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
          rows={PREVIOUS_DEFICIENCY_REPORTS}
          renderCell={(col, row) => {
            if (col === 'Severity') return <StatusBadge variant={row.severity}>{row.severityLabel}</StatusBadge>;
            if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
            const keyMap = { Date: 'date', Location: 'location', Description: 'description' };
            return row[keyMap[col]];
          }}
        />
      </PortalCard>
    </div>
  </PortalCard>
);

export default DeficiencyReportScreen;
