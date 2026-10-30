import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { STAFF_ROSTER } from '../shared/data/cookStewardPortalData';

const StaffScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const rosterTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-users">
        <strong>Galley staff roster.</strong>
        Assign daily tasks to Steward and Messman. You supervise all catering department crew.
      </AlertBox>
      <DataTable
        columns={['Name', 'Rank', 'Nationality', 'Duty Hours', "Today's Task", 'Status']}
        rows={STAFF_ROSTER}
        renderCell={(col, row) => {
          if (col === 'Name') return row.highlight ? <strong>{row.name}</strong> : row.name;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { Rank: 'rank', Nationality: 'nationality', 'Duty Hours': 'dutyHours', "Today's Task": 'todaysTask' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const assignTab = (
    <>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Assign Tasks — Tomorrow</h4>
      <div className="form-grid">
        <div className="form-group"><label>Date</label><input type="date" defaultValue="2026-06-20" /></div>
        <div className="form-group">
          <label>Assign To</label>
          <select defaultValue="Garcia, Jose (Steward)">
            <option>Garcia, Jose (Steward)</option>
            <option>Reyes, Marco (Messman)</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Morning Tasks (0600-1200)</label>
        <textarea defaultValue="Set up breakfast 0630, serve officers mess 0700-0800, clean officer cabins" />
      </div>
      <div className="form-group">
        <label>Afternoon Tasks (1200-1800)</label>
        <textarea defaultValue="Serve lunch 1200-1300, laundry collection, mess room deep clean" />
      </div>
      <div className="form-group">
        <label>Special Instructions</label>
        <textarea placeholder="e.g. Shanghai arrival tomorrow — prepare for port provisioning, extra cleaning for visitors..." />
      </div>
      <div className="form-group">
        <label>PPE Required</label>
        <div className="checklist-item"><input type="checkbox" defaultChecked /> Apron</div>
        <div className="checklist-item"><input type="checkbox" defaultChecked /> Gloves (food handling)</div>
        <div className="checklist-item"><input type="checkbox" defaultChecked /> Hairnet</div>
        <div className="checklist-item"><input type="checkbox" /> Heat-resistant gloves (baking)</div>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Assign Tasks</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-users" title="Messman Assignment" padding="0">
      <PortalTabPanel tabGroup="st" tabPrefix="st" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Staff Roster', content: rosterTab },
        { label: 'Assign Tasks', content: assignTab },
      ]} />
    </PortalCard>
  );
};

export default StaffScreen;
