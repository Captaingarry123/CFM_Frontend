import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { COOK_USER, MEAL_LOG_HISTORY, MEAL_OPTIONS } from '../shared/data/cookStewardPortalData';

const MealLogScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const historyTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-clipboard-list">
        <strong>Log each meal after service.</strong>
        Record headcount, feedback, leftovers. This data feeds the food waste tracker and helps with provisioning.
      </AlertBox>
      <DataTable
        columns={['Date', 'Meal', 'Headcount', 'Served', 'Leftover', 'Feedback', 'Logged By']}
        rows={MEAL_LOG_HISTORY}
        renderCell={(col, row) => {
          if (col === 'Feedback') return <StatusBadge variant={row.feedback}>{row.feedbackLabel}</StatusBadge>;
          const keyMap = { Date: 'date', Meal: 'meal', Headcount: 'headcount', Served: 'served', Leftover: 'leftover', 'Logged By': 'loggedBy' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const logTab = (
    <>
      <div className="form-grid">
        <div className="form-group"><label>Date</label><input type="date" defaultValue={COOK_USER.reportDate} /></div>
        <div className="form-group">
          <label>Meal</label>
          <select defaultValue="Dinner">{MEAL_OPTIONS.map((m) => <option key={m}>{m}</option>)}</select>
        </div>
        <div className="form-group"><label>Headcount Served</label><input type="number" defaultValue={22} /></div>
        <div className="form-group"><label>Total Crew On Board</label><input type="number" defaultValue={22} /></div>
      </div>
      <div className="form-group"><label>Menu Served</label><textarea defaultValue="Fish fillet, mashed potato, salad, fresh bread" /></div>
      <div className="form-group"><label>Leftover (kg)</label><input type="number" step="0.1" defaultValue={0} /></div>
      <div className="form-group">
        <label>Crew Feedback</label>
        <select defaultValue="Good">{['Excellent', 'Good', 'Average', 'Poor'].map((f) => <option key={f}>{f}</option>)}</select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Log Meal</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-clipboard-list" title="Meal Service Log" padding="0">
      <PortalTabPanel tabGroup="ml" tabPrefix="ml" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Service History', content: historyTab },
        { label: 'Log Meal', content: logTab },
      ]} />
    </PortalCard>
  );
};

export default MealLogScreen;
