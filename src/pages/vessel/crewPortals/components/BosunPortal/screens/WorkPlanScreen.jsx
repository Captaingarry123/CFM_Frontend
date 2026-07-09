import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge } from '../../shared';
import { CREW_LOCATIONS, CREW_MEMBERS, TIME_SLOTS, WORK_PLAN_SCHEDULE } from '../data/bosunPortalData';

const scheduleColumns = ['Time', 'Task', 'Location', 'Crew Assigned', 'Equipment', 'Status'];

const WorkPlanScreen = () => (
  <PortalCard icon="fa-solid fa-clipboard-list" title="Daily Work Plan">
    <AlertBox variant="info">
      <strong>Day Work Hours:</strong>
      0600-1800. Plan tasks for deck crew considering weather, port proximity, and ongoing PMS jobs.
    </AlertBox>
    <DataTable
      columns={scheduleColumns}
      rows={WORK_PLAN_SCHEDULE}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          Time: 'time', Task: 'task', Location: 'location',
          'Crew Assigned': 'crewAssigned', Equipment: 'equipment',
        };
        return row[keyMap[col]];
      }}
    />
    <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>Add Task</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Task Description</label>
        <input type="text" placeholder="e.g. Deck painting fwd bollards" />
      </div>
      <div className="form-group">
        <label>Time</label>
        <select defaultValue={TIME_SLOTS[1]}>
          {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Location</label>
        <select defaultValue={CREW_LOCATIONS[0]}>
          {CREW_LOCATIONS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Priority</label>
        <select defaultValue="Normal">
          {['Urgent', 'Normal', 'Routine'].map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Crew</label>
      <select multiple defaultValue={[CREW_MEMBERS[0]]}>
        {CREW_MEMBERS.map((c) => <option key={c}>{c}</option>)}
      </select>
    </div>
    <div className="form-group">
      <label>Equipment Needed</label>
      <input type="text" placeholder="Tools, PPE, equipment..." />
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary">Add to Plan</button>
    </div>
  </PortalCard>
);

export default WorkPlanScreen;
