import React from 'react';

const ETOPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <span className="badge-role">ETO</span>
        <span>
          <i className="fa-solid fa-bell" style={{ color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
        </span>
        <span>
          <i className="fa-solid fa-circle-user" style={{ fontSize: '22px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
        </span>
      </div>
    </div>
    <div className="content" ref={contentRef}>
          <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-gauge-high" style={{ color: 'var(--brand)' }}></i>
                  ETO Dashboard
                </h3>
                <div className="ca">
                  <button className="btn btn-sm btn-outline">
                    <i className="fa-solid fa-sync"></i>
                    Refresh
                  </button>
                </div>
              </div>
              <div className="kpi-grid">
                <div className="kpi-card purple">
                  <h4>
                    Power Load
                  </h4>
                  <div className="value">
                    68%
                  </div>
                  <div className="sub">
                    3 generators online
                  </div>
                </div>
                <div className="kpi-card green">
                  <h4>
                    PMS Compliance
                  </h4>
                  <div className="value">
                    96.1%
                  </div>
                  <div className="sub">
                    Electrical dept
                  </div>
                </div>
                <div className="kpi-card blue">
                  <h4>
                    Active Alarms
                  </h4>
                  <div className="value">
                    2
                  </div>
                  <div className="sub">
                    1 critical, 1 warning
                  </div>
                </div>
                <div className="kpi-card amber">
                  <h4>
                    Open Work Orders
                  </h4>
                  <div className="value">
                    7
                  </div>
                  <div className="sub">
                    2 urgent priority
                  </div>
                </div>
                <div className="kpi-card red">
                  <h4>
                    Overdue Tasks
                  </h4>
                  <div className="value">
                    1
                  </div>
                  <div className="sub">
                    Navigation radar cal.
                  </div>
                </div>
                <div className="kpi-card teal">
                  <h4>
                    Network Uptime
                  </h4>
                  <div className="value">
                    99.8%
                  </div>
                  <div className="sub">
                    Last 30 days
                  </div>
                </div>
                <div className="kpi-card purple">
                  <h4>
                    GMDSS Status
                  </h4>
                  <div className="value">
                    OK
                  </div>
                  <div className="sub">
                    All stations operational
                  </div>
                </div>
                <div className="kpi-card green">
                  <h4>
                    Calibrations Due
                  </h4>
                  <div className="value">
                    3
                  </div>
                  <div className="sub">
                    Within 30 days
                  </div>
                </div>
              </div>
              <h4 style={{ margin: '16px 0 10px' }}>
                <i className="fa-solid fa-tasks" style={{ color: 'var(--brand)' }}></i>
                Pending Actions
              </h4>
              <table>
                <thead>
                  <tr>
                    <th>
                      Action
                    </th>
                    <th>
                      Module
                    </th>
                    <th>
                      Priority
                    </th>
                    <th>
                      Due
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Calibrate X-band radar
                    </td>
                    <td>
                      Nav Electronics
                    </td>
                    <td>
                      <span className="status status-danger">
                        Overdue
                      </span>
                    </td>
                    <td>
                      10 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      UPS battery test — bridge
                    </td>
                    <td>
                      UPS & Batteries
                    </td>
                    <td>
                      <span className="status status-warning">
                        Urgent
                      </span>
                    </td>
                    <td>
                      15 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      PLC software backup
                    </td>
                    <td>
                      Automation
                    </td>
                    <td>
                      <span className="status status-info">
                        Normal
                      </span>
                    </td>
                    <td>
                      18 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      VSAT antenna alignment check
                    </td>
                    <td>
                      Communication
                    </td>
                    <td>
                      <span className="status status-info">
                        Normal
                      </span>
                    </td>
                    <td>
                      20 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Emergency generator load test
                    </td>
                    <td>
                      Emergency SB
                    </td>
                    <td>
                      <span className="status status-warning">
                        Urgent
                      </span>
                    </td>
                    <td>
                      16 Jun
                    </td>
                  </tr>
                </tbody>
              </table>
              <h4 style={{ margin: '16px 0 10px' }}>
                <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                Active Alerts
              </h4>
              <div className="alert-box alert-danger">
                <i className="fa-solid fa-exclamation-triangle"></i>
                <strong>
                  Critical:
                </strong>
                Insulation resistance low on ER ventilation fan motor #2 (0.8 MΩ). Investigate immediately.
              </div>
              <div className="alert-box alert-warning">
                <i className="fa-solid fa-exclamation-circle"></i>
                <strong>
                  Warning:
                </strong>
                UPS Battery Bank B — capacity degraded to 72%. Schedule replacement.
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
                  TechDex PMS
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pm', 0)}>
                  PMS Dashboard
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pm', 1)}>
                  Launch PMS
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Overall Compliance
                    </h4>
                    <div className="value">
                      96.1%
                    </div>
                    <div className="sub">
                      Electrical department
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Jobs This Month
                    </h4>
                    <div className="value">
                      18
                    </div>
                    <div className="sub">
                      14 completed, 4 pending
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Due This Week
                    </h4>
                    <div className="value">
                      5
                    </div>
                    <div className="sub">
                      3 routine, 2 critical
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Overdue
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Radar calibration
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Job Code
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-0401
                      </td>
                      <td>
                        Main Switchboard
                      </td>
                      <td>
                        Thermographic survey
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Today
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-0402
                      </td>
                      <td>
                        Emergency Generator
                      </td>
                      <td>
                        Load test & inspection
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-0403
                      </td>
                      <td>
                        Navigation Radar
                      </td>
                      <td>
                        Magnetron replacement & cal
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-0404
                      </td>
                      <td>
                        GMDSS Station
                      </td>
                      <td>
                        Monthly function test
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                <div className="pms-launch">
                  <i className="fa-solid fa-gears"></i>
                  <h3>
                    TechDex Planned Maintenance System
                  </h3>
                  <p>
                    Access the full PMS for detailed job planning, component history, and maintenance records for all electrical and electronic equipment.
                  </p>
                  <button className="btn btn-primary" style={{ fontSize: '16px', padding: '14px 32px' }}>
                    <i className="fa-solid fa-external-link-alt"></i>
                    Launch TechDex PMS
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-elecoverview' ? ' active' : ''}`} id="s-elecoverview">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bolt" style={{ color: 'var(--brand)' }}></i>
                  Electrical Systems Overview
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['eo'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('eo', 0)}>
                  Live Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['eo'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('eo', 1)}>
                  Record Daily Round
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['eo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('eo', 2)}>
                  Single Line Diagram
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['eo'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('eo', 3)}>
                  Insulation Log
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['eo'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('eo', 4)}>
                  Electrical Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['eo'] ?? 0) === 0 ? ' active' : ''}`} id="eo-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Main Generators
                    </h4>
                    <div className="value">
                      3 / 4
                    </div>
                    <div className="sub">
                      Running / Installed
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Total Load
                    </h4>
                    <div className="value">
                      1,850 kW
                    </div>
                    <div className="sub">
                      68% capacity
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Bus Voltage
                    </h4>
                    <div className="value">
                      440V
                    </div>
                    <div className="sub">
                      60 Hz — Normal
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Shore Power
                    </h4>
                    <div className="value">
                      OFF
                    </div>
                    <div className="sub">
                      At sea
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Generator Status
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Generator
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Load %
                      </th>
                      <th>
                        Voltage
                      </th>
                      <th>
                        Frequency
                      </th>
                      <th>
                        Running Hrs
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DG #1
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        69%
                      </td>
                      <td>
                        442V
                      </td>
                      <td>
                        60.1 Hz
                      </td>
                      <td>
                        12,450
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #2
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                      <td>
                        615
                      </td>
                      <td>
                        68%
                      </td>
                      <td>
                        441V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        11,890
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #3
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                      <td>
                        615
                      </td>
                      <td>
                        68%
                      </td>
                      <td>
                        441V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        10,220
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #4
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        9,870
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['eo'] ?? 0) === 1 ? ' active' : ''}`} id="eo-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-clipboard-check"></i>
                  <strong>
                    Daily Electrical Round:
                  </strong>
                  Record readings from your physical round. Complete for each watch / round period.
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Time
                    </label>
                    <input type="time" />
                  </div>
                  <div className="form-group">
                    <label>
                      Round Type
                    </label>
                    <select>
                      <option>
                        Morning (06:00)
                      </option>
                      <option>
                        Noon (12:00)
                      </option>
                      <option>
                        Evening (18:00)
                      </option>
                      <option>
                        Night (00:00)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Recorded By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Generator Readings
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Generator
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Voltage (V)
                      </th>
                      <th>
                        Frequency (Hz)
                      </th>
                      <th>
                        Exhaust Temp (&deg;C)
                      </th>
                      <th>
                        LO Press (bar)
                      </th>
                      <th>
                        CW Temp (&deg;C)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>
                          DG #1
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Running
                          </option>
                          <option>
                            Standby
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          DG #2
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Running
                          </option>
                          <option>
                            Standby
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          DG #3
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Running
                          </option>
                          <option>
                            Standby
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          DG #4
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Standby
                          </option>
                          <option>
                            Running
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Main Bus & Distribution
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Bus Voltage (V)
                    </label>
                    <input type="number" placeholder="e.g., 440" />
                  </div>
                  <div className="form-group">
                    <label>
                      Bus Frequency (Hz)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 60.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Total Load (kW)
                    </label>
                    <input type="number" placeholder="e.g., 1850" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load Balance
                    </label>
                    <select>
                      <option>
                        Balanced (within 2%)
                      </option>
                      <option>
                        Slightly Unbalanced (2-5%)
                      </option>
                      <option>
                        Unbalanced (>5%)
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Emergency Generator & Shore Power
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Emergency Gen Status
                    </label>
                    <select>
                      <option>
                        Standby — Auto Armed
                      </option>
                      <option>
                        Running
                      </option>
                      <option>
                        Under Maintenance
                      </option>
                      <option>
                        Defective
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Emerg. Battery Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 24.8" />
                  </div>
                  <div className="form-group">
                    <label>
                      Shore Power
                    </label>
                    <select>
                      <option>
                        Not Connected (At Sea)
                      </option>
                      <option>
                        Connected — Normal
                      </option>
                      <option>
                        Connected — Standby
                      </option>
                      <option>
                        Changeover in Progress
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Earth Fault Indicator
                    </label>
                    <select>
                      <option>
                        Normal — No Earth Fault
                      </option>
                      <option>
                        Earth Fault Detected
                      </option>
                      <option>
                        Intermittent
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>
                  General Observations
                </h4>
                <div className="form-grid">
                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label>
                      Abnormalities / Remarks
                    </label>
                    <textarea rows="3" placeholder="Record any abnormal readings, unusual sounds, smells, vibrations, or other observations during the round..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Daily Round
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-print"></i>
                    Save & Print
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['eo'] ?? 0) === 2 ? ' active' : ''}`} id="eo-2">
                <div style={{ textAlign: 'center', padding: '40px 20px', background: '#F8F9FA', borderRadius: '8px' }}>
                  <i className="fa-solid fa-diagram-project" style={{ fontSize: '48px', color: 'var(--brand)', marginBottom: '16px' }}></i>
                  <h4>
                    Single Line Diagram
                  </h4>
                  <p style={{ color: 'var(--text2)', margin: '8px 0 16px' }}>
                    Interactive single line diagram showing power distribution
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4', gap: '12px', maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ background: '#EDE7F6', padding: '16px', borderRadius: '8px', border: '2px solid var(--brand)' }}>
                      <strong>
                        DG1
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gn)' }}>
                        620kW
                      </span>
                    </div>
                    <div style={{ background: '#EDE7F6', padding: '16px', borderRadius: '8px', border: '2px solid var(--brand)' }}>
                      <strong>
                        DG2
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gn)' }}>
                        615kW
                      </span>
                    </div>
                    <div style={{ background: '#EDE7F6', padding: '16px', borderRadius: '8px', border: '2px solid var(--brand)' }}>
                      <strong>
                        DG3
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gn)' }}>
                        615kW
                      </span>
                    </div>
                    <div style={{ background: '#F5F5F5', padding: '16px', borderRadius: '8px', border: '2px dashed var(--gy)' }}>
                      <strong>
                        DG4
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gy)' }}>
                        Standby
                      </span>
                    </div>
                  </div>
                  <div style={{ width: '80%', height: '3px', background: 'var(--brand)', margin: '0 auto', position: 'relative', top: '-1px' }}></div>
                  <div style={{ background: 'var(--brand)', color: '#fff', padding: '12px', borderRadius: '8px', maxWidth: '300px', margin: '12px auto' }}>
                    <strong>
                      MAIN BUS
                    </strong>
                    <br />
                    440V / 60Hz
                  </div>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['eo'] ?? 0) === 3 ? ' active' : ''}`} id="eo-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                      <option>
                        Last 12 Months
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        IR Value (MΩ)
                      </th>
                      <th>
                        Min Standard
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Tested By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        0.8
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-danger">
                          FAIL
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        FW Pump Motor
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        52.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Steering Gear Motor #1
                      </td>
                      <td>
                        Steering Flat
                      </td>
                      <td>
                        85.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Bow Thruster Motor
                      </td>
                      <td>
                        Fwd Thruster Rm
                      </td>
                      <td>
                        125.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Insulation Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Test Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan Motor #2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <select>
                      <option>
                        Engine Room
                      </option>
                      <option>
                        Steering Flat
                      </option>
                      <option>
                        Fwd Thruster Room
                      </option>
                      <option>
                        Aft Thruster Room
                      </option>
                      <option>
                        Pump Room
                      </option>
                      <option>
                        Switchboard Room
                      </option>
                      <option>
                        Bridge
                      </option>
                      <option>
                        Deck
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Test Voltage
                    </label>
                    <select>
                      <option>
                        500V DC
                      </option>
                      <option>
                        1000V DC
                      </option>
                      <option>
                        2500V DC
                      </option>
                      <option>
                        5000V DC
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      IR Value (M&Omega;)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 52.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Min Standard (M&Omega;)
                    </label>
                    <input type="number" step="0.1" value="1.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Observations, follow-up actions..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save IR Test
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['eo'] ?? 0) === 4 ? ' active' : ''}`} id="eo-4">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        Entry
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun 06:00
                      </td>
                      <td>
                        Morning round — all readings normal. DG1/2/3 running, DG4 standby.
                      </td>
                      <td>
                        Routine
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 22:15
                      </td>
                      <td>
                        DG4 placed on standby after maintenance completion.
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 14:00
                      </td>
                      <td>
                        ER Vent Fan #2 isolated for IR testing — found low insulation (0.8MΩ). Reported to C/E.
                      </td>
                      <td>
                        Defect
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 08:00
                      </td>
                      <td>
                        Morning round — shore power changeover preparation reviewed.
                      </td>
                      <td>
                        Routine
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  New Log Entry
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date / Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Routine
                      </option>
                      <option>
                        Maintenance
                      </option>
                      <option>
                        Defect
                      </option>
                      <option>
                        Shore Power
                      </option>
                      <option>
                        Switchover
                      </option>
                      <option>
                        Emergency
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Entry
                    </label>
                    <textarea placeholder="Describe the electrical log entry..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Logged By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Log Entry
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-mainswitch' ? ' active' : ''}`} id="s-mainswitch">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-table-cells" style={{ color: 'var(--brand)' }}></i>
                  Main Switchboard
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ms', 0)}>
                  Breaker Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ms', 1)}>
                  Protection Settings
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ms', 2)}>
                  Thermographic Survey
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ms', 3)}>
                  Maintenance Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} id="ms-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Breaker
                      </th>
                      <th>
                        Feeder
                      </th>
                      <th>
                        Rating (A)
                      </th>
                      <th>
                        Current (A)
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Trip Settings
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ACB-01
                      </td>
                      <td>
                        DG #1 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        815
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-02
                      </td>
                      <td>
                        DG #2 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        810
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-03
                      </td>
                      <td>
                        DG #3 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        808
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-04
                      </td>
                      <td>
                        DG #4 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-05
                      </td>
                      <td>
                        Bus Tie
                      </td>
                      <td>
                        3000
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 3000A, S/C: 12000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MCCB-10
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        800
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 800A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MCCB-11
                      </td>
                      <td>
                        ER Vent Fans
                      </td>
                      <td>
                        400
                      </td>
                      <td>
                        285
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 400A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MCCB-12
                      </td>
                      <td>
                        Fire Pump
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 200A
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} id="ms-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Protection
                      </th>
                      <th>
                        Setting
                      </th>
                      <th>
                        Delay
                      </th>
                      <th>
                        Last Tested
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Overcurrent (O/C)
                      </td>
                      <td>
                        110% rated
                      </td>
                      <td>
                        10s inverse
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Short Circuit (S/C)
                      </td>
                      <td>
                        4x rated
                      </td>
                      <td>
                        Instantaneous
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Earth Fault
                      </td>
                      <td>
                        5A / 0.5s
                      </td>
                      <td>
                        0.5s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Under Voltage
                      </td>
                      <td>
                        85% nominal
                      </td>
                      <td>
                        3s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Reverse Power
                      </td>
                      <td>
                        -10% rated
                      </td>
                      <td>
                        5s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Preferential Trip
                      </td>
                      <td>
                        90% total
                      </td>
                      <td>
                        2s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} id="ms-2">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-camera-retro"></i>
                  <strong>
                    Thermographic Survey:
                  </strong>
                  Conduct every 6 months per SMS. Last survey: 15 Mar 2024. Next due: 15 Sep 2024.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Location
                      </th>
                      <th>
                        Component
                      </th>
                      <th>
                        Temp (°C)
                      </th>
                      <th>
                        Max Allowed
                      </th>
                      <th>
                        Finding
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        MSB Panel A
                      </td>
                      <td>
                        ACB-01 busbar connection
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB Panel A
                      </td>
                      <td>
                        ACB-02 busbar connection
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB Panel B
                      </td>
                      <td>
                        Bus tie connection
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB Panel C
                      </td>
                      <td>
                        MCCB-11 terminal
                      </td>
                      <td>
                        58
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-warning">
                          Elevated
                        </span>
                      </td>
                      <td>
                        Re-torque terminals
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Survey Finding
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Survey Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location / Panel
                    </label>
                    <select>
                      <option>
                        MSB Panel A
                      </option>
                      <option>
                        MSB Panel B
                      </option>
                      <option>
                        MSB Panel C
                      </option>
                      <option>
                        MSB Panel D
                      </option>
                      <option>
                        ESB Panel
                      </option>
                      <option>
                        Motor Starter Panel
                      </option>
                      <option>
                        Distribution Board
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Component
                    </label>
                    <input type="text" placeholder="e.g., ACB-01 busbar connection" />
                  </div>
                  <div className="form-group">
                    <label>
                      Temperature (&deg;C)
                    </label>
                    <input type="number" placeholder="e.g., 42" />
                  </div>
                  <div className="form-group">
                    <label>
                      Max Allowed (&deg;C)
                    </label>
                    <input type="number" value="70" />
                  </div>
                  <div className="form-group">
                    <label>
                      Finding
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Elevated
                      </option>
                      <option>
                        Hot Spot
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Action Required
                    </label>
                    <textarea placeholder="e.g., Re-torque terminals, schedule repair..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Surveyed By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Finding
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} id="ms-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Work Done
                      </th>
                      <th>
                        Components
                      </th>
                      <th>
                        By
                      </th>
                      <th>
                        Next Due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        Thermographic survey — all panels
                      </td>
                      <td>
                        Full MSB
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        Protection relay testing
                      </td>
                      <td>
                        All relays
                      </td>
                      <td>
                        Shore tech + ETO
                      </td>
                      <td>
                        1 May 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 Feb 2024
                      </td>
                      <td>
                        ACB maintenance — racking, contacts, arc chutes
                      </td>
                      <td>
                        ACB-01 to 05
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        20 Feb 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jan 2024
                      </td>
                      <td>
                        Busbar insulation test & tightening
                      </td>
                      <td>
                        All busbars
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        10 Jan 2025
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Switchboard Maintenance
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe maintenance work performed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Components
                    </label>
                    <input type="text" placeholder="e.g., ACB-01 to 05" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Routine Maintenance
                      </option>
                      <option>
                        Protection Testing
                      </option>
                      <option>
                        Thermographic Survey
                      </option>
                      <option>
                        Breaker Overhaul
                      </option>
                      <option>
                        Busbar Maintenance
                      </option>
                      <option>
                        Emergency Repair
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Next Due
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Maintenance Log
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-emergswitch' ? ' active' : ''}`} id="s-emergswitch">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-car-battery" style={{ color: 'var(--rd)' }}></i>
                  Emergency Switchboard & Generator
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('es', 0)}>
                  Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('es', 1)}>
                  Auto-Start Test
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('es', 2)}>
                  Load Test Records
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('es', 3)}>
                  Maintenance
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} id="es-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Emergency Generator
                    </h4>
                    <div className="value">
                      STANDBY
                    </div>
                    <div className="sub">
                      Auto-start armed
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Running Hours
                    </h4>
                    <div className="value">
                      2,450
                    </div>
                    <div className="sub">
                      Since last overhaul
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Battery Voltage
                    </h4>
                    <div className="value">
                      24.8V
                    </div>
                    <div className="sub">
                      Starting batteries OK
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Last Test
                    </h4>
                    <div className="value">
                      7 Jun
                    </div>
                    <div className="sub">
                      Weekly load test
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Emergency Switchboard Feeders
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Feeder
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Emergency Category
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ESB-01
                      </td>
                      <td>
                        Emergency Lighting
                      </td>
                      <td>
                        50A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS — Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-02
                      </td>
                      <td>
                        Navigation Lights
                      </td>
                      <td>
                        30A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS — Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-03
                      </td>
                      <td>
                        Steering Gear
                      </td>
                      <td>
                        200A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS — Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-04
                      </td>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        20A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS — Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-05
                      </td>
                      <td>
                        GMDSS Equipment
                      </td>
                      <td>
                        30A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS — Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-06
                      </td>
                      <td>
                        General Alarm
                      </td>
                      <td>
                        10A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS — Mandatory
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} id="es-1">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    SOLAS Reg II-1/44:
                  </strong>
                  Emergency generator must auto-start within 45 seconds of main power failure. Test weekly.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Test Date
                      </th>
                      <th>
                        Start Time
                      </th>
                      <th>
                        Voltage Pickup
                      </th>
                      <th>
                        Load Transfer
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Tested By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        7 Jun
                      </td>
                      <td>
                        8.2 sec
                      </td>
                      <td>
                        12.5 sec
                      </td>
                      <td>
                        14.1 sec
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        31 May
                      </td>
                      <td>
                        8.5 sec
                      </td>
                      <td>
                        13.0 sec
                      </td>
                      <td>
                        14.8 sec
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        24 May
                      </td>
                      <td>
                        7.9 sec
                      </td>
                      <td>
                        12.2 sec
                      </td>
                      <td>
                        13.5 sec
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Auto-Start Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Test Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Start Time (seconds)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 8.2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Voltage Pickup (seconds)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 12.5" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load Transfer (seconds)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 14.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any observations..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Test Record
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} id="es-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Load %
                      </th>
                      <th>
                        Voltage
                      </th>
                      <th>
                        Freq
                      </th>
                      <th>
                        Fuel Cons.
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        7 Jun
                      </td>
                      <td>
                        30 min
                      </td>
                      <td>
                        180
                      </td>
                      <td>
                        75%
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        60.1 Hz
                      </td>
                      <td>
                        45 L
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        31 May
                      </td>
                      <td>
                        30 min
                      </td>
                      <td>
                        175
                      </td>
                      <td>
                        73%
                      </td>
                      <td>
                        441V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        44 L
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        24 May
                      </td>
                      <td>
                        30 min
                      </td>
                      <td>
                        180
                      </td>
                      <td>
                        75%
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        46 L
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Load Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Test Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (minutes)
                    </label>
                    <input type="number" placeholder="e.g., 30" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load (kW)
                    </label>
                    <input type="number" placeholder="e.g., 180" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load %
                    </label>
                    <input type="number" placeholder="e.g., 75" />
                  </div>
                  <div className="form-group">
                    <label>
                      Voltage (V)
                    </label>
                    <input type="number" placeholder="e.g., 440" />
                  </div>
                  <div className="form-group">
                    <label>
                      Frequency (Hz)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 60.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Fuel Consumption (L)
                    </label>
                    <input type="number" placeholder="e.g., 45" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Observations during test..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Load Test
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} id="es-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Work Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        LO & filter change, coolant check
                      </td>
                      <td>
                        1 Sep (500 hrs)
                      </td>
                      <td>
                        ETO + 4/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 May
                      </td>
                      <td>
                        Starting battery SG check & top-up
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        Governor & AVR calibration
                      </td>
                      <td>
                        1 Oct (6 monthly)
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Injector overhaul
                      </td>
                      <td>
                        15 Mar 2025 (yearly)
                      </td>
                      <td>
                        Shore tech
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Maintenance
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe maintenance work..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        LO & Filter Change
                      </option>
                      <option>
                        Battery Maintenance
                      </option>
                      <option>
                        Governor / AVR
                      </option>
                      <option>
                        Injector Overhaul
                      </option>
                      <option>
                        General Inspection
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Next Due
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Maintenance Log
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-powermgmt' ? ' active' : ''}`} id="s-powermgmt">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chart-pie" style={{ color: 'var(--brand)' }}></i>
                  Power Management System
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pw', 0)}>
                  Load Analysis
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pw', 1)}>
                  Generator Scheduling
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pw', 2)}>
                  Power Sharing
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pw', 3)}>
                  Blackout Prevention
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                <div className="kpi-grid">
                  <div className="kpi-card purple">
                    <h4>
                      Total Available
                    </h4>
                    <div className="value">
                      2,720 kW
                    </div>
                    <div className="sub">
                      3 generators online
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Current Load
                    </h4>
                    <div className="value">
                      1,850 kW
                    </div>
                    <div className="sub">
                      68% utilization
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Reserve
                    </h4>
                    <div className="value">
                      870 kW
                    </div>
                    <div className="sub">
                      32% headroom
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Peak (24h)
                    </h4>
                    <div className="value">
                      2,180 kW
                    </div>
                    <div className="sub">
                      At 08:15 — cargo ops
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Load Distribution by Consumer Group
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Consumer Group
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        % of Total
                      </th>
                      <th>
                        Priority
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main Engine Auxiliaries
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        22.7%
                      </td>
                      <td>
                        <span className="status status-danger">
                          Essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation & Safety
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        4.6%
                      </td>
                      <td>
                        <span className="status status-danger">
                          Essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ER Ventilation & Cooling
                      </td>
                      <td>
                        310
                      </td>
                      <td>
                        16.8%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Important
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Accommodation HVAC
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        15.1%
                      </td>
                      <td>
                        <span className="status status-info">
                          Non-essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lighting
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        6.5%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Important
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Machinery
                      </td>
                      <td>
                        380
                      </td>
                      <td>
                        20.5%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Important
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Galley & Laundry
                      </td>
                      <td>
                        155
                      </td>
                      <td>
                        8.4%
                      </td>
                      <td>
                        <span className="status status-info">
                          Non-essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Other
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        5.4%
                      </td>
                      <td>
                        <span className="status status-info">
                          Non-essential
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Current Config:
                  </strong>
                  3-generator parallel operation. DG4 on hot standby for heavy weather / cargo operations.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Condition
                      </th>
                      <th>
                        Generators Required
                      </th>
                      <th>
                        Load Range
                      </th>
                      <th>
                        Auto Start/Stop
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Sea Passage — Normal
                      </td>
                      <td>
                        2 (DG1 + DG2)
                      </td>
                      <td>
                        800–1,400 kW
                      </td>
                      <td>
                        Auto-start DG3 at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sea Passage — Heavy Weather
                      </td>
                      <td>
                        3 (DG1 + DG2 + DG3)
                      </td>
                      <td>
                        1,400–2,000 kW
                      </td>
                      <td>
                        Auto-start DG4 at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port — Cargo Operations
                      </td>
                      <td>
                        3 (DG1 + DG2 + DG3)
                      </td>
                      <td>
                        1,600–2,200 kW
                      </td>
                      <td>
                        Auto-start DG4 at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port — Idle
                      </td>
                      <td>
                        1 (any)
                      </td>
                      <td>
                        400–600 kW
                      </td>
                      <td>
                        Auto-start 2nd at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maneuvering
                      </td>
                      <td>
                        3 (DG1 + DG2 + DG3)
                      </td>
                      <td>
                        1,800–2,700 kW
                      </td>
                      <td>
                        DG4 manual standby
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Update Generator Schedule
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Condition
                    </label>
                    <select>
                      <option>
                        Sea Passage — Normal
                      </option>
                      <option>
                        Sea Passage — Heavy Weather
                      </option>
                      <option>
                        Port — Cargo Operations
                      </option>
                      <option>
                        Port — Idle
                      </option>
                      <option>
                        Maneuvering
                      </option>
                      <option>
                        Custom
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Generators Required
                    </label>
                    <select>
                      <option>
                        1 (any)
                      </option>
                      <option>
                        2 (DG1 + DG2)
                      </option>
                      <option>
                        3 (DG1 + DG2 + DG3)
                      </option>
                      <option>
                        4 (All)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Load Range (kW)
                    </label>
                    <input type="text" placeholder="e.g., 800-1400" />
                  </div>
                  <div className="form-group">
                    <label>
                      Auto Start/Stop Rule
                    </label>
                    <input type="text" placeholder="e.g., Auto-start DG3 at 85%" />
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Reason for schedule change..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Authorized By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Update Schedule
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Generator
                      </th>
                      <th>
                        Active Power
                      </th>
                      <th>
                        Reactive Power
                      </th>
                      <th>
                        Power Factor
                      </th>
                      <th>
                        Sharing Error
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DG #1
                      </td>
                      <td>
                        620 kW
                      </td>
                      <td>
                        185 kVAR
                      </td>
                      <td>
                        0.96
                      </td>
                      <td>
                        +0.8%
                      </td>
                      <td>
                        <span className="status status-good">
                          Balanced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #2
                      </td>
                      <td>
                        615 kW
                      </td>
                      <td>
                        180 kVAR
                      </td>
                      <td>
                        0.96
                      </td>
                      <td>
                        -0.2%
                      </td>
                      <td>
                        <span className="status status-good">
                          Balanced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #3
                      </td>
                      <td>
                        615 kW
                      </td>
                      <td>
                        182 kVAR
                      </td>
                      <td>
                        0.96
                      </td>
                      <td>
                        -0.6%
                      </td>
                      <td>
                        <span className="status status-good">
                          Balanced
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-success">
                  <i className="fa-solid fa-check-circle"></i>
                  Power sharing within ±2% tolerance. No adjustment required.
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Preferential Trip Sequence
                </h4>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-layer-group"></i>
                  <strong>
                    Trip Priority:
                  </strong>
                  When total load exceeds available capacity, non-essential consumers trip first (Stage 1), then important consumers (Stage 2). Essential consumers never trip.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Stage
                      </th>
                      <th>
                        Trip At
                      </th>
                      <th>
                        Consumers Shed
                      </th>
                      <th>
                        Load Shed (kW)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Stage 1
                      </td>
                      <td>
                        90%
                      </td>
                      <td>
                        Galley, Laundry, Accommodation HVAC
                      </td>
                      <td>
                        435
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stage 2
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        Non-essential lighting, Deck machinery (idle)
                      </td>
                      <td>
                        280
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stage 3
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        Selected ER ventilation fans
                      </td>
                      <td>
                        150
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Blackout Recovery Log
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Cause
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Recovery
                      </th>
                      <th>
                        Investigation
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        15 Feb 2024
                      </td>
                      <td>
                        DG2 AVR failure — voltage collapse
                      </td>
                      <td>
                        4 min 20s
                      </td>
                      <td>
                        Auto — DG1 restart + sequential load
                      </td>
                      <td>
                        AVR replaced, tested OK
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Blackout Event
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date / Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Cause
                    </label>
                    <input type="text" placeholder="e.g., DG2 AVR failure" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration
                    </label>
                    <input type="text" placeholder="e.g., 4 min 20s" />
                  </div>
                  <div className="form-group">
                    <label>
                      Recovery Method
                    </label>
                    <select>
                      <option>
                        Auto — Sequential restart
                      </option>
                      <option>
                        Manual — Single DG restart
                      </option>
                      <option>
                        Emergency generator takeover
                      </option>
                      <option>
                        Shore power switchover
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Investigation / Root Cause
                    </label>
                    <textarea placeholder="Describe investigation findings..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Corrective Action
                    </label>
                    <textarea placeholder="Actions taken to prevent recurrence..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Reported By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary btn-danger" style={{ background: 'var(--rd)' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Blackout Event
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-shorepower' ? ' active' : ''}`} id="s-shorepower">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-plug" style={{ color: 'var(--bl)' }}></i>
                  Shore Power Connection
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sp', 0)}>
                  Connection Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sp', 1)}>
                  Changeover Procedure
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sp', 2)}>
                  History
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('sp', 3)}>
                  Safety Checklist
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} id="sp-0">
                <div className="kpi-grid">
                  <div className="kpi-card blue">
                    <h4>
                      Shore Power
                    </h4>
                    <div className="value">
                      DISCONNECTED
                    </div>
                    <div className="sub">
                      Vessel at sea
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Shore Socket
                    </h4>
                    <div className="value">
                      N/A
                    </div>
                    <div className="sub">
                      Not in port
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Last Connection
                    </h4>
                    <div className="value">
                      5 Jun
                    </div>
                    <div className="sub">
                      Port of Singapore
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Next Port ETA
                    </h4>
                    <div className="value">
                      18 Jun
                    </div>
                    <div className="sub">
                      Busan, Korea
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Shore Power Specifications
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Ship Requirement
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Voltage
                      </td>
                      <td>
                        440V 3-phase
                      </td>
                      <td>
                        Step-down transformer available for 6.6kV
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Frequency
                      </td>
                      <td>
                        60 Hz
                      </td>
                      <td>
                        50 Hz compatible with freq converter
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maximum Load
                      </td>
                      <td>
                        1,500 kW
                      </td>
                      <td>
                        Shore connection panel rated capacity
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cable Type
                      </td>
                      <td>
                        4-core 240mm²
                      </td>
                      <td>
                        Ship-side connection box on main deck
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Connection Point
                      </td>
                      <td>
                        Port side, main deck
                      </td>
                      <td>
                        Frame 85
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} id="sp-1">
                <h4 style={{ marginBottom: '10px' }}>
                  Shore Power Changeover Procedure
                </h4>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Reference:
                  </strong>
                  SMS Procedure SP-012 — Shore Power Connection & Disconnection
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Step
                      </th>
                      <th>
                        Action
                      </th>
                      <th>
                        Responsible
                      </th>
                      <th>
                        Check
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Verify shore supply voltage & frequency
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Connect shore cable — check phase sequence
                      </td>
                      <td>
                        ETO + AB
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Synchronize shore supply with ship bus
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Transfer load to shore supply
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Stop generators sequentially
                      </td>
                      <td>
                        ETO / 2/E
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        Verify shore supply stable — monitor for 15 min
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        7
                      </td>
                      <td>
                        Log changeover in electrical log
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} id="sp-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Connected
                      </th>
                      <th>
                        Disconnected
                      </th>
                      <th>
                        Shore Voltage
                      </th>
                      <th>
                        Max Load
                      </th>
                      <th>
                        Issues
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        06:30
                      </td>
                      <td>
                        8 Jun 14:00
                      </td>
                      <td>
                        440V / 60Hz
                      </td>
                      <td>
                        1,250 kW
                      </td>
                      <td>
                        None
                      </td>
                    </tr>
                    <tr>
                      <td>
                        28 May
                      </td>
                      <td>
                        Hong Kong
                      </td>
                      <td>
                        08:15
                      </td>
                      <td>
                        31 May 05:00
                      </td>
                      <td>
                        440V / 50Hz
                      </td>
                      <td>
                        1,100 kW
                      </td>
                      <td>
                        Freq converter used
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May
                      </td>
                      <td>
                        Shanghai
                      </td>
                      <td>
                        07:00
                      </td>
                      <td>
                        23 May 16:00
                      </td>
                      <td>
                        440V / 50Hz
                      </td>
                      <td>
                        1,300 kW
                      </td>
                      <td>
                        None
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} id="sp-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Pre-Connection Safety Checklist
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Check
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Shore cable visual inspection — no damage
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Earth continuity verified
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Phase sequence confirmed correct
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Voltage & frequency within limits
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Shore-side circuit breaker identified
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Communication with shore electrician established
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Emergency generator on auto-standby
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        C/E informed & permission obtained
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-check"></i>
                    Submit Checklist
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-ups' ? ' active' : ''}`} id="s-ups">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-battery-full" style={{ color: 'var(--gn)' }}></i>
                  UPS & Battery Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['up'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('up', 0)}>
                  Status Overview
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['up'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('up', 1)}>
                  Battery Log
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['up'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('up', 2)}>
                  Capacity Tests
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['up'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('up', 3)}>
                  Maintenance
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['up'] ?? 0) === 0 ? ' active' : ''}`} id="up-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        UPS Unit
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Load
                      </th>
                      <th>
                        Battery
                      </th>
                      <th>
                        Runtime
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        10 kVA
                      </td>
                      <td>
                        4.2 kW (42%)
                      </td>
                      <td>
                        98%
                      </td>
                      <td>
                        45 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-02
                      </td>
                      <td>
                        GMDSS Station
                      </td>
                      <td>
                        5 kVA
                      </td>
                      <td>
                        1.8 kW (36%)
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        60 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-03
                      </td>
                      <td>
                        ECR
                      </td>
                      <td>
                        10 kVA
                      </td>
                      <td>
                        5.5 kW (55%)
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        35 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-04
                      </td>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        3 kVA
                      </td>
                      <td>
                        0.8 kW (27%)
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        90 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        Server Room
                      </td>
                      <td>
                        6 kVA
                      </td>
                      <td>
                        3.1 kW (52%)
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        18 min
                      </td>
                      <td>
                        <span className="status status-warning">
                          Degraded
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    UPS-05 (Server Room):
                  </strong>
                  Battery Bank B capacity degraded to 72%. Replacement recommended at next port.
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['up'] ?? 0) === 1 ? ' active' : ''}`} id="up-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        UPS
                      </th>
                      <th>
                        Voltage (V)
                      </th>
                      <th>
                        SG / %
                      </th>
                      <th>
                        Temp (°C)
                      </th>
                      <th>
                        Electrolyte
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        54.2
                      </td>
                      <td>
                        98%
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-02
                      </td>
                      <td>
                        27.1
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        23
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-03
                      </td>
                      <td>
                        54.0
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        53.5
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        26
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-warning">
                          Degraded
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Battery Check
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      UPS Unit
                    </label>
                    <select>
                      <option>
                        UPS-01 (Bridge)
                      </option>
                      <option>
                        UPS-02 (GMDSS)
                      </option>
                      <option>
                        UPS-03 (ECR)
                      </option>
                      <option>
                        UPS-04 (Fire Det.)
                      </option>
                      <option>
                        UPS-05 (Server Room)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 54.2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Capacity / SG (%)
                    </label>
                    <input type="number" placeholder="e.g., 98" />
                  </div>
                  <div className="form-group">
                    <label>
                      Temperature (°C)
                    </label>
                    <input type="number" placeholder="e.g., 24" />
                  </div>
                  <div className="form-group">
                    <label>
                      Electrolyte Level
                    </label>
                    <select>
                      <option>
                        OK
                      </option>
                      <option>
                        Low — Topped Up
                      </option>
                      <option>
                        Low — Needs Top Up
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Condition
                    </label>
                    <select>
                      <option>
                        Good
                      </option>
                      <option>
                        Degraded
                      </option>
                      <option>
                        Replace
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Checked By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Battery Check
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['up'] ?? 0) === 2 ? ' active' : ''}`} id="up-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        UPS
                      </th>
                      <th>
                        Test Type
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Start V
                      </th>
                      <th>
                        End V
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        Full discharge
                      </td>
                      <td>
                        4.0
                      </td>
                      <td>
                        42 min
                      </td>
                      <td>
                        54.0
                      </td>
                      <td>
                        43.2
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        Full discharge
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        15 min
                      </td>
                      <td>
                        53.5
                      </td>
                      <td>
                        44.0
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        <span className="status status-danger">
                          FAIL
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Capacity Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      UPS Unit
                    </label>
                    <select>
                      <option>
                        UPS-01 (Bridge)
                      </option>
                      <option>
                        UPS-02 (GMDSS)
                      </option>
                      <option>
                        UPS-03 (ECR)
                      </option>
                      <option>
                        UPS-04 (Fire Det.)
                      </option>
                      <option>
                        UPS-05 (Server Room)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Test Type
                    </label>
                    <select>
                      <option>
                        Full discharge
                      </option>
                      <option>
                        Partial discharge (50%)
                      </option>
                      <option>
                        Timed load test
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Load (kW)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 4.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (min)
                    </label>
                    <input type="number" placeholder="e.g., 42" />
                  </div>
                  <div className="form-group">
                    <label>
                      Start Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 54.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      End Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 43.2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Capacity (%)
                    </label>
                    <input type="number" placeholder="e.g., 95" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Capacity Test
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['up'] ?? 0) === 3 ? ' active' : ''}`} id="up-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        UPS
                      </th>
                      <th>
                        Battery Type
                      </th>
                      <th>
                        Installed
                      </th>
                      <th>
                        Expected Life
                      </th>
                      <th>
                        Next Replacement
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        VRLA 12V×4
                      </td>
                      <td>
                        Jan 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Jan 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-02
                      </td>
                      <td>
                        VRLA 12V×2
                      </td>
                      <td>
                        Mar 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-03
                      </td>
                      <td>
                        VRLA 12V×4
                      </td>
                      <td>
                        Jan 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Jan 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-04
                      </td>
                      <td>
                        VRLA 12V×2
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        VRLA 12V×4
                      </td>
                      <td>
                        Sep 2021
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        <strong>
                          OVERDUE
                        </strong>
                      </td>
                      <td>
                        <span className="status status-danger">
                          Replace
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Battery Replacement / Maintenance
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      UPS Unit
                    </label>
                    <select>
                      <option>
                        UPS-01 (Bridge)
                      </option>
                      <option>
                        UPS-02 (GMDSS)
                      </option>
                      <option>
                        UPS-03 (ECR)
                      </option>
                      <option>
                        UPS-04 (Fire Det.)
                      </option>
                      <option>
                        UPS-05 (Server Room)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Type
                    </label>
                    <select>
                      <option>
                        Battery Replacement
                      </option>
                      <option>
                        Charger Maintenance
                      </option>
                      <option>
                        Fan Replacement
                      </option>
                      <option>
                        Firmware Update
                      </option>
                      <option>
                        General Service
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe work performed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Parts Used
                    </label>
                    <input type="text" placeholder="e.g., 4x VRLA 12V batteries" />
                  </div>
                  <div className="form-group">
                    <label>
                      Next Due
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Done By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Maintenance
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-lighting' ? ' active' : ''}`} id="s-lighting">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-lightbulb" style={{ color: 'var(--am)' }}></i>
                  Lighting Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['lt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('lt', 0)}>
                  Navigation Lights
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['lt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('lt', 1)}>
                  Emergency Lighting
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['lt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('lt', 2)}>
                  General Lighting
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['lt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('lt', 3)}>
                  Test Records
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['lt'] ?? 0) === 0 ? ' active' : ''}`} id="lt-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    COLREG:
                  </strong>
                  Navigation lights must be checked daily and logged. Spare bulbs kept in bridge store.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Light
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Tested
                      </th>
                      <th>
                        Spare Available
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Masthead Fwd
                      </td>
                      <td>
                        Foremast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Masthead Aft
                      </td>
                      <td>
                        Mainmast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port Side
                      </td>
                      <td>
                        Bridge wing
                      </td>
                      <td>
                        LED 15W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (1)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Starboard Side
                      </td>
                      <td>
                        Bridge wing
                      </td>
                      <td>
                        LED 15W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (1)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Light
                      </td>
                      <td>
                        Poop deck
                      </td>
                      <td>
                        LED 15W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (1)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anchor Light
                      </td>
                      <td>
                        Foremast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NUC Lights (pair)
                      </td>
                      <td>
                        Foremast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['lt'] ?? 0) === 1 ? ' active' : ''}`} id="lt-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Battery Backup
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Tested
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Accommodation corridors
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bridge
                      </td>
                      <td>
                        UPS fed
                      </td>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        45 min
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Muster stations
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifeboat embarkation
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['lt'] ?? 0) === 2 ? ' active' : ''}`} id="lt-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Area / Deck
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Quantity
                      </th>
                      <th>
                        Faulty
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Bridge Deck
                      </td>
                      <td>
                        LED panel + spot
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Boat Deck
                      </td>
                      <td>
                        LED panel
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          1 faulty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Upper Deck (Accom)
                      </td>
                      <td>
                        LED panel
                      </td>
                      <td>
                        56
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Main Deck
                      </td>
                      <td>
                        LED floodlight
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        LED watertight
                      </td>
                      <td>
                        48
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="status status-warning">
                          2 faulty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo holds
                      </td>
                      <td>
                        Ex-rated LED
                      </td>
                      <td>
                        32
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['lt'] ?? 0) === 3 ? ' active' : ''}`} id="lt-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Test Type
                      </th>
                      <th>
                        Area
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Findings
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Navigation lights daily check
                      </td>
                      <td>
                        All
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        All operational
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Emergency lighting monthly test
                      </td>
                      <td>
                        All areas
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        All self-contained units OK
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Mar
                      </td>
                      <td>
                        Emergency lighting 3-hour test
                      </td>
                      <td>
                        All areas
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        2 units replaced (ER corridor)
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Lighting Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Test Type
                    </label>
                    <select>
                      <option>
                        Navigation lights daily check
                      </option>
                      <option>
                        Emergency lighting monthly test
                      </option>
                      <option>
                        Emergency lighting 3-hour test
                      </option>
                      <option>
                        Deck lighting check
                      </option>
                      <option>
                        ER lighting check
                      </option>
                      <option>
                        Signal light test
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Area
                    </label>
                    <select>
                      <option>
                        All
                      </option>
                      <option>
                        All areas
                      </option>
                      <option>
                        Bridge
                      </option>
                      <option>
                        Engine Room
                      </option>
                      <option>
                        Accommodation
                      </option>
                      <option>
                        Deck
                      </option>
                      <option>
                        Muster Stations
                      </option>
                      <option>
                        Cargo Holds
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                      <option>
                        Partial — see findings
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Findings
                    </label>
                    <textarea placeholder="e.g., All operational, or describe defects found..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Test Record
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-motors' ? ' active' : ''}`} id="s-motors">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-fan" style={{ color: 'var(--tl)' }}></i>
                  Motor Control & Starters
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['mc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mc', 0)}>
                  Motor Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mc', 1)}>
                  Starter Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('mc', 2)}>
                  Insulation Tests
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('mc', 3)}>
                  Vibration Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mc'] ?? 0) === 0 ? ' active' : ''}`} id="mc-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Motor
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        kW
                      </th>
                      <th>
                        Voltage
                      </th>
                      <th>
                        Starter Type
                      </th>
                      <th>
                        RPM
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M-001
                      </td>
                      <td>
                        M/E LO Pump #1
                      </td>
                      <td>
                        55
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-002
                      </td>
                      <td>
                        M/E LO Pump #2
                      </td>
                      <td>
                        55
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-010
                      </td>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        1,450
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-011
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        1,450
                      </td>
                      <td>
                        <span className="status status-danger">
                          Isolated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-020
                      </td>
                      <td>
                        FW Pump
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        2,900
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-030
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        750
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        VFD
                      </td>
                      <td>
                        Variable
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-040
                      </td>
                      <td>
                        Steering Motor #1
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-041
                      </td>
                      <td>
                        Steering Motor #2
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mc'] ?? 0) === 1 ? ' active' : ''}`} id="mc-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Starter ID
                      </th>
                      <th>
                        Motor
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Contactor
                      </th>
                      <th>
                        Overload Setting
                      </th>
                      <th>
                        Last Serviced
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ST-001
                      </td>
                      <td>
                        M/E LO Pump #1
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        Schneider LC1D80
                      </td>
                      <td>
                        62A
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ST-010
                      </td>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        ABB A75-30
                      </td>
                      <td>
                        52A
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ST-011
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        ABB A75-30
                      </td>
                      <td>
                        52A
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VFD-030
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        VFD
                      </td>
                      <td>
                        ABB ACS880
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mc'] ?? 0) === 2 ? ' active' : ''}`} id="mc-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Motor
                      </th>
                      <th>
                        IR (MΩ)
                      </th>
                      <th>
                        Min Std
                      </th>
                      <th>
                        PI (10min/1min)
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        0.8
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        <span className="status status-danger">
                          FAIL
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        FW Pump
                      </td>
                      <td>
                        52.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        3.5
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Steering Motor #1
                      </td>
                      <td>
                        85.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        4.2
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        125.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        5.1
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Insulation Resistance Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Motor / Equipment
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan #2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Test Voltage
                    </label>
                    <select>
                      <option>
                        500V
                      </option>
                      <option>
                        1000V
                      </option>
                      <option>
                        2500V
                      </option>
                      <option>
                        5000V
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      IR Value (MΩ)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 52.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Min Standard (MΩ)
                    </label>
                    <input type="number" step="0.1" value="1.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      PI (10min/1min ratio)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 3.5" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any observations..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save IR Test
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mc'] ?? 0) === 3 ? ' active' : ''}`} id="mc-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Motor
                      </th>
                      <th>
                        DE Bearing
                      </th>
                      <th>
                        NDE Bearing
                      </th>
                      <th>
                        Overall
                      </th>
                      <th>
                        Limit
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        M/E LO Pump #1
                      </td>
                      <td>
                        2.1 mm/s
                      </td>
                      <td>
                        1.8 mm/s
                      </td>
                      <td>
                        2.1 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        3.2 mm/s
                      </td>
                      <td>
                        2.9 mm/s
                      </td>
                      <td>
                        3.2 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        FW Pump
                      </td>
                      <td>
                        1.5 mm/s
                      </td>
                      <td>
                        1.3 mm/s
                      </td>
                      <td>
                        1.5 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Steering Motor #1
                      </td>
                      <td>
                        1.8 mm/s
                      </td>
                      <td>
                        1.6 mm/s
                      </td>
                      <td>
                        1.8 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Vibration Measurement
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Motor / Equipment
                    </label>
                    <input type="text" placeholder="e.g., M/E LO Pump #1" />
                  </div>
                  <div className="form-group">
                    <label>
                      DE Bearing (mm/s)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 2.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      NDE Bearing (mm/s)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 1.8" />
                  </div>
                  <div className="form-group">
                    <label>
                      Overall (mm/s)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 2.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      Limit (mm/s)
                    </label>
                    <input type="number" step="0.1" value="4.5" />
                  </div>
                  <div className="form-group">
                    <label>
                      Status
                    </label>
                    <select>
                      <option>
                        OK
                      </option>
                      <option>
                        Warning
                      </option>
                      <option>
                        Alarm
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Measured By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Vibration Data
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-automation' ? ' active' : ''}`} id="s-automation">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-microchip" style={{ color: 'var(--brand)' }}></i>
                  Automation / PLC Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['au'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('au', 0)}>
                  System Overview
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['au'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('au', 1)}>
                  PLC Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['au'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('au', 2)}>
                  Software Backup
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['au'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('au', 3)}>
                  Configuration Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['au'] ?? 0) === 0 ? ' active' : ''}`} id="au-0">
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
              <div className={`tp${(portalHandlers.activeTabs['au'] ?? 0) === 1 ? ' active' : ''}`} id="au-1">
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
              <div className={`tp${(portalHandlers.activeTabs['au'] ?? 0) === 2 ? ' active' : ''}`} id="au-2">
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
              <div className={`tp${(portalHandlers.activeTabs['au'] ?? 0) === 3 ? ' active' : ''}`} id="au-3">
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
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-alarms' ? ' active' : ''}`} id="s-alarms">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                  Alarm & Monitoring System
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('al', 0)}>
                  Active Alarms
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('al', 1)}>
                  Alarm History
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('al', 2)}>
                  Sensor Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('al', 3)}>
                  System Health
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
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
                        ER Vent Fan #2 — Insulation low
                      </td>
                      <td>
                        0.8 MΩ
                      </td>
                      <td>
                        >1.0 MΩ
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
              <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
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
                        —
                      </td>
                      <td>
                        —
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
                        —
                      </td>
                      <td>
                        —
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
              <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} id="al-2">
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
              <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 3 ? ' active' : ''}`} id="al-3">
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
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-navelectronics' ? ' active' : ''}`} id="s-navelectronics">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--bl)' }}></i>
                  Navigation Electronics
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ne', 0)}>
                  Equipment Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ne', 1)}>
                  ECDIS & Radar
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ne', 2)}>
                  AIS & GPS
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ne', 3)}>
                  Calibration Schedule
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} id="ne-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Nav Equipment
                    </h4>
                    <div className="value">
                      12 / 12
                    </div>
                    <div className="sub">
                      All operational
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      ECDIS
                    </h4>
                    <div className="value">
                      OK
                    </div>
                    <div className="sub">
                      Charts updated 10 Jun
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Radar
                    </h4>
                    <div className="value">
                      2 / 2
                    </div>
                    <div className="sub">
                      X-band + S-band
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Calibrations Due
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      X-band radar overdue
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Make / Model
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Service
                      </th>
                      <th>
                        Next Due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ECDIS #1
                      </td>
                      <td>
                        JRC JAN-9201
                      </td>
                      <td>
                        Bridge center
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        10 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECDIS #2
                      </td>
                      <td>
                        JRC JAN-9201
                      </td>
                      <td>
                        Bridge wing
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        10 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Furuno FAR-2228
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-warning">
                          Cal Due
                        </span>
                      </td>
                      <td>
                        10 Dec 2023
                      </td>
                      <td>
                        10 Jun (Overdue)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S-band Radar
                      </td>
                      <td>
                        Furuno FAR-2238S
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 May
                      </td>
                      <td>
                        1 Nov
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Magnetic Compass
                      </td>
                      <td>
                        C.Plath Jupiter
                      </td>
                      <td>
                        Monkey island
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        1 Jan 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gyro Compass
                      </td>
                      <td>
                        Sperry Marine
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        15 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Echo Sounder
                      </td>
                      <td>
                        Furuno FE-800
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        1 Oct
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Speed Log
                      </td>
                      <td>
                        JRC JLN-900
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        1 Oct
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} id="ne-1">
                <h4 style={{ marginBottom: '10px' }}>
                  ECDIS Details
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        ECDIS #1
                      </th>
                      <th>
                        ECDIS #2
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Software Version
                      </td>
                      <td>
                        v4.1.8
                      </td>
                      <td>
                        v4.1.8
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Chart Database
                      </td>
                      <td>
                        Week 24/2024
                      </td>
                      <td>
                        Week 24/2024
                      </td>
                    </tr>
                    <tr>
                      <td>
                        T&P NMs Applied
                      </td>
                      <td>
                        Up to 10 Jun
                      </td>
                      <td>
                        Up to 10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Backup
                      </td>
                      <td>
                        USB — 10 Jun
                      </td>
                      <td>
                        USB — 10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Type Approval
                      </td>
                      <td>
                        IEC 61174
                      </td>
                      <td>
                        IEC 61174
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Radar Performance
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        X-band
                      </th>
                      <th>
                        S-band
                      </th>
                      <th>
                        Standard
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Magnetron Output
                      </td>
                      <td>
                        22 kW (82%)
                      </td>
                      <td>
                        28 kW (93%)
                      </td>
                      <td>
                        >75% nominal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bearing Accuracy
                      </td>
                      <td>
                        ±0.3°
                      </td>
                      <td>
                        ±0.2°
                      </td>
                      <td>
                        ±1.0°
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Range Accuracy
                      </td>
                      <td>
                        ±25m
                      </td>
                      <td>
                        ±20m
                      </td>
                      <td>
                        ±1% or 30m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Receiver Sensitivity
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} id="ne-2">
                <h4 style={{ marginBottom: '10px' }}>
                  AIS Transponder
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        MMSI
                      </td>
                      <td>
                        123456789
                      </td>
                      <td>
                        <span className="status status-good">
                          Correct
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Transmission Power
                      </td>
                      <td>
                        12.5W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GPS Input
                      </td>
                      <td>
                        Active — HDOP 0.8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rate of Turn
                      </td>
                      <td>
                        Sensor connected
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Last Test
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  GPS Receivers
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Unit
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Satellites
                      </th>
                      <th>
                        HDOP
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        GPS #1 (Primary)
                      </td>
                      <td>
                        Furuno GP-170
                      </td>
                      <td>
                        24°15.3N 120°45.2E
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        0.8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GPS #2 (Backup)
                      </td>
                      <td>
                        JRC JLR-7900
                      </td>
                      <td>
                        24°15.3N 120°45.2E
                      </td>
                      <td>
                        9
                      </td>
                      <td>
                        0.9
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DGPS
                      </td>
                      <td>
                        Furuno GP-170D
                      </td>
                      <td>
                        24°15.3N 120°45.2E
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        0.6
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} id="ne-3">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    Overdue:
                  </strong>
                  X-band radar calibration was due 10 Jun 2024. Schedule immediately.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Calibration Type
                      </th>
                      <th>
                        Interval
                      </th>
                      <th>
                        Last Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Magnetron + performance check
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        10 Dec 2023
                      </td>
                      <td>
                        10 Jun 2024
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S-band Radar
                      </td>
                      <td>
                        Performance check
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        1 Nov 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gyro Compass
                      </td>
                      <td>
                        Error table + settling
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Speed Log
                      </td>
                      <td>
                        Calibration
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        1 Apr 2024
                      </td>
                      <td>
                        1 Oct 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Echo Sounder
                      </td>
                      <td>
                        Transducer check
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        1 Apr 2024
                      </td>
                      <td>
                        1 Oct 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-comms' ? ' active' : ''}`} id="s-comms">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-tower-broadcast" style={{ color: 'var(--brand)' }}></i>
                  Communication Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['co'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('co', 0)}>
                  GMDSS Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['co'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('co', 1)}>
                  VSAT & Satellite
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['co'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('co', 2)}>
                  VHF / MF-HF
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['co'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('co', 3)}>
                  Radio Survey
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['co'] ?? 0) === 0 ? ' active' : ''}`} id="co-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    GMDSS Sea Area:
                  </strong>
                  A3 (Inmarsat + MF/HF). All mandatory equipment operational.
                </div>
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      GMDSS Status
                    </h4>
                    <div className="value">
                      FULL
                    </div>
                    <div className="sub">
                      All stations operational
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      VSAT
                    </h4>
                    <div className="value">
                      ONLINE
                    </div>
                    <div className="sub">
                      Ku-band — 8 Mbps
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Inmarsat-C
                    </h4>
                    <div className="value">
                      OK
                    </div>
                    <div className="sub">
                      EGC receiving
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Radio Survey
                    </h4>
                    <div className="value">
                      Valid
                    </div>
                    <div className="sub">
                      Expires: 15 Nov 2024
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Battery Backup
                      </th>
                      <th>
                        Last Test
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Inmarsat-C #1
                      </td>
                      <td>
                        JRC JUE-95SA
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        Yes — OK
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Inmarsat-C #2
                      </td>
                      <td>
                        JRC JUE-95SA
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        Yes — OK
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MF/HF DSC
                      </td>
                      <td>
                        JRC JSS-2500
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF DSC (Ch70)
                      </td>
                      <td>
                        JRC JHS-800S
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        Daily
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NAVTEX
                      </td>
                      <td>
                        JRC NCR-333
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        McMurdo E8
                      </td>
                      <td>
                        <span className="status status-good">
                          Armed
                        </span>
                      </td>
                      <td>
                        Battery exp: 2026
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SART ×2
                      </td>
                      <td>
                        McMurdo S8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Battery exp: 2025
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['co'] ?? 0) === 1 ? ' active' : ''}`} id="co-1">
                <div className="kpi-grid">
                  <div className="kpi-card blue">
                    <h4>
                      VSAT Link
                    </h4>
                    <div className="value">
                      8 / 2 Mbps
                    </div>
                    <div className="sub">
                      Down / Up — Ku-band
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Latency
                    </h4>
                    <div className="value">
                      580 ms
                    </div>
                    <div className="sub">
                      Normal for Ku
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Data Used (MTD)
                    </h4>
                    <div className="value">
                      42 GB
                    </div>
                    <div className="sub">
                      of 100 GB plan
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Fleet Broadband
                    </h4>
                    <div className="value">
                      Backup
                    </div>
                    <div className="sub">
                      Inmarsat L-band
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
                        Provider
                      </th>
                      <th>
                        Band
                      </th>
                      <th>
                        Speed
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Issue
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        VSAT Primary
                      </td>
                      <td>
                        KVH V7-HTS
                      </td>
                      <td>
                        Ku-band
                      </td>
                      <td>
                        8/2 Mbps
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        None recent
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fleet Broadband
                      </td>
                      <td>
                        Inmarsat FB500
                      </td>
                      <td>
                        L-band
                      </td>
                      <td>
                        432 kbps
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Iridium
                      </td>
                      <td>
                        Iridium Certus
                      </td>
                      <td>
                        L-band
                      </td>
                      <td>
                        700 kbps
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['co'] ?? 0) === 2 ? ' active' : ''}`} id="co-2">
                <h4 style={{ marginBottom: '10px' }}>
                  VHF Radios
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Unit
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        DSC
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Test
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        VHF #1
                      </td>
                      <td>
                        Bridge center
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        Yes (Ch70)
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF #2
                      </td>
                      <td>
                        Bridge wing (P)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF #3
                      </td>
                      <td>
                        Bridge wing (S)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Portable ×3
                      </td>
                      <td>
                        Bridge / Deck
                      </td>
                      <td>
                        Handheld
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  MF/HF Radio
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Transmitter Power
                      </td>
                      <td>
                        150W (MF) / 150W (HF)
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DSC Controller
                      </td>
                      <td>
                        Active — MMSI programmed
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antenna Tuner
                      </td>
                      <td>
                        Auto-tune operational
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Last DSC Test
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['co'] ?? 0) === 3 ? ' active' : ''}`} id="co-3">
                <div className="alert-box alert-success">
                  <i className="fa-solid fa-certificate"></i>
                  <strong>
                    Radio Safety Certificate:
                  </strong>
                  Valid until 15 Nov 2024. Issued at Singapore, 15 Nov 2023.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Survey Item
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EPIRB registration & test
                      </td>
                      <td>
                        SOLAS III
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Battery exp 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SART battery & test
                      </td>
                      <td>
                        SOLAS III
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Battery exp 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF DSC test call
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Monthly test
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MF/HF DSC test
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Quarterly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Inmarsat-C test
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NAVTEX reception
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Continuous
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Reserve power source
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        UPS + batteries
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-itnetwork' ? ' active' : ''}`} id="s-itnetwork">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-network-wired" style={{ color: 'var(--brand)' }}></i>
                  IT Network & Cyber Security
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['it'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('it', 0)}>
                  Network Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['it'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('it', 1)}>
                  Cyber Security
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['it'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('it', 2)}>
                  Server Room
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['it'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('it', 3)}>
                  Patch & Updates
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['it'] ?? 0) === 0 ? ' active' : ''}`} id="it-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Network Uptime
                    </h4>
                    <div className="value">
                      99.8%
                    </div>
                    <div className="sub">
                      Last 30 days
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Devices Online
                    </h4>
                    <div className="value">
                      38
                    </div>
                    <div className="sub">
                      of 40 registered
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      VLAN Segments
                    </h4>
                    <div className="value">
                      4
                    </div>
                    <div className="sub">
                      OT / IT / Crew / Guest
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Firewall
                    </h4>
                    <div className="value">
                      Active
                    </div>
                    <div className="sub">
                      Last updated 5 Jun
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Network Segment
                      </th>
                      <th>
                        VLAN
                      </th>
                      <th>
                        Devices
                      </th>
                      <th>
                        Switch
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        OT Network (Bridge/ER)
                      </td>
                      <td>
                        VLAN 10
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        Cisco IE-3000
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IT Network (Admin)
                      </td>
                      <td>
                        VLAN 20
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        Cisco SG350
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew Network
                      </td>
                      <td>
                        VLAN 30
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Cisco SG350
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Guest / Pilot
                      </td>
                      <td>
                        VLAN 40
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Cisco SG350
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
              <div className={`tp${(portalHandlers.activeTabs['it'] ?? 0) === 1 ? ' active' : ''}`} id="it-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-shield-halved"></i>
                  <strong>
                    IMO MSC.428(98):
                  </strong>
                  Maritime cyber risk management in SMS. Last assessment: Jan 2024.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Security Control
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Firewall (OT/IT separation)
                      </td>
                      <td>
                        <span className="status status-good">
                          Active
                        </span>
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Rules reviewed quarterly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antivirus (all workstations)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Definitions auto-update via VSAT
                      </td>
                    </tr>
                    <tr>
                      <td>
                        USB port control
                      </td>
                      <td>
                        <span className="status status-good">
                          Enabled
                        </span>
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        Whitelist policy
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Password policy
                      </td>
                      <td>
                        <span className="status status-good">
                          Enforced
                        </span>
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        90-day rotation
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Network monitoring
                      </td>
                      <td>
                        <span className="status status-good">
                          Active
                        </span>
                      </td>
                      <td>
                        Continuous
                      </td>
                      <td>
                        Anomaly detection running
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew awareness training
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Next due: Sep 2024
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['it'] ?? 0) === 2 ? ' active' : ''}`} id="it-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Function
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Temp
                      </th>
                      <th>
                        UPS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Server #1
                      </td>
                      <td>
                        Ship management / PMS
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        32°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Server #2
                      </td>
                      <td>
                        ECDIS chart server
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        30°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NAS Storage
                      </td>
                      <td>
                        File backup & media
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        28°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Core Switch
                      </td>
                      <td>
                        Network backbone
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        35°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Firewall Appliance
                      </td>
                      <td>
                        OT/IT separation
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        34°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wi-Fi Controller
                      </td>
                      <td>
                        AP management
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        30°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Room AC Unit
                      </td>
                      <td>
                        Server room cooling
                      </td>
                      <td>
                        <span className="status status-good">
                          Running
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['it'] ?? 0) === 3 ? ' active' : ''}`} id="it-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        System
                      </th>
                      <th>
                        Current Version
                      </th>
                      <th>
                        Latest Available
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Windows Server
                      </td>
                      <td>
                        2019 (1809)
                      </td>
                      <td>
                        Current
                      </td>
                      <td>
                        May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Patched
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antivirus Definitions
                      </td>
                      <td>
                        v24.06.10
                      </td>
                      <td>
                        v24.06.14
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Update pending
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Firewall Firmware
                      </td>
                      <td>
                        v7.4.2
                      </td>
                      <td>
                        v7.4.2
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Switch Firmware
                      </td>
                      <td>
                        v3.1.0
                      </td>
                      <td>
                        v3.1.0
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECDIS Software
                      </td>
                      <td>
                        v4.1.8
                      </td>
                      <td>
                        v4.1.8
                      </td>
                      <td>
                        Feb 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-sync"></i>
                    Check for Updates
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-crewit' ? ' active' : ''}`} id="s-crewit">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-wifi" style={{ color: 'var(--tl)' }}></i>
                  Crew IT / Entertainment
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ci', 0)}>
                  Wi-Fi Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ci', 1)}>
                  Crew Internet Usage
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ci', 2)}>
                  Entertainment System
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ci', 3)}>
                  IT Support Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} id="ci-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Wi-Fi APs
                    </h4>
                    <div className="value">
                      8 / 8
                    </div>
                    <div className="sub">
                      All online
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Connected Users
                    </h4>
                    <div className="value">
                      18
                    </div>
                    <div className="sub">
                      Active sessions
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Bandwidth Used
                    </h4>
                    <div className="value">
                      4.2 Mbps
                    </div>
                    <div className="sub">
                      of 8 Mbps VSAT
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Crew Plan
                    </h4>
                    <div className="value">
                      2 GB/crew
                    </div>
                    <div className="sub">
                      Monthly allowance
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Access Point
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Users
                      </th>
                      <th>
                        Signal
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        AP-01
                      </td>
                      <td>
                        Bridge Deck
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-02
                      </td>
                      <td>
                        Boat Deck — Officers
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-03
                      </td>
                      <td>
                        Upper Deck — Crew
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-04
                      </td>
                      <td>
                        Main Deck — Crew
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-05
                      </td>
                      <td>
                        Mess Room
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-06
                      </td>
                      <td>
                        Recreation Room
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-07
                      </td>
                      <td>
                        ECR
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-08
                      </td>
                      <td>
                        Gym
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Good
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
              <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} id="ci-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Crew Member
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Data Used (GB)
                      </th>
                      <th>
                        Allowance
                      </th>
                      <th>
                        Remaining
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Master
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        5.0
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C/O
                      </td>
                      <td>
                        Chief Officer
                      </td>
                      <td>
                        1.8
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ETO
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        0.5
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB Singh
                      </td>
                      <td>
                        AB
                      </td>
                      <td>
                        1.9
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        0.1
                      </td>
                      <td>
                        <span className="status status-danger">
                          Almost used
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} id="ci-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        System
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        TV Distribution
                      </td>
                      <td>
                        IPTV — 45 channels + VOD library
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Movie Server
                      </td>
                      <td>
                        NAS — 850 movies, updated monthly
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Karaoke System
                      </td>
                      <td>
                        Recreation room
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gym TV
                      </td>
                      <td>
                        Smart TV — streaming via crew Wi-Fi
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 3 ? ' active' : ''}`} id="ci-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Issue
                      </th>
                      <th>
                        Reporter
                      </th>
                      <th>
                        Resolution
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        Cannot connect to Wi-Fi — cabin 208
                      </td>
                      <td>
                        3/O
                      </td>
                      <td>
                        Reset AP-02, re-authenticated
                      </td>
                      <td>
                        <span className="status status-good">
                          Resolved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Movie server buffering
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        Restarted NAS service
                      </td>
                      <td>
                        <span className="status status-good">
                          Resolved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Printer not printing — ship office
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        Cleared print queue, replaced toner
                      </td>
                      <td>
                        <span className="status status-good">
                          Resolved
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log IT Support Issue
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Reporter
                    </label>
                    <input type="text" placeholder="e.g., 3/O" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Wi-Fi / Internet
                      </option>
                      <option>
                        Printer
                      </option>
                      <option>
                        Computer / Laptop
                      </option>
                      <option>
                        TV / Entertainment
                      </option>
                      <option>
                        Email
                      </option>
                      <option>
                        Software
                      </option>
                      <option>
                        Hardware
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Issue Description
                    </label>
                    <textarea placeholder="Describe the IT issue..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., Cabin 208, Bridge" />
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Low
                      </option>
                      <option>
                        Normal
                      </option>
                      <option>
                        High
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date Reported
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save IT Issue
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-cctv' ? ' active' : ''}`} id="s-cctv">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-video" style={{ color: 'var(--gy)' }}></i>
                  CCTV & Access Control
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cc', 0)}>
                  Camera Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cc', 1)}>
                  Access Control
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cc', 2)}>
                  Recording Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cc', 3)}>
                  Maintenance
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} id="cc-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Camera
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Resolution
                      </th>
                      <th>
                        IR/Night
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        CAM-01
                      </td>
                      <td>
                        Bridge wing (P)
                      </td>
                      <td>
                        PTZ
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-02
                      </td>
                      <td>
                        Bridge wing (S)
                      </td>
                      <td>
                        PTZ
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-03
                      </td>
                      <td>
                        Forecastle
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-04
                      </td>
                      <td>
                        Poop deck
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-05
                      </td>
                      <td>
                        Engine room upper
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        720p
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-06
                      </td>
                      <td>
                        Engine room lower
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        720p
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-07
                      </td>
                      <td>
                        Main deck (P)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-08
                      </td>
                      <td>
                        Main deck (S)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-09
                      </td>
                      <td>
                        Accommodation entrance
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-10
                      </td>
                      <td>
                        Gangway
                      </td>
                      <td>
                        PTZ
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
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
              <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} id="cc-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Door / Area
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Method
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Entry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Bridge
                      </td>
                      <td>
                        Magnetic lock
                      </td>
                      <td>
                        Keypad
                      </td>
                      <td>
                        <span className="status status-good">
                          Secured
                        </span>
                      </td>
                      <td>
                        14 Jun 05:50
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECR
                      </td>
                      <td>
                        Magnetic lock
                      </td>
                      <td>
                        Keypad
                      </td>
                      <td>
                        <span className="status status-good">
                          Secured
                        </span>
                      </td>
                      <td>
                        14 Jun 06:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Server Room
                      </td>
                      <td>
                        Magnetic lock
                      </td>
                      <td>
                        Key card
                      </td>
                      <td>
                        <span className="status status-good">
                          Secured
                        </span>
                      </td>
                      <td>
                        13 Jun 14:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stores
                      </td>
                      <td>
                        Deadbolt
                      </td>
                      <td>
                        Key
                      </td>
                      <td>
                        <span className="status status-good">
                          Locked
                        </span>
                      </td>
                      <td>
                        13 Jun 10:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway
                      </td>
                      <td>
                        Manual gate
                      </td>
                      <td>
                        OOW control
                      </td>
                      <td>
                        <span className="status status-info">
                          At sea — N/A
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} id="cc-2">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      NVR Status
                    </h4>
                    <div className="value">
                      ONLINE
                    </div>
                    <div className="sub">
                      Recording active
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Storage Used
                    </h4>
                    <div className="value">
                      3.2 TB
                    </div>
                    <div className="sub">
                      of 8 TB (40%)
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Retention
                    </h4>
                    <div className="value">
                      30 days
                    </div>
                    <div className="sub">
                      Auto-overwrite oldest
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      All Cameras
                    </h4>
                    <div className="value">
                      10 / 10
                    </div>
                    <div className="sub">
                      Recording normally
                    </div>
                  </div>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} id="cc-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Camera
                      </th>
                      <th>
                        Work Done
                      </th>
                      <th>
                        By
                      </th>
                      <th>
                        Next Due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        All cameras
                      </td>
                      <td>
                        Lens cleaning, check housing seals
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        NVR
                      </td>
                      <td>
                        Disk health check, firmware update
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Mar
                      </td>
                      <td>
                        CAM-03, CAM-04
                      </td>
                      <td>
                        Replaced weatherproof housing gaskets
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Mar 2025
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-workorders' ? ' active' : ''}`} id="s-workorders">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)' }}></i>
                  Work Orders / Job Cards
                </h3>
                <div className="ca">
                  <button className="btn btn-sm btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New WO
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('wo', 0)}>
                  Active Work Orders
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('wo', 1)}>
                  Create New
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('wo', 2)}>
                  Completed
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('wo', 3)}>
                  Templates
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} id="wo-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        WO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-WO-041
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Investigate low IR, rewind or replace
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-042
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Magnetron replacement & calibration
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Pending Parts
                        </span>
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-043
                      </td>
                      <td>
                        UPS-05 (Server Room)
                      </td>
                      <td>
                        Replace battery bank B
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        Next Port
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-044
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Re-torque terminals after thermo survey
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        20 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-045
                      </td>
                      <td>
                        Emergency Generator
                      </td>
                      <td>
                        Load test & battery SG check
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-046
                      </td>
                      <td>
                        PLC — PMS Controller
                      </td>
                      <td>
                        Monthly software backup
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        1 Jul
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-047
                      </td>
                      <td>
                        Boat Deck Lighting
                      </td>
                      <td>
                        Replace faulty LED panel — corridor
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} id="wo-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Create New Work Order
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan Motor #2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical
                      </option>
                      <option>
                        Electronics
                      </option>
                      <option>
                        Automation
                      </option>
                      <option>
                        IT/Comms
                      </option>
                      <option>
                        Navigation
                      </option>
                      <option>
                        Safety Systems
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Task Description
                    </label>
                    <textarea placeholder="Describe the work required..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        High
                      </option>
                      <option>
                        Urgent
                      </option>
                      <option>
                        Emergency
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Planned Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Estimated Hours
                    </label>
                    <input type="number" placeholder="e.g., 4" />
                  </div>
                  <div className="form-group">
                    <label>
                      Spare Parts Required
                    </label>
                    <textarea placeholder="List parts needed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Risk Assessment Required
                    </label>
                    <select>
                      <option>
                        No
                      </option>
                      <option>
                        Yes
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Create Work Order
                  </button>
                  <button className="btn btn-outline">
                    Save as Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} id="wo-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                      <option>
                        This Year
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        WO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Hours
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-WO-040
                      </td>
                      <td>
                        DG4
                      </td>
                      <td>
                        AVR calibration & return to service
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-039
                      </td>
                      <td>
                        Navigation Lights
                      </td>
                      <td>
                        Replace Masthead Fwd LED unit
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-038
                      </td>
                      <td>
                        AMS Controller
                      </td>
                      <td>
                        Add scrubber alarm points
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        ETO + Shore
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} id="wo-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Template
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Est. Hours
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Motor IR Testing
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB Maintenance
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PLC Software Backup
                      </td>
                      <td>
                        Automation
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GMDSS Monthly Test
                      </td>
                      <td>
                        Communications
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS Battery Capacity Test
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Lighting Test
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-maintschedule' ? ' active' : ''}`} id="s-maintschedule">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-calendar-check" style={{ color: 'var(--brand)' }}></i>
                  Maintenance Schedule
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mt', 0)}>
                  Weekly Plan
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mt', 1)}>
                  Monthly Plan
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('mt', 2)}>
                  Calendar View
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('mt', 3)}>
                  Compliance
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} id="mt-0">
                <h4 style={{ marginBottom: '10px' }}>
                  Week 25 — 10-16 Jun 2024
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Day
                      </th>
                      <th>
                        Job
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Est. Hours
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Mon 10
                      </td>
                      <td>
                        IR testing — steering & thruster motors
                      </td>
                      <td>
                        Motors
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Tue 11
                      </td>
                      <td>
                        Navigation lights spare check
                      </td>
                      <td>
                        Lighting
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wed 12
                      </td>
                      <td>
                        IR testing — ER vent fans
                      </td>
                      <td>
                        Motors
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Thu 13
                      </td>
                      <td>
                        DG4 return to service
                      </td>
                      <td>
                        Emergency SB
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fri 14
                      </td>
                      <td>
                        MSB thermographic survey
                      </td>
                      <td>
                        Main SB
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        <span className="status status-warning">
                          Today
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sat 15
                      </td>
                      <td>
                        UPS battery checks — all units
                      </td>
                      <td>
                        UPS
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sun 16
                      </td>
                      <td>
                        Emergency generator load test
                      </td>
                      <td>
                        Emerg Gen
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} id="mt-1">
                <h4 style={{ marginBottom: '10px' }}>
                  June 2024
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Week
                      </th>
                      <th>
                        Focus Area
                      </th>
                      <th>
                        Major Jobs
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        W23 (3-9)
                      </td>
                      <td>
                        Navigation Electronics
                      </td>
                      <td>
                        ECDIS chart update, AIS test
                      </td>
                      <td>
                        <span className="status status-good">
                          Complete
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        W24 (10-16)
                      </td>
                      <td>
                        Motors & Switchboard
                      </td>
                      <td>
                        IR testing, thermographic survey, DG4 return
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        W25 (17-23)
                      </td>
                      <td>
                        PLC & Automation
                      </td>
                      <td>
                        PLC backup, HVAC controller check
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        W26 (24-30)
                      </td>
                      <td>
                        Communication & GMDSS
                      </td>
                      <td>
                        GMDSS monthly test, VSAT antenna check
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} id="mt-2">
                <div style={{ background: '#F8F9FA', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                  <h4 style={{ marginBottom: '12px' }}>
                    June 2024
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7', gap: '2px', fontSize: '12px' }}>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Mon
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Tue
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Wed
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Thu
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Fri
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Sat
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Sun
                    </div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px' }}>
                      1
                    </div>
                    <div style={{ padding: '6px' }}>
                      2
                    </div>
                    <div style={{ padding: '6px' }}>
                      3
                    </div>
                    <div style={{ padding: '6px' }}>
                      4
                    </div>
                    <div style={{ padding: '6px' }}>
                      5
                    </div>
                    <div style={{ padding: '6px' }}>
                      6
                    </div>
                    <div style={{ padding: '6px', background: '#E8F5E9', borderRadius: '4px' }}>
                      7
                    </div>
                    <div style={{ padding: '6px' }}>
                      8
                    </div>
                    <div style={{ padding: '6px' }}>
                      9
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      10
                    </div>
                    <div style={{ padding: '6px' }}>
                      11
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      12
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      13
                    </div>
                    <div style={{ padding: '6px', background: '#EDE7F6', borderRadius: '4px', fontWeight: '700', color: 'var(--brand)' }}>
                      14
                    </div>
                    <div style={{ padding: '6px', background: '#FFF3E0', borderRadius: '4px' }}>
                      15
                    </div>
                    <div style={{ padding: '6px', background: '#FFF3E0', borderRadius: '4px' }}>
                      16
                    </div>
                    <div style={{ padding: '6px' }}>
                      17
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      18
                    </div>
                    <div style={{ padding: '6px' }}>
                      19
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      20
                    </div>
                    <div style={{ padding: '6px' }}>
                      21
                    </div>
                    <div style={{ padding: '6px' }}>
                      22
                    </div>
                    <div style={{ padding: '6px' }}>
                      23
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      24
                    </div>
                    <div style={{ padding: '6px' }}>
                      25
                    </div>
                    <div style={{ padding: '6px' }}>
                      26
                    </div>
                    <div style={{ padding: '6px' }}>
                      27
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      28
                    </div>
                    <div style={{ padding: '6px' }}>
                      29
                    </div>
                    <div style={{ padding: '6px' }}>
                      30
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '12px', fontSize: '11px' }}>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#EDE7F6', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Today
                    </span>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#E3F2FD', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Scheduled
                    </span>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#FFF3E0', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Pending
                    </span>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#E8F5E9', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Completed
                    </span>
                  </div>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} id="mt-3">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      PMS Compliance
                    </h4>
                    <div className="value">
                      96.1%
                    </div>
                    <div className="sub">
                      Target: 95%
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Jobs Completed MTD
                    </h4>
                    <div className="value">
                      14
                    </div>
                    <div className="sub">
                      of 18 planned
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Overdue
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      X-band radar cal
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Upcoming (7 days)
                    </h4>
                    <div className="value">
                      5
                    </div>
                    <div className="sub">
                      3 routine, 2 critical
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-workshop' ? ' active' : ''}`} id="s-workshop">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-screwdriver-wrench" style={{ color: 'var(--tl)' }}></i>
                  Workshop (Electrical)
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('wk', 0)}>
                  Workshop Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('wk', 1)}>
                  Test Equipment
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('wk', 2)}>
                  Electrical Tools
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('wk', 3)}>
                  Safety
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} id="wk-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Workshop Status
                    </h4>
                    <div className="value">
                      Available
                    </div>
                    <div className="sub">
                      Clean & organized
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Active Jobs
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      ER vent fan motor rewind assessment
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Test Equipment
                    </h4>
                    <div className="value">
                      All OK
                    </div>
                    <div className="sub">
                      8 items calibrated
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Current Workshop Activities
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Job
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Started
                      </th>
                      <th>
                        Est. Completion
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Motor winding assessment
                      </td>
                      <td>
                        ER Vent Fan #2 motor
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} id="wk-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Make / Model
                      </th>
                      <th>
                        Range
                      </th>
                      <th>
                        Cal. Due
                      </th>
                      <th>
                        Certificate
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Insulation Tester (Megger)
                      </td>
                      <td>
                        Megger MIT525
                      </td>
                      <td>
                        0-5kV / 20TΩ
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Multimeter #1
                      </td>
                      <td>
                        Fluke 87V
                      </td>
                      <td>
                        Standard
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Multimeter #2
                      </td>
                      <td>
                        Fluke 87V
                      </td>
                      <td>
                        Standard
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Clamp Meter
                      </td>
                      <td>
                        Fluke 376 FC
                      </td>
                      <td>
                        0-1000A AC/DC
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Thermal Camera
                      </td>
                      <td>
                        FLIR E75
                      </td>
                      <td>
                        -20 to 650°C
                      </td>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Earth Resistance Tester
                      </td>
                      <td>
                        Megger DET4TC2
                      </td>
                      <td>
                        0-2000Ω
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Phase Sequence Tester
                      </td>
                      <td>
                        Fluke 9040
                      </td>
                      <td>
                        120-400V
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vibration Meter
                      </td>
                      <td>
                        SKF CMAS 100-SL
                      </td>
                      <td>
                        0-50 mm/s
                      </td>
                      <td>
                        Jun 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due This Month
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} id="wk-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Tool / Material
                      </th>
                      <th>
                        Quantity
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Crimping tool set
                      </td>
                      <td>
                        2 sets
                      </td>
                      <td>
                        ETO workshop
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Soldering station
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        ETO workshop
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cable lugs assorted
                      </td>
                      <td>
                        Various
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Heat shrink tubing
                      </td>
                      <td>
                        20m assorted
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        10m
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulation tape (various)
                      </td>
                      <td>
                        24 rolls
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fuse wire assorted
                      </td>
                      <td>
                        Full stock
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} id="wk-3">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-bolt"></i>
                  <strong>
                    Electrical Safety:
                  </strong>
                  Always use LOTO procedures. Test before touch. Minimum PPE: insulated gloves, safety glasses, arc flash protection for switchboard work.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PPE Item
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Quantity
                      </th>
                      <th>
                        Expiry / Test Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Insulated Gloves (Class 0)
                      </td>
                      <td>
                        1000V
                      </td>
                      <td>
                        3 pairs
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulated Gloves (Class 2)
                      </td>
                      <td>
                        17kV
                      </td>
                      <td>
                        2 pairs
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Arc Flash Face Shield
                      </td>
                      <td>
                        Cal/cm² 8
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Arc Flash Suit
                      </td>
                      <td>
                        Cal/cm² 40
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulated Mat
                      </td>
                      <td>
                        1000V
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Voltage Detector (live/dead)
                      </td>
                      <td>
                        0-1000V
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Cal: Dec 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-calibration' ? ' active' : ''}`} id="s-calibration">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-ruler-combined" style={{ color: 'var(--bl)' }}></i>
                  Calibration Register
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ca'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ca', 0)}>
                  Due / Overdue
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ca'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ca', 1)}>
                  Full Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ca'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ca', 2)}>
                  Certificates
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ca'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ca', 3)}>
                  Schedule
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ca'] ?? 0) === 0 ? ' active' : ''}`} id="ca-0">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    1 item overdue, 3 due within 30 days.
                  </strong>
                  Arrange calibration at next port or via service engineer.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Serial #
                      </th>
                      <th>
                        Cal. Due
                      </th>
                      <th>
                        Days
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Radar (performance)
                      </td>
                      <td>
                        FAR-2228-0152
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        -4
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          Arrange
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vibration Meter
                      </td>
                      <td>
                        CMAS-SL-0891
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        16
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Plan
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulation Tester
                      </td>
                      <td>
                        MIT525-1234
                      </td>
                      <td>
                        15 Sep
                      </td>
                      <td>
                        93
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Thermal Camera
                      </td>
                      <td>
                        E75-5678
                      </td>
                      <td>
                        15 Mar 2025
                      </td>
                      <td>
                        275
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ca'] ?? 0) === 1 ? ' active' : ''}`} id="ca-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Serial #
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Last Cal.
                      </th>
                      <th>
                        Next Cal.
                      </th>
                      <th>
                        Interval
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Megger MIT525
                      </td>
                      <td>
                        MIT525-1234
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 87V #1
                      </td>
                      <td>
                        87V-5601
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 87V #2
                      </td>
                      <td>
                        87V-5602
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 376 FC
                      </td>
                      <td>
                        376-8901
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FLIR E75
                      </td>
                      <td>
                        E75-5678
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        15 Mar 2025
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Megger DET4TC2
                      </td>
                      <td>
                        DET4-3456
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SKF CMAS 100-SL
                      </td>
                      <td>
                        CMAS-SL-0891
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Dec 2023
                      </td>
                      <td>
                        30 Jun 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        FAR-2228-0152
                      </td>
                      <td>
                        Navigation
                      </td>
                      <td>
                        10 Dec 2023
                      </td>
                      <td>
                        10 Jun 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ca'] ?? 0) === 2 ? ' active' : ''}`} id="ca-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Certificate #
                      </th>
                      <th>
                        Issued By
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Megger MIT525
                      </td>
                      <td>
                        CAL-2024-0312
                      </td>
                      <td>
                        Megger UK
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 87V #1
                      </td>
                      <td>
                        CAL-2024-0615
                      </td>
                      <td>
                        Fluke SG
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FLIR E75
                      </td>
                      <td>
                        CAL-2024-0915
                      </td>
                      <td>
                        FLIR SG
                      </td>
                      <td>
                        15 Sep 2023
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Upload Calibration Certificate
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <select>
                      <option>
                        Megger MIT525
                      </option>
                      <option>
                        Fluke 87V #1
                      </option>
                      <option>
                        Fluke 87V #2
                      </option>
                      <option>
                        Fluke 376 FC
                      </option>
                      <option>
                        FLIR E75
                      </option>
                      <option>
                        Megger DET4TC2
                      </option>
                      <option>
                        SKF CMAS 100-SL
                      </option>
                      <option>
                        X-band Radar
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Certificate Number
                    </label>
                    <input type="text" placeholder="e.g., CAL-2024-0615" />
                  </div>
                  <div className="form-group">
                    <label>
                      Issued By
                    </label>
                    <input type="text" placeholder="e.g., Fluke SG" />
                  </div>
                  <div className="form-group">
                    <label>
                      Calibration Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Valid Until
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Certificate File
                    </label>
                    <input type="file" accept=".pdf,.jpg,.png" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-upload"></i>
                    Upload Certificate
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ca'] ?? 0) === 3 ? ' active' : ''}`} id="ca-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Calibration Schedule — Next 12 Months
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Month
                      </th>
                      <th>
                        Items Due
                      </th>
                      <th>
                        Planned Location
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Jun 2024
                      </td>
                      <td>
                        Vibration Meter, X-band Radar
                      </td>
                      <td>
                        Next port (Busan)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        Megger, Earth Tester
                      </td>
                      <td>
                        Singapore (scheduled)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Fluke 87V ×2, Clamp Meter
                      </td>
                      <td>
                        TBD
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        Thermal Camera
                      </td>
                      <td>
                        TBD
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-spareparts' ? ' active' : ''}`} id="s-spareparts">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                  Spare Parts (Electrical)
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['se'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('se', 0)}>
                  Stock Overview
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['se'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('se', 1)}>
                  Critical Spares
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['se'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('se', 2)}>
                  Search
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['se'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('se', 3)}>
                  Min/Max Report
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['se'] ?? 0) === 0 ? ' active' : ''}`} id="se-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Total Items
                    </h4>
                    <div className="value">
                      342
                    </div>
                    <div className="sub">
                      Electrical spare parts
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Stock Value
                    </h4>
                    <div className="value">
                      $85K
                    </div>
                    <div className="sub">
                      Estimated
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Below Minimum
                    </h4>
                    <div className="value">
                      4
                    </div>
                    <div className="sub">
                      Reorder required
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Critical Out
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Radar magnetron
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Below Min
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Switchboard Components
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        $18,500
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Motors & Windings
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        $12,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation Electronics
                      </td>
                      <td>
                        35
                      </td>
                      <td>
                        $22,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-danger">
                          Critical
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lighting (bulbs, drivers)
                      </td>
                      <td>
                        60
                      </td>
                      <td>
                        $4,500
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS Batteries
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        $8,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cable & Connectors
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        $6,000
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PLC & Automation
                      </td>
                      <td>
                        22
                      </td>
                      <td>
                        $9,000
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Communication
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        $5,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['se'] ?? 0) === 1 ? ' active' : ''}`} id="se-1">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-exclamation-circle"></i>
                  <strong>
                    1 critical spare not in stock:
                  </strong>
                  X-band radar magnetron. Requisition submitted — expected delivery at Busan.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part
                      </th>
                      <th>
                        For Equipment
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Min
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        ETA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Magnetron
                      </td>
                      <td>
                        Furuno FAR-2228
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-danger">
                          OUT
                        </span>
                      </td>
                      <td>
                        Busan 18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AVR Module
                      </td>
                      <td>
                        All generators
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB Contact Kit
                      </td>
                      <td>
                        Main Switchboard
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Governor Actuator
                      </td>
                      <td>
                        Emergency Gen
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PLC CPU Module
                      </td>
                      <td>
                        ABB AC800M
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB Battery
                      </td>
                      <td>
                        McMurdo E8
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['se'] ?? 0) === 2 ? ' active' : ''}`} id="se-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Search Parts
                    </label>
                    <input type="text" placeholder="Part name, number, or equipment..." />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        All Categories
                      </option>
                      <option>
                        Switchboard
                      </option>
                      <option>
                        Motors
                      </option>
                      <option>
                        Navigation
                      </option>
                      <option>
                        Lighting
                      </option>
                      <option>
                        UPS
                      </option>
                      <option>
                        Cable
                      </option>
                      <option>
                        PLC
                      </option>
                      <option>
                        Communication
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        For Equipment
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-SP-0121
                      </td>
                      <td>
                        Contactor LC1D80 (Schneider)
                      </td>
                      <td>
                        Motor starters
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Elec Store A3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Details
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-SP-0122
                      </td>
                      <td>
                        Overload relay LRD-340 (Schneider)
                      </td>
                      <td>
                        Motor starters
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Elec Store A3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Details
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-SP-0201
                      </td>
                      <td>
                        LED panel 600×600 40W
                      </td>
                      <td>
                        Accommodation
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        Elec Store B1
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Details
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['se'] ?? 0) === 3 ? ' active' : ''}`} id="se-3">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    4 items below minimum stock level.
                  </strong>
                  Requisitions should be raised.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Minimum
                      </th>
                      <th>
                        Deficit
                      </th>
                      <th>
                        Requisition
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Magnetron
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        REQ-EL-089
                      </td>
                      <td>
                        <span className="status status-warning">
                          Ordered — ETA Busan
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS Battery 12V 18Ah
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        REQ-EL-090
                      </td>
                      <td>
                        <span className="status status-warning">
                          Ordered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF antenna cable (per m)
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-danger">
                          Not ordered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Motor bearing 6208-2RS
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-danger">
                          Not ordered
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-requisitions' ? ' active' : ''}`} id="s-requisitions">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-cart-shopping" style={{ color: 'var(--brand)' }}></i>
                  Requisitions
                </h3>
                <div className="ca">
                  <button className="btn btn-sm btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New Requisition
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('rq', 0)}>
                  My Requisitions
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('rq', 1)}>
                  Create New
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('rq', 2)}>
                  Pending Approval
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('rq', 3)}>
                  Delivered
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rq'] ?? 0) === 0 ? ' active' : ''}`} id="rq-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Est. Cost
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-EL-089
                      </td>
                      <td>
                        X-band radar magnetron + cal service
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        $4,500
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Approved — In Transit
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Track
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-EL-090
                      </td>
                      <td>
                        UPS batteries (12V 18Ah VRLA ×6)
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        $1,200
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Under Review
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-EL-091
                      </td>
                      <td>
                        ER vent fan motor (spare 45kW)
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        $3,800
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rq'] ?? 0) === 1 ? ' active' : ''}`} id="rq-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Create New Requisition
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Requisition Title
                    </label>
                    <input type="text" placeholder="e.g., Navigation spares Q3" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical Spares
                      </option>
                      <option>
                        Electronic Spares
                      </option>
                      <option>
                        Consumables
                      </option>
                      <option>
                        Tools
                      </option>
                      <option>
                        Safety Equipment
                      </option>
                      <option>
                        IT Equipment
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Routine
                      </option>
                      <option>
                        Urgent
                      </option>
                      <option>
                        Emergency
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Required By
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Delivery Port
                    </label>
                    <input type="text" placeholder="e.g., Busan" />
                  </div>
                  <div className="form-group">
                    <label>
                      Budget Code
                    </label>
                    <input type="text" placeholder="e.g., OPEX-EL-2024" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Items
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Part #
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Unit Price
                      </th>
                      <th>
                        Total
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No items added yet. Click "Add Item" to start.
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-plus"></i>
                    Add Item
                  </button>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Requisition
                  </button>
                  <button className="btn btn-outline">
                    Save as Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} id="rq-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Cost
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-EL-090
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        UPS batteries
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        $1,200
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Review
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  Requisitions are submitted to C/E for approval, then forwarded to Superintendent / Purchasing.
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} id="rq-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 3 Months
                      </option>
                      <option>
                        Last 6 Months
                      </option>
                      <option>
                        This Year
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Cost
                      </th>
                      <th>
                        Delivered
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-EL-085
                      </td>
                      <td>
                        LED lighting spares
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        $890
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-EL-082
                      </td>
                      <td>
                        PLC I/O modules (spare)
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        $2,200
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Hong Kong
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-EL-078
                      </td>
                      <td>
                        ACB contact kits
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        $3,500
                      </td>
                      <td>
                        20 May
                      </td>
                      <td>
                        Shanghai
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-clock" style={{ color: 'var(--gn)' }}></i>
                  Hours of Rest
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                  My Rest Hours
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                  Review & Approve
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('hr', 2)}>
                  Non-Conformity Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                <h4 style={{ marginBottom: '8px' }}>
                  Record Rest/Work Hours — 14 Jun 2024
                </h4>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    MLC/STCW:
                  </strong>
                  Min 10 hrs rest in any 24-hr period. Min 77 hrs in any 7-day period. Rest may be divided into max 2 periods, one ≥6 hrs.
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ minWidth: '700px' }}>
                    <thead>
                      <tr>
                        <th>
                          Hour
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          00
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          01
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          02
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          03
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          04
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          05
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          06
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          07
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          08
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          09
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          10
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          11
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          12
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          13
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          14
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          15
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          16
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          17
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          18
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          19
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          20
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          21
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          22
                        </th>
                        <th style={{ padding: '4px 6px', fontSize: '11px', textAlign: 'center' }}>
                          23
                        </th>
                        <th>
                          Rest Hrs
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: '600' }}>
                          14 Jun
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--rd)' }} title="Work"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ padding: '0' }}>
                          <div style={{ width: '24px', height: '28px', margin: 'auto', borderRadius: '3px', cursor: 'pointer', background: 'var(--gn)' }} title="Rest"></div>
                        </td>
                        <td style={{ fontWeight: '700', textAlign: 'center', color: 'var(--gn)' }}>
                          14h
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ display: 'flex', gap: '16px', margin: '12px 0', fontSize: '12px' }}>
                  <span>
                    <span style={{ display: 'inline-block', width: '14px', height: '14px', background: 'var(--gn)', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                    Rest
                  </span>
                  <span>
                    <span style={{ display: 'inline-block', width: '14px', height: '14px', background: 'var(--rd)', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                    Work
                  </span>
                </div>
                <div className="form-group" style={{ maxWidth: '400px', marginBottom: '12px' }}>
                  <label>
                    Comments (optional)
                  </label>
                  <input type="text" placeholder="e.g., Emergency call-out at 0200" />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Submit Rest Hours
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    ETO Review:
                  </strong>
                  As ETO, you review your own hours. C/E or Master approves. If you supervise any electrical ratings, their hours appear here for your review.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Crew Member
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Rest (24h)
                      </th>
                      <th>
                        Rest (7d)
                      </th>
                      <th>
                        Compliant
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ETO (Self)
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        12h
                      </td>
                      <td>
                        82h
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ETO (Self)
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        14h
                      </td>
                      <td>
                        84h
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Approved
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} id="hr-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Crew Member
                      </th>
                      <th>
                        Violation
                      </th>
                      <th>
                        Rest (24h)
                      </th>
                      <th>
                        Cause
                      </th>
                      <th>
                        Corrective Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 May
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Rest &lt; 10h (24h period)
                      </td>
                      <td>
                        8h
                      </td>
                      <td>
                        Emergency — MSB earth fault during night, 4-hour repair
                      </td>
                      <td>
                        Compensatory rest granted next day. Logged in SMS.
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  Non-conformities must be reported to Master and logged per MLC 2006. Compensatory rest to be arranged.
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-familiarization' ? ' active' : ''}`} id="s-familiarization">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }}></i>
                  Familiarization & Training
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ft', 0)}>
                  My Checklist
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ft', 1)}>
                  Training Matrix
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ft', 2)}>
                  Toolbox Talks
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ft', 3)}>
                  Record Training
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} id="ft-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    ISM Code 6.3:
                  </strong>
                  Familiarization must be completed within 2 weeks of joining. Covers vessel-specific systems, emergency duties, and safety procedures.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Verified By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main switchboard layout & operation
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency switchboard & generator
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Power management system
                      </td>
                      <td>
                        Automation
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        2 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AMS alarm system operation
                      </td>
                      <td>
                        Automation
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        2 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GMDSS equipment & procedures
                      </td>
                      <td>
                        Communications
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        3 Jan
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation electronics overview
                      </td>
                      <td>
                        Electronics
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        3 Jan
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IT network & cyber security policy
                      </td>
                      <td>
                        IT
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        4 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency duties & muster station
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO procedures (vessel-specific)
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        4 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore power connection procedure
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        5 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} id="ft-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Training
                      </th>
                      <th>
                        Required By
                      </th>
                      <th>
                        Last Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        High Voltage Awareness
                      </td>
                      <td>
                        Company SMS
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Arc Flash Safety
                      </td>
                      <td>
                        Company SMS
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GMDSS GOC Refresher
                      </td>
                      <td>
                        STCW
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        Jan 2029
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cyber Security Awareness
                      </td>
                      <td>
                        IMO MSC.428
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Fighting (Advanced)
                      </td>
                      <td>
                        STCW
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        First Aid
                      </td>
                      <td>
                        STCW
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} id="ft-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Topic
                      </th>
                      <th>
                        Delivered By
                      </th>
                      <th>
                        Attendees
                      </th>
                      <th>
                        Duration
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        Electrical isolation & LOTO refresher
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        All engine dept
                      </td>
                      <td>
                        30 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Cyber security — phishing awareness
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        All crew
                      </td>
                      <td>
                        20 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        28 May
                      </td>
                      <td>
                        UPS battery safety & handling
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Engine dept
                      </td>
                      <td>
                        25 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May
                      </td>
                      <td>
                        Fire detection system — false alarm response
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        All crew
                      </td>
                      <td>
                        30 min
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Schedule Toolbox Talk
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Topic
                    </label>
                    <input type="text" placeholder="e.g., Electrical safety in wet conditions" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (minutes)
                    </label>
                    <input type="number" placeholder="e.g., 30" />
                  </div>
                  <div className="form-group">
                    <label>
                      Target Audience
                    </label>
                    <select>
                      <option>
                        All Crew
                      </option>
                      <option>
                        Engine Department
                      </option>
                      <option>
                        Deck Department
                      </option>
                      <option>
                        Officers Only
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Delivered By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Materials / References
                    </label>
                    <textarea placeholder="Attach any reference materials or SMS procedures..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-calendar-plus"></i>
                    Schedule TBT
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} id="ft-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Record Training Session
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Training Topic
                    </label>
                    <input type="text" placeholder="e.g., High Voltage Safety" />
                  </div>
                  <div className="form-group">
                    <label>
                      Type
                    </label>
                    <select>
                      <option>
                        Toolbox Talk
                      </option>
                      <option>
                        On-the-Job Training
                      </option>
                      <option>
                        Drill
                      </option>
                      <option>
                        CBT
                      </option>
                      <option>
                        External
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (minutes)
                    </label>
                    <input type="number" placeholder="30" />
                  </div>
                  <div className="form-group">
                    <label>
                      Trainer
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Attendees
                    </label>
                    <textarea placeholder="List attendees..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Training Record
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-appraisal' ? ' active' : ''}`} id="s-appraisal">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-star" style={{ color: 'var(--am)' }}></i>
                  Appraisal
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ap', 0)}>
                  My Appraisal
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ap', 1)}>
                  View History
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Appraisal Period:
                  </strong>
                  Mid-contract appraisal by C/E. End-of-contract final appraisal by C/E with Master review.
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Name
                    </label>
                    <input type="text" value="V. Petrov" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Rank
                    </label>
                    <input type="text" value="Electro-Technical Officer" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel
                    </label>
                    <input type="text" value="MV Pacific Star" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Contract Period
                    </label>
                    <input type="text" value="1 Jan — 30 Jun 2024" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Appraiser
                    </label>
                    <input type="text" value="C/E K. Tanaka" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Appraisal Type
                    </label>
                    <input type="text" value="End of Contract" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Performance Areas
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Comments
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Technical Knowledge (Electrical)
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Outstanding knowledge of power systems and automation
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Technical Knowledge (Electronics)
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        Strong nav electronics skills, radar troubleshooting
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IT & Cyber Security
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Proactive in cyber security awareness training for crew
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Awareness
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Strict LOTO compliance, excellent safety record
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maintenance Planning
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        Well-organized PMS, 96% compliance achieved
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Communication
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        Clear reporting, good shore coordination
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Teamwork
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Excellent support to engine and deck departments
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Period
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Appraiser
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Jul-Dec 2023
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        C/E S. Kim
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Jan-Jun 2023
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        C/E R. Patel
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-ism' ? ' active' : ''}`} id="s-ism">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-shield-halved" style={{ color: 'var(--brand)' }}></i>
                  ISM / SMS
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('is', 0)}>
                  Procedures
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('is', 1)}>
                  NCR Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('is', 2)}>
                  Audit Findings
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('is', 3)}>
                  Report NCR
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} id="is-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Doc #
                      </th>
                      <th>
                        Procedure
                      </th>
                      <th>
                        Revision
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        SP-010
                      </td>
                      <td>
                        Electrical Isolation & LOTO
                      </td>
                      <td>
                        Rev 5
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-011
                      </td>
                      <td>
                        High Voltage Work Procedure
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-012
                      </td>
                      <td>
                        Shore Power Connection & Disconnection
                      </td>
                      <td>
                        Rev 4
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-013
                      </td>
                      <td>
                        Emergency Generator Testing
                      </td>
                      <td>
                        Rev 2
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-014
                      </td>
                      <td>
                        Navigation Equipment Maintenance
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-015
                      </td>
                      <td>
                        PLC/Automation Software Change Control
                      </td>
                      <td>
                        Rev 2
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-016
                      </td>
                      <td>
                        Cyber Risk Management
                      </td>
                      <td>
                        Rev 1
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-017
                      </td>
                      <td>
                        GMDSS Equipment Maintenance & Testing
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} id="is-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        NCR #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Raised By
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Root Cause
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NCR-EL-012
                      </td>
                      <td>
                        Emergency lighting test interval exceeded (quarterly vs monthly)
                      </td>
                      <td>
                        Internal Audit
                      </td>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Procedure misinterpreted — corrected to monthly
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NCR-EL-011
                      </td>
                      <td>
                        PLC software change without prior backup
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        10 Feb
                      </td>
                      <td>
                        Oversight during urgent alarm point addition
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} id="is-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Finding #
                      </th>
                      <th>
                        Audit Type
                      </th>
                      <th>
                        Finding
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        AF-2024-08
                      </td>
                      <td>
                        Internal (ISM)
                      </td>
                      <td>
                        Calibration register not updated for 2 items
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Apr 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AF-2024-03
                      </td>
                      <td>
                        External (Flag)
                      </td>
                      <td>
                        Cyber security policy not posted in ECR
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        Feb 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} id="is-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Report Non-Conformity
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      NCR Title
                    </label>
                    <input type="text" placeholder="Brief description of non-conformity" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical
                      </option>
                      <option>
                        Electronics
                      </option>
                      <option>
                        Automation
                      </option>
                      <option>
                        IT/Cyber
                      </option>
                      <option>
                        Safety
                      </option>
                      <option>
                        Procedural
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      SMS Reference
                    </label>
                    <input type="text" placeholder="e.g., SP-010" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Minor
                      </option>
                      <option>
                        Major
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Detailed description of the non-conformity..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Proposed Corrective Action
                    </label>
                    <textarea placeholder="Describe proposed corrective action..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit NCR
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-ptw' ? ' active' : ''}`} id="s-ptw">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-signature" style={{ color: 'var(--rd)' }}></i>
                  PTW / LOTO
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pw', 0)}>
                  Request PTW
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pw', 1)}>
                  Active Permits
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pw', 2)}>
                  LOTO Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pw', 3)}>
                  Closed Permits
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    PTW Hierarchy:
                  </strong>
                  ETO requests PTW → C/E approves (engine room / electrical) or Master approves (deck areas / enclosed spaces). ETO does NOT issue PTW.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  Request Permit to Work
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Permit Type
                    </label>
                    <select>
                      <option>
                        Hot Work
                      </option>
                      <option>
                        Cold Work
                      </option>
                      <option>
                        Enclosed Space Entry
                      </option>
                      <option>
                        Working at Height
                      </option>
                      <option>
                        Electrical Isolation
                      </option>
                      <option>
                        Working Over Side
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Location
                    </label>
                    <input type="text" placeholder="e.g., Main Switchboard Room" />
                  </div>
                  <div className="form-group">
                    <label>
                      Work Description
                    </label>
                    <textarea placeholder="Describe the work to be carried out..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment to be Isolated
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan #2 starter" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date & Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Estimated Duration
                    </label>
                    <input type="text" placeholder="e.g., 4 hours" />
                  </div>
                  <div className="form-group">
                    <label>
                      Personnel Involved
                    </label>
                    <textarea placeholder="Names and ranks..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Risk Assessment Ref
                    </label>
                    <input type="text" placeholder="e.g., RA-2024-025" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Safety Checklist
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Check
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Done
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        LOTO applied & verified
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Risk assessment completed & briefed
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE identified & available
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Voltage tested dead (for electrical)
                      </td>
                      <td>
                        Electrical only
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire watch posted (for hot work)
                      </td>
                      <td>
                        Hot work only
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Communication means established
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit PTW Request to C/E
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Work
                      </th>
                      <th>
                        Requested By
                      </th>
                      <th>
                        Approved By
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PTW-2024-045
                      </td>
                      <td>
                        <span className="tag" style={{ background: '#FFEBEE', color: 'var(--rd)' }}>
                          Electrical
                        </span>
                      </td>
                      <td>
                        MSB Room
                      </td>
                      <td>
                        Re-torque MCCB-11 terminals
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        14 Jun 18:00
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Request Close
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-success">
                  <i className="fa-solid fa-check-circle"></i>
                  1 active permit. All safety conditions met.
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-lock"></i>
                  <strong>
                    LOTO Policy:
                  </strong>
                  Never remove another person's lock. Each person involved must apply their own lock. ETO maintains the LOTO register.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        LOTO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Isolation Point
                      </th>
                      <th>
                        Lock Applied By
                      </th>
                      <th>
                        Date Applied
                      </th>
                      <th>
                        PTW Ref
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        LOTO-089
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        MCCB-11 (MSB)
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        13 Jun 14:00
                      </td>
                      <td>
                        PTW-2024-044
                      </td>
                      <td>
                        <span className="status status-danger">
                          LOCKED
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO-090
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Local isolator
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        14 Jun 09:00
                      </td>
                      <td>
                        PTW-2024-045
                      </td>
                      <td>
                        <span className="status status-danger">
                          LOCKED
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                      <option>
                        This Year
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Work
                      </th>
                      <th>
                        Opened
                      </th>
                      <th>
                        Closed
                      </th>
                      <th>
                        Approved By
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PTW-2024-044
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        ER Vent Fan #2 motor IR test & assessment
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        <span className="status status-good">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-2024-041
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        DG4 AVR replacement
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        <span className="status status-good">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-2024-038
                      </td>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        Cable tray repair — ER upper platform
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        C/E + Master
                      </td>
                      <td>
                        <span className="status status-good">
                          Completed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-risk' ? ' active' : ''}`} id="s-risk">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                  Risk Assessment
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ra', 0)}>
                  Active RAs
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ra', 1)}>
                  New Risk Assessment
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ra', 2)}>
                  RA Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ra', 3)}>
                  Templates
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        RA #
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Risk Level
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        RA-2024-025
                      </td>
                      <td>
                        MSB terminal re-torquing
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-024
                      </td>
                      <td>
                        ER Vent Fan motor winding assessment
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-023
                      </td>
                      <td>
                        DG4 AVR replacement (live bus adjacent)
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
                        </span>
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                <h4 style={{ marginBottom: '12px' }}>
                  New Risk Assessment
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Activity
                    </label>
                    <input type="text" placeholder="e.g., Main switchboard ACB maintenance" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., MSB Room" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Assessor
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Hazard Identification
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Hazard
                      </th>
                      <th>
                        Consequence
                      </th>
                      <th>
                        L
                      </th>
                      <th>
                        S
                      </th>
                      <th>
                        Risk
                      </th>
                      <th>
                        Controls
                      </th>
                      <th>
                        Residual
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Electric shock" />
                      </td>
                      <td>
                        <input type="text" placeholder="e.g., Injury/death" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option selected>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <span className="status status-danger">
                          12
                        </span>
                      </td>
                      <td>
                        <input type="text" placeholder="LOTO, voltage test, PPE" />
                      </td>
                      <td>
                        <span className="status status-good">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Arc flash" />
                      </td>
                      <td>
                        <input type="text" placeholder="e.g., Burns" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option selected>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option selected>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <span className="status status-warning">
                          8
                        </span>
                      </td>
                      <td>
                        <input type="text" placeholder="Arc flash PPE, barriers" />
                      </td>
                      <td>
                        <span className="status status-good">
                          Low
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-plus"></i>
                    Add Hazard Row
                  </button>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Submit Risk Assessment
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        This Year
                      </option>
                      <option>
                        Last Year
                      </option>
                      <option>
                        All
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        RA #
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Risk Level
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Assessor
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        RA-2024-025
                      </td>
                      <td>
                        MSB terminal re-torquing
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-024
                      </td>
                      <td>
                        ER Vent Fan motor assessment
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-023
                      </td>
                      <td>
                        DG4 AVR replacement
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
                        </span>
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-018
                      </td>
                      <td>
                        Shore power connection — Singapore
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Template
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Last Used
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Electrical Isolation Work
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        High Voltage Work
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working in Switchboard Room
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore Power Connection
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antenna Work (Heights)
                      </td>
                      <td>
                        Electronics
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation Equipment Work (Live Bridge)
                      </td>
                      <td>
                        Electronics
                      </td>
                      <td>
                        Feb 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-medical" style={{ color: 'var(--rd)' }}></i>
                  Incident Reporting
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ir', 0)}>
                  Incident Log
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ir', 1)}>
                  Report Incident
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ir', 2)}>
                  Near-Miss Reports
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ir', 3)}>
                  Investigation
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Incident #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Severity
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        INC-2024-008
                      </td>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        Blackout
                      </td>
                      <td>
                        Main bus blackout — DG2 AVR failure
                      </td>
                      <td>
                        <span className="status status-danger">
                          Serious
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        INC-2024-003
                      </td>
                      <td>
                        20 Jan
                      </td>
                      <td>
                        Near-Miss
                      </td>
                      <td>
                        Arc flash near-miss during ACB racking
                      </td>
                      <td>
                        <span className="status status-warning">
                          Moderate
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Report New Incident
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Incident Type
                    </label>
                    <select>
                      <option>
                        Equipment Failure
                      </option>
                      <option>
                        Blackout / Power Loss
                      </option>
                      <option>
                        Fire / Smoke
                      </option>
                      <option>
                        Injury
                      </option>
                      <option>
                        Near-Miss
                      </option>
                      <option>
                        Environmental
                      </option>
                      <option>
                        Cyber Incident
                      </option>
                      <option>
                        Communication Failure
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date & Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., Main Switchboard Room" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Minor
                      </option>
                      <option>
                        Moderate
                      </option>
                      <option>
                        Serious
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Detailed description of the incident..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Actions Taken
                    </label>
                    <textarea placeholder="What was done immediately..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment Affected
                    </label>
                    <input type="text" placeholder="e.g., DG2, Main Bus" />
                  </div>
                  <div className="form-group">
                    <label>
                      Injuries
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        First Aid
                      </option>
                      <option>
                        Medical Treatment
                      </option>
                      <option>
                        Serious
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Incident Report
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        NM #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Potential Consequence
                      </th>
                      <th>
                        Corrective Action
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NM-2024-015
                      </td>
                      <td>
                        20 Jan
                      </td>
                      <td>
                        Arc flash near-miss during ACB racking — incorrect PPE initially worn
                      </td>
                      <td>
                        Burns / injury
                      </td>
                      <td>
                        PPE checklist added to LOTO procedure, TBT conducted
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NM-2024-010
                      </td>
                      <td>
                        5 Mar
                      </td>
                      <td>
                        USB device with malware connected to bridge PC
                      </td>
                      <td>
                        Cyber compromise
                      </td>
                      <td>
                        USB port policy enforced, crew awareness training
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Report Near-Miss
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date & Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., Engine Room upper platform" />
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe what happened — what could have gone wrong..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Potential Consequence
                    </label>
                    <select>
                      <option>
                        Injury
                      </option>
                      <option>
                        Burns
                      </option>
                      <option>
                        Electric Shock
                      </option>
                      <option>
                        Fire
                      </option>
                      <option>
                        Equipment Damage
                      </option>
                      <option>
                        Environmental
                      </option>
                      <option>
                        Cyber Compromise
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Root Cause
                    </label>
                    <textarea placeholder="What caused or contributed to this near-miss..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Proposed Corrective Action
                    </label>
                    <textarea placeholder="What should be done to prevent recurrence..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Reported By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Near-Miss Report
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Investigation — INC-2024-008 (Blackout)
                </h4>
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Incident
                    </label>
                    <input type="text" value="Main bus blackout — DG2 AVR failure" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="text" value="15 Feb 2024, 03:45 LT" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Investigator
                    </label>
                    <input type="text" value="C/E + ETO" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  5-Why Analysis
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Level
                      </th>
                      <th>
                        Why?
                      </th>
                      <th>
                        Answer
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Why 1
                      </td>
                      <td>
                        Why did blackout occur?
                      </td>
                      <td>
                        DG2 output voltage collapsed, causing under-voltage trip on all bus sections
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 2
                      </td>
                      <td>
                        Why did voltage collapse?
                      </td>
                      <td>
                        DG2 AVR failed — output dropped to 180V
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 3
                      </td>
                      <td>
                        Why did AVR fail?
                      </td>
                      <td>
                        Capacitor C4 on AVR board failed (dry joint)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 4
                      </td>
                      <td>
                        Why was failure not detected earlier?
                      </td>
                      <td>
                        AVR running hours exceeded recommended service interval
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 5
                      </td>
                      <td>
                        Why was service interval exceeded?
                      </td>
                      <td>
                        PMS interval for AVR inspection was set too long (24 months vs maker's 12 months)
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Corrective Actions
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Action
                      </th>
                      <th>
                        Responsible
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Replace DG2 AVR
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        16 Feb
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Update PMS interval for all AVRs to 12 months
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        20 Feb
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Carry spare AVR onboard (already in critical spares)
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        28 Feb
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        TBT — blackout recovery procedure refresher
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Mar
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-deficiency' ? ' active' : ''}`} id="s-deficiency">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-clipboard-question" style={{ color: 'var(--am)' }}></i>
                  Deficiency Tracking
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                  Open Deficiencies
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                  Rectification Plan
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                  Closed
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('df', 3)}>
                  Report New
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Def #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Source
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DEF-EL-015
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Low insulation resistance (0.8MΩ)
                      </td>
                      <td>
                        Routine IR Test
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-014
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Magnetron output degraded — calibration overdue
                      </td>
                      <td>
                        Performance Check
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Awaiting Parts
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-013
                      </td>
                      <td>
                        UPS-05 (Server Room)
                      </td>
                      <td>
                        Battery Bank B capacity 72%
                      </td>
                      <td>
                        Capacity Test
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-012
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Elevated temperature at terminal (58°C)
                      </td>
                      <td>
                        Thermo Survey
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Def #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Planned Action
                      </th>
                      <th>
                        Parts Needed
                      </th>
                      <th>
                        Target Date
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DEF-EL-015
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Assess winding → rewind or replace motor
                      </td>
                      <td>
                        Spare motor ordered (REQ-EL-091)
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Assessing
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-014
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Replace magnetron + full calibration
                      </td>
                      <td>
                        Magnetron (REQ-EL-089) — ETA Busan
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Parts in transit
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-013
                      </td>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        Replace Battery Bank B
                      </td>
                      <td>
                        Batteries (REQ-EL-090) — under review
                      </td>
                      <td>
                        Next Port
                      </td>
                      <td>
                        <span className="status status-info">
                          Ordered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-012
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Re-torque terminals, re-survey
                      </td>
                      <td>
                        None — tools onboard
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Today
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 6 Months
                      </option>
                      <option>
                        This Year
                      </option>
                      <option>
                        All
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Def #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Opened
                      </th>
                      <th>
                        Closed
                      </th>
                      <th>
                        Resolution
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DEF-EL-011
                      </td>
                      <td>
                        DG2 AVR
                      </td>
                      <td>
                        AVR capacitor failure causing voltage instability
                      </td>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        16 Feb
                      </td>
                      <td>
                        AVR replaced, tested OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-010
                      </td>
                      <td>
                        Navigation Light — Masthead Fwd
                      </td>
                      <td>
                        LED unit intermittent
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        LED unit replaced
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-009
                      </td>
                      <td>
                        Fire Detection Loop 3
                      </td>
                      <td>
                        Detector head contaminated — false alarms
                      </td>
                      <td>
                        1 May
                      </td>
                      <td>
                        3 May
                      </td>
                      <td>
                        Detector cleaned and tested
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} id="df-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Report New Deficiency
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <input type="text" placeholder="e.g., UPS-03" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical
                      </option>
                      <option>
                        Electronics
                      </option>
                      <option>
                        Navigation
                      </option>
                      <option>
                        Communication
                      </option>
                      <option>
                        Automation
                      </option>
                      <option>
                        IT
                      </option>
                      <option>
                        Safety Systems
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe the deficiency..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Found During
                    </label>
                    <select>
                      <option>
                        Routine Inspection
                      </option>
                      <option>
                        Testing
                      </option>
                      <option>
                        Operation
                      </option>
                      <option>
                        PMS Job
                      </option>
                      <option>
                        PSC / Audit
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        High
                      </option>
                      <option>
                        Urgent
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Proposed Action
                    </label>
                    <textarea placeholder="What needs to be done..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Submit Deficiency
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-envelope" style={{ color: 'var(--bl)' }}></i>
                  Shore Communication
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sk', 0)}>
                  Messages
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sk', 1)}>
                  Send Message
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} id="sk-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        Tech Superintendent
                      </td>
                      <td>
                        RE: ER Vent Fan Motor #2 — assessment guidance
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Read
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        IT Manager (Shore)
                      </td>
                      <td>
                        Antivirus definition update v24.06.14 — manual install
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Read
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Purchasing
                      </td>
                      <td>
                        REQ-EL-089 confirmed — magnetron shipping to Busan
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Read
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Tech Superintendent
                      </td>
                      <td>
                        PLC backup schedule — quarterly verification reminder
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Read
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} id="sk-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Compose Message
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      To
                    </label>
                    <select>
                      <option>
                        Tech Superintendent
                      </option>
                      <option>
                        Fleet IT Manager
                      </option>
                      <option>
                        Purchasing Department
                      </option>
                      <option>
                        Class Surveyor
                      </option>
                      <option>
                        Equipment Maker
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Urgent
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Subject
                    </label>
                    <input type="text" placeholder="Message subject..." />
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: '12px' }}>
                  <label>
                    Message
                  </label>
                  <textarea placeholder="Type your message..." style={{ minHeight: '120px' }}></textarea>
                </div>
                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label>
                    Attachments
                  </label>
                  <input type="file" multiple />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Message
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-suptlink' ? ' active' : ''}`} id="s-suptlink">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-link" style={{ color: 'var(--brand)' }}></i>
                  Superintendent Link
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sl', 0)}>
                  Pending Items
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sl', 1)}>
                  Instructions
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sl', 2)}>
                  Visit Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} id="sl-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Provide ER Vent Fan motor assessment report
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Submit PLC backup verification report
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Pending
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Start
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} id="sl-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Instruction
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Deadline
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        For ER Vent Fan motor: if IR below 0.5MΩ after drying, arrange shore rewind at Busan. If recoverable above 1.0MΩ, continue monitoring weekly.
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Verify all PLC backups are current and restorable. Submit verification report.
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Pending
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Update cyber security risk assessment per IMO MSC.428 — new template attached.
                      </td>
                      <td>
                        Fleet IT Mgr
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} id="sl-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Visitor
                      </th>
                      <th>
                        Purpose
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Key Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Mr. J. Lee (Tech Supt)
                      </td>
                      <td>
                        Routine vessel visit
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        2 days
                      </td>
                      <td>
                        Reviewed AMS, inspected MSB, discussed PMS compliance
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 May
                      </td>
                      <td>
                        Mr. K. Wong (ABB Service)
                      </td>
                      <td>
                        Protection relay testing
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        1 day
                      </td>
                      <td>
                        All relay tests passed, certificates issued
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Mr. T. Sato (Class NK)
                      </td>
                      <td>
                        Annual survey — electrical
                      </td>
                      <td>
                        Yokohama
                      </td>
                      <td>
                        1 day
                      </td>
                      <td>
                        No findings, condition satisfactory
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-aialerts' ? ' active' : ''}`} id="s-aialerts">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-robot" style={{ color: 'var(--brand)' }}></i>
                  AI Smart Alerts
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ai', 0)}>
                  Active Alerts
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ai', 1)}>
                  Predictive Insights
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ai', 2)}>
                  Alert History
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ai', 3)}>
                  AI Chat
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} id="ai-0">
                <div className="kpi-grid">
                  <div className="kpi-card red">
                    <h4>
                      Critical Alerts
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Requires immediate action
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Warnings
                    </h4>
                    <div className="value">
                      2
                    </div>
                    <div className="sub">
                      Monitor closely
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Informational
                    </h4>
                    <div className="value">
                      3
                    </div>
                    <div className="sub">
                      For awareness
                    </div>
                  </div>
                </div>
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Alert:
                  </strong>
                  ER Vent Fan Motor #2 insulation resistance 0.8MΩ — below Class minimum. Pattern analysis suggests winding moisture ingress (70% confidence) or insulation breakdown (30%). Recommend: dry out attempt before deciding on rewind.
                </div>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Alert:
                  </strong>
                  UPS-05 Battery Bank B showing accelerated capacity decline (was 85% → 72% in 60 days). Predicted to reach 50% within 90 days. Replace at next opportunity.
                </div>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Alert:
                  </strong>
                  X-band radar magnetron output at 82% — approaching replacement threshold (75%). Magnetron in transit. Performance adequate but monitor.
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Insight:
                  </strong>
                  PMS compliance trending up (94.2% → 96.1% over 3 months). Recommend maintaining weekly planning cadence.
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Insight:
                  </strong>
                  DG4 returned to service. Load sharing parameters stable. Monitor for 72 hours.
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Insight:
                  </strong>
                  Vibration meter calibration due 30 Jun — arrange at Busan (18 Jun arrival).
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} id="ai-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Prediction
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Estimated Time
                      </th>
                      <th>
                        Confidence
                      </th>
                      <th>
                        Recommended Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Motor winding failure risk
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        7-14 days (if not repaired)
                      </td>
                      <td>
                        85%
                      </td>
                      <td>
                        Dry out attempt → rewind or replace
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS battery failure
                      </td>
                      <td>
                        UPS-05 Bank B
                      </td>
                      <td>
                        60-90 days
                      </td>
                      <td>
                        78%
                      </td>
                      <td>
                        Replace batteries at next port
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Radar magnetron end-of-life
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        3-6 months
                      </td>
                      <td>
                        70%
                      </td>
                      <td>
                        Magnetron ordered, replace at Busan
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB terminal hotspot
                      </td>
                      <td>
                        MCCB-11
                      </td>
                      <td>
                        Low risk after re-torque
                      </td>
                      <td>
                        90%
                      </td>
                      <td>
                        Re-torque today, re-survey in 1 month
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} id="ai-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 7 Days
                      </option>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Type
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
                        Date
                      </th>
                      <th>
                        Alert
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Action Taken
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        DG4 AVR parameters drifting
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        AVR replaced
                      </td>
                      <td>
                        Resolved
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Nav light intermittent — Masthead Fwd
                      </td>
                      <td>
                        <span className="status status-info">
                          Info
                        </span>
                      </td>
                      <td>
                        LED unit replaced
                      </td>
                      <td>
                        Resolved
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Unusual USB activity detected — bridge PC
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        Scanned & quarantined, crew warned
                      </td>
                      <td>
                        Resolved
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 3 ? ' active' : ''}`} id="ai-3">
                <div style={{ background: '#F5F5F5', borderRadius: '8px', padding: '16px', marginBottom: '12px', minHeight: '200px' }}>
                  <div style={{ marginBottom: '12px', padding: '10px', background: 'var(--card)', borderRadius: '8px', borderLeft: '3px solid var(--brand)' }}>
                    <strong style={{ fontSize: '11px', color: 'var(--brand)' }}>
                      DexCopilot
                    </strong>
                    <br />
                    <span style={{ fontSize: '13px' }}>
                      Hello ETO! I can help with electrical diagnostics, automation troubleshooting, IT issues, and navigation electronics. What would you like to know?
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="text" placeholder="Ask DexCopilot about electrical systems, IT, or navigation electronics..." style={{ flex: '1', padding: '10px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                  <button className="btn btn-sm btn-outline">
                    Why is Fan #2 IR low?
                  </button>
                  <button className="btn btn-sm btn-outline">
                    UPS battery replacement guide
                  </button>
                  <button className="btn btn-sm btn-outline">
                    PLC backup verification steps
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-sliders" style={{ color: 'var(--gy)' }}></i>
                  Settings & Audit Log
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('st', 0)}>
                  Profile
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('st', 1)}>
                  Notifications
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('st', 2)}>
                  Audit Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Name
                    </label>
                    <input type="text" id="eto-profile-name" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Rank
                    </label>
                    <input type="text" id="eto-profile-rank" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel
                    </label>
                    <input type="text" id="eto-profile-vessel" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      IMO Number
                    </label>
                    <input type="text" id="eto-profile-imo" value="9876543" readOnly />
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
              <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} id="st-1">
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
              <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} id="st-2">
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
                        Morning round — all readings normal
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
                        DEF-EL-015 — ER Vent Fan Motor #2 low IR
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
                        EL-WO-040 — DG4 AVR replacement completed
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-dailyreport' ? ' active' : ''}`} id="s-dailyreport">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                  ETO Daily Report
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dr', 0)}>
                  Submit Report
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dr', 1)}>
                  Report History
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Daily Report:
                  </strong>
                  Submit daily status of all electrical, electronic, IT, and automation systems to Tech Superintendent / Shore Office. Report due by 10:00 LT daily.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  ETO Daily Status Report
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Report Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel / Voyage
                    </label>
                    <input type="text" value="MV Pacific Star — Voy 24-12" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-bolt" style={{ color: 'var(--brand)' }}></i>
                  Electrical Status
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Generators Online
                    </label>
                    <select>
                      <option>
                        3 of 4
                      </option>
                      <option>
                        4 of 4
                      </option>
                      <option>
                        2 of 4
                      </option>
                      <option>
                        1 of 4
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Total Load (kW)
                    </label>
                    <input type="number" placeholder="e.g., 1850" />
                  </div>
                  <div className="form-group">
                    <label>
                      Power Status
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Abnormal — see remarks
                      </option>
                      <option>
                        Shore Power
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Emergency Generator
                    </label>
                    <select>
                      <option>
                        Standby — Auto Armed
                      </option>
                      <option>
                        Running
                      </option>
                      <option>
                        Under Maintenance
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                  Active Alarms & Deficiencies
                </h4>
                <div className="form-group">
                  <label>
                    Critical / Active Alarms
                  </label>
                  <textarea placeholder="List any active alarms and status...
                        e.g., IR-M011 ER Vent Fan #2 insulation low — under investigation"></textarea>
                </div>
                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label>
                    Open Deficiencies
                  </label>
                  <textarea placeholder="List open deficiencies and progress...
                        e.g., DEF-EL-015 ER Vent Fan Motor — motor drying attempt in progress"></textarea>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-screwdriver-wrench" style={{ color: 'var(--tl)' }}></i>
                  Work Done Today
                </h4>
                <div className="form-group">
                  <label>
                    Maintenance / Work Completed
                  </label>
                  <textarea placeholder="List work completed today...
                        e.g., MSB thermographic survey completed — MCCB-11 terminals re-torqued"></textarea>
                </div>
                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label>
                    Planned Work Tomorrow
                  </label>
                  <textarea placeholder="List planned work for tomorrow..."></textarea>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-network-wired" style={{ color: 'var(--bl)' }}></i>
                  IT & Communications
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      VSAT / Internet
                    </label>
                    <select>
                      <option>
                        Online — Normal
                      </option>
                      <option>
                        Degraded
                      </option>
                      <option>
                        Offline
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      GMDSS Status
                    </label>
                    <select>
                      <option>
                        All Operational
                      </option>
                      <option>
                        Partial — see remarks
                      </option>
                      <option>
                        Deficient
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Network / Cyber
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Issue — see remarks
                      </option>
                      <option>
                        Incident
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-microchip" style={{ color: 'var(--brand)' }}></i>
                  Automation & Navigation
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      PLC / Automation
                    </label>
                    <select>
                      <option>
                        All Systems Normal
                      </option>
                      <option>
                        Issue — see remarks
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Navigation Electronics
                    </label>
                    <select>
                      <option>
                        All Operational
                      </option>
                      <option>
                        Deficiency — see remarks
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                  Stores & Requisitions
                </h4>
                <div className="form-group">
                  <label>
                    Parts Required / Expected
                  </label>
                  <textarea placeholder="List any parts expected at next port or urgent requirements...
                        e.g., REQ-EL-089 Radar magnetron — expected Busan 18 Jun"></textarea>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  General Remarks
                </h4>
                <div className="form-group">
                  <label>
                    Additional Remarks
                  </label>
                  <textarea placeholder="Any other information for shore office..." style={{ minHeight: '80px' }}></textarea>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Daily Report to Shore
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-save"></i>
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Key Items
                      </th>
                      <th>
                        Sent To
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        DG4 returned to service, ER Vent Fan #2 IR low
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        DG4 AVR replacement completed, IR testing motors
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        Routine — all systems normal
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        ECDIS charts updated, nav light replaced
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        9 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        Routine — all systems normal
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-escalation' ? ' active' : ''}`} id="s-escalation">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-arrow-up-right-from-square" style={{ color: 'var(--rd)' }}></i>
                  Escalation to Shore
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ec', 0)}>
                  New Escalation
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ec', 1)}>
                  Active Escalations
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ec', 2)}>
                  Escalation History
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} id="ec-0">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    Escalation Channel:
                  </strong>
                  Use this for urgent technical issues requiring immediate shore support. For emergencies, also notify Master and C/E directly.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  Escalate Issue to Shore
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Urgency Level
                    </label>
                    <select>
                      <option>
                        Urgent — Response needed within 4 hours
                      </option>
                      <option>
                        Critical — Response needed within 1 hour
                      </option>
                      <option>
                        Emergency — Immediate response required
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Escalate To
                    </label>
                    <select>
                      <option>
                        Tech Superintendent
                      </option>
                      <option>
                        Fleet IT Manager
                      </option>
                      <option>
                        Class Surveyor
                      </option>
                      <option>
                        Equipment Maker (OEM)
                      </option>
                      <option>
                        DPA
                      </option>
                      <option>
                        Multiple — see below
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical System Failure
                      </option>
                      <option>
                        Blackout / Power Loss
                      </option>
                      <option>
                        Navigation Equipment Failure
                      </option>
                      <option>
                        Communication / GMDSS Failure
                      </option>
                      <option>
                        Automation / PLC Failure
                      </option>
                      <option>
                        Cyber Security Incident
                      </option>
                      <option>
                        IT Infrastructure Failure
                      </option>
                      <option>
                        Safety System Failure
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment Affected
                    </label>
                    <input type="text" placeholder="e.g., Main Switchboard, DG2, X-band Radar" />
                  </div>
                  <div className="form-group">
                    <label>
                      Current Situation
                    </label>
                    <textarea placeholder="Describe the current situation — what happened, when, current impact on vessel operations..." style={{ minHeight: '100px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Actions Taken So Far
                    </label>
                    <textarea placeholder="What troubleshooting or corrective actions have been done onboard..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Shore Support Needed
                    </label>
                    <textarea placeholder="What specific help is needed from shore?
                        e.g., Remote PLC diagnostic, service engineer at next port, emergency spare parts, OEM technical support"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Impact on Operations
                    </label>
                    <select>
                      <option>
                        No impact — workaround in place
                      </option>
                      <option>
                        Reduced capability
                      </option>
                      <option>
                        Vessel operations affected
                      </option>
                      <option>
                        Safety critical — regulatory implications
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Next Port / ETA
                    </label>
                    <input type="text" placeholder="e.g., Busan — ETA 18 Jun" />
                  </div>
                  <div className="form-group">
                    <label>
                      Attachments
                    </label>
                    <input type="file" multiple />
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: '12px' }}>
                  <label>
                    CC Notification
                  </label>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Notify
                      </th>
                      <th>
                        Person
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        Chief Engineer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        DPA
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        Fleet Director
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-danger">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Escalation
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-save"></i>
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} id="ec-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Esc #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Issue
                      </th>
                      <th>
                        Urgency
                      </th>
                      <th>
                        Sent To
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ESC-2024-003
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        ER Vent Fan Motor #2 — low IR, possible rewind needed at Busan
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <span className="status status-warning">
                          Awaiting Response
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-clock"></i>
                  <strong>
                    ESC-2024-003:
                  </strong>
                  Sent 13 Jun 14:30. Last response: 13 Jun 16:00 — "Assess winding condition, if below 0.5MΩ after drying, arrange rewind at Busan. Confirm spare motor availability."
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} id="ec-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 6 Months
                      </option>
                      <option>
                        This Year
                      </option>
                      <option>
                        All
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Esc #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Issue
                      </th>
                      <th>
                        Urgency
                      </th>
                      <th>
                        Resolved
                      </th>
                      <th>
                        Resolution Time
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ESC-2024-003
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        ER Vent Fan Motor #2 low IR
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESC-2024-002
                      </td>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        Main bus blackout — DG2 AVR failure
                      </td>
                      <td>
                        <span className="status status-danger">
                          Critical
                        </span>
                      </td>
                      <td>
                        16 Feb
                      </td>
                      <td>
                        18 hours
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESC-2024-001
                      </td>
                      <td>
                        20 Jan
                      </td>
                      <td>
                        AMS Controller CPU high — intermittent faults
                      </td>
                      <td>
                        <span className="status status-warning">
                          Urgent
                        </span>
                      </td>
                      <td>
                        25 Jan
                      </td>
                      <td>
                        5 days
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-myprofile' ? ' active' : ''}`} id="s-myprofile">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }}></i>
                  My Profile
                </h3>
              </div>
              <div className="portal-profile-shell">
                <div className="portal-profile-side">
                  <div className="portal-profile-ava" id="eto-myp-ava">
                    ET
                  </div>
                  <h4 id="eto-myp-name">
                    ETO
                  </h4>
                  <div className="portal-profile-rank" id="eto-myp-rank-label">
                    Electro-Technical Officer
                  </div>
                  <span className="status status-good">
                    Active — On Board
                  </span>
                </div>
                <div className="portal-profile-main">
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['myp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('myp', 0)}>
                      Personal
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('myp', 1)}>
                      Certificates
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('myp', 2)}>
                      Contract
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 0 ? ' active' : ''}`} id="myp-0">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Full Name
                        </label>
                        <input type="text" id="eto-myp-fullname" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Rank
                        </label>
                        <input type="text" id="eto-myp-rank" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Nationality
                        </label>
                        <input type="text" id="eto-myp-nationality" value="Filipino" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Email
                        </label>
                        <input type="email" id="eto-myp-email" />
                      </div>
                      <div className="form-group">
                        <label>
                          CDC Number
                        </label>
                        <input type="text" id="eto-myp-cdc" value="PH-ETO-44210" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Passport No.
                        </label>
                        <input type="text" id="eto-myp-passport" value="P1234567" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Seaman Book
                        </label>
                        <input type="text" id="eto-myp-seaman" value="SB-PH-2020-8834" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          RBAC Role
                        </label>
                        <input type="text" id="eto-myp-rbac" readOnly />
                      </div>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} id="myp-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Certificate
                          </th>
                          <th>
                            Number
                          </th>
                          <th>
                            Issued
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            CoC — Electro-Technical Officer
                          </td>
                          <td>
                            PH-ETO-44210
                          </td>
                          <td>
                            Jun 2021
                          </td>
                          <td>
                            Jun 2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS — GOC
                          </td>
                          <td>
                            GOC-7721
                          </td>
                          <td>
                            Mar 2023
                          </td>
                          <td>
                            Mar 2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            High Voltage Training
                          </td>
                          <td>
                            HV-2025-089
                          </td>
                          <td>
                            Jan 2025
                          </td>
                          <td>
                            Jan 2030
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Certificate
                          </td>
                          <td>
                            MED-2026-156
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            Mar 2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag Endorsement (Marshall Is.)
                          </td>
                          <td>
                            MI-FE-22890
                          </td>
                          <td>
                            Feb 2026
                          </td>
                          <td>
                            Feb 2027
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} id="myp-2">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <strong>
                              Vessel
                            </strong>
                          </td>
                          <td id="eto-myp-vessel">
                            MV Pacific Star
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              IMO
                            </strong>
                          </td>
                          <td>
                            9876543
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Flag
                            </strong>
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Joined Vessel
                            </strong>
                          </td>
                          <td>
                            01 Mar 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Contract End
                            </strong>
                          </td>
                          <td>
                            01 Sep 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Months On Board
                            </strong>
                          </td>
                          <td>
                            3.5
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Relief Due
                            </strong>
                          </td>
                          <td>
                            Not scheduled
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'modal-confirm' ? ' active' : ''}`} id="modal-confirm">
          <button className="close-btn">
            &times;
          </button>
          <h3 style={{ marginBottom: '12px' }}>
            <i className="fa-solid fa-question-circle" style={{ color: 'var(--am)' }}></i>
            Confirm Action
          </h3>
          <p id="confirm-text" style={{ marginBottom: '16px', color: 'var(--text2)' }}>
            Are you sure you want to proceed?
          </p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button className="btn btn-outline">
              Cancel
            </button>
            <button className="btn btn-primary">
              Confirm
            </button>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'modal-success' ? ' active' : ''}`} id="modal-success">
          <button className="close-btn">
            &times;
          </button>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <i className="fa-solid fa-check-circle" style={{ fontSize: '48px', color: 'var(--gn)', marginBottom: '12px' }}></i>
            <h3 style={{ marginBottom: '8px' }}>
              Success!
            </h3>
            <p id="success-text" style={{ color: 'var(--text2)' }}>
              Action completed successfully.
            </p>
            <button className="btn btn-primary" style={{ marginTop: '16px' }}>
              OK
            </button>
          </div>
        </div>
        <div className="modal-overlay" id="modal-overlay"></div>
  </div>
);

export default ETOPortalMainArea;
