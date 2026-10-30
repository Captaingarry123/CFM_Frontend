import React from 'react';

const AutomationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-microchip" style={{ color: 'var(--brand)' }}></i>
                  Automation / PLC Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['au'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('au', 0)}>
                  System Overview
                </button>
                <button type="button" className={`tb${(activeTabs['au'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('au', 1)}>
                  PLC Status
                </button>
                <button type="button" className={`tb${(activeTabs['au'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('au', 2)}>
                  Software Backup
                </button>
                <button type="button" className={`tb${(activeTabs['au'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('au', 3)}>
                  Configuration Log
                </button>
              </div>
              <div className={`tp${(activeTabs['au'] ?? 0) === 0 ? ' active' : ''}`} id="au-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      PLC Systems
                    </h4>
                    <div className="value">
                      5 / 5
                    </div>
                    <div className="sub">
                      All online
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      I/O Points
                    </h4>
                    <div className="value">
                      1,240
                    </div>
                    <div className="sub">
                      Active channels
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Comm Network
                    </h4>
                    <div className="value">
                      OK
                    </div>
                    <div className="sub">
                      All nodes responding
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Last Backup
                    </h4>
                    <div className="value">
                      1 Jun
                    </div>
                    <div className="sub">
                      All systems backed up
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        System
                      </th>
                      <th>
                        Manufacturer
                      </th>
                      <th>
                        Function
                      </th>
                      <th>
                        I/O Count
                      </th>
                      <th>
                        CPU Load
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PMS Controller
                      </td>
                      <td>
                        ABB AC800M
                      </td>
                      <td>
                        Power management & load sharing
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        42%
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AMS Controller
                      </td>
                      <td>
                        ABB AC800M
                      </td>
                      <td>
                        Alarm & monitoring system
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        55%
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Control
                      </td>
                      <td>
                        Kongsberg
                      </td>
                      <td>
                        Ballast & cargo valve control
                      </td>
                      <td>
                        310
                      </td>
                      <td>
                        38%
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HVAC Controller
                      </td>
                      <td>
                        Siemens S7-1500
                      </td>
                      <td>
                        Accommodation & ER ventilation
                      </td>
                      <td>
                        130
                      </td>
                      <td>
                        25%
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        Consilium Salwico
                      </td>
                      <td>
                        Fire & gas detection
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        15%
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['au'] ?? 0) === 1 ? ' active' : ''}`} id="au-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        PLC
                      </th>
                      <th>
                        CPU
                      </th>
                      <th>
                        Firmware
                      </th>
                      <th>
                        Memory Used
                      </th>
                      <th>
                        Scan Time
                      </th>
                      <th>
                        Uptime
                      </th>
                      <th>
                        Faults
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PMS Controller
                      </td>
                      <td>
                        PM891
                      </td>
                      <td>
                        v6.1.2
                      </td>
                      <td>
                        62%
                      </td>
                      <td>
                        12ms
                      </td>
                      <td>
                        847 days
                      </td>
                      <td>
                        0
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AMS Controller
                      </td>
                      <td>
                        PM891
                      </td>
                      <td>
                        v6.1.2
                      </td>
                      <td>
                        71%
                      </td>
                      <td>
                        15ms
                      </td>
                      <td>
                        847 days
                      </td>
                      <td>
                        0
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Control
                      </td>
                      <td>
                        K-Chief 700
                      </td>
                      <td>
                        v4.3.1
                      </td>
                      <td>
                        55%
                      </td>
                      <td>
                        20ms
                      </td>
                      <td>
                        512 days
                      </td>
                      <td>
                        0
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HVAC Controller
                      </td>
                      <td>
                        CPU 1515
                      </td>
                      <td>
                        v2.9.4
                      </td>
                      <td>
                        38%
                      </td>
                      <td>
                        8ms
                      </td>
                      <td>
                        365 days
                      </td>
                      <td>
                        0
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        Salwico MPC
                      </td>
                      <td>
                        v3.2.0
                      </td>
                      <td>
                        22%
                      </td>
                      <td>
                        5ms
                      </td>
                      <td>
                        1,200 days
                      </td>
                      <td>
                        0
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['au'] ?? 0) === 2 ? ' active' : ''}`} id="au-2">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-database"></i>
                  <strong>
                    Backup Policy:
                  </strong>
                  Full PLC backup monthly. Store on USB + upload to shore server. Verify restoration quarterly.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PLC
                      </th>
                      <th>
                        Last Backup
                      </th>
                      <th>
                        Backup Location
                      </th>
                      <th>
                        Last Verified
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PMS Controller
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        USB #1 + Shore
                      </td>
                      <td>
                        1 Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AMS Controller
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        USB #1 + Shore
                      </td>
                      <td>
                        1 Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Control
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        USB #2 + Shore
                      </td>
                      <td>
                        15 Feb 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HVAC Controller
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        USB #2 + Shore
                      </td>
                      <td>
                        15 Feb 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        USB #3 + Shore
                      </td>
                      <td>
                        1 Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Run PLC Backup
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      PLC System
                    </label>
                    <select>
                      <option>
                        PMS Controller
                      </option>
                      <option>
                        AMS Controller
                      </option>
                      <option>
                        Cargo Control
                      </option>
                      <option>
                        HVAC Controller
                      </option>
                      <option>
                        Fire Detection
                      </option>
                      <option>
                        All Systems
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Backup To
                    </label>
                    <select>
                      <option>
                        USB Drive #1
                      </option>
                      <option>
                        USB Drive #2
                      </option>
                      <option>
                        USB Drive #3
                      </option>
                      <option>
                        Shore Server
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="e.g., Monthly scheduled backup"></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-download"></i>
                    Start Backup
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['au'] ?? 0) === 3 ? ' active' : ''}`} id="au-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        PLC
                      </th>
                      <th>
                        Change
                      </th>
                      <th>
                        Reason
                      </th>
                      <th>
                        Approved By
                      </th>
                      <th>
                        Backup Before
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        15 May
                      </td>
                      <td>
                        PMS Controller
                      </td>
                      <td>
                        Updated load sharing parameters
                      </td>
                      <td>
                        Improve DG3 reactive power balance
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        AMS Controller
                      </td>
                      <td>
                        Added 3 new alarm points
                      </td>
                      <td>
                        New exhaust gas scrubber sensors
                      </td>
                      <td>
                        C/E + Shore
                      </td>
                      <td>
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        HVAC Controller
                      </td>
                      <td>
                        Temperature setpoint adjustment
                      </td>
                      <td>
                        Crew comfort improvement
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        Yes
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Configuration Change
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      PLC System
                    </label>
                    <select>
                      <option>
                        PMS Controller
                      </option>
                      <option>
                        AMS Controller
                      </option>
                      <option>
                        Cargo Control
                      </option>
                      <option>
                        HVAC Controller
                      </option>
                      <option>
                        Fire Detection
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Change Description
                    </label>
                    <textarea placeholder="Describe what was changed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Reason for Change
                    </label>
                    <textarea placeholder="Why was this change needed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Approved By
                    </label>
                    <select>
                      <option>
                        C/E
                      </option>
                      <option>
                        C/E + Shore
                      </option>
                      <option>
                        Tech Superintendent
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Backup Before Change
                    </label>
                    <select>
                      <option>
                        Yes
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Config Change
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default AutomationScreen;
