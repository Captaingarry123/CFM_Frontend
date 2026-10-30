import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable } from '../../shared';
import { EMERGENCY_KPIS, EMERGENCY_DUTIES, EMERGENCY_CONTACTS } from '../shared/data/abosPortalData';

const dutyColumns = ['Emergency', 'Your Station', 'Your Duty', 'Equipment to Bring'];
const contactColumns = ['Contact', 'How to Reach'];

const EmergencyScreen = () => (
  <PortalCard icon="fa-solid fa-bell" title="Emergency Procedures">
    <AlertBox variant="danger" icon="fa-solid fa-bell">
      <strong>KNOW YOUR MUSTER DUTIES.</strong>
      When the alarm sounds, go to your assigned station immediately with your lifejacket.
    </AlertBox>

    <KpiGrid items={EMERGENCY_KPIS} />

    <DataTable
      columns={dutyColumns}
      rows={EMERGENCY_DUTIES}
      renderCell={(col, row) => {
        if (col === 'Emergency') return <strong>{row.emergency}</strong>;
        const keyMap = {
          'Your Station': 'station',
          'Your Duty': 'duty',
          'Equipment to Bring': 'equipment',
        };
        return row[keyMap[col]];
      }}
    />

    <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>Emergency Contacts</h4>
    <DataTable
      columns={contactColumns}
      rows={EMERGENCY_CONTACTS}
      renderCell={(col, row) => {
        const keyMap = { Contact: 'contact', 'How to Reach': 'reach' };
        return row[keyMap[col]];
      }}
    />

    <div style={{ marginTop: '16px' }}>
      <AlertBox variant="warning" icon="fa-solid fa-location-dot">
        <strong>Your Lifejacket:</strong> Cabin locker.
        <strong>Immersion Suit:</strong> Cabin locker.
        <strong>Muster Station:</strong> Lifeboat No.1, Boat Deck Port Side.
      </AlertBox>
    </div>
  </PortalCard>
);

export default EmergencyScreen;
