import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable } from '../../shared';
import { EMERGENCY_KPIS, EMERGENCY_MUSTER_DUTIES, EMERGENCY_CONTACTS } from '../shared/data/thirdEngineerPortalData';

const EmergencyScreen = () => (
  <PortalCard icon="fa-solid fa-gear" title="Emergency Situations">
    <AlertBox variant="danger" icon="fa-solid fa-bell">
      <strong>EMERGENCY PROCEDURES — 3rd Engineer</strong>
      <br />
      Know your duties. React immediately. Follow the Muster List.
    </AlertBox>

    <KpiGrid items={EMERGENCY_KPIS} />

    <h4 style={{ margin: '14px 22px 10px', fontSize: '14px' }}>3/E Muster List Duties</h4>
    <DataTable
      columns={['Emergency', 'Station', 'Primary Duty', 'Equipment']}
      rows={EMERGENCY_MUSTER_DUTIES}
      renderCell={(col, row) => {
        const keyMap = { Emergency: 'emergency', Station: 'station', 'Primary Duty': 'primaryDuty', Equipment: 'equipment' };
        return row[keyMap[col]];
      }}
    />

    <h4 style={{ margin: '18px 22px 10px', fontSize: '14px' }}>Emergency Contacts</h4>
    <DataTable
      columns={['Contact', 'Channel / Number', 'When']}
      rows={EMERGENCY_CONTACTS}
      renderCell={(col, row) => {
        const keyMap = { Contact: 'contact', 'Channel / Number': 'channel', When: 'when' };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default EmergencyScreen;
