import React from 'react';

const SettingsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-sliders" style={{ color: 'var(--gy)' }}></i>
                  Settings & Audit Log
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('st', 0)}>
                  Profile
                </button>
                <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('st', 1)}>
                  Notifications
                </button>
                <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('st', 2)}>
                  Audit Log
                </button>
              </div>
              <div className={`tp${(activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Name
                    </label>
                    <input className="eto-readonly" type="text" id="eto-profile-name" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Rank
                    </label>
                    <input className="eto-readonly" type="text" id="eto-profile-rank" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel
                    </label>
                    <input className="eto-readonly" type="text" id="eto-profile-vessel" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      IMO Number
                    </label>
                    <input className="eto-readonly" type="text" id="eto-profile-imo" value="9876543" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Email
                    </label>
                    <input type="email" id="eto-profile-email" />
                  </div>
                  <div className="form-group">
                    <label>
                      Language
                    </label>
                    <select>
                      <option>
                        English
                      </option>
                      <option>
                        Russian
                      </option>
                      <option>
                        Korean
                      </option>
                      <option>
                        Filipino
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Time Zone
                    </label>
                    <select>
                      <option>
                        UTC+8 (Ship Time)
                      </option>
                      <option>
                        UTC+3 (MSK)
                      </option>
                      <option>
                        UTC+0 (GMT)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Theme
                    </label>
                    <select>
                      <option>
                        Indigo (Default)
                      </option>
                      <option>
                        Dark
                      </option>
                      <option>
                        Light
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Save Settings
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} id="st-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Notification Preferences
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Notification Type
                      </th>
                      <th>
                        In-App
                      </th>
                      <th>
                        Email
                      </th>
                      <th>
                        Push
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Critical Alarms (AMS)
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Work Order Updates
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PMS Due Reminders
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Requisition Status
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore Messages
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AI Alerts
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cyber Security Alerts
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Save Preferences
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} id="st-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Date Range
                    </label>
                    <select>
                      <option>
                        Today
                      </option>
                      <option>
                        Last 7 Days
                      </option>
                      <option>
                        Last 30 Days
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Action Type
                    </label>
                    <select>
                      <option>
                        All Actions
                      </option>
                      <option>
                        Create
                      </option>
                      <option>
                        Update
                      </option>
                      <option>
                        Approve
                      </option>
                      <option>
                        Delete
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Timestamp
                      </th>
                      <th>
                        User
                      </th>
                      <th>
                        Action
                      </th>
                      <th>
                        Module
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun 09:00
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Create
                      </td>
                      <td>
                        PTW
                      </td>
                      <td>
                        Requested PTW-2024-045 for MSB terminal work
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun 06:00
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Submit
                      </td>
                      <td>
                        Electrical Log
                      </td>
                      <td>
                        Morning round â€” all readings normal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 22:15
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Update
                      </td>
                      <td>
                        Electrical Overview
                      </td>
                      <td>
                        DG4 placed on standby
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 14:00
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Create
                      </td>
                      <td>
                        Deficiency
                      </td>
                      <td>
                        DEF-EL-015 â€” ER Vent Fan Motor #2 low IR
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 08:00
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Submit
                      </td>
                      <td>
                        Hours of Rest
                      </td>
                      <td>
                        Submitted rest hours for 12 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun 16:00
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Complete
                      </td>
                      <td>
                        Work Orders
                      </td>
                      <td>
                        EL-WO-040 â€” DG4 AVR replacement completed
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default SettingsScreen;
