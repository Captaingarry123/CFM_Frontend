import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CREW_LOCATIONS, CREW_MEMBERS, CREW_ROSTER, TIME_SLOTS } from '../data/bosunPortalData';

const rosterColumns = ['Name', 'Rank', "Today's Assignment", 'Status', 'PPE', 'Action'];

const CrewAssignScreen = () => (
  <PortalCard icon="fa-solid fa-users" title="AB/OS Work Assignment">
    <AlertBox variant="info">
      <strong>Deck Crew Roster:</strong>
      Assign daily tasks, track availability, and manage PPE requirements.
    </AlertBox>
    <DataTable
      columns={rosterColumns}
      rows={CREW_ROSTER}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') {
          return (
            <button type="button" className="btn btn-sm btn-outline" disabled={row.disabled}>
              Edit
            </button>
          );
        }
        const keyMap = {
          Name: 'name', Rank: 'rank', "Today's Assignment": 'todaysAssignment', PPE: 'ppe',
        };
        return row[keyMap[col]];
      }}
    />
    <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>Assign Task</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Crew Member</label>
        <select defaultValue={CREW_MEMBERS[0]}>
          {CREW_MEMBERS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Location</label>
        <select defaultValue={CREW_LOCATIONS[0]}>
          {CREW_LOCATIONS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Time</label>
        <select defaultValue={TIME_SLOTS[1]}>
          {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Task</label>
      <input type="text" placeholder="Task description..." />
    </div>
    <div className="form-group">
      <label>Buddy / Partner</label>
      <select defaultValue="None (solo)">
        <option>None (solo)</option>
        {CREW_MEMBERS.map((c) => <option key={c}>{c}</option>)}
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary">Assign Task</button>
    </div>
  </PortalCard>
);

export default CrewAssignScreen;
