import React from 'react';

const AlarmsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                  Alarm & Monitoring System
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('al', 0)}>
                  Active Alarms
                </button>
                <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('al', 1)}>
                  Alarm History
                </button>
                <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('al', 2)}>
                  Sensor Status
                </button>
                <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('al', 3)}>
                  System Health
                </button>
              </div>
              <div className={`tp${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
                <div className="kpi-grid">
                  <div className="kpi-card red">
                    <h4>
                      Critical
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Requires action
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Warning
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Monitor
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Acknowledged
                    </h4>
                    <div className="value">
                      0
                    </div>
                    <div className="sub">
                      Pending resolution
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Total Sensors
                    </h4>
                    <div className="value">
                      420
                    </div>
                    <div className="sub">
                      AMS channels
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Time
                      </th>
                      <th>
                        Tag
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Limit
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ background: '#FFEBEE' }}>
                      <td>
                        14 Jun 05:30
                      </td>
                      <td>
                        IR-M011
                      </td>
                      <td>
                        ER Vent Fan #2 â€” Insulation low
                      </td>
                      <td>
                        0.8 MÎ©
                      </td>
                      <td>
                        >1.0 MÎ©
                      </td>
                      <td>
                        <span className="status status-danger">
                          Critical
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          ACK
                        </button>
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        13 Jun 22:00
                      </td>
                      <td>
                        BAT-UPS05
                      </td>
                      <td>
                        UPS-05 Battery capacity low
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        >80%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          ACK
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 24 Hours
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
                      Priority
                    </label>
                    <select>
                      <option>
                        All
                      </option>
                      <option>
                        Critical
                      </option>
                      <option>
                        Warning
                      </option>
                      <option>
                        Info
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Time
                      </th>
                      <th>
                        Tag
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        ACK Time
                      </th>
                      <th>
                        Resolved
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun 05:30
                      </td>
                      <td>
                        IR-M011
                      </td>
                      <td>
                        ER Vent Fan #2 Insulation low
                      </td>
                      <td>
                        <span className="status status-danger">
                          Critical
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 22:00
                      </td>
                      <td>
                        BAT-UPS05
                      </td>
                      <td>
                        UPS-05 Battery low
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun 14:20
                      </td>
                      <td>
                        T-DG4-EXH
                      </td>
                      <td>
                        DG4 exhaust temp high during test
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        12 Jun 14:22
                      </td>
                      <td>
                        12 Jun 15:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 08:45
                      </td>
                      <td>
                        P-FO-DIFF
                      </td>
                      <td>
                        FO filter diff pressure
                      </td>
                      <td>
                        <span className="status status-info">
                          Info
                        </span>
                      </td>
                      <td>
                        10 Jun 08:46
                      </td>
                      <td>
                        10 Jun 09:30
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} id="al-2">
                <h4 style={{ marginBottom: '10px' }}>
                  Sensor Health Summary
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Total Sensors
                      </th>
                      <th>
                        Online
                      </th>
                      <th>
                        Offline
                      </th>
                      <th>
                        Bypassed
                      </th>
                      <th>
                        Health
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Temperature
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        119
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          99.2%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pressure
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Level
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Flow
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vibration
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Current / Voltage
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gas Detection
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Other (Smoke, Fire)
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          100%
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['al'] ?? 0) === 3 ? ' active' : ''}`} id="al-3">
                <h4 style={{ marginBottom: '10px' }}>
                  AMS System Health
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Component
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        CPU
                      </th>
                      <th>
                        Memory
                      </th>
                      <th>
                        Uptime
                      </th>
                      <th>
                        Last Restart
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        AMS Server (Primary)
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        55%
                      </td>
                      <td>
                        68%
                      </td>
                      <td>
                        847 days
                      </td>
                      <td>
                        15 Mar 2022
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AMS Server (Backup)
                      </td>
                      <td>
                        <span className="status status-good">
                          Standby
                        </span>
                      </td>
                      <td>
                        5%
                      </td>
                      <td>
                        42%
                      </td>
                      <td>
                        847 days
                      </td>
                      <td>
                        15 Mar 2022
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECR Operator Station
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        30%
                      </td>
                      <td>
                        55%
                      </td>
                      <td>
                        120 days
                      </td>
                      <td>
                        15 Feb 2024
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bridge Repeater
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        25%
                      </td>
                      <td>
                        48%
                      </td>
                      <td>
                        120 days
                      </td>
                      <td>
                        15 Feb 2024
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fieldbus Network
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default AlarmsScreen;
