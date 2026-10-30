import React from 'react';
import { PortalCard, AlertBox, DataTable, PortalTabPanel } from '../../shared';
import { TE_USER, ENGINE_LOG_ENTRIES } from '../shared/data/thirdEngineerPortalData';

const EVENT_TYPES = [
  'Watch Commenced/Ended', 'Machinery Start/Stop', 'Generator Changeover', 'Readings Taken',
  'Tank Transfer', 'Bilge Pumping', 'Purifier Operation', 'Incinerator Operation', 'Alarm',
  'Maintenance', 'Bunkering', 'Speed/RPM Change', 'Other',
];

const EngineLogScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const entriesTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-book">
        <strong>Engine Room Log:</strong>
        Record all significant events, machinery status changes, and operations during watch. Entries are permanent.
      </AlertBox>
      <DataTable
        columns={['Time', 'Event', 'Details', 'Engineer', 'Action']}
        rows={ENGINE_LOG_ENTRIES}
        renderCell={(col, row) => {
          if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
          const keyMap = { Time: 'time', Event: 'event', Details: 'details', Engineer: 'engineer' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const newEntryTab = (
    <>
      <div className="form-grid">
        <div className="form-group"><label>Date</label><input type="date" defaultValue={TE_USER.reportDate} /></div>
        <div className="form-group"><label>Time</label><input type="time" defaultValue="08:00" /></div>
        <div className="form-group">
          <label>Event Type</label>
          <select defaultValue="Select..."><option>Select...</option>{EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </div>
        <div className="form-group"><label>Engineer</label><input type="text" defaultValue={TE_USER.fullName} /></div>
      </div>
      <div className="form-group"><label>Log Entry</label><textarea placeholder="Describe the event in detail..." style={{ minHeight: '80px' }} /></div>
      <div className="form-group"><label>M/E RPM</label><input type="number" placeholder="105" /></div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-save" /> Record Entry</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-gear" title="Engine Log" padding="0">
      <PortalTabPanel tabGroup="el" tabPrefix="el" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Log Entries', content: entriesTab },
        { label: 'New Entry', content: newEntryTab },
      ]} />
    </PortalCard>
  );
};

export default EngineLogScreen;
