import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { OW_USER, LATEST_ROUND_READINGS, WATCH_PERIODS } from '../data/oilerWiperPortalData';

const readingColumns = ['Equipment', 'Parameter', 'Reading', 'Normal Range', 'Status'];

const RoundsLogScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const latestTab = (
  <>
    <AlertBox variant="info" icon="fa-solid fa-route">
      <strong>Engine room rounds log.</strong>
      Walk-through readings during your watch. Check all running machinery, record temperatures, pressures, and levels. Report abnormalities to OOW (Engineer on Watch).
    </AlertBox>
    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Latest Round — 19-Jun 0800</h4>
    <DataTable
      columns={readingColumns}
      rows={LATEST_ROUND_READINGS}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          Equipment: 'equipment', Parameter: 'parameter', Reading: 'reading', 'Normal Range': 'normalRange',
        };
        return row[keyMap[col]];
      }}
    />
  </>
  );

  const recordTab = (
  <>
    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Record Engine Room Rounds</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Date</label>
        <input type="date" defaultValue={OW_USER.reportDate} />
      </div>
      <div className="form-group">
        <label>Time</label>
        <input type="time" defaultValue="12:00" />
      </div>
      <div className="form-group">
        <label>Watch Period</label>
        <select defaultValue={WATCH_PERIODS[0]}>
          {WATCH_PERIODS.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Main Engine</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Exhaust Temp Avg (°C)</label>
        <input type="number" placeholder="350-420" />
      </div>
      <div className="form-group">
        <label>LO Pressure (bar)</label>
        <input type="number" step="0.1" placeholder="3.5-5.0" />
      </div>
      <div className="form-group">
        <label>Coolant Temp (°C)</label>
        <input type="number" placeholder="70-85" />
      </div>
      <div className="form-group">
        <label>RPM</label>
        <input type="number" placeholder="80-120" />
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Auxiliary Engine (Running)</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Which A/E Running</label>
        <select defaultValue="A/E #1">
          {['A/E #1', 'A/E #2', 'A/E #3', 'A/E #1 + #2'].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Load (kW)</label>
        <input type="number" placeholder="200-500" />
      </div>
      <div className="form-group">
        <label>Exhaust Temp (°C)</label>
        <input type="number" placeholder="300-400" />
      </div>
      <div className="form-group">
        <label>LO Pressure (bar)</label>
        <input type="number" step="0.1" placeholder="3.0-5.0" />
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Other Checks</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Boiler Steam Pressure (bar)</label>
        <input type="number" step="0.1" placeholder="6.0-7.0" />
      </div>
      <div className="form-group">
        <label>Bilge Well Level</label>
        <select defaultValue="Low (normal)">
          <option>Low (normal)</option>
          <option>Medium</option>
          <option>High (alarm)</option>
        </select>
      </div>
      <div className="form-group">
        <label>Steering Gear Oil Level</label>
        <select defaultValue="Normal">
          <option>Normal</option>
          <option>Low — report to OOW</option>
        </select>
      </div>
      <div className="form-group">
        <label>E/R Ambient Temp (°C)</label>
        <input type="number" placeholder="35-45" />
      </div>
    </div>

    <div className="form-group">
      <label>Abnormalities / Notes</label>
      <textarea placeholder="Report any unusual noise, vibration, leaks, smells, alarm activations..." />
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue={`${OW_USER.thirdEngineer} (OOW)`}>
        <option>{OW_USER.thirdEngineer} (OOW)</option>
        <option>{OW_USER.secondEngineer}</option>
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary">
        <i className="fa-solid fa-save" />
        Save Rounds Log
      </button>
    </div>
  </>
  );

  return (
    <PortalCard icon="fa-solid fa-route" title="Engine Room Rounds" padding="0">
      <PortalTabPanel
        tabGroup="rr"
        tabPrefix="rr"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Latest Round', content: latestTab },
          { label: 'Record Round', content: recordTab },
        ]}
      />
    </PortalCard>
  );
};

export default RoundsLogScreen;
