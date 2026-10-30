import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable } from '../../shared';
import { EMERGENCY_KPIS, EMERGENCY_DUTIES, EMERGENCY_CONTACTS } from '../shared/data/oilerWiperPortalData';

const dutyColumns = ['Emergency', 'Your Station', 'Your Duty', 'First Action'];
const contactColumns = ['Contact', 'How to Reach'];

const EmergencyScreen = () => (
  <PortalCard icon="fa-solid fa-bell" title="Emergency Procedures">
    <AlertBox variant="danger" icon="fa-solid fa-bell">
      <strong>KNOW YOUR MUSTER DUTIES.</strong>
      Engine room crew — when alarm sounds, secure your work area, proceed to muster station. Know your emergency escape routes!
    </AlertBox>

    <KpiGrid items={EMERGENCY_KPIS} />

    <DataTable
      columns={dutyColumns}
      rows={EMERGENCY_DUTIES}
      renderCell={(col, row) => {
        if (col === 'Emergency') return <strong>{row.emergency}</strong>;
        const keyMap = { 'Your Station': 'station', 'Your Duty': 'duty', 'First Action': 'firstAction' };
        return row[keyMap[col]];
      }}
    />

    <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>Engine Room Escape Routes</h4>
    <AlertBox variant="danger" icon="fa-solid fa-door-open">
      <strong>PRIMARY:</strong> Main stairway to engine casing deck.
      <strong>SECONDARY:</strong> Emergency escape trunk (aft, port side) — direct to open deck. NEVER use elevator during emergency!
    </AlertBox>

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
        <strong>Muster Station:</strong> Lifeboat No.2, Boat Deck Starboard Side.
      </AlertBox>
    </div>
  </PortalCard>
);

export default EmergencyScreen;
