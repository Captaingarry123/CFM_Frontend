import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CERTIFICATES } from '../shared/data/abosPortalData';

const certColumns = ['Certificate', 'Number', 'Issued', 'Expires', 'Authority', 'Status'];

const CertificatesScreen = () => (
  <PortalCard icon="fa-solid fa-certificate" title="My Certificates">
    <AlertBox variant="info" icon="fa-solid fa-certificate">
      <strong>Your STCW and flag-state certificates.</strong>
      Check expiry dates. If renewal needed, inform Bosun who will forward to Master.
    </AlertBox>

    <DataTable
      columns={certColumns}
      rows={CERTIFICATES}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          Certificate: 'name',
          Number: 'number',
          Issued: 'issued',
          Expires: 'expires',
          Authority: 'authority',
        };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default CertificatesScreen;
