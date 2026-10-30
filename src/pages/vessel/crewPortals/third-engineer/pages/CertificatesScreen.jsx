import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CERTS_ROWS } from '../shared/data/thirdEngineerPortalData';

const CertificatesScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers || {};

  return (
    <PortalCard
      icon="fa-solid fa-gear"
      title="My Certificates"
      headerActions={
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenModal?.('m-upload-renewal')}>
          <i className="fa-solid fa-upload" />
          Upload Renewal
        </button>
      }
    >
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
    </PortalCard>
  );
};

export default CertificatesScreen;
