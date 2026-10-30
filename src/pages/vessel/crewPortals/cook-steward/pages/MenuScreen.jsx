import React from 'react';
import { PortalCard, AlertBox, DataTable, PortalTabPanel } from '../../shared';
import { MENU_WEEKLY_PLAN } from '../shared/data/cookStewardPortalData';

const MenuScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const weekCols = ['Day', 'Breakfast', 'Lunch', 'Dinner', 'Night Snack'];

  const weekTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-book-open">
        <strong>Weekly Menu Plan — Week 25 (16-22 Jun 2026).</strong>
        Approved by Master. Covers all dietary requirements for 22 crew.
      </AlertBox>
      <DataTable
        columns={weekCols}
        rows={MENU_WEEKLY_PLAN}
        renderCell={(col, row) => {
          const keyMap = { Day: 'day', Breakfast: 'breakfast', Lunch: 'lunch', Dinner: 'dinner', 'Night Snack': 'nightSnack' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const planTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-pen">
        <strong>Plan next week&apos;s menu.</strong>
        Consider crew preferences, dietary requirements, available provisions, and cultural variety. Submit to Master for approval.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Week</label>
          <select defaultValue="Week 26 (23-29 Jun 2026)">
            <option>Week 26 (23-29 Jun 2026)</option>
            <option>Week 27 (30 Jun - 06 Jul 2026)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Crew Count</label>
          <input type="number" defaultValue={22} />
        </div>
      </div>
      <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Monday</h4>
      <div className="form-grid">
        <div className="form-group"><label>Breakfast</label><input type="text" placeholder="e.g. Congee, eggs, toast, fruit" /></div>
        <div className="form-group"><label>Lunch</label><input type="text" placeholder="e.g. Beef stew, rice, vegetables" /></div>
        <div className="form-group"><label>Dinner</label><input type="text" placeholder="e.g. Pasta carbonara, salad, bread" /></div>
        <div className="form-group"><label>Night Snack</label><input type="text" placeholder="e.g. Sandwiches, fruit" /></div>
      </div>
      <div className="form-group">
        <label>Dietary Notes</label>
        <textarea placeholder="e.g. 2 crew halal, 1 vegetarian, 1 no shellfish allergy..." />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Submit Menu to Master</button>
        <button type="button" className="btn btn-outline">Save Draft</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-book-open" title="Menu Planning" padding="0">
      <PortalTabPanel tabGroup="mn" tabPrefix="mn" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: "This Week's Menu", content: weekTab },
        { label: 'Plan New Menu', content: planTab },
      ]} />
    </PortalCard>
  );
};

export default MenuScreen;
