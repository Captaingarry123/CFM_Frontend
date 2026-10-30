import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, PortalTabPanel } from '../../shared';
import { COOK_USER, MEAL_OPTIONS, WASTE_KPIS, WASTE_TRACKER } from '../shared/data/cookStewardPortalData';

const WasteScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const trackerTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-recycle">
        <strong>MARPOL Annex V — Food waste must be segregated.</strong>
        Within 12nm: food waste must be ground to &lt;25mm before discharge. Beyond 12nm: may be discharged as-is. In Special Areas: no discharge permitted.
      </AlertBox>
      <KpiGrid items={WASTE_KPIS} />
      <DataTable
        columns={['Date', 'Meal', 'Food Waste (kg)', 'Type', 'Disposal Method', 'Logged By']}
        rows={WASTE_TRACKER}
        renderCell={(col, row) => {
          const keyMap = {
            Date: 'date', Meal: 'meal', 'Food Waste (kg)': 'foodWasteKg', Type: 'type',
            'Disposal Method': 'disposalMethod', 'Logged By': 'loggedBy',
          };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const recordTab = (
    <>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Record Food Waste</h4>
      <div className="form-grid">
        <div className="form-group"><label>Date</label><input type="date" defaultValue={COOK_USER.reportDate} /></div>
        <div className="form-group">
          <label>Meal</label>
          <select defaultValue="Lunch">{MEAL_OPTIONS.map((m) => <option key={m}>{m}</option>)}</select>
        </div>
        <div className="form-group"><label>Food Waste Weight (kg)</label><input type="number" step="0.1" min={0} defaultValue={0} /></div>
        <div className="form-group">
          <label>Waste Type</label>
          <select defaultValue="Prep waste (peelings, trimmings)">
            <option>Prep waste (peelings, trimmings)</option>
            <option>Leftover food (uneaten)</option>
            <option>Expired food</option>
            <option>Mixed</option>
          </select>
        </div>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Disposal Method</label>
          <select defaultValue="Stored on board (awaiting discharge)">
            <option>Stored on board (awaiting discharge)</option>
            <option>Discharged at sea (&gt;12nm, ground &lt;25mm)</option>
            <option>Discharged at sea (&gt;12nm, as-is)</option>
            <option>Discharged to port reception</option>
          </select>
        </div>
        <div className="form-group">
          <label>Distance from Land</label>
          <select defaultValue="> 12 nautical miles">
            <option>&gt; 12 nautical miles</option>
            <option>3 - 12 nautical miles</option>
            <option>&lt; 3 nautical miles</option>
            <option>In port</option>
            <option>Special Area (no discharge)</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Garbage Record Book Entry</label>
        <textarea placeholder="Entry for Oil Record Book / Garbage Record Book if applicable..." />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-save" /> Log Food Waste</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-recycle" title="Food Waste / MARPOL" padding="0">
      <PortalTabPanel tabGroup="fw" tabPrefix="fw" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Waste Tracker', content: trackerTab },
        { label: 'Record Waste', content: recordTab },
      ]} />
    </PortalCard>
  );
};

export default WasteScreen;
