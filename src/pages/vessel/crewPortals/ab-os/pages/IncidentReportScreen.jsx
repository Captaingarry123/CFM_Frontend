import React from 'react';
import { PortalCard, DataTable, StatusBadge } from '../../shared';
import { PREVIOUS_INCIDENT_REPORTS } from '../shared/data/abosPortalData';

const reportColumns = ['Date', 'Type', 'Description', 'Status'];

const IncidentReportScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers || {};

  return (
    <PortalCard
      icon="fa-solid fa-burst"
      title="Incident / Near Miss"
      headerActions={
        <button type="button" className="btn btn-sm btn-danger" onClick={() => onOpenModal?.('m-incident-report')}>
          <i className="fa-solid fa-plus" />
          Report Incident
        </button>
      }
      tableBody
      padding="0"
    >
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
  );
};

export default IncidentReportScreen;
