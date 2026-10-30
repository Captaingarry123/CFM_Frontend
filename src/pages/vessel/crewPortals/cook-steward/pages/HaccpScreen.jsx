import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import {
  HACCP_CHECKLIST_ITEMS, HACCP_COMPLIANCE_KPIS, HACCP_COMPLIANCE_HISTORY, HACCP_EQUIPMENT,
} from '../shared/data/cookStewardPortalData';

const CHECKLIST_CHECKED = 7;

const HaccpScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const checklistTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-shield-virus">
        <strong>Daily HACCP / hygiene checklist.</strong>
        Complete every morning before meal preparation begins. Non-compliance must be reported.
      </AlertBox>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Daily Galley Hygiene Checklist — 19-Jun-2026</h4>
      {HACCP_CHECKLIST_ITEMS.map((item, idx) => (
        <div key={item} className="checklist-item">
          <input type="checkbox" defaultChecked={idx < CHECKLIST_CHECKED} />
          {item}
        </div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Non-Compliance Notes</label>
        <textarea placeholder="Describe any items not meeting standard..." />
      </div>
      <div className="form-group">
        <label>Completed By</label>
        <select defaultValue="C/Cook Santos, Miguel">
          <option>C/Cook Santos, Miguel</option>
          <option>Messman Reyes, Marco</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-check" /> Submit Daily Checklist</button>
      </div>
    </>
  );

  const historyTab = (
    <>
      <KpiGrid items={HACCP_COMPLIANCE_KPIS} />
      <DataTable
        columns={['Date', 'Checklist Items', 'Completed', 'Score', 'By', 'Notes']}
        rows={HACCP_COMPLIANCE_HISTORY}
        renderCell={(col, row) => {
          if (col === 'Score') return <StatusBadge variant={row.score}>{row.scoreLabel}</StatusBadge>;
          const keyMap = { Date: 'date', 'Checklist Items': 'checklistItems', Completed: 'completed', By: 'by', Notes: 'notes' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const equipmentTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-wrench">
        <strong>Galley equipment status.</strong>
        Report any defective equipment to C/E for repair.
      </AlertBox>
      <DataTable
        columns={['Equipment', 'Location', 'Last Service', 'Next Service', 'Status']}
        rows={HACCP_EQUIPMENT}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { Equipment: 'equipment', Location: 'location', 'Last Service': 'lastService', 'Next Service': 'nextService' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-shield-virus" title="Galley Hygiene / HACCP" padding="0">
      <PortalTabPanel tabGroup="hc" tabPrefix="hc" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Daily Checklist', content: checklistTab },
        { label: 'Compliance History', content: historyTab },
        { label: 'Equipment', content: equipmentTab },
      ]} />
    </PortalCard>
  );
};

export default HaccpScreen;
