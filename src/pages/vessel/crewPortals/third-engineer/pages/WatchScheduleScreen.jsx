import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { TE_USER, WATCH_SCHEDULE_ROWS, WATCH_HANDOVER_CHECKLIST } from '../shared/data/thirdEngineerPortalData';

const WatchScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const scheduleTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-clock">
        <strong>3/E Watch:</strong>
        0400-0800 & 1600-2000. Current watch: 0400-0800. Engine room team: 3/E Raj + Oiler Mendez.
      </AlertBox>
      <DataTable
        columns={['Watch', 'Engineer', 'Rating', 'Period', 'Status', 'Action']}
        rows={WATCH_SCHEDULE_ROWS}
        renderCell={(col, row) => {
          if (col === 'Watch' || col === 'Engineer') {
            const val = col === 'Watch' ? row.watch : row.engineer;
            return row.isCurrentWatch ? <span style={{ fontWeight: 600, color: col === 'Watch' ? 'var(--brand)' : undefined }}>{val}</span> : val;
          }
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
          const keyMap = { Rating: 'rating', Period: 'period' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const handoverTab = (
    <>
      <div className="form-grid">
        <div className="form-group"><label>Handing Over</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group">
          <label>Taking Over</label>
          <select defaultValue="2/E Chen Wei"><option>2/E Chen Wei</option><option>4/E Santos</option></select>
        </div>
        <div className="form-group"><label>Date/Time</label><input type="datetime-local" defaultValue="2026-06-19T08:00" /></div>
      </div>
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Engine Room Handover Checklist</h4>
      {WATCH_HANDOVER_CHECKLIST.map((item) => (
        <div key={item.label} className="checklist-item">
          <input type="checkbox" defaultChecked={item.checked} />
          {item.label}
        </div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Handover Notes</label>
        <textarea placeholder="Key information: FO purifier No.1 defective, air comp valve inspect pending, any alarms during watch..." />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-save" /> Complete Handover</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-gear" title="Watch Schedule" padding="0">
      <PortalTabPanel tabGroup="ws" tabPrefix="ws" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Current Schedule', content: scheduleTab },
        { label: 'Watch Handover', content: handoverTab },
      ]} />
    </PortalCard>
  );
};

export default WatchScheduleScreen;
