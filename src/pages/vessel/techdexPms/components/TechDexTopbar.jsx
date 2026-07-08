import React from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';

export default function TechDexTopbar() {
  const { notificationCount, openRaise, setNotificationsOpen } = useTechDexPms();

  return (
    <div className="topbar">
      <div className="tb-left">
        <i className="fa-solid fa-anchor logo" aria-hidden />
        <div className="name">
          CrewDex PMS
          <small>Maintenance Workspace · v11.0</small>
        </div>
      </div>
      <div className="tb-right">
        <span className="bg-chip" title="Equipment register (SFI / CDX UID)">
          <i className="fa-solid fa-circle" aria-hidden /> Equipment register
        </span>
        <span className="bg-chip" title="365-day scheduling engine">
          <i className="fa-solid fa-circle" aria-hidden /> Scheduling engine
        </span>
        <span className="bg-chip" title="Failure reporting (ISM)">
          <i className="fa-solid fa-circle" aria-hidden /> Failure reporting
        </span>
        <button
          type="button"
          className="notif-bell"
          onClick={() => setNotificationsOpen(true)}
          aria-label="Notifications"
        >
          <i className="fa-solid fa-bell" aria-hidden />
          {notificationCount > 0 ? <span className="notif-badge">{notificationCount}</span> : null}
        </button>
        <select className="vessel-sel" defaultValue="aurora" aria-label="Vessel">
          <option value="aurora">MV Nordic Aurora — IMO 9234567</option>
          <option value="voyager">MV Pacific Voyager — IMO 9876543</option>
        </select>
        <button type="button" className="nsj-btn" onClick={openRaise}>
          <i className="fa-solid fa-triangle-exclamation" aria-hidden /> Create Non-Scheduled Job
        </button>
      </div>
    </div>
  );
}
