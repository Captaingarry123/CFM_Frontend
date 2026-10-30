import React from 'react';
import { PortalCard, DataTable, StatusBadge } from '../../shared';
import { PREVIOUS_DEFICIENCY_REPORTS } from '../shared/data/abosPortalData';

const reportColumns = ['Date', 'Location', 'Description', 'Severity', 'Status'];

const DeficiencyReportScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers || {};

  return (
    <PortalCard
      icon="fa-solid fa-triangle-exclamation"
      title="Deficiency Report"
      headerActions={
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenModal?.('m-def-report')}>
          <i className="fa-solid fa-plus" />
          Report Deficiency
        </button>
      }
      tableBody
      padding="0"
    >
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
  );
};

export default DeficiencyReportScreen;
