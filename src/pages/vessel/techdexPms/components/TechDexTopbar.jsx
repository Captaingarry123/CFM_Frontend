import React from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';
import VesselSelect from './VesselSelect';

export default function TechDexTopbar() {
  const { notificationCount, setNotificationsOpen } = useTechDexPms();

  return (
    <div className="topbar">
      <div className="tb-left">
        <i className="fa-solid fa-anchor logo" aria-hidden />
        <div className="name">
          DexCentral PMS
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
        <VesselSelect />
        <span className="nsj-btn nsj-btn--inert" aria-disabled="true">
          <i className="fa-solid fa-triangle-exclamation" aria-hidden /> Create Non-Scheduled Job
        </span>
      </div>
    </div>
  );
}
