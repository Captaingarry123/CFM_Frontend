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
                <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Profile
                </button>
                <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Notifications
                </button>
                <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Audit Log
                </button>
              </div>
              <div className={`tp${(activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Name
                    </label>
                    <input className="se-readonly" type="text" id="se-profile-name" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Rank
                    </label>
                    <input className="se-readonly" type="text" id="se-profile-rank" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel
                    </label>
                    <input className="se-readonly" type="text" id="se-profile-vessel" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      IMO Number
                    </label>
                    <input className="se-readonly" type="text" id="se-profile-imo" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Email
                    </label>
                    <input type="email" id="se-profile-email" placeholder="your.email@dexcentral.net" />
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
                        Hindi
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
                        UTC+5:30 (IST)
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
                        Teal (Default)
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
                        Critical Alarms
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
                        11 Jun 12:05
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Submit
                      </td>
                      <td>
                        Noon Report
                      </td>
                      <td>
                        Submitted engine noon report for 11 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 10:30
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Update
                      </td>
                      <td>
                        Work Orders
                      </td>
                      <td>
                        Updated WO-2401 status to In Progress
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:15
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Create
                      </td>
                      <td>
                        ER Log
                      </td>
                      <td>
                        New ER log entry — routine 08:00 watch
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:00
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Submit
                      </td>
                      <td>
                        Hours of Rest
                      </td>
                      <td>
                        Submitted rest hours for 10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Approve
                      </td>
                      <td>
                        Hours of Rest
                      </td>
                      <td>
                        Approved rest hours for Motorman R. Dela Cruz
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 16:30
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Update
                      </td>
                      <td>
                        Deficiency
                      </td>
                      <td>
                        Updated DEF-089 rectification progress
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
