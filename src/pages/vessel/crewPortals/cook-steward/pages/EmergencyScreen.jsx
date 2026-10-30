import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable } from '../../shared';
import {
  EMERGENCY_KPIS, EMERGENCY_DUTIES, GALLEY_SHUTDOWN_CHECKLIST, EMERGENCY_CONTACTS,
} from '../shared/data/cookStewardPortalData';

const EmergencyScreen = () => (
  <PortalCard icon="fa-solid fa-bell" title="Emergency Procedures">
    <AlertBox variant="danger" icon="fa-solid fa-bell">
      <strong>KNOW YOUR MUSTER DUTIES.</strong>
      When alarm sounds, secure galley (shut off gas, close fire dampers) then proceed to muster station.
    </AlertBox>

    <KpiGrid items={EMERGENCY_KPIS} />

    <DataTable
      columns={['Emergency', 'Your Station', 'Your Duty', 'First Action']}
      rows={EMERGENCY_DUTIES}
      renderCell={(col, row) => {
        if (col === 'Emergency') return <strong>{row.emergency}</strong>;
        const keyMap = { 'Your Station': 'station', 'Your Duty': 'duty', 'First Action': 'firstAction' };
        return row[keyMap[col]];
      }}
    />

    <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>Galley Emergency Shut-Down Procedure</h4>
    {GALLEY_SHUTDOWN_CHECKLIST.map((item, idx) => (
      <div key={item} className="checklist-item">
        <input type="checkbox" />
        {idx + 1}. {item}
      </div>
    ))}

    <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>Emergency Contacts</h4>
    <DataTable
      columns={['Contact', 'How to Reach']}
      rows={EMERGENCY_CONTACTS}
      renderCell={(col, row) => {
        const keyMap = { Contact: 'contact', 'How to Reach': 'howToReach' };
        return row[keyMap[col]];
      }}
    />

    <div style={{ marginTop: '16px' }}>
      <AlertBox variant="warning" icon="fa-solid fa-location-dot">
        <strong>Your Lifejacket:</strong> Galley locker.
        <strong>Immersion Suit:</strong> Cabin locker.
        <strong>Muster Station:</strong> Lifeboat No.2, Boat Deck Starboard Side.
        <strong>Emergency Food Box:</strong> Pantry top shelf, sealed container.
      </AlertBox>
    </div>
  </PortalCard>
);

export default EmergencyScreen;
