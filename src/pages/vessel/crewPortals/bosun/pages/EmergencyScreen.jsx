import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable } from '../../shared';
import { EMERGENCY_CONTACTS, EMERGENCY_DUTIES, EMERGENCY_KPIS } from '../shared/data/bosunPortalData';

const EmergencyScreen = () => (
  <PortalCard icon="fa-solid fa-bell" title="Emergency Procedures">
    <AlertBox variant="danger" icon="fa-solid fa-bell">
      <strong>EMERGENCY PROCEDURES — Bosun</strong>
      Senior deck rating. Lead the forward muster and mooring party in emergencies.
    </AlertBox>
    <KpiGrid items={EMERGENCY_KPIS} />
    <DataTable
      columns={['Emergency', 'Your Station', 'Primary Duty', 'Equipment']}
      rows={EMERGENCY_DUTIES}
      renderCell={(col, row) => {
        if (col === 'Emergency') return <strong>{row.emergency}</strong>;
        const keyMap = { 'Your Station': 'station', 'Primary Duty': 'primaryDuty', Equipment: 'equipment' };
        return row[keyMap[col]];
      }}
    />
    <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>Emergency Contacts</h4>
    <DataTable
      columns={['Contact', 'Channel / Number']}
      rows={EMERGENCY_CONTACTS}
      renderCell={(col, row) => {
        const keyMap = { Contact: 'contact', 'Channel / Number': 'channelNumber' };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default EmergencyScreen;
