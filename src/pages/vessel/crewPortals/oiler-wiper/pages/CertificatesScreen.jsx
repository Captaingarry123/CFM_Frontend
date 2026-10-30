import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CERTIFICATES } from '../shared/data/oilerWiperPortalData';

const certColumns = ['Certificate', 'Number', 'Issued', 'Expires', 'Authority', 'Status'];

const CertificatesScreen = () => (
  <PortalCard icon="fa-solid fa-certificate" title="My Certificates">
    <AlertBox variant="info" icon="fa-solid fa-certificate">
      <strong>Your STCW and flag-state certificates.</strong>
      Check expiry dates. If renewal needed, inform 3/E who will forward to C/E and Master.
    </AlertBox>

    <DataTable
      columns={certColumns}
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

    <AlertBox variant="warning" icon="fa-solid fa-clock">
      <strong>AFF certificate expiring 15-Mar-2026.</strong>
      Plan renewal at next crew change. Inform 3/E.
    </AlertBox>
  </PortalCard>
);

export default CertificatesScreen;
