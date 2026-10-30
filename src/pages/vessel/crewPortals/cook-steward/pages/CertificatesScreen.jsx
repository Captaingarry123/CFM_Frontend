import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CERTIFICATES } from '../shared/data/cookStewardPortalData';

const CertificatesScreen = () => (
  <PortalCard icon="fa-solid fa-certificate" title="My Certificates">
    <AlertBox variant="info" icon="fa-solid fa-certificate">
      <strong>Your certificates and qualifications.</strong>
      Ship&apos;s Cook Certificate is mandatory under STCW/MLC. Inform Master before any certificate expires.
    </AlertBox>
    <DataTable
      columns={['Certificate', 'Number', 'Issued', 'Expires', 'Authority', 'Status']}
      rows={CERTIFICATES}
      renderCell={(col, row) => {
        if (col === 'Certificate') return row.highlight ? <strong>{row.name}</strong> : row.name;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = { Number: 'number', Issued: 'issued', Expires: 'expires', Authority: 'authority' };
        return row[keyMap[col]];
      }}
    />
    <AlertBox variant="danger" icon="fa-solid fa-exclamation-circle">
      <strong>5 STCW certificates expired!</strong>
      BST, PSC, AFF, MFA, ISPS all expired Jan-Mar 2025. Renewal required at next crew change. Notify Master and company HR immediately.
    </AlertBox>
  </PortalCard>
);

export default CertificatesScreen;
