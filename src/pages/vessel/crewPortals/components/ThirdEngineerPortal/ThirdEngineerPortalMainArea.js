import React from 'react';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import PortalMyProfileScreen from '../PortalMyProfileScreen';

const TE_PROFILE_CERTIFICATES = [
  { name: 'CoC — MEO Class IV', number: 'IND-MEO-88420', issued: 'Mar 2022', expiry: 'Mar 2027' },
  { name: 'STCW Basic Safety', number: 'STCW-IND-2020-4421', issued: 'Jan 2020', expiry: 'Jan 2030' },
  { name: 'Advanced Fire Fighting', number: 'AFF-IND-2019-883', issued: 'Jun 2019', expiry: 'Jun 2029' },
  { name: 'Medical First Aid', number: 'MFA-IND-2021-112', issued: 'Apr 2021', expiry: 'Apr 2026' }
];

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
                  <h4>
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
                  <h4>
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
<PortalRestHoursScreen portalHandlers={portalHandlers} />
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
            <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear"></i>
                    Incident Reporting
                  </h3>
                  <div className="ca">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => portalHandlers.onTab('ir', 1)}
                    >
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
            <PortalMyProfileScreen
              portalHandlers={portalHandlers}
              sessionInfo={sessionInfo}
              prefix="te"
              screenId="s-myprofile"
              title="Profile"
              defaultRank="3rd Engineer"
              defaultNationality="Indian"
              employeeId="EMP-IND-2024-0842"
              cdc="IND-MEO-88420"
              passport="P8842103"
              seaman="SB-IN-2021-4420"
              imo="9876543"
              flag="Panama"
              vesselClass="Lloyd's Register"
              joinedVessel="11-Jun-2026"
              contractEnd="11-Dec-2026"
              monthsOnBoard="1.0"
              dutyInfo={{
                watchHours: '0400–0800 & 1600–2000',
                responsibility: 'Auxiliary Machinery',
                reportsTo: '2/E — Mr. Chen Wei',
                joinedVessel: '11-Jun-2026'
              }}
              certificates={TE_PROFILE_CERTIFICATES}
            />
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
