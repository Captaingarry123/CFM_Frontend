import React from 'react';
import { PortalCard, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { BOSUN_USER, SUBMIT_TO_OPTIONS, TOOLBOX_ATTENDANCE, TOOLBOX_TALKS } from '../shared/data/bosunPortalData';

const talkColumns = ['Date', 'Topic', 'Duration', 'Attendees', 'Status', 'Action'];

const ToolboxScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const recentTab = (
    <DataTable
      columns={talkColumns}
      rows={TOOLBOX_TALKS}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = { Date: 'date', Topic: 'topic', Duration: 'duration', Attendees: 'attendees' };
        return row[keyMap[col]];
      }}
    />
  );

  const newTab = (
    <>
      <div className="form-grid">
        <div className="form-group">
          <label>Date</label>
          <input type="date" defaultValue="2026-06-20" />
        </div>
        <div className="form-group">
          <label>Topic</label>
          <select defaultValue="Working Aloft Safety">
            {['Working Aloft Safety', 'Mooring Safety', 'Heat Stress', 'Enclosed Space Awareness', 'PPE Requirements', 'Other'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Duration (minutes)</label>
          <input type="number" defaultValue="15" />
        </div>
        <div className="form-group">
          <label>Location</label>
          <select defaultValue="Crew Mess">
            {['Crew Mess', 'Forecastle', 'Main Deck', 'Boat Deck'].map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Key Points Discussed</label>
        <textarea placeholder="Main safety points covered..." />
      </div>
      <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Attendance</h4>
      {TOOLBOX_ATTENDANCE.map((person) => (
        <div key={person.name} className="checklist-item">
          <input type="checkbox" defaultChecked={person.present} />
          {person.name}
        </div>
      ))}
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={SUBMIT_TO_OPTIONS[0]}>
          {SUBMIT_TO_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Submit Talk Record</button>
        <button type="button" className="btn btn-outline">Save Draft</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-comments" title="Toolbox Talks" padding="0">
      <PortalTabPanel
        tabGroup="tt"
        tabPrefix="tt"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Recent Talks', content: recentTab },
          { label: 'New Talk', content: newTab },
        ]}
      />
    </PortalCard>
  );
};

export default ToolboxScreen;
