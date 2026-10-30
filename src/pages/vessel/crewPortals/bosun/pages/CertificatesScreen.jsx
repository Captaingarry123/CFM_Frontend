import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CERTIFICATES } from '../shared/data/bosunPortalData';

const CertificatesScreen = () => (
  <PortalCard icon="fa-solid fa-certificate" title="My Certificates">
    <AlertBox variant="info" icon="fa-solid fa-certificate">
      <strong>Certificate Tracker:</strong>
      Keep STCW and flag-state certificates current. Submit renewals to Master for verification.
    </AlertBox>
    <DataTable
      columns={['Certificate', 'Number', 'Issued', 'Expires', 'Authority', 'Status']}
      rows={CERTIFICATES}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          Certificate: 'name', Number: 'number', Issued: 'issued',
          Expires: 'expires', Authority: 'authority',
        };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default CertificatesScreen;
