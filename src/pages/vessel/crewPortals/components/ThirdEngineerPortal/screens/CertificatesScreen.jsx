import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CERTS_ROWS } from '../data/thirdEngineerPortalData';

const CertificatesScreen = () => (
  <PortalCard icon="fa-solid fa-gear" title="My Certificates">
    <AlertBox variant="info" icon="fa-solid fa-certificate">
      <strong>Certificate Tracker:</strong>
      Monitor your STCW and flag-state certificates. Upload renewals and submit to Master/DPA for verification.
    </AlertBox>
    <DataTable
      columns={['Certificate', 'Number', 'Issued', 'Expires', 'Issuing Authority', 'Status', 'Action']}
      rows={CERTS_ROWS}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = { Certificate: 'certificate', Number: 'number', Issued: 'issued', Expires: 'expires', 'Issuing Authority': 'authority' };
        return row[keyMap[col]];
      }}
    />
    <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>Upload Renewal</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Certificate</label>
        <select defaultValue="Select certificate...">
          <option>Select certificate...</option>
          <option>Panama Endorsement — Expired</option>
        </select>
      </div>
      <div className="form-group"><label>New Certificate No.</label><input type="text" placeholder="New certificate number" /></div>
      <div className="form-group"><label>Issue Date</label><input type="date" /></div>
      <div className="form-group"><label>Expiry Date</label><input type="date" /></div>
    </div>
    <div className="form-grid">
      <div className="form-group"><label>Certificate Scan</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-upload" /> Upload Scan</button></div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue="Master — Capt. Anderson">
          <option>Master — Capt. Anderson</option>
          <option>DPA Office</option>
        </select>
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Renewal</button>
    </div>
  </PortalCard>
);

export default CertificatesScreen;
