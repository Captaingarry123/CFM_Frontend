import React from 'react';

const ThirdEngineerPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="user-info" id="te-topbar-user">
        <span id="te-topbar-name">
          {sessionInfo.rank} {sessionInfo.name || 'Raj, Vikram'}
        </span>
        <div className="avatar">{sessionInfo.initials}</div>
        <span>{sessionInfo.vessel}</span>
      </div>
    </div>
    <div className="content" ref={contentRef}>
            <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Dashboard
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        PMS Jobs Due
                      </h4>
                      <div className="value">
                        7
                      </div>
                      <div className="sub">
                        3 overdue, 4 upcoming
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Overdue Jobs
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Action required
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Running Hours
                      </h4>
                      <div className="value">
                        18,245
                      </div>
                      <div className="sub">
                        No.1 Generator
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        My Watch
                      </h4>
                      <div className="value">
                        04-08
                      </div>
                      <div className="sub">
                        Next: Today 16:00
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Pending Actions
                      </h3>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Priority
                          </th>
                          <th>
                            Task
                          </th>
                          <th>
                            Equipment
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
                            <span className="status status-danger">
                              Overdue
                            </span>
                          </td>
                          <td>
                            Purifier bowl overhaul — FO Purifier No.1
                          </td>
                          <td>
                            Aux — Purifier
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="status status-danger">
                              Overdue
                            </span>
                          </td>
                          <td>
                            Air compressor valve inspection
                          </td>
                          <td>
                            Aux — Compressor
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="status status-danger">
                              Overdue
                            </span>
                          </td>
                          <td>
                            Fresh water generator plate cleaning
                          </td>
                          <td>
                            Aux — FWG
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="status status-warning">
                              Due Today
                            </span>
                          </td>
                          <td>
                            Generator No.2 — lube oil sample
                          </td>
                          <td>
                            Aux — Generator
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="status status-warning">
                              Due Today
                            </span>
                          </td>
                          <td>
                            Boiler water test — morning
                          </td>
                          <td>
                            Aux — Boiler
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="status status-info">
                              Upcoming
                            </span>
                          </td>
                          <td>
                            Sewage treatment plant — monthly service
                          </td>
                          <td>
                            System — STP
                          </td>
                          <td>
                            22-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="status status-info">
                              Upcoming
                            </span>
                          </td>
                          <td>
                            OWS 15 ppm alarm calibration
                          </td>
                          <td>
                            System — OWS
                          </td>
                          <td>
                            25-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              Go
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bolt"></i>
                        Machinery Status
                      </h3>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Running Hours
                          </th>
                          <th>
                            Load/Output
                          </th>
                          <th>
                            Next PMS
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Generator No.1 (Yanmar 6EY22)
                          </td>
                          <td>
                            <span className="status status-good">
                              Running
                            </span>
                          </td>
                          <td>
                            18,245 hrs
                          </td>
                          <td>
                            380 kW (65%)
                          </td>
                          <td>
                            22-Jun — LO sample
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Generator No.2 (Yanmar 6EY22)
                          </td>
                          <td>
                            <span className="status status-info">
                              Standby
                            </span>
                          </td>
                          <td>
                            16,892 hrs
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            19-Jun — LO sample
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Generator No.3 (Yanmar 6EY22)
                          </td>
                          <td>
                            <span className="status status-info">
                              Standby
                            </span>
                          </td>
                          <td>
                            15,110 hrs
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            28-Jun — Valve inspect
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Exhaust Gas Boiler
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
                            Steam: 6.5 bar
                          </td>
                          <td>
                            25-Jun — Water test
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Aux Boiler (Aalborg)
                          </td>
                          <td>
                            <span className="status status-info">
                              Standby
                            </span>
                          </td>
                          <td>
                            4,210 hrs
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            01-Jul — Burner service
                          </td>
                        </tr>
                        <tr>
                          <td>
                            FO Purifier No.1
                          </td>
                          <td>
                            <span className="status status-danger">
                              Defective
                            </span>
                          </td>
                          <td>
                            12,450 hrs
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <strong>
                              OVERDUE — Bowl OH
                            </strong>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            FO Purifier No.2
                          </td>
                          <td>
                            <span className="status status-good">
                              Running
                            </span>
                          </td>
                          <td>
                            11,980 hrs
                          </td>
                          <td>
                            2.5 m³/h
                          </td>
                          <td>
                            05-Jul — Disc check
                          </td>
                        </tr>
                        <tr>
                          <td>
                            LO Purifier
                          </td>
                          <td>
                            <span className="status status-good">
                              Running
                            </span>
                          </td>
                          <td>
                            9,830 hrs
                          </td>
                          <td>
                            1.8 m³/h
                          </td>
                          <td>
                            10-Jul — Bowl OH
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Air Compressor No.1
                          </td>
                          <td>
                            <span className="status status-good">
                              Running
                            </span>
                          </td>
                          <td>
                            8,560 hrs
                          </td>
                          <td>
                            30 bar
                          </td>
                          <td>
                            18-Jun — Valve inspect
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Air Compressor No.2
                          </td>
                          <td>
                            <span className="status status-info">
                              Standby
                            </span>
                          </td>
                          <td>
                            7,210 hrs
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            15-Jul — Valve inspect
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    TechDex PMS
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pm', 0)}>
                    Job Summary
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pm', 1)}>
                    Complete Job
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Overdue
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Requires immediate action
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Due This Week
                      </h4>
                      <div className="value">
                        4
                      </div>
                      <div className="sub">
                        Plan and schedule
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Completed (MTD)
                      </h4>
                      <div className="value">
                        12
                      </div>
                      <div className="sub">
                        On track for month
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Total Active Jobs
                      </h4>
                      <div className="value">
                        28
                      </div>
                      <div className="sub">
                        Auxiliary equipment
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job ID
                        </th>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Task
                        </th>
                        <th>
                          Interval
                        </th>
                        <th>
                          Due Date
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
                          PMS-3E-0221
                        </td>
                        <td>
                          FO Purifier No.1
                        </td>
                        <td>
                          Bowl overhaul — disc stack, seals
                        </td>
                        <td>
                          3000 hrs
                        </td>
                        <td>
                          17-Jun-2026
                        </td>
                        <td>
                          <span className="status status-danger">
                            Overdue
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3E-0222
                        </td>
                        <td>
                          Air Compressor No.1
                        </td>
                        <td>
                          Suction/discharge valve inspection
                        </td>
                        <td>
                          2000 hrs
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          <span className="status status-danger">
                            Overdue
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3E-0223
                        </td>
                        <td>
                          Fresh Water Generator
                        </td>
                        <td>
                          Plate heat exchanger cleaning
                        </td>
                        <td>
                          Monthly
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          <span className="status status-danger">
                            Overdue
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3E-0224
                        </td>
                        <td>
                          Generator No.2
                        </td>
                        <td>
                          Lub oil sample and analysis
                        </td>
                        <td>
                          500 hrs
                        </td>
                        <td>
                          19-Jun-2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            Due Today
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
                          PMS-3E-0225
                        </td>
                        <td>
                          Aux Boiler
                        </td>
                        <td>
                          Boiler water test and treatment
                        </td>
                        <td>
                          Daily
                        </td>
                        <td>
                          19-Jun-2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            Due Today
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
                          PMS-3E-0226
                        </td>
                        <td>
                          Sewage Treatment Plant
                        </td>
                        <td>
                          Monthly service — chlorine check
                        </td>
                        <td>
                          Monthly
                        </td>
                        <td>
                          22-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
                            Upcoming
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
                          PMS-3E-0227
                        </td>
                        <td>
                          Generator No.1
                        </td>
                        <td>
                          Lub oil sample and analysis
                        </td>
                        <td>
                          500 hrs
                        </td>
                        <td>
                          22-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
                            Upcoming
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
                          PMS-3E-0228
                        </td>
                        <td>
                          OWS
                        </td>
                        <td>
                          15 ppm alarm calibration
                        </td>
                        <td>
                          Monthly
                        </td>
                        <td>
                          25-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
                            Upcoming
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
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        Complete PMS Job:
                      </strong>
                      Select a job, record findings and actions, attach evidence, and submit to 2/E for acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Job ID
                      </label>
                      <select>
                        <option>
                          Select job...
                        </option>
                        <option>
                          PMS-3E-0221 — FO Purifier No.1 Bowl OH
                        </option>
                        <option>
                          PMS-3E-0222 — Air Compressor Valve Inspect
                        </option>
                        <option>
                          PMS-3E-0223 — FWG Plate Cleaning
                        </option>
                        <option>
                          PMS-3E-0224 — Gen No.2 LO Sample
                        </option>
                        <option>
                          PMS-3E-0225 — Boiler Water Test
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Completed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Completion Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Running Hours at Completion
                      </label>
                      <input type="number" placeholder="e.g. 18245" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done / Findings
                    </label>
                    <textarea placeholder="Describe what was done, any findings, measurements taken..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Parts / Materials Used
                    </label>
                    <textarea placeholder="List spare parts, consumables, or materials used..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Condition Assessment
                    </label>
                    <select>
                      <option>
                        Good — No issues found
                      </option>
                      <option>
                        Satisfactory — Minor wear noted
                      </option>
                      <option>
                        Fair — Monitoring required
                      </option>
                      <option>
                        Poor — Follow-up action needed
                      </option>
                      <option>
                        Defective — Requires repair/replacement
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Evidence
                    </label>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photo Evidence
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload Photos
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Test Reports
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Reports
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Job Completion
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-generators' ? ' active' : ''}`} id="s-generators">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Generators
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['gn'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('gn', 0)}>
                    Overview
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['gn'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('gn', 1)}>
                    Record Readings
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['gn'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('gn', 2)}>
                    Reading History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['gn'] ?? 0) === 0 ? ' active' : ''}`} id="gn-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        No.1 Generator
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        380 kW (65%) — 18,245 hrs
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        No.2 Generator
                      </h4>
                      <div className="value">
                        Standby
                      </div>
                      <div className="sub">
                        16,892 hrs — Ready
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        No.3 Generator
                      </h4>
                      <div className="value">
                        Standby
                      </div>
                      <div className="sub">
                        15,110 hrs — Ready
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Total Load
                      </h4>
                      <div className="value">
                        380 kW
                      </div>
                      <div className="sub">
                        Capacity: 600 kW
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '0 22px 10px', fontSize: '14px' }}>
                    Generator Parameters — No.1 (Running)
                  </h4>
                  <div className="gauge-row" style={{ padding: '0 22px' }}>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        380
                      </div>
                      <div className="gauge-lbl">
                        Load (kW)
                      </div>
                    </div>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        450
                      </div>
                      <div className="gauge-lbl">
                        Voltage (V)
                      </div>
                    </div>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        60
                      </div>
                      <div className="gauge-lbl">
                        Frequency (Hz)
                      </div>
                    </div>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        72°
                      </div>
                      <div className="gauge-lbl">
                        EW Temp (°C)
                      </div>
                    </div>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        3.8
                      </div>
                      <div className="gauge-lbl">
                        LO Press (bar)
                      </div>
                    </div>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        52°
                      </div>
                      <div className="gauge-lbl">
                        LO Temp (°C)
                      </div>
                    </div>
                    <div className="gauge-item">
                      <div className="gauge-val">
                        310°
                      </div>
                      <div className="gauge-lbl">
                        Exh Temp (°C)
                      </div>
                    </div>
                  </div>
                  <table style={{ marginTop: '16px' }}>
                    <thead>
                      <tr>
                        <th>
                          Generator
                        </th>
                        <th>
                          Make/Model
                        </th>
                        <th>
                          Power
                        </th>
                        <th>
                          Running Hours
                        </th>
                        <th>
                          Last OH
                        </th>
                        <th>
                          Next OH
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
                          No.1
                        </td>
                        <td>
                          Yanmar 6EY22
                        </td>
                        <td>
                          600 kW
                        </td>
                        <td>
                          18,245
                        </td>
                        <td>
                          12,000 hrs (Top OH)
                        </td>
                        <td>
                          24,000 hrs (Major OH)
                        </td>
                        <td>
                          <span className="status status-good">
                            Running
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
                          No.2
                        </td>
                        <td>
                          Yanmar 6EY22
                        </td>
                        <td>
                          600 kW
                        </td>
                        <td>
                          16,892
                        </td>
                        <td>
                          12,000 hrs (Top OH)
                        </td>
                        <td>
                          24,000 hrs (Major OH)
                        </td>
                        <td>
                          <span className="status status-info">
                            Standby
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
                          No.3
                        </td>
                        <td>
                          Yanmar 6EY22
                        </td>
                        <td>
                          600 kW
                        </td>
                        <td>
                          15,110
                        </td>
                        <td>
                          12,000 hrs (Top OH)
                        </td>
                        <td>
                          24,000 hrs (Major OH)
                        </td>
                        <td>
                          <span className="status status-info">
                            Standby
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
                          Emergency
                        </td>
                        <td>
                          Cummins QSK19
                        </td>
                        <td>
                          500 kW
                        </td>
                        <td>
                          320
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          500 hrs (Service)
                        </td>
                        <td>
                          <span className="status status-good">
                            Ready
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
                <div className={`tp${(portalHandlers.activeTabs['gn'] ?? 0) === 1 ? ' active' : ''}`} id="gn-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-temperature-half"></i>
                    <div>
                      <strong>
                        Record generator readings during your watch.
                      </strong>
                      Take readings at start, mid-watch, and end of watch.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Generator
                      </label>
                      <select>
                        <option>
                          No.1 Generator
                        </option>
                        <option>
                          No.2 Generator
                        </option>
                        <option>
                          No.3 Generator
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Running Hours
                      </label>
                      <input type="number" placeholder="18245" />
                    </div>
                    <div className="form-group">
                      <label>
                        Load (kW)
                      </label>
                      <input type="number" placeholder="380" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Voltage (V)
                      </label>
                      <input type="number" placeholder="450" />
                    </div>
                    <div className="form-group">
                      <label>
                        Frequency (Hz)
                      </label>
                      <input type="number" step="0.1" placeholder="60.0" />
                    </div>
                    <div className="form-group">
                      <label>
                        LO Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="3.8" />
                    </div>
                    <div className="form-group">
                      <label>
                        LO Temperature (°C)
                      </label>
                      <input type="number" placeholder="52" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Exhaust Temp Cyl 1 (°C)
                      </label>
                      <input type="number" placeholder="310" />
                    </div>
                    <div className="form-group">
                      <label>
                        Exhaust Temp Cyl 2 (°C)
                      </label>
                      <input type="number" placeholder="315" />
                    </div>
                    <div className="form-group">
                      <label>
                        Exhaust Temp Cyl 3 (°C)
                      </label>
                      <input type="number" placeholder="308" />
                    </div>
                    <div className="form-group">
                      <label>
                        Exhaust Temp Cyl 4 (°C)
                      </label>
                      <input type="number" placeholder="312" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Exhaust Temp Cyl 5 (°C)
                      </label>
                      <input type="number" placeholder="318" />
                    </div>
                    <div className="form-group">
                      <label>
                        Exhaust Temp Cyl 6 (°C)
                      </label>
                      <input type="number" placeholder="305" />
                    </div>
                    <div className="form-group">
                      <label>
                        Cooling Water Temp (°C)
                      </label>
                      <input type="number" placeholder="72" />
                    </div>
                    <div className="form-group">
                      <label>
                        Fuel Oil Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="6.5" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any abnormal readings, alarms, or observations..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Readings
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['gn'] ?? 0) === 2 ? ' active' : ''}`} id="gn-2">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date/Time
                        </th>
                        <th>
                          Generator
                        </th>
                        <th>
                          Load (kW)
                        </th>
                        <th>
                          LO Press
                        </th>
                        <th>
                          Exh Temp Avg
                        </th>
                        <th>
                          CW Temp
                        </th>
                        <th>
                          Recorded By
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun 06:00
                        </td>
                        <td>
                          No.1
                        </td>
                        <td>
                          380
                        </td>
                        <td>
                          3.8 bar
                        </td>
                        <td>
                          311°C
                        </td>
                        <td>
                          72°C
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          19-Jun 04:00
                        </td>
                        <td>
                          No.1
                        </td>
                        <td>
                          350
                        </td>
                        <td>
                          3.9 bar
                        </td>
                        <td>
                          305°C
                        </td>
                        <td>
                          70°C
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 20:00
                        </td>
                        <td>
                          No.1
                        </td>
                        <td>
                          420
                        </td>
                        <td>
                          3.7 bar
                        </td>
                        <td>
                          325°C
                        </td>
                        <td>
                          74°C
                        </td>
                        <td>
                          4/E Santos
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 16:00
                        </td>
                        <td>
                          No.1
                        </td>
                        <td>
                          390
                        </td>
                        <td>
                          3.8 bar
                        </td>
                        <td>
                          315°C
                        </td>
                        <td>
                          73°C
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 08:00
                        </td>
                        <td>
                          No.2
                        </td>
                        <td>
                          360
                        </td>
                        <td>
                          4.0 bar
                        </td>
                        <td>
                          300°C
                        </td>
                        <td>
                          68°C
                        </td>
                        <td>
                          2/E Chen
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
            <div className={`screen${portalHandlers.activeScreen === 's-boilers' ? ' active' : ''}`} id="s-boilers">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Boilers
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('bl', 0)}>
                    Overview
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('bl', 1)}>
                    Water Test
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('bl', 2)}>
                    Test History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} id="bl-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Exhaust Gas Boiler
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        Steam: 6.5 bar
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Aux Boiler (Aalborg)
                      </h4>
                      <div className="value">
                        Standby
                      </div>
                      <div className="sub">
                        4,210 running hours
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Water Quality
                      </h4>
                      <div className="value">
                        Good
                      </div>
                      <div className="sub">
                        Last test: Today 06:00
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Chemical Stock
                      </h4>
                      <div className="value">
                        OK
                      </div>
                      <div className="sub">
                        ~45 days supply
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Boiler
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Status
                        </th>
                        <th>
                          Steam Press
                        </th>
                        <th>
                          Water Level
                        </th>
                        <th>
                          Last Water Test
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Exhaust Gas Boiler
                        </td>
                        <td>
                          Waste heat
                        </td>
                        <td>
                          <span className="status status-good">
                            Running
                          </span>
                        </td>
                        <td>
                          6.5 bar
                        </td>
                        <td>
                          Normal
                        </td>
                        <td>
                          19-Jun 06:00
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Aux Boiler (Aalborg OS)
                        </td>
                        <td>
                          Oil-fired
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
                          Normal
                        </td>
                        <td>
                          18-Jun 16:00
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
                <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} id="bl-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-flask"></i>
                    <div>
                      <strong>
                        Boiler Water Test:
                      </strong>
                      Test boiler water daily. Record results and chemical dosing. Report abnormal values to 2/E immediately.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Boiler
                      </label>
                      <select>
                        <option>
                          Exhaust Gas Boiler
                        </option>
                        <option>
                          Aux Boiler (Aalborg)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Tested By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Test Results
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        pH (Target: 10.5-11.5)
                      </label>
                      <input type="number" step="0.1" placeholder="10.8" />
                    </div>
                    <div className="form-group">
                      <label>
                        Chlorides (ppm, max 200)
                      </label>
                      <input type="number" placeholder="45" />
                    </div>
                    <div className="form-group">
                      <label>
                        P-Alkalinity (ppm)
                      </label>
                      <input type="number" placeholder="150" />
                    </div>
                    <div className="form-group">
                      <label>
                        M-Alkalinity (ppm)
                      </label>
                      <input type="number" placeholder="300" />
                    </div>
                    <div className="form-group">
                      <label>
                        Total Hardness (ppm, max 5)
                      </label>
                      <input type="number" placeholder="2" />
                    </div>
                    <div className="form-group">
                      <label>
                        Phosphate (ppm, 30-60)
                      </label>
                      <input type="number" placeholder="40" />
                    </div>
                    <div className="form-group">
                      <label>
                        Conductivity (µS/cm)
                      </label>
                      <input type="number" placeholder="2500" />
                    </div>
                    <div className="form-group">
                      <label>
                        Condensate pH
                      </label>
                      <input type="number" step="0.1" placeholder="8.5" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Chemical Dosing
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Boiler Treatment (ml)
                      </label>
                      <input type="number" placeholder="200" />
                    </div>
                    <div className="form-group">
                      <label>
                        Oxygen Scavenger (ml)
                      </label>
                      <input type="number" placeholder="100" />
                    </div>
                    <div className="form-group">
                      <label>
                        Condensate Treatment (ml)
                      </label>
                      <input type="number" placeholder="50" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any abnormal results or corrective actions..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Test Results
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 2 ? ' active' : ''}`} id="bl-2">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Boiler
                        </th>
                        <th>
                          pH
                        </th>
                        <th>
                          Chlorides
                        </th>
                        <th>
                          Hardness
                        </th>
                        <th>
                          Phosphate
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
                          19-Jun 06:00
                        </td>
                        <td>
                          EG Boiler
                        </td>
                        <td>
                          10.8
                        </td>
                        <td>
                          45 ppm
                        </td>
                        <td>
                          2 ppm
                        </td>
                        <td>
                          40 ppm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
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
                          18-Jun 16:00
                        </td>
                        <td>
                          EG Boiler
                        </td>
                        <td>
                          10.6
                        </td>
                        <td>
                          50 ppm
                        </td>
                        <td>
                          3 ppm
                        </td>
                        <td>
                          38 ppm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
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
                          18-Jun 06:00
                        </td>
                        <td>
                          EG Boiler
                        </td>
                        <td>
                          10.9
                        </td>
                        <td>
                          42 ppm
                        </td>
                        <td>
                          2 ppm
                        </td>
                        <td>
                          42 ppm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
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
                          17-Jun 16:00
                        </td>
                        <td>
                          EG Boiler
                        </td>
                        <td>
                          11.2
                        </td>
                        <td>
                          55 ppm
                        </td>
                        <td>
                          1 ppm
                        </td>
                        <td>
                          52 ppm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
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
                          17-Jun 06:00
                        </td>
                        <td>
                          Aux Boiler
                        </td>
                        <td>
                          10.5
                        </td>
                        <td>
                          38 ppm
                        </td>
                        <td>
                          4 ppm
                        </td>
                        <td>
                          35 ppm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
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
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-purifiers' ? ' active' : ''}`} id="s-purifiers">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Purifiers (FO/LO)
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pu'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pu', 0)}>
                    Overview
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pu'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pu', 1)}>
                    Record Readings
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pu'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pu', 2)}>
                    Maintenance
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pu'] ?? 0) === 0 ? ' active' : ''}`} id="pu-0">
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        FO Purifier No.1
                      </h4>
                      <div className="value">
                        Defective
                      </div>
                      <div className="sub">
                        Bowl OH overdue
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        FO Purifier No.2
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        2.5 m³/h — 11,980 hrs
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        LO Purifier
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        1.8 m³/h — 9,830 hrs
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Purifier
                        </th>
                        <th>
                          Make/Model
                        </th>
                        <th>
                          Service
                        </th>
                        <th>
                          Running Hrs
                        </th>
                        <th>
                          Flow Rate
                        </th>
                        <th>
                          Last Bowl OH
                        </th>
                        <th>
                          Next Bowl OH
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
                          FO Purifier No.1
                        </td>
                        <td>
                          Alfa Laval MAPX 207
                        </td>
                        <td>
                          Fuel Oil
                        </td>
                        <td>
                          12,450
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          9,450 hrs
                        </td>
                        <td>
                          <strong>
                            OVERDUE
                          </strong>
                        </td>
                        <td>
                          <span className="status status-danger">
                            Defective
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
                          FO Purifier No.2
                        </td>
                        <td>
                          Alfa Laval MAPX 207
                        </td>
                        <td>
                          Fuel Oil
                        </td>
                        <td>
                          11,980
                        </td>
                        <td>
                          2.5 m³/h
                        </td>
                        <td>
                          9,000 hrs
                        </td>
                        <td>
                          12,000 hrs
                        </td>
                        <td>
                          <span className="status status-good">
                            Running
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
                          LO Purifier
                        </td>
                        <td>
                          Alfa Laval MAPX 205
                        </td>
                        <td>
                          Lube Oil
                        </td>
                        <td>
                          9,830
                        </td>
                        <td>
                          1.8 m³/h
                        </td>
                        <td>
                          6,830 hrs
                        </td>
                        <td>
                          9,830 hrs
                        </td>
                        <td>
                          <span className="status status-good">
                            Running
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
                <div className={`tp${(portalHandlers.activeTabs['pu'] ?? 0) === 1 ? ' active' : ''}`} id="pu-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Purifier
                      </label>
                      <select>
                        <option>
                          FO Purifier No.1
                        </option>
                        <option>
                          FO Purifier No.2
                        </option>
                        <option>
                          LO Purifier
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Running Hours
                      </label>
                      <input type="number" placeholder="11980" />
                    </div>
                    <div className="form-group">
                      <label>
                        Flow Rate (m³/h)
                      </label>
                      <input type="number" step="0.1" placeholder="2.5" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Feed Temp (°C)
                      </label>
                      <input type="number" placeholder="98" />
                    </div>
                    <div className="form-group">
                      <label>
                        Bowl Speed (RPM)
                      </label>
                      <input type="number" placeholder="7500" />
                    </div>
                    <div className="form-group">
                      <label>
                        Operating Water Press (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="2.5" />
                    </div>
                    <div className="form-group">
                      <label>
                        Sludge Discharge Interval
                      </label>
                      <select>
                        <option>
                          30 min
                        </option>
                        <option>
                          45 min
                        </option>
                        <option>
                          60 min
                        </option>
                        <option>
                          90 min
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Vibration / Abnormal Noise
                    </label>
                    <select>
                      <option>
                        None — Normal operation
                      </option>
                      <option>
                        Slight vibration — monitoring
                      </option>
                      <option>
                        Excessive vibration — investigate
                      </option>
                      <option>
                        Abnormal noise detected
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Sludge quality, any alarms or observations..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Readings
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pu'] ?? 0) === 2 ? ' active' : ''}`} id="pu-2">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        3/E Role:
                      </strong>
                      You perform purifier maintenance and submit completion reports to 2/E for acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Purifier
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          FO Purifier No.1 (OVERDUE — Bowl OH)
                        </option>
                        <option>
                          FO Purifier No.2
                        </option>
                        <option>
                          LO Purifier
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Maintenance Type
                      </label>
                      <select>
                        <option>
                          Bowl Overhaul
                        </option>
                        <option>
                          Disc Stack Cleaning
                        </option>
                        <option>
                          Seal Ring Replacement
                        </option>
                        <option>
                          Operating Water Device Service
                        </option>
                        <option>
                          Drive Belt / Friction Pad Check
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Performed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe maintenance performed, parts replaced, measurements taken..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Parts Used
                    </label>
                    <textarea placeholder="List spare parts used from stores..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Evidence
                    </label>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photos
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload Photos
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Measurements
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Report
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Maintenance Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-compressors' ? ' active' : ''}`} id="s-compressors">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Compressors
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['co'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('co', 0)}>
                    Overview
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['co'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('co', 1)}>
                    Record Readings
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['co'] ?? 0) === 0 ? ' active' : ''}`} id="co-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Air Comp No.1
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        30 bar — 8,560 hrs
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Air Comp No.2
                      </h4>
                      <div className="value">
                        Standby
                      </div>
                      <div className="sub">
                        7,210 hrs — Ready
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Starting Air
                      </h4>
                      <div className="value">
                        30 bar
                      </div>
                      <div className="sub">
                        Both bottles full
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Control Air
                      </h4>
                      <div className="value">
                        7.0 bar
                      </div>
                      <div className="sub">
                        Normal operating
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
                          Make/Model
                        </th>
                        <th>
                          Pressure
                        </th>
                        <th>
                          Running Hrs
                        </th>
                        <th>
                          Last Service
                        </th>
                        <th>
                          Next Service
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
                          Main Air Comp No.1
                        </td>
                        <td>
                          Sperre HL2/105
                        </td>
                        <td>
                          30 bar
                        </td>
                        <td>
                          8,560
                        </td>
                        <td>
                          6,560 hrs (Valve inspect)
                        </td>
                        <td>
                          8,560 hrs (OVERDUE)
                        </td>
                        <td>
                          <span className="status status-danger">
                            OH Due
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
                          Main Air Comp No.2
                        </td>
                        <td>
                          Sperre HL2/105
                        </td>
                        <td>
                          30 bar
                        </td>
                        <td>
                          7,210
                        </td>
                        <td>
                          6,210 hrs (Valve inspect)
                        </td>
                        <td>
                          8,210 hrs
                        </td>
                        <td>
                          <span className="status status-info">
                            Standby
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
                          Control Air Dryer No.1
                        </td>
                        <td>
                          Beko Drypoint
                        </td>
                        <td>
                          7.0 bar
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          Jun-2026
                        </td>
                        <td>
                          Sep-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            Running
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
                          Starting Air Bottle No.1
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          30 bar
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          Last charged: Today
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-good">
                            Full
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
                          Starting Air Bottle No.2
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          30 bar
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          Last charged: Today
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-good">
                            Full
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
                <div className={`tp${(portalHandlers.activeTabs['co'] ?? 0) === 1 ? ' active' : ''}`} id="co-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Equipment
                      </label>
                      <select>
                        <option>
                          Main Air Comp No.1
                        </option>
                        <option>
                          Main Air Comp No.2
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Running Hours
                      </label>
                      <input type="number" placeholder="8560" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        1st Stage Discharge Press (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="6.5" />
                    </div>
                    <div className="form-group">
                      <label>
                        2nd Stage Discharge Press (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="30.0" />
                    </div>
                    <div className="form-group">
                      <label>
                        1st Stage Discharge Temp (°C)
                      </label>
                      <input type="number" placeholder="145" />
                    </div>
                    <div className="form-group">
                      <label>
                        2nd Stage Discharge Temp (°C)
                      </label>
                      <input type="number" placeholder="140" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        LO Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="2.5" />
                    </div>
                    <div className="form-group">
                      <label>
                        Cooling Water Temp (°C)
                      </label>
                      <input type="number" placeholder="38" />
                    </div>
                    <div className="form-group">
                      <label>
                        Motor Current (A)
                      </label>
                      <input type="number" step="0.1" placeholder="28.5" />
                    </div>
                    <div className="form-group">
                      <label>
                        Air Bottle Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="30.0" />
                    </div>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Auto drain valves functioning
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    No abnormal vibration or noise
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Condensate drained from bottles
                  </div>
                  <div className="form-group" style={{ marginTop: '10px' }}>
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any observations..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Readings
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-fwg' ? ' active' : ''}`} id="s-fwg">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Fresh Water Generator
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('fw', 0)}>
                    Status
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('fw', 1)}>
                    Record Readings
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fw'] ?? 0) === 0 ? ' active' : ''}`} id="fw-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        FWG Status
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        Alfa Laval JWP-26
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Output
                      </h4>
                      <div className="value">
                        12 T/day
                      </div>
                      <div className="sub">
                        Capacity: 15 T/day
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        FW Tank Level
                      </h4>
                      <div className="value">
                        85%
                      </div>
                      <div className="sub">
                        ~68 tonnes
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Salinity
                      </h4>
                      <div className="value">
                        2 ppm
                      </div>
                      <div className="sub">
                        Limit: &lt;10 ppm
                      </div>
                    </div>
                  </div>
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
                          Normal Range
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Evaporator Vacuum
                        </td>
                        <td>
                          -0.92 bar
                        </td>
                        <td>
                          -0.90 to -0.95
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Ejector Sea Water Temp
                        </td>
                        <td>
                          28°C
                        </td>
                        <td>
                          &lt;32°C
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Jacket Water Temp (in)
                        </td>
                        <td>
                          72°C
                        </td>
                        <td>
                          65-80°C
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Jacket Water Temp (out)
                        </td>
                        <td>
                          55°C
                        </td>
                        <td>
                          45-60°C
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Distillate Salinity
                        </td>
                        <td>
                          2 ppm
                        </td>
                        <td>
                          &lt;10 ppm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Daily Output
                        </td>
                        <td>
                          12 T/day
                        </td>
                        <td>
                          10-15 T/day
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Running Hours
                        </td>
                        <td>
                          6,450 hrs
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fw'] ?? 0) === 1 ? ' active' : ''}`} id="fw-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Recorded By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Running Hours
                      </label>
                      <input type="number" placeholder="6450" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Vacuum (bar)
                      </label>
                      <input type="number" step="0.01" placeholder="-0.92" />
                    </div>
                    <div className="form-group">
                      <label>
                        Ejector SW Temp In (°C)
                      </label>
                      <input type="number" placeholder="28" />
                    </div>
                    <div className="form-group">
                      <label>
                        JW Temp In (°C)
                      </label>
                      <input type="number" placeholder="72" />
                    </div>
                    <div className="form-group">
                      <label>
                        JW Temp Out (°C)
                      </label>
                      <input type="number" placeholder="55" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Distillate Salinity (ppm)
                      </label>
                      <input type="number" placeholder="2" />
                    </div>
                    <div className="form-group">
                      <label>
                        Output (T/day)
                      </label>
                      <input type="number" step="0.1" placeholder="12" />
                    </div>
                    <div className="form-group">
                      <label>
                        FW Tank Level (%)
                      </label>
                      <input type="number" placeholder="85" />
                    </div>
                    <div className="form-group">
                      <label>
                        Daily Consumption (T)
                      </label>
                      <input type="number" step="0.1" placeholder="8.5" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Salinity alarm? Scaling observed? Any issues..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Readings
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-stp' ? ' active' : ''}`} id="s-stp">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Sewage Treatment Plant
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('st', 0)}>
                    Status
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('st', 1)}>
                    Service Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        STP Status
                      </h4>
                      <div className="value">
                        Running
                      </div>
                      <div className="sub">
                        Hamann HL-CONT Plus
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Discharge Quality
                      </h4>
                      <div className="value">
                        Pass
                      </div>
                      <div className="sub">
                        Within MARPOL limits
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Chlorine Level
                      </h4>
                      <div className="value">
                        0.5 mg/L
                      </div>
                      <div className="sub">
                        Target: 0.5-1.5 mg/L
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Next Service
                      </h4>
                      <div className="value">
                        22-Jun
                      </div>
                      <div className="sub">
                        Monthly chlorine check
                      </div>
                    </div>
                  </div>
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
                          MARPOL Limit
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Coliform Count
                        </td>
                        <td>
                          180 /100ml
                        </td>
                        <td>
                          &lt;250 /100ml
                        </td>
                        <td>
                          <span className="status status-good">
                            Pass
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Suspended Solids
                        </td>
                        <td>
                          30 mg/L
                        </td>
                        <td>
                          &lt;50 mg/L (revised)
                        </td>
                        <td>
                          <span className="status status-good">
                            Pass
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          BOD5
                        </td>
                        <td>
                          20 mg/L
                        </td>
                        <td>
                          &lt;25 mg/L
                        </td>
                        <td>
                          <span className="status status-good">
                            Pass
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Residual Chlorine
                        </td>
                        <td>
                          0.5 mg/L
                        </td>
                        <td>
                          0.5-1.5 mg/L
                        </td>
                        <td>
                          <span className="status status-good">
                            Pass
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          pH
                        </td>
                        <td>
                          7.2
                        </td>
                        <td>
                          6.0-8.5
                        </td>
                        <td>
                          <span className="status status-good">
                            Pass
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} id="st-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-recycle"></i>
                    <div>
                      <strong>
                        STP Service:
                      </strong>
                      Monthly chlorine tablet check, blower inspection, and sludge management. Submit service report to 2/E.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Service Type
                      </label>
                      <select>
                        <option>
                          Monthly Check
                        </option>
                        <option>
                          Chlorine Tablet Replacement
                        </option>
                        <option>
                          Blower Inspection
                        </option>
                        <option>
                          UV Lamp Replacement
                        </option>
                        <option>
                          Sludge Pump-out
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Performed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Chlorine tablet level checked
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Blower operation normal
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Effluent quality tested
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Sludge level checked
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Holding tank level checked
                  </div>
                  <div className="form-group" style={{ marginTop: '10px' }}>
                    <label>
                      Work Done / Findings
                    </label>
                    <textarea placeholder="Describe service performed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Service Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-incinerator' ? ' active' : ''}`} id="s-incinerator">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Incinerator
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ic'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ic', 0)}>
                    Status & Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ic'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ic', 1)}>
                    Record Operation
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ic'] ?? 0) === 0 ? ' active' : ''}`} id="ic-0">
                  <div className="kpi-grid">
                    <div className="kpi-card blue">
                      <h4>
                        Incinerator
                      </h4>
                      <div className="value">
                        Standby
                      </div>
                      <div className="sub">
                        TeamTec OG400
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Last Operation
                      </h4>
                      <div className="value">
                        18-Jun
                      </div>
                      <div className="sub">
                        2.5 hrs — Sludge + Garbage
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Sludge Tank
                      </h4>
                      <div className="value">
                        45%
                      </div>
                      <div className="sub">
                        ~2.3 m³
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Next Clean
                      </h4>
                      <div className="value">
                        25-Jun
                      </div>
                      <div className="sub">
                        Combustion chamber
                      </div>
                    </div>
                  </div>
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
                          Material
                        </th>
                        <th>
                          Quantity
                        </th>
                        <th>
                          Stack Temp
                        </th>
                        <th>
                          Operator
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          2.5 hrs
                        </td>
                        <td>
                          Oil sludge + Garbage Cat C
                        </td>
                        <td>
                          0.8 m³ + 3 bags
                        </td>
                        <td>
                          850°C
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          15-Jun-2026
                        </td>
                        <td>
                          3.0 hrs
                        </td>
                        <td>
                          Oil sludge
                        </td>
                        <td>
                          1.2 m³
                        </td>
                        <td>
                          870°C
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          12-Jun-2026
                        </td>
                        <td>
                          2.0 hrs
                        </td>
                        <td>
                          Garbage Cat C + Oily rags
                        </td>
                        <td>
                          5 bags
                        </td>
                        <td>
                          830°C
                        </td>
                        <td>
                          4/E Santos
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
                <div className={`tp${(portalHandlers.activeTabs['ic'] ?? 0) === 1 ? ' active' : ''}`} id="ic-1">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-fire-flame-curved"></i>
                    <div>
                      <strong>
                        MARPOL Annex VI:
                      </strong>
                      Incinerator must comply with IMO MEPC.76(40). Minimum combustion chamber temp 850°C. Plastics containing chlorine (PVC) must NOT be incinerated.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Operation Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Start Time
                      </label>
                      <input type="time" value="14:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Operator
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Material Type
                      </label>
                      <select>
                        <option>
                          Oil Sludge Only
                        </option>
                        <option>
                          Garbage Category C (Domestic)
                        </option>
                        <option>
                          Oil Sludge + Garbage
                        </option>
                        <option>
                          Oily Rags / Filters
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Estimated Quantity
                      </label>
                      <input type="text" placeholder="e.g. 0.8 m³ sludge + 3 bags" />
                    </div>
                    <div className="form-group">
                      <label>
                        Position
                      </label>
                      <input type="text" placeholder="35°04.2'N 129°12.5'E" />
                    </div>
                    <div className="form-group">
                      <label>
                        Distance from Land (NM)
                      </label>
                      <input type="number" placeholder="45" />
                    </div>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Combustion chamber temp ≥ 850°C before feeding
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    No PVC or chlorinated plastics in waste
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Sludge tank level checked before transfer
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Stack observed — no excessive smoke
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Fire watch in vicinity
                  </div>
                  <div className="form-grid" style={{ marginTop: '10px' }}>
                    <div className="form-group">
                      <label>
                        Combustion Chamber Temp (°C)
                      </label>
                      <input type="number" placeholder="860" />
                    </div>
                    <div className="form-group">
                      <label>
                        Stack Temp (°C)
                      </label>
                      <input type="number" placeholder="350" />
                    </div>
                    <div className="form-group">
                      <label>
                        End Time
                      </label>
                      <input type="time" placeholder="16:30" />
                    </div>
                    <div className="form-group">
                      <label>
                        Duration (hrs)
                      </label>
                      <input type="number" step="0.1" placeholder="2.5" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Observations, ash disposal, issues..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Record Operation
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-ows' ? ' active' : ''}`} id="s-ows">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Oily Water Separator
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ow'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ow', 0)}>
                    Status & Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ow'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ow', 1)}>
                    Record Operation
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ow'] ?? 0) === 0 ? ' active' : ''}`} id="ow-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        OWS Status
                      </h4>
                      <div className="value">
                        Standby
                      </div>
                      <div className="sub">
                        RWO SKIT/S 1.0
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        15 ppm Alarm
                      </h4>
                      <div className="value">
                        OK
                      </div>
                      <div className="sub">
                        Last calibrated: 01-Jun
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Bilge Tank
                      </h4>
                      <div className="value">
                        35%
                      </div>
                      <div className="sub">
                        ~1.8 m³
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Oil Content
                      </h4>
                      <div className="value">
                        &lt;5 ppm
                      </div>
                      <div className="sub">
                        Last discharge reading
                      </div>
                    </div>
                  </div>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <div>
                      <strong>
                        MARPOL Annex I:
                      </strong>
                      Discharge limit &lt;15 ppm. OWS must have functioning 15 ppm monitor with auto-stop. Oil Record Book entries MANDATORY for all discharges. NEVER bypass the OWS or 15 ppm monitor.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Operation
                        </th>
                        <th>
                          Volume (m³)
                        </th>
                        <th>
                          Oil Content (ppm)
                        </th>
                        <th>
                          Duration
                        </th>
                        <th>
                          Operator
                        </th>
                        <th>
                          ORB Entry
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          17-Jun-2026
                        </td>
                        <td>
                          Bilge discharge
                        </td>
                        <td>
                          1.2
                        </td>
                        <td>
                          4 ppm
                        </td>
                        <td>
                          1.5 hrs
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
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
                          12-Jun-2026
                        </td>
                        <td>
                          Bilge discharge
                        </td>
                        <td>
                          0.8
                        </td>
                        <td>
                          3 ppm
                        </td>
                        <td>
                          1.0 hr
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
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
                          08-Jun-2026
                        </td>
                        <td>
                          Bilge discharge
                        </td>
                        <td>
                          1.5
                        </td>
                        <td>
                          5 ppm
                        </td>
                        <td>
                          2.0 hrs
                        </td>
                        <td>
                          4/E Santos
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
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
                <div className={`tp${(portalHandlers.activeTabs['ow'] ?? 0) === 1 ? ' active' : ''}`} id="ow-1">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-oil-can"></i>
                    <div>
                      <strong>
                        CRITICAL:
                      </strong>
                      Record ALL OWS operations. Ensure 15 ppm monitor is functioning. Stop immediately if oil content exceeds 15 ppm. Submit to 2/E for Oil Record Book entry.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date/Time Start
                      </label>
                      <input type="datetime-local" value="2026-06-19T10:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Operator
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Position
                      </label>
                      <input type="text" placeholder="35°04.2'N 129°12.5'E" />
                    </div>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    15 ppm monitor tested and functioning
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    3-way valve in correct position
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    OWS primed and ready
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Overboard discharge valve opened
                  </div>
                  <div className="form-grid" style={{ marginTop: '10px' }}>
                    <div className="form-group">
                      <label>
                        Bilge Tank Level Start (%)
                      </label>
                      <input type="number" placeholder="35" />
                    </div>
                    <div className="form-group">
                      <label>
                        Bilge Tank Level End (%)
                      </label>
                      <input type="number" placeholder="10" />
                    </div>
                    <div className="form-group">
                      <label>
                        Volume Discharged (m³)
                      </label>
                      <input type="number" step="0.1" placeholder="1.2" />
                    </div>
                    <div className="form-group">
                      <label>
                        Oil Content Reading (ppm)
                      </label>
                      <input type="number" placeholder="4" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        End Time
                      </label>
                      <input type="time" placeholder="11:30" />
                    </div>
                    <div className="form-group">
                      <label>
                        Duration (hrs)
                      </label>
                      <input type="number" step="0.1" placeholder="1.5" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any alarms, auto-stop activations, issues..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To (for ORB Entry)
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit OWS Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-watchsched' ? ' active' : ''}`} id="s-watchsched">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Watch Schedule
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ws', 0)}>
                    Current Schedule
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ws', 1)}>
                    Watch Handover
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clock"></i>
                    <div>
                      <strong>
                        3/E Watch:
                      </strong>
                      0400-0800 & 1600-2000. Current watch: 0400-0800. Engine room team: 3/E Raj + Oiler Mendez.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Watch
                        </th>
                        <th>
                          Engineer
                        </th>
                        <th>
                          Rating
                        </th>
                        <th>
                          Period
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
                          0000-0400
                        </td>
                        <td>
                          4/E Santos, Pedro
                        </td>
                        <td>
                          Oiler Kim
                        </td>
                        <td>
                          Night
                        </td>
                        <td>
                          <span className="status status-good">
                            Active
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                          0400-0800
                        </td>
                        <td style={{ fontWeight: '600' }}>
                          3/E Raj, Vikram
                        </td>
                        <td>
                          Oiler Mendez
                        </td>
                        <td>
                          Morning
                        </td>
                        <td>
                          <span className="status status-">
                            On Watch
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
                          0800-1200
                        </td>
                        <td>
                          2/E Chen Wei
                        </td>
                        <td>
                          Motorman Park
                        </td>
                        <td>
                          Day
                        </td>
                        <td>
                          <span className="status status-info">
                            Scheduled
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
                          1200-1600
                        </td>
                        <td>
                          4/E Santos, Pedro
                        </td>
                        <td>
                          Oiler Kim
                        </td>
                        <td>
                          Afternoon
                        </td>
                        <td>
                          <span className="status status-info">
                            Scheduled
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                          1600-2000
                        </td>
                        <td style={{ fontWeight: '600' }}>
                          3/E Raj, Vikram
                        </td>
                        <td>
                          Oiler Mendez
                        </td>
                        <td>
                          Evening
                        </td>
                        <td>
                          <span className="status status-info">
                            Scheduled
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
                          2000-0000
                        </td>
                        <td>
                          2/E Chen Wei
                        </td>
                        <td>
                          Motorman Park
                        </td>
                        <td>
                          First Watch
                        </td>
                        <td>
                          <span className="status status-info">
                            Scheduled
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
                <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Handing Over
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Taking Over
                      </label>
                      <select>
                        <option>
                          2/E Chen Wei
                        </option>
                        <option>
                          4/E Santos
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T08:00" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Engine Room Handover Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    M/E parameters checked and normal
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Generator load and switchboard status briefed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Auxiliary machinery status briefed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Tank levels checked (FO, LO, FW, bilge)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Alarms — any outstanding alarms briefed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Ongoing maintenance / repairs explained
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Standing orders from C/E reviewed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    UMS alarm system status confirmed
                  </div>
                  <div className="form-group" style={{ marginTop: '14px' }}>
                    <label>
                      Handover Notes
                    </label>
                    <textarea placeholder="Key information: FO purifier No.1 defective, air comp valve inspect pending, any alarms during watch..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Complete Handover
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-enginelog' ? ' active' : ''}`} id="s-enginelog">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Engine Log
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['el'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('el', 0)}>
                    Log Entries
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['el'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('el', 1)}>
                    New Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['el'] ?? 0) === 0 ? ' active' : ''}`} id="el-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-book"></i>
                    <div>
                      <strong>
                        Engine Room Log:
                      </strong>
                      Record all significant events, machinery status changes, and operations during watch. Entries are permanent.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Time
                        </th>
                        <th>
                          Event
                        </th>
                        <th>
                          Details
                        </th>
                        <th>
                          Engineer
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          07:30
                        </td>
                        <td>
                          Generator Changeover
                        </td>
                        <td>
                          Switched from Gen No.2 to Gen No.1 — parallel running 10 min, load transfer smooth
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          06:30
                        </td>
                        <td>
                          Readings Taken
                        </td>
                        <td>
                          All machinery readings recorded — parameters normal
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          06:00
                        </td>
                        <td>
                          FWG Check
                        </td>
                        <td>
                          FWG output 12 T/day, salinity 2 ppm, vacuum normal
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          05:30
                        </td>
                        <td>
                          Bilge Round
                        </td>
                        <td>
                          ER bilge levels normal, no abnormal accumulation
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          04:00
                        </td>
                        <td>
                          Watch Commenced
                        </td>
                        <td>
                          Took over from 4/E Santos. M/E running normal, Gen No.2 on load 350 kW, FO purifier No.2 running
                        </td>
                        <td>
                          3/E Raj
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
                <div className={`tp${(portalHandlers.activeTabs['el'] ?? 0) === 1 ? ' active' : ''}`} id="el-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Time
                      </label>
                      <input type="time" value="08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Event Type
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Watch Commenced/Ended
                        </option>
                        <option>
                          Machinery Start/Stop
                        </option>
                        <option>
                          Generator Changeover
                        </option>
                        <option>
                          Readings Taken
                        </option>
                        <option>
                          Tank Transfer
                        </option>
                        <option>
                          Bilge Pumping
                        </option>
                        <option>
                          Purifier Operation
                        </option>
                        <option>
                          Incinerator Operation
                        </option>
                        <option>
                          Alarm
                        </option>
                        <option>
                          Maintenance
                        </option>
                        <option>
                          Bunkering
                        </option>
                        <option>
                          Speed/RPM Change
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Engineer
                      </label>
                      <input type="text" value="3/E Raj, Vikram" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Log Entry
                    </label>
                    <textarea placeholder="Describe the event in detail..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      M/E RPM
                    </label>
                    <input type="number" placeholder="105" />
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Record Entry
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-readings' ? ' active' : ''}`} id="s-readings">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Machinery Readings
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['rd'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('rd', 0)}>
                    Latest Readings
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['rd'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('rd', 1)}>
                    Record Readings
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['rd'] ?? 0) === 0 ? ' active' : ''}`} id="rd-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-temperature-half"></i>
                    <div>
                      <strong>
                        Machinery Readings:
                      </strong>
                      Take comprehensive readings every watch. Record M/E, generators, purifiers, and auxiliary systems. Report any abnormal values to 2/E immediately.
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                    Latest Readings — 19 Jun 2026, 06:00
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Parameter
                        </th>
                        <th>
                          Value
                        </th>
                        <th>
                          Normal Range
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          M/E (MAN B&W 6S50MC)
                        </td>
                        <td>
                          RPM
                        </td>
                        <td>
                          105
                        </td>
                        <td>
                          100-115
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          M/E
                        </td>
                        <td>
                          Scav Air Press
                        </td>
                        <td>
                          1.2 bar
                        </td>
                        <td>
                          1.0-1.5
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          M/E
                        </td>
                        <td>
                          Exh Gas Temp (avg)
                        </td>
                        <td>
                          285°C
                        </td>
                        <td>
                          260-310
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          M/E
                        </td>
                        <td>
                          LO Press
                        </td>
                        <td>
                          3.2 bar
                        </td>
                        <td>
                          2.5-4.0
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Gen No.1
                        </td>
                        <td>
                          Load
                        </td>
                        <td>
                          380 kW
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Gen No.1
                        </td>
                        <td>
                          LO Press
                        </td>
                        <td>
                          3.8 bar
                        </td>
                        <td>
                          3.0-4.5
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          FO Purifier No.2
                        </td>
                        <td>
                          Flow Rate
                        </td>
                        <td>
                          2.5 m³/h
                        </td>
                        <td>
                          2.0-3.0
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          FWG
                        </td>
                        <td>
                          Output
                        </td>
                        <td>
                          12 T/day
                        </td>
                        <td>
                          10-15
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Air Comp No.1
                        </td>
                        <td>
                          Discharge Press
                        </td>
                        <td>
                          30 bar
                        </td>
                        <td>
                          29-31
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          EG Boiler
                        </td>
                        <td>
                          Steam Press
                        </td>
                        <td>
                          6.5 bar
                        </td>
                        <td>
                          5.0-7.0
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['rd'] ?? 0) === 1 ? ' active' : ''}`} id="rd-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                    Main Engine Readings
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Recorded By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        M/E RPM
                      </label>
                      <input type="number" placeholder="105" />
                    </div>
                    <div className="form-group">
                      <label>
                        M/E Power (kW)
                      </label>
                      <input type="number" placeholder="5800" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Scav Air Press (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="1.2" />
                    </div>
                    <div className="form-group">
                      <label>
                        Exh Gas Temp Avg (°C)
                      </label>
                      <input type="number" placeholder="285" />
                    </div>
                    <div className="form-group">
                      <label>
                        LO Press (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="3.2" />
                    </div>
                    <div className="form-group">
                      <label>
                        LO Temp (°C)
                      </label>
                      <input type="number" placeholder="45" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        JW Temp In (°C)
                      </label>
                      <input type="number" placeholder="72" />
                    </div>
                    <div className="form-group">
                      <label>
                        JW Temp Out (°C)
                      </label>
                      <input type="number" placeholder="78" />
                    </div>
                    <div className="form-group">
                      <label>
                        FO Inlet Press (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="8.0" />
                    </div>
                    <div className="form-group">
                      <label>
                        FO Inlet Temp (°C)
                      </label>
                      <input type="number" placeholder="135" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Tank Levels
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        FO Settling Tank (%)
                      </label>
                      <input type="number" placeholder="65" />
                    </div>
                    <div className="form-group">
                      <label>
                        FO Service Tank (%)
                      </label>
                      <input type="number" placeholder="80" />
                    </div>
                    <div className="form-group">
                      <label>
                        ME LO Sump (mm)
                      </label>
                      <input type="number" placeholder="1850" />
                    </div>
                    <div className="form-group">
                      <label>
                        FW Tank (%)
                      </label>
                      <input type="number" placeholder="85" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Bilge Well Level
                      </label>
                      <select>
                        <option>
                          Normal
                        </option>
                        <option>
                          Slightly High
                        </option>
                        <option>
                          High — Investigate
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Sludge Tank (%)
                      </label>
                      <input type="number" placeholder="45" />
                    </div>
                    <div className="form-group">
                      <label>
                        Stern Tube LO Level
                      </label>
                      <select>
                        <option>
                          Normal
                        </option>
                        <option>
                          Low — Top up needed
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks / Abnormalities
                    </label>
                    <textarea placeholder="Note any abnormal readings, alarms, or concerns..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save All Readings
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-spares' ? ' active' : ''}`} id="s-spares">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Spare Parts
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sp', 0)}>
                    Inventory
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sp', 1)}>
                    Request Parts
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} id="sp-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-warehouse"></i>
                    <div>
                      <strong>
                        Spare Parts:
                      </strong>
                      Inventory for auxiliary machinery under 3/E responsibility. Request through 2/E for procurement.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Part No.
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Equipment
                        </th>
                        <th>
                          In Stock
                        </th>
                        <th>
                          Min Level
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
                          AL-MAPX-001
                        </td>
                        <td>
                          Disc stack — complete set
                        </td>
                        <td>
                          FO Purifier
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          <span className="status status-warning">
                            At Minimum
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
                          AL-MAPX-002
                        </td>
                        <td>
                          Bowl sealing ring set
                        </td>
                        <td>
                          FO Purifier
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          SP-HL2-001
                        </td>
                        <td>
                          Suction valve assembly
                        </td>
                        <td>
                          Air Compressor
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-warning">
                            At Minimum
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
                          SP-HL2-002
                        </td>
                        <td>
                          Discharge valve assembly
                        </td>
                        <td>
                          Air Compressor
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-warning">
                            At Minimum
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
                          YM-6EY-001
                        </td>
                        <td>
                          Fuel injector — complete
                        </td>
                        <td>
                          Generator
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          YM-6EY-002
                        </td>
                        <td>
                          Lub oil filter element
                        </td>
                        <td>
                          Generator
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          FWG-JWP-001
                        </td>
                        <td>
                          Plate gasket set
                        </td>
                        <td>
                          Fresh Water Gen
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
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          OWS-RWO-001
                        </td>
                        <td>
                          Coalescer element
                        </td>
                        <td>
                          OWS
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          <span className="status status-warning">
                            At Minimum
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
                <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} id="sp-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        3/E Role:
                      </strong>
                      Submit spare part requests to 2/E for approval and procurement.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Part Number
                      </label>
                      <input type="text" placeholder="e.g. AL-MAPX-001" />
                    </div>
                    <div className="form-group">
                      <label>
                        Description
                      </label>
                      <input type="text" placeholder="e.g. Disc stack — complete set" />
                    </div>
                    <div className="form-group">
                      <label>
                        Equipment
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          FO Purifier No.1
                        </option>
                        <option>
                          FO Purifier No.2
                        </option>
                        <option>
                          LO Purifier
                        </option>
                        <option>
                          Air Compressor No.1
                        </option>
                        <option>
                          Air Compressor No.2
                        </option>
                        <option>
                          Generator No.1
                        </option>
                        <option>
                          Generator No.2
                        </option>
                        <option>
                          Generator No.3
                        </option>
                        <option>
                          Fresh Water Generator
                        </option>
                        <option>
                          OWS
                        </option>
                        <option>
                          STP
                        </option>
                        <option>
                          Incinerator
                        </option>
                        <option>
                          Boiler
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Quantity Required
                      </label>
                      <input type="number" placeholder="1" />
                    </div>
                    <div className="form-group">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Routine
                        </option>
                        <option selected>
                          Urgent
                        </option>
                        <option>
                          Critical — Safety
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Requested By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Justification
                    </label>
                    <textarea placeholder="Why is this part needed? Current stock level, upcoming maintenance..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Request
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-consumables' ? ' active' : ''}`} id="s-consumables">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Consumables & Stores
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-boxes-stacked"></i>
                    <div>
                      <strong>
                        Consumables & Stores:
                      </strong>
                      Track chemicals, filters, lubricants, and other consumables for auxiliary machinery. Report low stock to 2/E.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Item
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          In Stock
                        </th>
                        <th>
                          Unit
                        </th>
                        <th>
                          Monthly Usage
                        </th>
                        <th>
                          Days Supply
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
                          Boiler Treatment Chemical
                        </td>
                        <td>
                          Chemical
                        </td>
                        <td>
                          45 L
                        </td>
                        <td>
                          Litres
                        </td>
                        <td>
                          ~30 L
                        </td>
                        <td>
                          ~45 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          Oxygen Scavenger
                        </td>
                        <td>
                          Chemical
                        </td>
                        <td>
                          20 L
                        </td>
                        <td>
                          Litres
                        </td>
                        <td>
                          ~15 L
                        </td>
                        <td>
                          ~40 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          STP Chlorine Tablets
                        </td>
                        <td>
                          Chemical
                        </td>
                        <td>
                          5 kg
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          ~2 kg
                        </td>
                        <td>
                          ~75 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          Purifier Operating Water
                        </td>
                        <td>
                          Chemical
                        </td>
                        <td>
                          30 L
                        </td>
                        <td>
                          Litres
                        </td>
                        <td>
                          ~10 L
                        </td>
                        <td>
                          ~90 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          Generator LO Filter Elements
                        </td>
                        <td>
                          Filter
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          Pcs
                        </td>
                        <td>
                          ~2
                        </td>
                        <td>
                          ~120 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          Air Comp LO (SAE 30)
                        </td>
                        <td>
                          Lubricant
                        </td>
                        <td>
                          15 L
                        </td>
                        <td>
                          Litres
                        </td>
                        <td>
                          ~5 L
                        </td>
                        <td>
                          ~90 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          Generator Cylinder LO
                        </td>
                        <td>
                          Lubricant
                        </td>
                        <td>
                          200 L
                        </td>
                        <td>
                          Litres
                        </td>
                        <td>
                          ~40 L
                        </td>
                        <td>
                          ~150 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                          Gasket Material (sheet)
                        </td>
                        <td>
                          Consumable
                        </td>
                        <td>
                          3 sheets
                        </td>
                        <td>
                          Sheet
                        </td>
                        <td>
                          ~0.5
                        </td>
                        <td>
                          ~180 days
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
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
                  <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                    Record Usage
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Item
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Boiler Treatment Chemical
                        </option>
                        <option>
                          Oxygen Scavenger
                        </option>
                        <option>
                          STP Chlorine Tablets
                        </option>
                        <option>
                          Generator LO Filter Elements
                        </option>
                        <option>
                          Air Comp LO (SAE 30)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Quantity Used
                      </label>
                      <input type="number" step="0.1" placeholder="e.g. 2.5" />
                    </div>
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Used For
                      </label>
                      <input type="text" placeholder="e.g. Boiler water treatment" />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Record Usage
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-permits' ? ' active' : ''}`} id="s-permits">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Permit to Work
                  </h3>
                  <div className="ca">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      Request Permit
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pw', 0)}>
                    Active Permits
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pw', 1)}>
                    Request Permit
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pw', 2)}>
                    Close Job
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pw', 3)}>
                    Closed Jobs
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-file-shield"></i>
                    <div>
                      <strong>
                        Permit to Work:
                      </strong>
                      3/E prepares and requests permits for E/R work. Approval is given by 2/E, C/E, or Master. No work shall commence without an approved permit.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          PTW No.
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Work Description
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Valid Until
                        </th>
                        <th>
                          Approved By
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
                          PTW-E-2026-034
                        </td>
                        <td>
                          <span className="status status-danger">
                            Hot Work
                          </span>
                        </td>
                        <td>
                          Welding — FO purifier mounting
                        </td>
                        <td>
                          E/R Purifier Flat
                        </td>
                        <td>
                          19-Jun 18:00
                        </td>
                        <td>
                          C/E Petrov
                        </td>
                        <td>
                          <span className="status status-">
                            Active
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
                          PTW-E-2026-033
                        </td>
                        <td>
                          <span className="status status-warning">
                            Electrical
                          </span>
                        </td>
                        <td>
                          Motor starter replacement — FWG pump
                        </td>
                        <td>
                          E/R Lower Platform
                        </td>
                        <td>
                          20-Jun 08:00
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          <span className="status status-">
                            Active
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
                          PTW-E-2026-035
                        </td>
                        <td>
                          <span className="status status-info">
                            Cold Work
                          </span>
                        </td>
                        <td>
                          Compressor valve overhaul
                        </td>
                        <td>
                          E/R Comp Platform
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending Approval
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
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        Request Only:
                      </strong>
                      As 3/E, you prepare the permit request with precautions. The permit must be approved by 2/E, C/E, or Master before work commences.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Permit Type
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Hot Work
                        </option>
                        <option>
                          Cold Work
                        </option>
                        <option>
                          Electrical Isolation
                        </option>
                        <option>
                          Enclosed Space Entry
                        </option>
                        <option>
                          Pressure Testing
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Work Description
                      </label>
                      <input type="text" placeholder="Describe the work to be done" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="Exact location in E/R" />
                    </div>
                    <div className="form-group">
                      <label>
                        Start Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        End Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T16:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Requested By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Related Risk Assessment
                      </label>
                      <input type="text" placeholder="e.g. RA-E-2026-015" />
                    </div>
                    <div className="form-group">
                      <label>
                        Request Approval From
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          2/E — Mr. Chen Wei
                        </option>
                        <option>
                          C/E — Mr. Petrov
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Precautions Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Risk Assessment completed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Toolbox talk conducted
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Area inspected and prepared
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Electrical isolation confirmed (if applicable)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    PPE verified for all personnel
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Fire watch arranged (hot work)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Communication arrangements in place
                  </div>
                  <div className="form-group" style={{ marginTop: '14px' }}>
                    <label>
                      Special Precautions
                    </label>
                    <textarea placeholder="Additional precautions specific to this task..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Request for Approval
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Job Closure:
                      </strong>
                      After completing the permitted work, close the job with evidence, notes, and submit to the approving officer for acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Permit No.
                      </label>
                      <select>
                        <option>
                          Select approved permit...
                        </option>
                        <option>
                          PTW-E-2026-034 — Hot Work (FO purifier welding)
                        </option>
                        <option>
                          PTW-E-2026-033 — Electrical (FWG pump motor)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Work Start Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Work End Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T15:30" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Closure Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    All work completed as per permit scope
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Work area cleaned and restored
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    All tools and equipment removed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Isolation removed / systems restored
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Equipment tested and operational
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Fire watch maintained (hot work)
                  </div>
                  <div className="form-group" style={{ marginTop: '14px' }}>
                    <label>
                      Work Completion Summary
                    </label>
                    <textarea placeholder="Describe what was done, any deviations, final status..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Evidence
                    </label>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photo Evidence
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload Photos
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Supporting Documents
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Files
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit Closure To
                    </label>
                    <select>
                      <option>
                        Select approving officer...
                      </option>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Job Closure
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          PTW No.
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Work Description
                        </th>
                        <th>
                          Closed Date
                        </th>
                        <th>
                          Closed By
                        </th>
                        <th>
                          Submitted To
                        </th>
                        <th>
                          Acknowledged
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PTW-E-2026-032
                        </td>
                        <td>
                          <span className="status status-info">
                            Cold Work
                          </span>
                        </td>
                        <td>
                          Generator fuel injector change
                        </td>
                        <td>
                          16-Jun-2026
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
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
                          PTW-E-2026-030
                        </td>
                        <td>
                          <span className="status status-danger">
                            Hot Work
                          </span>
                        </td>
                        <td>
                          Pipe welding — drain line
                        </td>
                        <td>
                          12-Jun-2026
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          C/E Petrov
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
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
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-riskassess' ? ' active' : ''}`} id="s-riskassess">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Risk Assessment
                  </h3>
                  <div className="ca">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      New Assessment
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ra', 0)}>
                    Active Assessments
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ra', 1)}>
                    New Assessment
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ra', 2)}>
                    Close Assessment
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        3/E Role:
                      </strong>
                      You prepare risk assessments for E/R tasks. 2/E or C/E reviews and approves before work commences.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          RA No.
                        </th>
                        <th>
                          Task/Activity
                        </th>
                        <th>
                          Date
                        </th>
                        <th>
                          Risk Level
                        </th>
                        <th>
                          Controls
                        </th>
                        <th>
                          Reviewed By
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
                          RA-E-2026-015
                        </td>
                        <td>
                          FO Purifier Bowl Overhaul
                        </td>
                        <td>
                          19-Jun-2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          5 controls
                        </td>
                        <td>
                          2/E Chen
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
                      <tr>
                        <td>
                          RA-E-2026-014
                        </td>
                        <td>
                          Air Compressor Valve Work
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          4 controls
                        </td>
                        <td>
                          2/E Chen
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
                      <tr>
                        <td>
                          RA-E-2026-016
                        </td>
                        <td>
                          Generator Load Test
                        </td>
                        <td>
                          19-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
                            Low
                          </span>
                        </td>
                        <td>
                          3 controls
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending Review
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
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        RA Number
                      </label>
                      <input type="text" value="RA-E-2026-017" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Task / Activity
                      </label>
                      <input type="text" placeholder="e.g. Purifier bowl overhaul" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g. E/R Purifier Flat" />
                    </div>
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Assessor
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Persons Involved
                      </label>
                      <input type="text" placeholder="e.g. 3/E + Oiler Mendez" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Hazard Identification
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Hazard 1
                      </label>
                      <input type="text" placeholder="e.g. Heavy lifting of bowl components" />
                    </div>
                    <div className="form-group">
                      <label>
                        Likelihood (1-5)
                      </label>
                      <select>
                        <option>
                          1 — Rare
                        </option>
                        <option selected>
                          2 — Unlikely
                        </option>
                        <option>
                          3 — Possible
                        </option>
                        <option>
                          4 — Likely
                        </option>
                        <option>
                          5 — Almost Certain
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Severity (1-5)
                      </label>
                      <select>
                        <option>
                          1 — Negligible
                        </option>
                        <option>
                          2 — Minor
                        </option>
                        <option selected>
                          3 — Moderate
                        </option>
                        <option>
                          4 — Major
                        </option>
                        <option>
                          5 — Catastrophic
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Control Measure
                      </label>
                      <input type="text" placeholder="e.g. Use chain block, safety shoes" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Residual Risk Level
                    </label>
                    <select>
                      <option>
                        Low — Acceptable
                      </option>
                      <option selected>
                        Medium — Proceed with Caution
                      </option>
                      <option>
                        High — Additional Controls Required
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To (Review & Approval)
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit for Review
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Assessment:
                      </strong>
                      After the assessed task is completed, close the RA with notes, evidence, and submit to the reviewing officer.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        RA Number
                      </label>
                      <select>
                        <option>
                          Select approved assessment...
                        </option>
                        <option>
                          RA-E-2026-015 — FO Purifier Bowl OH
                        </option>
                        <option>
                          RA-E-2026-014 — Air Compressor Valve Work
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Completion Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    All identified hazards were controlled
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    No additional hazards encountered
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    No incidents during the task
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Work area restored
                  </div>
                  <div className="form-group" style={{ marginTop: '10px' }}>
                    <label>
                      Completion Summary
                    </label>
                    <textarea placeholder="Describe completion, control effectiveness, lessons learned..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Evidence
                    </label>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photos
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Documents
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit Closure To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit RA Closure
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Hours of Rest
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                    My Rest Hours
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                    Record Hours
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-bed"></i>
                    <div>
                      <strong>
                        MLC 2006 / STCW:
                      </strong>
                      Minimum 10 hours rest in any 24h period (may be divided into max 2 periods, one >= 6h). Minimum 77 hours in any 7-day period.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Last 24h Rest
                      </h4>
                      <div className="value">
                        14.0h
                      </div>
                      <div className="sub">
                        Compliant (min 10h)
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Last 7 Days
                      </h4>
                      <div className="value">
                        80.5h
                      </div>
                      <div className="sub">
                        Compliant (min 77h)
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Work Today
                      </h4>
                      <div className="value">
                        8.0h
                      </div>
                      <div className="sub">
                        0400-0800, 1600-2000
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Work Period 1
                        </th>
                        <th>
                          Work Period 2
                        </th>
                        <th>
                          Work Period 3
                        </th>
                        <th>
                          Total Work
                        </th>
                        <th>
                          Total Rest
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun (Today)
                        </td>
                        <td>
                          0400-0800
                        </td>
                        <td>
                          1600-2000
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          8.0h
                        </td>
                        <td>
                          16.0h
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          0400-0800
                        </td>
                        <td>
                          0900-1200
                        </td>
                        <td>
                          1600-2000
                        </td>
                        <td>
                          11.0h
                        </td>
                        <td>
                          13.0h
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          0400-0800
                        </td>
                        <td>
                          1600-2000
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          8.0h
                        </td>
                        <td>
                          16.0h
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          16-Jun
                        </td>
                        <td>
                          0400-0800
                        </td>
                        <td>
                          0900-1100
                        </td>
                        <td>
                          1600-2000
                        </td>
                        <td>
                          10.0h
                        </td>
                        <td>
                          14.0h
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          0400-0800
                        </td>
                        <td>
                          1600-2000
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          8.0h
                        </td>
                        <td>
                          16.0h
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
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Crew Member
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Period 1 Start
                      </label>
                      <input type="time" value="04:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Period 1 End
                      </label>
                      <input type="time" value="08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Period 2 Start
                      </label>
                      <input type="time" value="16:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Period 2 End
                      </label>
                      <input type="time" value="20:00" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Period 3 Start (if any)
                      </label>
                      <input type="time" />
                    </div>
                    <div className="form-group">
                      <label>
                        Period 3 End
                      </label>
                      <input type="time" />
                    </div>
                    <div className="form-group">
                      <label>
                        Total Work Hours
                      </label>
                      <input type="text" value="8.0" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Total Rest Hours
                      </label>
                      <input type="text" value="16.0" readOnly />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Comments
                    </label>
                    <textarea placeholder="e.g. Drill participation, emergency duties, overtime..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Record
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-certs' ? ' active' : ''}`} id="s-certs">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    My Certificates
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-certificate"></i>
                    <div>
                      <strong>
                        Certificate Tracker:
                      </strong>
                      Monitor your STCW and flag-state certificates. Upload renewals and submit to Master/DPA for verification.
                    </div>
                  </div>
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
                          Expires
                        </th>
                        <th>
                          Issuing Authority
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
                          CoC — 3rd Engineer (Motor)
                        </td>
                        <td>
                          IND-ME3-2024-7845
                        </td>
                        <td>
                          15-Mar-2024
                        </td>
                        <td>
                          15-Mar-2029
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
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
                          STCW Basic Safety Training
                        </td>
                        <td>
                          BST-2023-4521
                        </td>
                        <td>
                          10-Jan-2023
                        </td>
                        <td>
                          10-Jan-2028
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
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
                          Advanced Fire Fighting
                        </td>
                        <td>
                          AFF-2023-1298
                        </td>
                        <td>
                          22-Feb-2023
                        </td>
                        <td>
                          22-Feb-2028
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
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
                          Medical First Aid
                        </td>
                        <td>
                          MFA-2023-3310
                        </td>
                        <td>
                          05-Mar-2023
                        </td>
                        <td>
                          05-Mar-2028
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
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
                          Proficiency in Survival Craft
                        </td>
                        <td>
                          PSC-2023-2201
                        </td>
                        <td>
                          18-Jan-2023
                        </td>
                        <td>
                          18-Jan-2028
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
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
                          ERM Certificate
                        </td>
                        <td>
                          ERM-2024-0098
                        </td>
                        <td>
                          20-Feb-2024
                        </td>
                        <td>
                          20-Feb-2029
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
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
                          ECDIS (Generic)
                        </td>
                        <td>
                          ECDIS-2023-5501
                        </td>
                        <td>
                          08-Dec-2023
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-good">
                            No Expiry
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
                          Panama Endorsement
                        </td>
                        <td>
                          PAN-E-2024-3390
                        </td>
                        <td>
                          01-Apr-2024
                        </td>
                        <td>
                          01-Apr-2026
                        </td>
                        <td>
                          Panama Maritime Auth
                        </td>
                        <td>
                          <span className="status status-danger">
                            Expired 01-Apr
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
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    Upload Renewal
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Certificate
                      </label>
                      <select>
                        <option>
                          Select certificate...
                        </option>
                        <option>
                          Panama Endorsement — Expired
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        New Certificate No.
                      </label>
                      <input type="text" placeholder="New certificate number" />
                    </div>
                    <div className="form-group">
                      <label>
                        Issue Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Expiry Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Certificate Scan
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-upload"></i>
                        Upload Scan
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit To
                      </label>
                      <select>
                        <option>
                          Master — Capt. Anderson
                        </option>
                        <option>
                          DPA Office
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Renewal
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-familiarization' ? ' active' : ''}`} id="s-familiarization">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Familiarization
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-chalkboard-user"></i>
                    <div>
                      <strong>
                        Familiarization:
                      </strong>
                      ISM Code requires documented familiarization with vessel-specific systems. Complete all items within 14 days of joining.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Completed
                      </h4>
                      <div className="value">
                        14/18
                      </div>
                      <div className="sub">
                        78% Complete
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Pending
                      </h4>
                      <div className="value">
                        4
                      </div>
                      <div className="sub">
                        Due by 25-Jun-2026
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Date Joined
                      </h4>
                      <div className="value">
                        11-Jun
                      </div>
                      <div className="sub">
                        Day 9 of 14
                      </div>
                    </div>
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
                          Familiarized By
                        </th>
                        <th>
                          Date
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Main Engine Systems
                        </td>
                        <td>
                          Machinery
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          12-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Generator Operation
                        </td>
                        <td>
                          Machinery
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          12-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Boiler Operation
                        </td>
                        <td>
                          Machinery
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          13-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Purifier Operation
                        </td>
                        <td>
                          Machinery
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          13-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Emergency Fire Pump
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          C/E Petrov
                        </td>
                        <td>
                          14-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          E/R Fire Fighting Equipment
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          C/E Petrov
                        </td>
                        <td>
                          14-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          CO2 System
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          C/E Petrov
                        </td>
                        <td>
                          14-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          OWS Operation (MARPOL)
                        </td>
                        <td>
                          Environment
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Incinerator (MARPOL VI)
                        </td>
                        <td>
                          Environment
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Sewage Treatment Plant
                        </td>
                        <td>
                          Environment
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          FWG Operation
                        </td>
                        <td>
                          Machinery
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          16-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Compressor Operation
                        </td>
                        <td>
                          Machinery
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          16-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          E/R Bilge System
                        </td>
                        <td>
                          Systems
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fuel Oil System
                        </td>
                        <td>
                          Systems
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Steering Gear
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Emergency Generator
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Ballast System (E/R valves)
                        </td>
                        <td>
                          Systems
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          ISM/SMS Procedures
                        </td>
                        <td>
                          SMS
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending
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
                    <i className="fa-solid fa-gear"></i>
                    Deficiency Log
                  </h3>
                  <div className="ca">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      Report Deficiency
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                    Open
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                    Closed
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                    Report New
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('df', 3)}>
                    Close Deficiency
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Def. No.
                        </th>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Reported By
                        </th>
                        <th>
                          Date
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
                          DEF-E-2026-028
                        </td>
                        <td>
                          FO Purifier No.1
                        </td>
                        <td>
                          Bowl vibration — disc stack worn
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          <span className="status status-danger">
                            High
                          </span>
                        </td>
                        <td>
                          <span className="status status-warning">
                            Open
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
                          DEF-E-2026-027
                        </td>
                        <td>
                          Air Comp No.2
                        </td>
                        <td>
                          1st stage suction valve leaking
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          <span className="status status-warning">
                            Open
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
                          DEF-E-2026-025
                        </td>
                        <td>
                          Incinerator
                        </td>
                        <td>
                          Primary burner ignition intermittent
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          12-Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          <span className="status status-info">
                            Parts Ordered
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
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Def. No.
                        </th>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Closed Date
                        </th>
                        <th>
                          Closed By
                        </th>
                        <th>
                          Submitted To
                        </th>
                        <th>
                          Acknowledged
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          DEF-E-2026-022
                        </td>
                        <td>
                          Generator No.2
                        </td>
                        <td>
                          Fuel injector No.3 leaking
                        </td>
                        <td>
                          14-Jun
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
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
                          DEF-E-2026-020
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          Feed water pump gland leak
                        </td>
                        <td>
                          10-Jun
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          2/E Chen
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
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
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Deficiency No.
                      </label>
                      <input type="text" value="DEF-E-2026-029" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Equipment
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Generator No.1
                        </option>
                        <option>
                          Generator No.2
                        </option>
                        <option>
                          Generator No.3
                        </option>
                        <option>
                          FO Purifier No.1
                        </option>
                        <option>
                          FO Purifier No.2
                        </option>
                        <option>
                          LO Purifier
                        </option>
                        <option>
                          Air Compressor No.1
                        </option>
                        <option>
                          Air Compressor No.2
                        </option>
                        <option>
                          Boiler
                        </option>
                        <option>
                          FWG
                        </option>
                        <option>
                          OWS
                        </option>
                        <option>
                          STP
                        </option>
                        <option>
                          Incinerator
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Low
                        </option>
                        <option selected>
                          Medium
                        </option>
                        <option>
                          High
                        </option>
                        <option>
                          Critical — Safety
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe the deficiency clearly..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo Evidence
                    </label>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-camera"></i>
                      Upload Photos
                    </button>
                  </div>
                  <div className="form-group">
                    <label>
                      Report To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Deficiency Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} id="df-3">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Deficiency:
                      </strong>
                      After rectification, close with corrective action details, evidence, and submit to reviewing officer for acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Deficiency No.
                      </label>
                      <select>
                        <option>
                          Select open deficiency...
                        </option>
                        <option>
                          DEF-E-2026-028 — FO Purifier bowl vibration
                        </option>
                        <option>
                          DEF-E-2026-027 — Air Comp suction valve
                        </option>
                        <option>
                          DEF-E-2026-025 — Incinerator burner
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Rectification Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Corrective Action Taken
                    </label>
                    <textarea placeholder="Describe what was done to rectify..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Parts/Materials Used
                    </label>
                    <textarea placeholder="List any spares or materials consumed..."></textarea>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Deficiency fully rectified
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Equipment tested and operational
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    No further action required
                  </div>
                  <div className="form-group" style={{ marginTop: '10px' }}>
                    <label>
                      Evidence
                    </label>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Before / After Photos
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Supporting Documents
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit Closure To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Closure
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Incident Reporting
                  </h3>
                  <div className="ca">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      Report Incident
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ir', 0)}>
                    Recent
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ir', 1)}>
                    Report New
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ir', 2)}>
                    Close Incident
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <div>
                      <strong>
                        ISM Code:
                      </strong>
                      All incidents, near-misses, and hazardous occurrences must be reported within 24 hours. Near-misses are critical for safety improvement.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Inc. No.
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Date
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
                          INC-E-2026-008
                        </td>
                        <td>
                          <span className="status status-warning">
                            Near Miss
                          </span>
                        </td>
                        <td>
                          LO spray from loose purifier connection
                        </td>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          <span className="status status-info">
                            Under Investigation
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
                          INC-E-2026-007
                        </td>
                        <td>
                          <span className="status status-info">
                            Hazardous Occ.
                          </span>
                        </td>
                        <td>
                          High exhaust temp alarm — Gen No.2
                        </td>
                        <td>
                          14-Jun
                        </td>
                        <td>
                          <span className="status status-info">
                            Low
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
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Incident No.
                      </label>
                      <input type="text" value="INC-E-2026-009" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Type
                      </label>
                      <select>
                        <option>
                          Near Miss
                        </option>
                        <option>
                          Hazardous Occurrence
                        </option>
                        <option>
                          Accident — No Injury
                        </option>
                        <option>
                          Accident — Injury
                        </option>
                        <option>
                          Environmental
                        </option>
                        <option>
                          Equipment Failure
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g. E/R lower platform" />
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Severity
                      </label>
                      <select>
                        <option>
                          Low
                        </option>
                        <option selected>
                          Medium
                        </option>
                        <option>
                          High
                        </option>
                        <option>
                          Critical
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="What happened? Include sequence of events..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="What was done immediately to control the situation..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo Evidence
                    </label>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-camera"></i>
                      Upload Photos
                    </button>
                  </div>
                  <div className="form-group">
                    <label>
                      Report To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                      <option>
                        Master — Capt. Anderson
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Incident:
                      </strong>
                      Complete investigation findings, root cause analysis, corrective/preventive actions, and submit for acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Incident No.
                      </label>
                      <select>
                        <option>
                          Select open incident...
                        </option>
                        <option>
                          INC-E-2026-008 — LO spray near miss
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Investigation Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Root Cause Analysis
                    </label>
                    <textarea placeholder="Identify the root cause(s)..." style={{ minHeight: '70px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Corrective Actions Taken
                    </label>
                    <textarea placeholder="What was done to correct the situation..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Preventive Measures
                    </label>
                    <textarea placeholder="What will prevent recurrence..."></textarea>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Investigation completed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Root cause identified
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Corrective actions implemented
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Crew briefed on lessons learned
                  </div>
                  <div className="form-group" style={{ marginTop: '10px' }}>
                    <label>
                      Evidence / Investigation Documents
                    </label>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photos
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Documents
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit Closure To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                      <option>
                        Master — Capt. Anderson
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Incident Closure
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-dailyreport' ? ' active' : ''}`} id="s-dailyreport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Daily Report (3/E)
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-file-lines"></i>
                    <div>
                      <strong>
                        Daily Report:
                      </strong>
                      Submit end-of-watch report to 2/E covering machinery status, work done, readings, and pending items.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Watch Period
                      </label>
                      <select>
                        <option>
                          0400-0800 (Morning)
                        </option>
                        <option>
                          1600-2000 (Evening)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="3/E Raj, Vikram" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Machinery Status
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Main Engine
                      </label>
                      <select>
                        <option>
                          Running — Normal
                        </option>
                        <option>
                          Running — Abnormal
                        </option>
                        <option>
                          Standby
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Generator in Use
                      </label>
                      <select>
                        <option>
                          Gen No.1
                        </option>
                        <option>
                          Gen No.2
                        </option>
                        <option>
                          Gen No.3
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Boiler Status
                      </label>
                      <select>
                        <option>
                          EG Boiler — Running
                        </option>
                        <option>
                          Composite — Running
                        </option>
                        <option>
                          Both Running
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        FO Purifier
                      </label>
                      <select>
                        <option>
                          FO Pur No.2 — Running
                        </option>
                        <option>
                          FO Pur No.1 — Standby (Defective)
                        </option>
                      </select>
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Work Completed This Watch
                  </h4>
                  <div className="form-group">
                    <label>
                      Work Description
                    </label>
                    <textarea placeholder="List all work done during this watch period..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Key Readings
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        M/E RPM
                      </label>
                      <input type="number" placeholder="105" />
                    </div>
                    <div className="form-group">
                      <label>
                        Gen Load (kW)
                      </label>
                      <input type="number" placeholder="380" />
                    </div>
                    <div className="form-group">
                      <label>
                        FO ROB (MT)
                      </label>
                      <input type="number" step="0.1" placeholder="285.5" />
                    </div>
                    <div className="form-group">
                      <label>
                        FW ROB (MT)
                      </label>
                      <input type="number" step="0.1" placeholder="120.0" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Pending / Handover Items
                  </h4>
                  <div className="form-group">
                    <label>
                      Items for Next Watch / 2/E Attention
                    </label>
                    <textarea placeholder="Items requiring attention, follow-up, or handover to next watch..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        2/E — Mr. Chen Wei
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Daily Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Shore Communication
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-satellite-dish"></i>
                    <div>
                      <strong>
                        Shore Communication:
                      </strong>
                      Messages to/from office, technical superintendent, and shore-based teams. Route through 2/E or C/E for engineering matters.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          From/To
                        </th>
                        <th>
                          Subject
                        </th>
                        <th>
                          Direction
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
                          18-Jun
                        </td>
                        <td>
                          Tech Supt — Mr. Nakamura
                        </td>
                        <td>
                          Re: FO Purifier No.1 — Spare Parts ETA
                        </td>
                        <td>
                          <span className="status status-info">
                            Incoming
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
                          17-Jun
                        </td>
                        <td>
                          2/E Chen → Tech Supt
                        </td>
                        <td>
                          FO Purifier No.1 deficiency report + photos
                        </td>
                        <td>
                          <span className="status status-">
                            Outgoing
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Sent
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
                          15-Jun
                        </td>
                        <td>
                          Tech Supt — Mr. Nakamura
                        </td>
                        <td>
                          Planned Maintenance — Generator OH schedule
                        </td>
                        <td>
                          <span className="status status-info">
                            Incoming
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
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    Compose Message
                  </h4>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        3/E Note:
                      </strong>
                      Shore communication for engineering matters should be routed through 2/E or C/E. Draft your message and submit for review.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        To
                      </label>
                      <select>
                        <option>
                          Select recipient...
                        </option>
                        <option>
                          Tech Supt — Mr. Nakamura
                        </option>
                        <option>
                          Fleet Manager — Shore Office
                        </option>
                        <option>
                          Class Surveyor
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Subject
                      </label>
                      <input type="text" placeholder="Subject line" />
                    </div>
                    <div className="form-group">
                      <label>
                        Route Via
                      </label>
                      <select>
                        <option>
                          2/E — Mr. Chen Wei
                        </option>
                        <option>
                          C/E — Mr. Petrov
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Message
                    </label>
                    <textarea placeholder="Type your message..." style={{ minHeight: '100px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Attachments
                    </label>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-paperclip"></i>
                      Attach Files
                    </button>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit for Review
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Emergency Situations
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-bell"></i>
                    <div>
                      <strong>
                        EMERGENCY PROCEDURES — 3rd Engineer
                      </strong>
                      <br />
                      Know your duties. React immediately. Follow the Muster List.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Fire in E/R
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-fire" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Stop ventilation, activate CO2 (on C/E order), boundary cooling
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Abandon Ship
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-life-ring" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Muster Station B — Lifeboat No.2, Engine crew duties
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Man Overboard
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-person-falling" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Standby E/R for engine maneuvers, MOB boat davit
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 22px 10px', fontSize: '14px' }}>
                    3/E Muster List Duties
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Emergency
                        </th>
                        <th>
                          Station
                        </th>
                        <th>
                          Primary Duty
                        </th>
                        <th>
                          Equipment
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Fire — E/R
                        </td>
                        <td>
                          E/R Entrance
                        </td>
                        <td>
                          E/R fire team member, boundary cooling, assist C/E with CO2
                        </td>
                        <td>
                          BA set, fire suit
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fire — Accommodation
                        </td>
                        <td>
                          Fire Station 2
                        </td>
                        <td>
                          Hose team No.2, fire boundary
                        </td>
                        <td>
                          Fire hose, nozzle
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Abandon Ship
                        </td>
                        <td>
                          Lifeboat No.2
                        </td>
                        <td>
                          Engine crew — assist with davit, embark
                        </td>
                        <td>
                          Lifejacket, immersion suit
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Man Overboard
                        </td>
                        <td>
                          E/R Control Room
                        </td>
                        <td>
                          Standby for engine orders, MOB boat assist
                        </td>
                        <td>
                          As directed by C/E
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Flooding — E/R
                        </td>
                        <td>
                          E/R
                        </td>
                        <td>
                          Bilge pumping, identify ingress point, assist damage control
                        </td>
                        <td>
                          Portable pump, tools
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Oil Spill
                        </td>
                        <td>
                          E/R / Deck
                        </td>
                        <td>
                          Stop source, contain spill, absorbent deployment
                        </td>
                        <td>
                          SOPEP equipment
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 22px 10px', fontSize: '14px' }}>
                    Emergency Contacts
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Contact
                        </th>
                        <th>
                          Channel / Number
                        </th>
                        <th>
                          When
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Bridge (OOW)
                        </td>
                        <td>
                          CH 1 / Phone 101
                        </td>
                        <td>
                          All emergencies — first notification
                        </td>
                      </tr>
                      <tr>
                        <td>
                          C/E — Mr. Petrov
                        </td>
                        <td>
                          Phone 201 / Cabin 2-04
                        </td>
                        <td>
                          All E/R emergencies
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2/E — Mr. Chen
                        </td>
                        <td>
                          Phone 202 / Cabin 2-06
                        </td>
                        <td>
                          Machinery failures, assist
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Company DPA
                        </td>
                        <td>
                          +65 6234 5678
                        </td>
                        <td>
                          Serious incidents (via Master)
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
                    <i className="fa-solid fa-gear"></i>
                    AI Alerts
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-robot"></i>
                    <div>
                      <strong>
                        TechDex AI:
                      </strong>
                      Intelligent monitoring of auxiliary machinery under your responsibility. Alerts generated from trending data, maintenance patterns, and operational parameters.
                    </div>
                  </div>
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
                        3
                      </div>
                      <div className="sub">
                        Monitor closely
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Info
                      </h4>
                      <div className="value">
                        5
                      </div>
                      <div className="sub">
                        For awareness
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
                          Level
                        </th>
                        <th>
                          System
                        </th>
                        <th>
                          Alert
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun 05:30
                        </td>
                        <td>
                          <span className="status status-danger">
                            Critical
                          </span>
                        </td>
                        <td>
                          FO Purifier No.1
                        </td>
                        <td>
                          Bowl vibration trending upward. Disc stack replacement overdue by 120 running hours. Risk of catastrophic failure if continued.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          19-Jun 04:15
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          Air Comp No.2
                        </td>
                        <td>
                          1st stage discharge temp 12°C above baseline. Consistent with suction valve leak reported in DEF-E-2026-027.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 18:00
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          Chloride levels approaching 150 ppm limit (currently 130 ppm). Increased blowdown recommended.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 16:30
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          Generator No.1
                        </td>
                        <td>
                          Cylinder No.4 exhaust temp deviation +15°C from mean. Monitor — may indicate fuel injector issue.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 10:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          PMS
                        </td>
                        <td>
                          Generator No.2 — 500h LO filter change due in 45 running hours.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun 14:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          FWG
                        </td>
                        <td>
                          Salinity trending — 2.1 ppm (baseline 1.5). Silver nitrate test recommended at next watch.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun 08:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          Compressor
                        </td>
                        <td>
                          Air bottle No.1 pressure cycling more frequently. Normal for current air demand but note pattern.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          16-Jun 20:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          STP
                        </td>
                        <td>
                          Monthly MARPOL compliance check reminder — biological parameters due for lab verification.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          16-Jun 06:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          Incinerator
                        </td>
                        <td>
                          Total burn hours approaching 500h service interval. Plan ignition electrode and nozzle inspection.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Settings
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <h4 style={{ marginBottom: '14px', fontSize: '14px' }}>
                    Profile
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Name
                      </label>
                      <input type="text" value="Raj, Vikram" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Rank
                      </label>
                      <input type="text" value="3rd Engineer (Auxiliary)" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Employee ID
                      </label>
                      <input type="text" value="EMP-IND-2024-0842" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Nationality
                      </label>
                      <input type="text" value="Indian" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Vessel
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Vessel
                      </label>
                      <input type="text" value="MV Pacific Voyager" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        IMO
                      </label>
                      <input type="text" value="9876543" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Flag
                      </label>
                      <input type="text" value="Panama" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Class
                      </label>
                      <input type="text" value="Lloyd's Register" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Watch & Duty
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Watch Hours
                      </label>
                      <input type="text" value="0400-0800 & 1600-2000" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Responsibility
                      </label>
                      <input type="text" value="Auxiliary Machinery" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Reports To
                      </label>
                      <input type="text" value="2/E — Mr. Chen Wei" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Joined Vessel
                      </label>
                      <input type="text" value="11-Jun-2026" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Notification Preferences
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    PMS Job reminders
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Critical AI alerts
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Permit to Work updates
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Certificate expiry warnings (90 days)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Deficiency status changes
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Shore message notifications
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Display
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Temperature Unit
                      </label>
                      <select>
                        <option selected>
                          Celsius (°C)
                        </option>
                        <option>
                          Fahrenheit (°F)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Pressure Unit
                      </label>
                      <select>
                        <option selected>
                          Bar
                        </option>
                        <option>
                          PSI
                        </option>
                        <option>
                          kPa
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date Format
                      </label>
                      <select>
                        <option selected>
                          DD-MMM-YYYY
                        </option>
                        <option>
                          YYYY-MM-DD
                        </option>
                        <option>
                          MM/DD/YYYY
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Time Format
                      </label>
                      <select>
                        <option selected>
                          24-hour
                        </option>
                        <option>
                          12-hour
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <div className={`modal${portalHandlers.activeModal === 'm-success' ? ' active' : ''}`} id="m-success">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)', fontSize: '28px' }}></i>
              Action Completed
            </h3>
            <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
              Your submission has been saved and forwarded to the responsible officer for review.
            </p>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newptw' ? ' active' : ''}`} id="m-newptw">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-file-shield" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
              Request New Permit
            </h3>
            <p style={{ color: 'var(--text2)' }}>
              Navigate to the
              <strong>
                Request Permit
              </strong>
              tab to prepare a new PTW request.
            </p>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newra' ? ' active' : ''}`} id="m-newra">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
              New Risk Assessment
            </h3>
            <p style={{ color: 'var(--text2)' }}>
              Navigate to the
              <strong>
                New Assessment
              </strong>
              tab to prepare a risk assessment.
            </p>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newdef' ? ' active' : ''}`} id="m-newdef">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)', fontSize: '24px' }}></i>
              Report Deficiency
            </h3>
            <p style={{ color: 'var(--text2)' }}>
              Navigate to the
              <strong>
                Report New
              </strong>
              tab to submit a deficiency report.
            </p>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newinc' ? ' active' : ''}`} id="m-newinc">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-burst" style={{ color: 'var(--rd)', fontSize: '24px' }}></i>
              Report Incident
            </h3>
            <p style={{ color: 'var(--text2)' }}>
              Navigate to the
              <strong>
                Report New
              </strong>
              tab to submit an incident report.
            </p>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewptw' ? ' active' : ''}`} id="m-viewptw">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-file-shield" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
              Permit Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  PTW Number
                </label>
                <input type="text" value="PTW-E-2026-034" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Type
                </label>
                <input type="text" value="Hot Work" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Status
                </label>
                <input type="text" value="Active" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Approved By
                </label>
                <input type="text" value="C/E Petrov" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Work Description
              </label>
              <textarea readOnly>
                Welding repair on FO purifier mounting bracket. Purifier flat area isolated and fire watch posted.
              </textarea>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewra' ? ' active' : ''}`} id="m-viewra">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
              Risk Assessment Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  RA Number
                </label>
                <input type="text" value="RA-E-2026-015" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Task
                </label>
                <input type="text" value="FO Purifier Bowl OH" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Risk Level
                </label>
                <input type="text" value="Medium" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Reviewed By
                </label>
                <input type="text" value="2/E Chen" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Hazards & Controls
              </label>
              <textarea readOnly>
                1. Heavy lifting — chain block + safety shoes
                    2. Hot surfaces — wait for cooling + gloves
                    3. Chemical exposure — goggles + face shield
                    4. Pinch points — proper tool usage
                    5. Slippery deck — clean before work
              </textarea>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewdef' ? ' active' : ''}`} id="m-viewdef">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)', fontSize: '24px' }}></i>
              Deficiency Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Deficiency No.
                </label>
                <input type="text" value="DEF-E-2026-028" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="FO Purifier No.1" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Priority
                </label>
                <input type="text" value="High" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Status
                </label>
                <input type="text" value="Open" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Description
              </label>
              <textarea readOnly>
                Bowl vibration exceeding acceptable limits. Disc stack worn — requires replacement. Purifier taken out of service. FO Purifier No.2 handling all purification. Spare disc stack ordered — ETA next port (Shanghai, 21-Jun).
              </textarea>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewinc' ? ' active' : ''}`} id="m-viewinc">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-burst" style={{ color: 'var(--rd)', fontSize: '24px' }}></i>
              Incident Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Incident No.
                </label>
                <input type="text" value="INC-E-2026-008" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Type
                </label>
                <input type="text" value="Near Miss" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Severity
                </label>
                <input type="text" value="Medium" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Status
                </label>
                <input type="text" value="Under Investigation" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Description
              </label>
              <textarea readOnly>
                During routine purifier check, LO spray from loose connection on LO purifier discharge line. No injury. Oil contained within drip tray. Connection re-tightened immediately. Area cleaned. Root cause: vibration loosening during previous bowl cleaning.
              </textarea>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewspare' ? ' active' : ''}`} id="m-viewspare">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-warehouse" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
              Spare Part Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Part Number
                </label>
                <input type="text" value="AL-MAPX-001" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Description
                </label>
                <input type="text" value="Disc stack — complete set" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="FO Purifier (Alfa Laval MAPX)" readOnly />
              </div>
              <div className="form-group">
                <label>
                  In Stock
                </label>
                <input type="text" value="1 set" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Min Level
                </label>
                <input type="text" value="1 set" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" value="E/R Store — Shelf B-3" readOnly />
              </div>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewcons' ? ' active' : ''}`} id="m-viewcons">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
              Consumable Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Item
                </label>
                <input type="text" value="Boiler Treatment Chemical" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Type
                </label>
                <input type="text" value="Chemical" readOnly />
              </div>
              <div className="form-group">
                <label>
                  In Stock
                </label>
                <input type="text" value="45 Litres" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Monthly Usage
                </label>
                <input type="text" value="~30 Litres" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Supplier
                </label>
                <input type="text" value="Unitor / Wilhelmsen" readOnly />
              </div>
              <div className="form-group">
                <label>
                  MSDS Available
                </label>
                <input type="text" value="Yes — see document library" readOnly />
              </div>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewmsg' ? ' active' : ''}`} id="m-viewmsg">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-envelope" style={{ color: 'var(--bl)', fontSize: '24px' }}></i>
              Message Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  From
                </label>
                <input type="text" value="Tech Supt — Mr. Nakamura" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Date
                </label>
                <input type="text" value="18-Jun-2026" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Subject
              </label>
              <input type="text" value="Re: FO Purifier No.1 — Spare Parts ETA" readOnly />
            </div>
            <div className="form-group">
              <label>
                Message
              </label>
              <textarea readOnly style={{ minHeight: '120px' }}>
                Dear C/E Petrov / 2/E Chen,
                    
                    Regarding your report on FO Purifier No.1 disc stack deterioration:
                    
                    1. Replacement disc stack set (AL-MAPX-001) has been ordered from Alfa Laval Singapore.
                    2. ETA: Shanghai port call (21-Jun-2026). Agent will arrange delivery.
                    3. Please ensure FO Purifier No.2 capacity is sufficient for current consumption.
                    4. If vibration on No.1 worsens, do not operate — safety first.
                    
                    Best regards,
                    Mr. Nakamura
                    Technical Superintendent
              </textarea>
            </div>
            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
    </div>
);

export default ThirdEngineerPortalMainArea;
