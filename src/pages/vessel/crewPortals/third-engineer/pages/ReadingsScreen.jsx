import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { TE_USER, READINGS_LATEST_ROWS, READINGS_LATEST_HEADER } from '../shared/data/thirdEngineerPortalData';

const ReadingsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const latestTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-temperature-half">
        <strong>Machinery Readings:</strong>
        Take comprehensive readings every watch. Record M/E, generators, purifiers, and auxiliary systems. Report any abnormal values to 2/E immediately.
      </AlertBox>
      <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>{READINGS_LATEST_HEADER}</h4>
      <DataTable
        columns={['Equipment', 'Parameter', 'Value', 'Normal Range', 'Status']}
        rows={READINGS_LATEST_ROWS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = { Equipment: 'equipment', Parameter: 'parameter', Value: 'value', 'Normal Range': 'normalRange' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const recordTab = (
    <>
      <h4>Main Engine Readings</h4>
      <div className="form-grid">
        <div className="form-group"><label>Date/Time</label><input type="datetime-local" defaultValue="2026-06-19T08:00" /></div>
        <div className="form-group"><label>Recorded By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>M/E RPM</label><input type="number" placeholder="105" /></div>
        <div className="form-group"><label>M/E Power (kW)</label><input type="number" placeholder="5800" /></div>
      </div>
      <div className="form-grid">
        <div className="form-group"><label>Scav Air Press (bar)</label><input type="number" step="0.1" placeholder="1.2" /></div>
        <div className="form-group"><label>Exh Gas Temp Avg (°C)</label><input type="number" placeholder="285" /></div>
        <div className="form-group"><label>LO Press (bar)</label><input type="number" step="0.1" placeholder="3.2" /></div>
        <div className="form-group"><label>LO Temp (°C)</label><input type="number" placeholder="45" /></div>
      </div>
      <div className="form-grid">
        <div className="form-group"><label>JW Temp In (°C)</label><input type="number" placeholder="72" /></div>
        <div className="form-group"><label>JW Temp Out (°C)</label><input type="number" placeholder="78" /></div>
        <div className="form-group"><label>FO Inlet Press (bar)</label><input type="number" step="0.1" placeholder="8.0" /></div>
        <div className="form-group"><label>FO Inlet Temp (°C)</label><input type="number" placeholder="135" /></div>
      </div>
      <h4>Tank Levels</h4>
      <div className="form-grid">
        <div className="form-group"><label>FO Settling Tank (%)</label><input type="number" placeholder="65" /></div>
        <div className="form-group"><label>FO Service Tank (%)</label><input type="number" placeholder="80" /></div>
        <div className="form-group"><label>ME LO Sump (mm)</label><input type="number" placeholder="1850" /></div>
        <div className="form-group"><label>FW Tank (%)</label><input type="number" placeholder="85" /></div>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Bilge Well Level</label>
          <select defaultValue="Normal"><option>Normal</option><option>Slightly High</option><option>High — Investigate</option></select>
        </div>
        <div className="form-group"><label>Sludge Tank (%)</label><input type="number" placeholder="45" /></div>
        <div className="form-group">
          <label>Stern Tube LO Level</label>
          <select defaultValue="Normal"><option>Normal</option><option>Low — Top up needed</option></select>
        </div>
      </div>
      <div className="form-group"><label>Remarks / Abnormalities</label><textarea placeholder="Note any abnormal readings, alarms, or concerns..." /></div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-save" /> Save All Readings</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-gear" title="Machinery Readings" padding="0">
      <PortalTabPanel tabGroup="rd" tabPrefix="rd" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Latest Readings', content: latestTab },
        { label: 'Record Readings', content: recordTab },
      ]} />
    </PortalCard>
  );
};

export default ReadingsScreen;
