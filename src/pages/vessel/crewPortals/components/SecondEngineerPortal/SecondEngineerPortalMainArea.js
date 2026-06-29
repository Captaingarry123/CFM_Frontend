import React from 'react';
import SecondEngineerAiAlertsScreen from './SecondEngineerAiAlertsScreen';
import PortalMyProfileScreen from '../PortalMyProfileScreen';

const SE_PROFILE_CERTIFICATES = [
  { name: 'CoC — MEO Class II', number: 'IND-MEO-44210', issued: 'Jun 2019', expiry: 'Jun 2029' },
  { name: 'High Voltage Training', number: 'HV-2024-089', issued: 'Jan 2024', expiry: 'Jan 2029' },
  { name: 'Medical Certificate', number: 'MED-2026-112', issued: 'Mar 2026', expiry: 'Mar 2028' },
  { name: 'Flag Endorsement (Panama)', number: 'PAN-FE-3342', issued: 'Feb 2026', expiry: 'Feb 2027' },
  { name: 'Engine Room Resource Management', number: 'ERRM-5540', issued: 'Jun 2023', expiry: '—' }
];

const SecondEngineerPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <span className="badge-role">2/E — Second Engineer</span>
        <span>
          <i className="fa-solid fa-bell" style={{ color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
        </span>
        <span>
          <i className="fa-solid fa-circle-user" style={{ fontSize: '22px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
        </span>
        <button type="button" className="se-logout-btn" title="Sign out">
          <i className="fa-solid fa-right-from-bracket" aria-hidden />
          Logout
        </button>
      </div>
    </div>
    <div className="content" ref={contentRef}>
            <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
              <div className="kpi-grid">
                <div className="kpi-card teal">
                  <h4>
                    Running Hours (M/E)
                  </h4>
                  <div className="value">
                    12,847
                  </div>
                  <div className="sub">
                    Since last overhaul
                  </div>
                </div>
                <div className="kpi-card red">
                  <h4>
                    Open Work Orders
                  </h4>
                  <div className="value">
                    18
                  </div>
                  <div className="sub">
                    5 critical priority
                  </div>
                </div>
                <div className="kpi-card amber">
                  <h4>
                    PMS Compliance
                  </h4>
                  <div className="value">
                    94.2%
                  </div>
                  <div className="sub">
                    Target: 95%
                  </div>
                </div>
                <div className="kpi-card blue">
                  <h4>
                    Fuel ROB (MT)
                  </h4>
                  <div className="value">
                    485.6
                  </div>
                  <div className="sub">
                    HFO + MDO combined
                  </div>
                </div>
                <div className="kpi-card green">
                  <h4>
                    Engine Crew
                  </h4>
                  <div className="value">
                    12
                  </div>
                  <div className="sub">
                    All certified
                  </div>
                </div>
                <div className="kpi-card amber">
                  <h4>
                    Next Survey Due
                  </h4>
                  <div className="value">
                    45 days
                  </div>
                  <div className="sub">
                    Intermediate survey
                  </div>
                </div>
                <div className="kpi-card teal">
                  <h4>
                    Lube Oil ROB (L)
                  </h4>
                  <div className="value">
                    8,420
                  </div>
                  <div className="sub">
                    ME Cyl + System
                  </div>
                </div>
                <div className="kpi-card red">
                  <h4>
                    Overdue Maintenance
                  </h4>
                  <div className="value">
                    3
                  </div>
                  <div className="sub">
                    Action required
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-list-check" style={{ color: 'var(--brand)' }}></i>
                    My Pending Actions
                  </h3>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Action
                        </th>
                        <th>
                          Category
                        </th>
                        <th>
                          Priority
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
                          Complete M/E FO pump overhaul
                        </td>
                        <td>
                          Work Order
                        </td>
                        <td>
                          <span className="status status-danger">
                            Critical
                          </span>
                        </td>
                        <td>
                          Today
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Submit weekly maintenance report
                        </td>
                        <td>
                          Reporting
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          Today
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Review 3/E watch handover notes
                        </td>
                        <td>
                          Crew
                        </td>
                        <td>
                          <span className="status status-info">
                            Medium
                          </span>
                        </td>
                        <td>
                          Tomorrow
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Approve spare parts requisition #R-2847
                        </td>
                        <td>
                          Procurement
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          Tomorrow
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Update condition monitoring log - A/E #2
                        </td>
                        <td>
                          Monitoring
                        </td>
                        <td>
                          <span className="status status-info">
                            Medium
                          </span>
                        </td>
                        <td>
                          13 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PTW renewal - hot work engine room
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          14 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--am)' }}></i>
                    Recent Alerts
                  </h3>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-circle-info"></i>
                    M/E Cyl #3 exhaust temp deviation +25°C above mean — investigate immediately
                  </div>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-circle-info"></i>
                    A/E #2 lube oil pressure trending low — schedule filter change
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-circle-info"></i>
                    Purifier #1 maintenance due in 48 hours per PMS schedule
                  </div>
                  <div className="alert-box alert-success">
                    <i className="fa-solid fa-circle-info"></i>
                    Stern tube seal inspection completed — all parameters normal
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cogs" style={{ color: 'var(--brand)' }}></i>
                    TechDex PMS
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    PMS Dashboard
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Upcoming Jobs
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Overdue Items
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Job History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                  <div className="kpi-grid">
                    <div className="kpi-card teal">
                      <h4>
                        Total Jobs (Monthly)
                      </h4>
                      <div className="value">
                        142
                      </div>
                      <div className="sub">
                        Planned maintenance
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Completed
                      </h4>
                      <div className="value">
                        128
                      </div>
                      <div className="sub">
                        90.1% completion
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        In Progress
                      </h4>
                      <div className="value">
                        11
                      </div>
                      <div className="sub">
                        On schedule
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Overdue
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Action required
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '30px' }}>
                    <button className="launch-btn">
                      <i className="fa-solid fa-external-link-alt"></i>
                      Launch TechDex PMS
                    </button>
                    <p style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text2)' }}>
                      Opens standalone Planned Maintenance System
                    </p>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job #
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Due Date
                        </th>
                        <th>
                          Interval
                        </th>
                        <th>
                          Assigned
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PMS-3021
                        </td>
                        <td>
                          M/E Cylinder #4
                        </td>
                        <td>
                          Piston ring inspection
                        </td>
                        <td>
                          15 Jun
                        </td>
                        <td>
                          4000 hrs
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          <span className="status status-scheduled">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3022
                        </td>
                        <td>
                          A/E #1
                        </td>
                        <td>
                          Injector overhaul
                        </td>
                        <td>
                          16 Jun
                        </td>
                        <td>
                          6000 hrs
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          <span className="status status-scheduled">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3023
                        </td>
                        <td>
                          FO Purifier #2
                        </td>
                        <td>
                          Bowl inspection & cleaning
                        </td>
                        <td>
                          17 Jun
                        </td>
                        <td>
                          3 months
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          <span className="status status-scheduled">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3024
                        </td>
                        <td>
                          Air Compressor #1
                        </td>
                        <td>
                          Valve overhaul
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          2500 hrs
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3025
                        </td>
                        <td>
                          Stern Tube
                        </td>
                        <td>
                          Seal inspection
                        </td>
                        <td>
                          20 Jun
                        </td>
                        <td>
                          6 months
                        </td>
                        <td>
                          2/E
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} id="pm-2">
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-exclamation-triangle"></i>
                    3 overdue maintenance items require immediate attention
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job #
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Was Due
                        </th>
                        <th>
                          Days Overdue
                        </th>
                        <th>
                          Reason
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PMS-2998
                        </td>
                        <td>
                          Boiler #1
                        </td>
                        <td>
                          Safety valve test
                        </td>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          Spares awaited
                        </td>
                        <td>
                          <button className="btn btn-sm btn-danger">
                            Resolve
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3001
                        </td>
                        <td>
                          Bilge Pump #2
                        </td>
                        <td>
                          Overhaul
                        </td>
                        <td>
                          7 Jun
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          In progress
                        </td>
                        <td>
                          <button className="btn btn-sm btn-warning">
                            Update
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3005
                        </td>
                        <td>
                          FW Generator
                        </td>
                        <td>
                          Plate cleaning
                        </td>
                        <td>
                          5 Jun
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          Scheduled next port
                        </td>
                        <td>
                          <button className="btn btn-sm btn-danger">
                            Resolve
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 3 ? ' active' : ''}`} id="pm-3">
                  <div className="form-grid" style={{ marginBottom: '16px' }}>
                    <div className="form-group">
                      <label>
                        Date Range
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
                        <option>
                          Custom
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Component
                      </label>
                      <select>
                        <option>
                          All Components
                        </option>
                        <option>
                          Main Engine
                        </option>
                        <option>
                          Aux Engine
                        </option>
                        <option>
                          Purifiers
                        </option>
                        <option>
                          Compressors
                        </option>
                      </select>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job #
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          By
                        </th>
                        <th>
                          Running Hours
                        </th>
                        <th>
                          Report
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PMS-2995
                        </td>
                        <td>
                          M/E Cyl #2
                        </td>
                        <td>
                          Piston overhaul
                        </td>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          12,800
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-2990
                        </td>
                        <td>
                          A/E #3
                        </td>
                        <td>
                          Top-end overhaul
                        </td>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          8,520
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-2985
                        </td>
                        <td>
                          LO Purifier #1
                        </td>
                        <td>
                          Seal kit replacement
                        </td>
                        <td>
                          6 Jun
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          N/A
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
            <div className={`screen${portalHandlers.activeScreen === 's-workorders' ? ' active' : ''}`} id="s-workorders">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)' }}></i>
                    Work Orders / Job Cards
                  </h3>
                  <div className="ca">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      New Work Order
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    Active Work Orders
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Create New
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Completed
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Templates
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} id="wo-0">
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Critical
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Immediate action
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        High Priority
                      </h4>
                      <div className="value">
                        5
                      </div>
                      <div className="sub">
                        Within 48 hours
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Normal
                      </h4>
                      <div className="value">
                        8
                      </div>
                      <div className="sub">
                        Scheduled
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Low
                      </h4>
                      <div className="value">
                        2
                      </div>
                      <div className="sub">
                        When convenient
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          WO #
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Priority
                        </th>
                        <th>
                          Assigned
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
                          WO-2401
                        </td>
                        <td>
                          M/E FO pump overhaul (Stbd)
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          <span className="status status-critical">
                            Critical
                          </span>
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          Today
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Update
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2402
                        </td>
                        <td>
                          A/E #2 injector replacement
                        </td>
                        <td>
                          Aux Engine
                        </td>
                        <td>
                          <span className="status status-critical">
                            Critical
                          </span>
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          12 Jun
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Start
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2403
                        </td>
                        <td>
                          Cyl #3 exhaust valve inspection
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          <span className="status status-critical">
                            Critical
                          </span>
                        </td>
                        <td>
                          2/E
                        </td>
                        <td>
                          12 Jun
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Start
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2404
                        </td>
                        <td>
                          Boiler safety valve test
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          13 Jun
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Start
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2405
                        </td>
                        <td>
                          Bilge pump #2 overhaul
                        </td>
                        <td>
                          Bilge System
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          14 Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Update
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
                        Work Order Title
                      </label>
                      <input type="text" placeholder="Brief description of work" />
                    </div>
                    <div className="form-group">
                      <label>
                        Component / Equipment
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Main Engine
                        </option>
                        <option>
                          Aux Engine #1
                        </option>
                        <option>
                          Aux Engine #2
                        </option>
                        <option>
                          Aux Engine #3
                        </option>
                        <option>
                          Boiler
                        </option>
                        <option>
                          Purifier
                        </option>
                        <option>
                          Compressor
                        </option>
                        <option>
                          Steering Gear
                        </option>
                        <option>
                          Refrigeration
                        </option>
                        <option>
                          Pumps
                        </option>
                        <option>
                          Electrical
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Critical
                        </option>
                        <option>
                          High
                        </option>
                        <option>
                          Normal
                        </option>
                        <option>
                          Low
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Assigned To
                      </label>
                      <select data-se-crew-select="assigned">
                        <option>
                          2/E
                        </option>
                        <option>
                          3/E
                        </option>
                        <option>
                          4/E
                        </option>
                        <option>
                          Motorman
                        </option>
                        <option>
                          Oiler
                        </option>
                        <option>
                          Wiper
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Due Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Estimated Hours
                      </label>
                      <input type="number" placeholder="0" />
                    </div>
                    <div className="form-group full">
                      <label>
                        Detailed Description
                      </label>
                      <textarea placeholder="Describe the work to be performed, tools required, safety precautions..."></textarea>
                    </div>
                    <div className="form-group full">
                      <label>
                        Spare Parts Required
                      </label>
                      <textarea placeholder="List required spare parts and quantities..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        PTW Required?
                      </label>
                      <select>
                        <option>
                          No
                        </option>
                        <option>
                          Yes — Hot Work
                        </option>
                        <option>
                          Yes — Enclosed Space
                        </option>
                        <option>
                          Yes — Working Aloft
                        </option>
                        <option>
                          Yes — Electrical
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Risk Assessment
                      </label>
                      <select>
                        <option>
                          Standard RA exists
                        </option>
                        <option>
                          New RA required
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      Create Work Order
                    </button>
                    <button className="btn btn-outline">
                      Save Draft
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
                        Component
                      </label>
                      <select>
                        <option>
                          All
                        </option>
                        <option>
                          Main Engine
                        </option>
                        <option>
                          Aux Engine
                        </option>
                        <option>
                          Boiler
                        </option>
                        <option>
                          Purifier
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
                          Description
                        </th>
                        <th>
                          Component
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
                        <th>
                          Report
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          WO-2398
                        </td>
                        <td>
                          M/E Cyl #2 piston overhaul
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          16
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2395
                        </td>
                        <td>
                          A/E #3 top-end overhaul
                        </td>
                        <td>
                          Aux Engine
                        </td>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2392
                        </td>
                        <td>
                          FO purifier seal replacement
                        </td>
                        <td>
                          Purifier
                        </td>
                        <td>
                          6 Jun
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          Motorman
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
                <div className={`tp${(portalHandlers.activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} id="wo-3">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Template
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Est. Hours
                        </th>
                        <th>
                          Parts List
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Piston & Liner Overhaul
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          16
                        </td>
                        <td>
                          Ring set, O-rings, gaskets
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Injector Overhaul
                        </td>
                        <td>
                          ME / AE
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          Nozzle, spring, O-rings
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Purifier Bowl Inspection
                        </td>
                        <td>
                          Purifiers
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          Seal kit, bowl ring
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Safety Valve Test
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          Gaskets (if needed)
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pump Overhaul (General)
                        </td>
                        <td>
                          Pumps
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          Mechanical seal, bearings
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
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
                    <i className="fa-solid fa-calendar-check" style={{ color: 'var(--gn)' }}></i>
                    Maintenance Schedule
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    This Week
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    This Month
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Calendar View
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Compliance Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} id="ms-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-calendar"></i>
                    Week 24 (10 Jun - 16 Jun 2026)
                  </div>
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
                          Component
                        </th>
                        <th>
                          Assigned
                        </th>
                        <th>
                          Hours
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
                          M/E Cyl #2 piston OH
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          16
                        </td>
                        <td>
                          <span className="status status-good">
                            Completed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Tue 11
                        </td>
                        <td>
                          M/E FO pump OH (Stbd)
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Wed 12
                        </td>
                        <td>
                          A/E #2 injector replacement
                        </td>
                        <td>
                          Aux Engine
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Wed 12
                        </td>
                        <td>
                          Cyl #3 exhaust valve check
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          2/E
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Thu 13
                        </td>
                        <td>
                          Boiler safety valve test
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fri 14
                        </td>
                        <td>
                          FO purifier #2 bowl inspection
                        </td>
                        <td>
                          Purifier
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Sat 15
                        </td>
                        <td>
                          Air comp #1 valve overhaul
                        </td>
                        <td>
                          Compressor
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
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
                          Week
                        </th>
                        <th>
                          Planned Jobs
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          In Progress
                        </th>
                        <th>
                          Pending
                        </th>
                        <th>
                          Compliance %
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Week 23 (2-8 Jun)
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          11
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          1 (deferred)
                        </td>
                        <td>
                          91.7%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Week 24 (9-15 Jun)
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          7
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Week 25 (16-22 Jun)
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Week 26 (23-29 Jun)
                        </td>
                        <td>
                          9
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          9
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} id="ms-2">
                  <div className="se-maint-cal" id="se-maint-cal">
                    <div className="se-maint-cal-toolbar">
                      <div className="se-maint-cal-nav">
                        <button className="btn btn-sm btn-outline" title="Previous month">
                          <i className="fa-solid fa-chevron-left"></i>
                        </button>
                        <h4 className="se-maint-cal-title">
                          June 2026
                        </h4>
                        <button className="btn btn-sm btn-outline" title="Next month">
                          <i className="fa-solid fa-chevron-right"></i>
                        </button>
                        <button className="btn btn-sm btn-outline">
                          Today
                        </button>
                      </div>
                      <div className="se-maint-cal-legend">
                        <span className="se-maint-cal-legend-item">
                          <i className="se-maint-cal-dot se-maint-cal-dot--completed"></i>
                          Completed
                        </span>
                        <span className="se-maint-cal-legend-item">
                          <i className="se-maint-cal-dot se-maint-cal-dot--progress"></i>
                          In Progress
                        </span>
                        <span className="se-maint-cal-legend-item">
                          <i className="se-maint-cal-dot se-maint-cal-dot--scheduled"></i>
                          Scheduled
                        </span>
                      </div>
                    </div>
                    <div className="se-maint-cal-summary"></div>
                    <div className="se-maint-cal-weekdays">
                      <span>
                        Mon
                      </span>
                      <span>
                        Tue
                      </span>
                      <span>
                        Wed
                      </span>
                      <span>
                        Thu
                      </span>
                      <span>
                        Fri
                      </span>
                      <span>
                        Sat
                      </span>
                      <span>
                        Sun
                      </span>
                    </div>
                    <div className="se-maint-cal-grid"></div>
                    <div className="se-maint-cal-hint">
                      <i className="fa-solid fa-grip-vertical"></i>
                      Drag jobs between days to reschedule · Planned vs completed shown by colour
                    </div>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} id="ms-3">
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        PMS Compliance (YTD)
                      </h4>
                      <div className="value">
                        94.2%
                      </div>
                      <div className="sub">
                        Target: 95%
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Jobs Completed (YTD)
                      </h4>
                      <div className="value">
                        847
                      </div>
                      <div className="sub">
                        Out of 899 planned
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
                        Requires justification
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Deferred Jobs
                      </h4>
                      <div className="value">
                        12
                      </div>
                      <div className="sub">
                        With C/E approval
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
                          Planned
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Deferred
                        </th>
                        <th>
                          Overdue
                        </th>
                        <th>
                          Compliance %
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          185
                        </td>
                        <td>
                          178
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          96.2%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Auxiliary Engines
                        </td>
                        <td>
                          142
                        </td>
                        <td>
                          135
                        </td>
                        <td>
                          5
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          95.1%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Boiler & Steam
                        </td>
                        <td>
                          68
                        </td>
                        <td>
                          64
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          94.1%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Purifiers
                        </td>
                        <td>
                          96
                        </td>
                        <td>
                          92
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          95.8%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pumps & Compressors
                        </td>
                        <td>
                          120
                        </td>
                        <td>
                          112
                        </td>
                        <td>
                          5
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          93.3%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Deck Machinery (support)
                        </td>
                        <td>
                          45
                        </td>
                        <td>
                          42
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          93.3%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-workshop' ? ' active' : ''}`} id="s-workshop">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-wrench" style={{ color: 'var(--tl)' }}></i>
                    Workshop Management
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    Workshop Status
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Tools Inventory
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Machining Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Calibration
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} id="wk-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Lathe
                      </h4>
                      <div className="value">
                        Available
                      </div>
                      <div className="sub">
                        Last calibrated: 1 Jun
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Drill Press
                      </h4>
                      <div className="value">
                        In Use
                      </div>
                      <div className="sub">
                        By 3/E - pump shaft
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Welding Set
                      </h4>
                      <div className="value">
                        Available
                      </div>
                      <div className="sub">
                        Arc + Gas
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Hydraulic Press
                      </h4>
                      <div className="value">
                        Available
                      </div>
                      <div className="sub">
                        50 ton capacity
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
                          Status
                        </th>
                        <th>
                          Last Maintenance
                        </th>
                        <th>
                          Next Due
                        </th>
                        <th>
                          Condition
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Centre Lathe
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          1 Sep
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Drill Press
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Use
                          </span>
                        </td>
                        <td>
                          15 May
                        </td>
                        <td>
                          15 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pedestal Grinder
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          20 May
                        </td>
                        <td>
                          20 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pipe Threading Machine
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          10 May
                        </td>
                        <td>
                          10 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Arc Welding Machine
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          25 May
                        </td>
                        <td>
                          25 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Oxy-Acetylene Set
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          25 May
                        </td>
                        <td>
                          25 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Hydraulic Press (50T)
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          5 May
                        </td>
                        <td>
                          5 Nov
                        </td>
                        <td>
                          Good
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
                          Category
                        </th>
                        <th>
                          Items
                        </th>
                        <th>
                          Condition
                        </th>
                        <th>
                          Last Checked
                        </th>
                        <th>
                          Missing/Damaged
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Hand Tools (General)
                        </td>
                        <td>
                          Complete set
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Hydraulic Tools
                        </td>
                        <td>
                          8 items
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Measuring Instruments
                        </td>
                        <td>
                          15 items
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Lifting Equipment
                        </td>
                        <td>
                          6 items (chain blocks, slings)
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          28 May
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Cutting Tools (Lathe)
                        </td>
                        <td>
                          12 sets
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          2 worn — ordered
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Welding Consumables
                        </td>
                        <td>
                          Electrodes: 45 kg, Wire: 20 kg
                        </td>
                        <td>
                          Stock OK
                        </td>
                        <td>
                          5 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} id="wk-2">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <strong>
                      Workshop Job Log
                    </strong>
                    <button className="btn btn-primary" data-form-target="wk-job-form">
                      <i className="fa-solid fa-plus"></i>
                      Log Job
                    </button>
                  </div>
                  <div className="se-form-panel se-form-panel--hidden" id="wk-job-form">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Machine Used
                        </label>
                        <select>
                          <option>
                            Lathe
                          </option>
                          <option>
                            Drill Press
                          </option>
                          <option>
                            Grinder
                          </option>
                          <option>
                            Pipe Threading
                          </option>
                          <option>
                            Welding
                          </option>
                          <option>
                            Hydraulic Press
                          </option>
                        </select>
                      </div>
                      <div className="form-group full">
                        <label>
                          Job Description
                        </label>
                        <textarea placeholder="What was machined/fabricated..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Related WO #
                        </label>
                        <input type="text" placeholder="WO-XXXX" />
                      </div>
                      <div className="form-group">
                        <label>
                          Done By
                        </label>
                        <select>
                          <option>
                            2/E
                          </option>
                          <option>
                            3/E
                          </option>
                          <option>
                            4/E
                          </option>
                          <option>
                            Motorman
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        Save
                      </button>
                      <button className="btn btn-outline" data-form-target="wk-job-form">
                        Cancel
                      </button>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Job
                        </th>
                        <th>
                          Machine
                        </th>
                        <th>
                          WO #
                        </th>
                        <th>
                          By
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          Turned bush for ME FO pump
                        </td>
                        <td>
                          Lathe
                        </td>
                        <td>
                          WO-2401
                        </td>
                        <td>
                          2/E
                        </td>
                      </tr>
                      <tr>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          Drilled & tapped flange bolt holes
                        </td>
                        <td>
                          Drill Press
                        </td>
                        <td>
                          WO-2395
                        </td>
                        <td>
                          3/E
                        </td>
                      </tr>
                      <tr>
                        <td>
                          5 Jun
                        </td>
                        <td>
                          Welded bilge pipe section
                        </td>
                        <td>
                          Arc Welding
                        </td>
                        <td>
                          WO-2390
                        </td>
                        <td>
                          4/E
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} id="wk-3">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Instrument
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Cert. #
                        </th>
                        <th>
                          Last Calibrated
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
                          Micrometer (0-25mm)
                        </td>
                        <td>
                          Measuring
                        </td>
                        <td>
                          CAL-001
                        </td>
                        <td>
                          1 Mar 2026
                        </td>
                        <td>
                          1 Mar 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Micrometer (25-50mm)
                        </td>
                        <td>
                          Measuring
                        </td>
                        <td>
                          CAL-002
                        </td>
                        <td>
                          1 Mar 2026
                        </td>
                        <td>
                          1 Mar 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pressure Gauge Tester
                        </td>
                        <td>
                          Testing
                        </td>
                        <td>
                          CAL-005
                        </td>
                        <td>
                          15 Jan 2026
                        </td>
                        <td>
                          15 Jan 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Torque Wrench (50-350 Nm)
                        </td>
                        <td>
                          Tightening
                        </td>
                        <td>
                          CAL-008
                        </td>
                        <td>
                          1 Apr 2026
                        </td>
                        <td>
                          1 Apr 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Multimeter (Fluke 87V)
                        </td>
                        <td>
                          Electrical
                        </td>
                        <td>
                          CAL-010
                        </td>
                        <td>
                          10 Feb 2026
                        </td>
                        <td>
                          10 Feb 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Infrared Thermometer
                        </td>
                        <td>
                          Temperature
                        </td>
                        <td>
                          CAL-012
                        </td>
                        <td>
                          1 May 2026
                        </td>
                        <td>
                          1 May 2027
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
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-drydock' ? ' active' : ''}`} id="s-drydock">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--bl)' }}></i>
                    Dry Dock Planning
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dd'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    Next Dry Dock
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dd'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Job List
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dd'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Defect Register
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dd'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Previous DD Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dd'] ?? 0) === 0 ? ' active' : ''}`} id="dd-0">
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        Next DD Due
                      </h4>
                      <div className="value">
                        Mar 2027
                      </div>
                      <div className="sub">
                        ~9 months away
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Planned Duration
                      </h4>
                      <div className="value">
                        14 days
                      </div>
                      <div className="sub">
                        Intermediate survey
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Engine Jobs Listed
                      </h4>
                      <div className="value">
                        28
                      </div>
                      <div className="sub">
                        2/E responsible items
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Spares Ordered
                      </h4>
                      <div className="value">
                        18 / 28
                      </div>
                      <div className="sub">
                        64% procurement done
                      </div>
                    </div>
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    Dry dock specification to be finalized 3 months before. Engine department items to be submitted by Dec 2026.
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Milestone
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
                          Engine dept job list finalization
                        </td>
                        <td>
                          Dec 2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Spare parts procurement complete
                        </td>
                        <td>
                          Jan 2027
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DD specification review with Supt
                        </td>
                        <td>
                          Jan 2027
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Yard selection & quotation
                        </td>
                        <td>
                          Feb 2027
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dd'] ?? 0) === 1 ? ' active' : ''}`} id="dd-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          #
                        </th>
                        <th>
                          Job Description
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Category
                        </th>
                        <th>
                          Spares Req.
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          1
                        </td>
                        <td>
                          M/E crankshaft inspection & measurement
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          Mandatory
                        </td>
                        <td>
                          Gauges
                        </td>
                        <td>
                          <span className="status status-good">
                            Ready
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2
                        </td>
                        <td>
                          All cylinder liner measurement
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          Mandatory
                        </td>
                        <td>
                          Gauges
                        </td>
                        <td>
                          <span className="status status-good">
                            Ready
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          3
                        </td>
                        <td>
                          Turbocharger overhaul
                        </td>
                        <td>
                          Turbocharger
                        </td>
                        <td>
                          Class requirement
                        </td>
                        <td>
                          Bearing kit, seals
                        </td>
                        <td>
                          <span className="status status-warning">
                            Spares ordered
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          4
                        </td>
                        <td>
                          Stern tube bearing renewal
                        </td>
                        <td>
                          Stern Tube
                        </td>
                        <td>
                          Planned
                        </td>
                        <td>
                          Bearings, seals
                        </td>
                        <td>
                          <span className="status status-warning">
                            Spares ordered
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          5
                        </td>
                        <td>
                          All sea valves overhaul
                        </td>
                        <td>
                          Hull Valves
                        </td>
                        <td>
                          Mandatory
                        </td>
                        <td>
                          Spindles, seats
                        </td>
                        <td>
                          <span className="status status-pending">
                            To order
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dd'] ?? 0) === 2 ? ' active' : ''}`} id="dd-2">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          #
                        </th>
                        <th>
                          Defect
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Reported
                        </th>
                        <th>
                          Severity
                        </th>
                        <th>
                          DD Repair?
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          1
                        </td>
                        <td>
                          ME cooling water pipe corrosion
                        </td>
                        <td>
                          Engine Room
                        </td>
                        <td>
                          Apr 2026
                        </td>
                        <td>
                          Medium
                        </td>
                        <td>
                          Yes
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2
                        </td>
                        <td>
                          Boiler refractory cracking
                        </td>
                        <td>
                          Boiler Room
                        </td>
                        <td>
                          May 2026
                        </td>
                        <td>
                          Medium
                        </td>
                        <td>
                          Yes
                        </td>
                      </tr>
                      <tr>
                        <td>
                          3
                        </td>
                        <td>
                          Stern tube seal minor weep
                        </td>
                        <td>
                          Shaft Tunnel
                        </td>
                        <td>
                          Mar 2026
                        </td>
                        <td>
                          Low
                        </td>
                        <td>
                          Yes
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dd'] ?? 0) === 3 ? ' active' : ''}`} id="dd-3">
                  <div className="kpi-grid">
                    <div className="kpi-card teal">
                      <h4>
                        Last DD
                      </h4>
                      <div className="value">
                        Sep 2024
                      </div>
                      <div className="sub">
                        Keppel, Singapore
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Duration
                      </h4>
                      <div className="value">
                        12 days
                      </div>
                      <div className="sub">
                        Planned: 14 days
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
                          Jobs Planned
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Additional
                        </th>
                        <th>
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          Crankpin bearing renewal added
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Aux Engines
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Boiler
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Shafting
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          All measurements within limits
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
                <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                Deficiency Tracking
              </h3>
            </div>
            <div className="tabs">
              <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                Open Deficiencies
              </button>
              <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                Rectification Plan
              </button>
              <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                Closed Items
              </button>
              <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                Report New
              </button>
            </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
          <div className="kpi-grid">
            <div className="kpi-card red">
              <h4>
                Open (Engine)
              </h4>
              <div className="value">
                4
              </div>
              <div className="sub">
                2/E responsible
              </div>
            </div>
            <div className="kpi-card amber">
              <h4>
                In Progress
              </h4>
              <div className="value">
                2
              </div>
              <div className="sub">
                Rectification ongoing
              </div>
            </div>
            <div className="kpi-card blue">
              <h4>
                Awaiting Spares
              </h4>
              <div className="value">
                1
              </div>
              <div className="sub">
                ETA: 18 Jun
              </div>
            </div>
            <div className="kpi-card green">
              <h4>
                Closed (This Month)
              </h4>
              <div className="value">
                6
              </div>
              <div className="sub">
                Good progress
              </div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>
                  DEF #
                </th>
                <th>
                  Description
                </th>
                <th>
                  Source
                </th>
                <th>
                  Raised
                </th>
                <th>
                  Target Close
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
                  DEF-089
                </td>
                <td>
                  Boiler safety valve test overdue
                </td>
                <td>
                  Internal Audit
                </td>
                <td>
                  8 Jun
                </td>
                <td>
                  13 Jun
                </td>
                <td>
                  <span className="status status-warning">
                    In Progress
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary">
                    Update
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  DEF-087
                </td>
                <td>
                  FW generator plate fouling
                </td>
                <td>
                  Performance
                </td>
                <td>
                  5 Jun
                </td>
                <td>
                  Next Port
                </td>
                <td>
                  <span className="status status-pending">
                    Awaiting Spares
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
                  DEF-085
                </td>
                <td>
                  Bilge pump #2 low discharge pressure
                </td>
                <td>
                  Watch Report
                </td>
                <td>
                  3 Jun
                </td>
                <td>
                  14 Jun
                </td>
                <td>
                  <span className="status status-warning">
                    In Progress
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary">
                    Update
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  DEF-083
                </td>
                <td>
                  ER ventilation fan vibration
                </td>
                <td>
                  Condition Mon.
                </td>
                <td>
                  1 Jun
                </td>
                <td>
                  20 Jun
                </td>
                <td>
                  <span className="status status-pending">
                    Planned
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
                    DEF #
                  </th>
                  <th>
                    Root Cause
                  </th>
                  <th>
                    Corrective Action
                  </th>
                  <th>
                    Responsible
                  </th>
                  <th>
                    Target
                  </th>
                  <th>
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    DEF-089
                  </td>
                  <td>
                    Schedule oversight
                  </td>
                  <td>
                    Test boiler safety valve, recalibrate if needed
                  </td>
                  <td>
                    3/E
                  </td>
                  <td>
                    13 Jun
                  </td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '70%', background: 'var(--am)' }}></div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    DEF-085
                  </td>
                  <td>
                    Worn impeller
                  </td>
                  <td>
                    Overhaul pump, replace impeller and mechanical seal
                  </td>
                  <td>
                    Motorman
                  </td>
                  <td>
                    14 Jun
                  </td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '50%', background: 'var(--am)' }}></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
            <table>
              <thead>
                <tr>
                  <th>
                    DEF #
                  </th>
                  <th>
                    Description
                  </th>
                  <th>
                    Source
                  </th>
                  <th>
                    Raised
                  </th>
                  <th>
                    Closed
                  </th>
                  <th>
                    By
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    DEF-082
                  </td>
                  <td>
                    LO purifier excessive sludge
                  </td>
                  <td>
                    Watch Report
                  </td>
                  <td>
                    28 May
                  </td>
                  <td>
                    6 Jun
                  </td>
                  <td>
                    Motorman
                  </td>
                </tr>
                <tr>
                  <td>
                    DEF-080
                  </td>
                  <td>
                    A/E #3 exhaust manifold gasket leak
                  </td>
                  <td>
                    Watch Report
                  </td>
                  <td>
                    25 May
                  </td>
                  <td>
                    3 Jun
                  </td>
                  <td>
                    4/E
                  </td>
                </tr>
                <tr>
                  <td>
                    DEF-078
                  </td>
                  <td>
                    Steering gear oil filter ΔP high
                  </td>
                  <td>
                    Condition Mon.
                  </td>
                  <td>
                    20 May
                  </td>
                  <td>
                    1 Jun
                  </td>
                  <td>
                    Motorman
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
                  Title
                </label>
                <input type="text" placeholder="Brief description" />
              </div>
              <div className="form-group">
                <label>
                  Source
                </label>
                <select>
                  <option>
                    Watch Report
                  </option>
                  <option>
                    Internal Audit
                  </option>
                  <option>
                    PSC Inspection
                  </option>
                  <option>
                    Class Survey
                  </option>
                  <option>
                    Condition Monitoring
                  </option>
                  <option>
                    SIRE/CDI
                  </option>
                  <option>
                    Superintendent Visit
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Severity
                </label>
                <select>
                  <option>
                    Critical
                  </option>
                  <option>
                    Major
                  </option>
                  <option>
                    Minor
                  </option>
                  <option>
                    Observation
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Component / Area
                </label>
                <select>
                  <option>
                    Main Engine
                  </option>
                  <option>
                    Aux Engine
                  </option>
                  <option>
                    Boiler
                  </option>
                  <option>
                    Purifier
                  </option>
                  <option>
                    Pump
                  </option>
                  <option>
                    Compressor
                  </option>
                  <option>
                    Electrical
                  </option>
                  <option>
                    Piping
                  </option>
                  <option>
                    Other
                  </option>
                </select>
              </div>
              <div className="form-group full">
                <label>
                  Detailed Description
                </label>
                <textarea placeholder="Describe the deficiency, when noticed, impact on operations..."></textarea>
              </div>
              <div className="form-group">
                <label>
                  Target Rectification Date
                </label>
                <input type="date" />
              </div>
              <div className="form-group">
                <label>
                  Assigned To
                </label>
                <select data-se-crew-select="assigned">
                  <option>
                    2/E
                  </option>
                  <option>
                    3/E
                  </option>
                  <option>
                    4/E
                  </option>
                  <option>
                    Motorman
                  </option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                <i className="fa-solid fa-plus"></i>
                Submit Deficiency
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
            </div>
            </div>
          <div className={`screen${portalHandlers.activeScreen === 's-condition' ? ' active' : ''}`} id="s-condition">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-wave-square" style={{ color: 'var(--tl)' }}></i>
                  Condition Monitoring
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Vibration Analysis
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Oil Analysis
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Thermography
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Performance Trends
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} id="cm-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-wave-square"></i>
                  Vibration readings taken weekly on all rotating machinery. ISO 10816 limits applied.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Value (mm/s)
                      </th>
                      <th>
                        Alarm (mm/s)
                      </th>
                      <th>
                        Trend
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M/E Turbocharger
                      </td>
                      <td>
                        Bearing DE
                      </td>
                      <td>
                        2.8
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #1
                      </td>
                      <td>
                        Bearing DE
                      </td>
                      <td>
                        3.2
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #3
                      </td>
                      <td>
                        Bearing NDE
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        ↑ Rising
                      </td>
                      <td>
                        <span className="status status-warning">
                          Monitor
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FO Purifier #1
                      </td>
                      <td>
                        Motor DE
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Main Air Comp #1
                      </td>
                      <td>
                        Crankshaft
                      </td>
                      <td>
                        2.1
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        Motor DE
                      </td>
                      <td>
                        5.2
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        ↑ Rising
                      </td>
                      <td>
                        <span className="status status-critical">
                          High
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} id="cm-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Oil Type
                      </th>
                      <th>
                        Visc (cSt)
                      </th>
                      <th>
                        TBN
                      </th>
                      <th>
                        Fe (ppm)
                      </th>
                      <th>
                        Water %
                      </th>
                      <th>
                        Trend
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M/E System
                      </td>
                      <td>
                        SAE 30
                      </td>
                      <td>
                        98.5
                      </td>
                      <td>
                        8.2
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        0.05
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #1
                      </td>
                      <td>
                        SAE 40
                      </td>
                      <td>
                        115.2
                      </td>
                      <td>
                        7.8
                      </td>
                      <td>
                        65
                      </td>
                      <td>
                        0.08
                      </td>
                      <td>
                        Fe rising
                      </td>
                      <td>
                        <span className="status status-warning">
                          Monitor
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #3
                      </td>
                      <td>
                        SAE 40
                      </td>
                      <td>
                        112.0
                      </td>
                      <td>
                        8.5
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        0.04
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Tube
                      </td>
                      <td>
                        SAE 30
                      </td>
                      <td>
                        95.8
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        0.01
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hydraulic (SG)
                      </td>
                      <td>
                        ISO 46
                      </td>
                      <td>
                        44.8
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        0.02
                      </td>
                      <td>
                        Stable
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
              <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} id="cm-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Infrared Thermography Log
                  </strong>
                  <button className="btn btn-primary" data-form-target="cm-therm-form">
                    <i className="fa-solid fa-plus"></i>
                    New Survey
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="cm-therm-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Survey Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Area
                      </label>
                      <select>
                        <option>
                          Switchboard
                        </option>
                        <option>
                          Motor Connections
                        </option>
                        <option>
                          Exhaust System
                        </option>
                        <option>
                          Steam Lines
                        </option>
                        <option>
                          Bearings
                        </option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>
                        Findings
                      </label>
                      <textarea placeholder="Describe any hot spots or anomalies..."></textarea>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save Survey
                    </button>
                    <button className="btn btn-outline" data-form-target="cm-therm-form">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Area
                      </th>
                      <th>
                        Hot Spots Found
                      </th>
                      <th>
                        Max Temp
                      </th>
                      <th>
                        Action Taken
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Main Switchboard
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        45°C
                      </td>
                      <td>
                        All connections normal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Motor Connections
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        78°C (A/E #2 motor terminal)
                      </td>
                      <td>
                        Terminal tightened
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Exhaust System
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Lagging intact
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} id="cm-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <select>
                      <option>
                        Main Engine
                      </option>
                      <option>
                        Aux Engines
                      </option>
                      <option>
                        Turbocharger
                      </option>
                      <option>
                        Boiler
                      </option>
                    </select>
                  </div>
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
                        Last 6 Months
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Current
                      </th>
                      <th>
                        30-Day Avg
                      </th>
                      <th>
                        90-Day Avg
                      </th>
                      <th>
                        Baseline
                      </th>
                      <th>
                        Trend
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M/E SFOC (g/kWh)
                      </td>
                      <td>
                        168.5
                      </td>
                      <td>
                        167.8
                      </td>
                      <td>
                        166.2
                      </td>
                      <td>
                        165.0
                      </td>
                      <td>
                        ↑ Slight increase
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M/E Pmax Deviation
                      </td>
                      <td>
                        ±3 bar
                      </td>
                      <td>
                        ±2.5 bar
                      </td>
                      <td>
                        ±2.0 bar
                      </td>
                      <td>
                        ±1.5 bar
                      </td>
                      <td>
                        ↑ Increasing spread
                      </td>
                    </tr>
                    <tr>
                      <td>
                        T/C Efficiency
                      </td>
                      <td>
                        72.5%
                      </td>
                      <td>
                        73.0%
                      </td>
                      <td>
                        73.8%
                      </td>
                      <td>
                        75.0%
                      </td>
                      <td>
                        ↓ Gradual decrease
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Scav Air Cooler ΔP
                      </td>
                      <td>
                        180 mmWC
                      </td>
                      <td>
                        175 mmWC
                      </td>
                      <td>
                        160 mmWC
                      </td>
                      <td>
                        120 mmWC
                      </td>
                      <td>
                        ↑ Fouling trend
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-warning" style={{ marginTop: '12px' }}>
                  <i className="fa-solid fa-chart-line"></i>
                  Recommendation: Schedule scavenge air cooler cleaning at next opportunity. T/C water-wash recommended.
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-spareparts' ? ' active' : ''}`} id="s-spareparts">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-puzzle-piece" style={{ color: 'var(--brand)' }}></i>
                  Spare Parts Inventory
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Stock Overview
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Critical Spares
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Search & Lookup
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Min/Max Report
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} id="sp-0">
                <div className="kpi-grid">
                  <div className="kpi-card teal">
                    <h4>
                      Total SKUs
                    </h4>
                    <div className="value">
                      1,842
                    </div>
                    <div className="sub">
                      Engine department
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      In Stock
                    </h4>
                    <div className="value">
                      1,756
                    </div>
                    <div className="sub">
                      95.3% availability
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Below Min
                    </h4>
                    <div className="value">
                      18
                    </div>
                    <div className="sub">
                      Reorder required
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      On Order
                    </h4>
                    <div className="value">
                      24
                    </div>
                    <div className="sub">
                      ETA various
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
                        Total Items
                      </th>
                      <th>
                        In Stock
                      </th>
                      <th>
                        Below Min
                      </th>
                      <th>
                        Value (USD)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main Engine Spares
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        405
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        185,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aux Engine Spares
                      </td>
                      <td>
                        310
                      </td>
                      <td>
                        298
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        92,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Purifier Parts
                      </td>
                      <td>
                        145
                      </td>
                      <td>
                        140
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        35,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pump Spares
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        268
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        42,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Electrical Parts
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        215
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        28,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gaskets & Seals
                      </td>
                      <td>
                        350
                      </td>
                      <td>
                        320
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        15,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bearings & Bushes
                      </td>
                      <td>
                        117
                      </td>
                      <td>
                        110
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        22,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} id="sp-1">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  8 critical spare items below minimum stock level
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
                        For
                      </th>
                      <th>
                        Min Qty
                      </th>
                      <th>
                        Current
                      </th>
                      <th>
                        On Order
                      </th>
                      <th>
                        ETA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ME-INJ-001
                      </td>
                      <td>
                        M/E Injector Nozzle
                      </td>
                      <td>
                        Main Engine
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ME-PLR-004
                      </td>
                      <td>
                        Piston Ring Set (Cyl)
                      </td>
                      <td>
                        Main Engine
                      </td>
                      <td>
                        2 sets
                      </td>
                      <td>
                        1 set
                      </td>
                      <td>
                        2 sets
                      </td>
                      <td>
                        18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AE-FLT-002
                      </td>
                      <td>
                        LO Filter Element
                      </td>
                      <td>
                        Aux Engine
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        22 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PU-SEA-005
                      </td>
                      <td>
                        Purifier Seal Kit
                      </td>
                      <td>
                        FO Purifier
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PM-MSL-008
                      </td>
                      <td>
                        Mechanical Seal (Gen Svc Pump)
                      </td>
                      <td>
                        Pumps
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        25 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} id="sp-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Search by Part Number
                    </label>
                    <input type="text" placeholder="Enter part number..." />
                  </div>
                  <div className="form-group">
                    <label>
                      Search by Description
                    </label>
                    <input type="text" placeholder="Enter keyword..." />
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
                        Main Engine
                      </option>
                      <option>
                        Aux Engine
                      </option>
                      <option>
                        Purifier
                      </option>
                      <option>
                        Pumps
                      </option>
                      <option>
                        Electrical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      &nbsp;
                    </label>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                      <i className="fa-solid fa-search"></i>
                      Search
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text2)' }}>
                  <i className="fa-solid fa-search" style={{ fontSize: '36px', opacity: '0.2', display: 'block', marginBottom: '8px' }}></i>
                  Enter search criteria above to find spare parts
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} id="sp-3">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-clipboard-list"></i>
                  Min/Max stock levels reviewed quarterly. Next review: Jul 2026
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Items Below Min
                      </th>
                      <th>
                        Items at Min
                      </th>
                      <th>
                        Items Above Max
                      </th>
                      <th>
                        Action Required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main Engine
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Reorder 5 items
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aux Engine
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Reorder 4, review max
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Purifiers
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Reorder 2 items
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pumps
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Reorder 3 items
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Electrical
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Reorder 1, review max
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-engstores' ? ' active' : ''}`} id="s-engstores">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-warehouse" style={{ color: 'var(--tl)' }}></i>
                  Engine Stores
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Consumables
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Chemicals
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Safety Equipment
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Store Rooms
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} id="es-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Unit
                      </th>
                      <th>
                        ROB
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Monthly Use
                      </th>
                      <th>
                        Months Left
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Welding Electrodes (3.2mm)
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        3.1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Welding Wire (MIG)
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Grinding Discs (125mm)
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        35
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cutting Discs (125mm)
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        1.6
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gasket Material (sheet)
                      </td>
                      <td>
                        sheets
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        O-Ring Kit (Assorted)
                      </td>
                      <td>
                        sets
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Packing Material
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        2.3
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
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} id="es-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Chemical
                      </th>
                      <th>
                        Purpose
                      </th>
                      <th>
                        ROB (L/kg)
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Monthly Use
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Boiler Water Treatment
                      </td>
                      <td>
                        Oxygen scavenger + alkalinity
                      </td>
                      <td>
                        45 L
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        8 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FW Generator Treatment
                      </td>
                      <td>
                        Anti-scale
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        10 L
                      </td>
                      <td>
                        3 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cooling Water Treatment
                      </td>
                      <td>
                        Corrosion inhibitor
                      </td>
                      <td>
                        30 L
                      </td>
                      <td>
                        15 L
                      </td>
                      <td>
                        5 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Degreaser
                      </td>
                      <td>
                        Engine room cleaning
                      </td>
                      <td>
                        50 L
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        12 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rust Preventive
                      </td>
                      <td>
                        Equipment preservation
                      </td>
                      <td>
                        15 L
                      </td>
                      <td>
                        10 L
                      </td>
                      <td>
                        4 L
                      </td>
                      <td>
                        <span className="status status-warning">
                          Order Soon
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} id="es-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Qty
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
                        Safety Goggles
                      </td>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        24 pcs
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
                        Ear Plugs (disposable)
                      </td>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        200 pcs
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
                        Heat Resistant Gloves
                      </td>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        12 pairs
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
                        Face Shields (welding)
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        4 pcs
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
                        Chemical Gloves (nitrile)
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        50 pairs
                      </td>
                      <td>
                        Dec 2027
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Overalls (flame retardant)
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        8 sets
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
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} id="es-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Store Room
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Contents
                      </th>
                      <th>
                        Last Inspected
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        Engine Room, Upper Platform
                      </td>
                      <td>
                        General consumables, PPE
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good, organized
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        Engine Room, Lower Platform
                      </td>
                      <td>
                        Chemicals, heavy items
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Spare Parts Store
                      </td>
                      <td>
                        Shaft Tunnel Forward
                      </td>
                      <td>
                        Engine spare parts
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good, cataloged
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Workshop Store
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        Tools, cutting fluids
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bosun Store (Engine)
                      </td>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        Rope, wire, shackles
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Good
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
                  <i className="fa-solid fa-file-invoice" style={{ color: 'var(--bl)' }}></i>
                  Requisitions
                </h3>
                <div className="ca">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New Requisition
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  My Requisitions
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Create New
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Pending Approval
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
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
                        Category
                      </th>
                      <th>
                        Items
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
                        REQ-2847
                      </td>
                      <td>
                        ME Spares — Injectors & Rings
                      </td>
                      <td>
                        Critical Spares
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        <span className="status status-pending">
                          Awaiting C/E Approval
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
                        REQ-2843
                      </td>
                      <td>
                        Purifier Seal Kits
                      </td>
                      <td>
                        Spares
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Approved — On Order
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
                        REQ-2840
                      </td>
                      <td>
                        Engine Room Chemicals
                      </td>
                      <td>
                        Consumables
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Shipped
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
                        REQ-2835
                      </td>
                      <td>
                        Pump Mechanical Seals
                      </td>
                      <td>
                        Spares
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        <span className="status status-good">
                          Delivered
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
                  New Requisition
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Requisition Title
                    </label>
                    <input type="text" placeholder="Brief description" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Critical Spares
                      </option>
                      <option>
                        General Spares
                      </option>
                      <option>
                        Consumables
                      </option>
                      <option>
                        Chemicals
                      </option>
                      <option>
                        Tools
                      </option>
                      <option>
                        Safety Equipment
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Urgent — Next Port
                      </option>
                      <option>
                        Normal — Next Supply
                      </option>
                      <option>
                        Low — Next Convenient
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Required By
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Items
                </h4>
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
                        Qty
                      </th>
                      <th>
                        Unit
                      </th>
                      <th>
                        Justification
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Part #" />
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Description" />
                      </td>
                      <td>
                        <input className="se-inline-input" type="number" placeholder="0" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            pcs
                          </option>
                          <option>
                            sets
                          </option>
                          <option>
                            kg
                          </option>
                          <option>
                            L
                          </option>
                        </select>
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Reason for request" />
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Remove
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button className="btn btn-sm btn-outline" style={{ marginTop: '8px' }}>
                  <i className="fa-solid fa-plus"></i>
                  Add Item
                </button>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit to C/E
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} id="rq-2">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-clock"></i>
                  1 requisition pending C/E approval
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
                        Est. Cost
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Approver
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-2847
                      </td>
                      <td>
                        ME Spares — Injectors & Rings
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        $12,500
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} id="rq-3">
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
                        Delivered
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Items OK
                      </th>
                      <th>
                        Receipt
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-2835
                      </td>
                      <td>
                        Pump Mechanical Seals
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        3/3 ✓
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2828
                      </td>
                      <td>
                        Boiler Chemicals
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        4/4 ✓
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2820
                      </td>
                      <td>
                        AE Injector Set + Gaskets
                      </td>
                      <td>
                        20 May
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        5/5 ✓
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
          <div className={`screen${portalHandlers.activeScreen === 's-rob' ? ' active' : ''}`} id="s-rob">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                  ROB Status
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['rb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Fuel & Lube Oil
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Freshwater
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Chemicals & Gases
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['rb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Sounding Record
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['rb'] ?? 0) === 0 ? ' active' : ''}`} id="rb-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Grade
                      </th>
                      <th>
                        ROB (MT/L)
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Fill %
                      </th>
                      <th>
                        Daily Cons
                      </th>
                      <th>
                        Days Left
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        HFO
                      </td>
                      <td>
                        VLSFO 0.5%
                      </td>
                      <td>
                        385.2 MT
                      </td>
                      <td>
                        1,200 MT
                      </td>
                      <td>
                        32%
                      </td>
                      <td>
                        24.5 MT
                      </td>
                      <td>
                        ~15
                      </td>
                      <td>
                        <span className="status status-warning">
                          Order Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MDO
                      </td>
                      <td>
                        DMA
                      </td>
                      <td>
                        100.4 MT
                      </td>
                      <td>
                        250 MT
                      </td>
                      <td>
                        40%
                      </td>
                      <td>
                        4.0 MT
                      </td>
                      <td>
                        ~25
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ME Cyl Oil
                      </td>
                      <td>
                        BN 40
                      </td>
                      <td>
                        4,200 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        28 L
                      </td>
                      <td>
                        ~150
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ME System Oil
                      </td>
                      <td>
                        SAE 30
                      </td>
                      <td>
                        2,800 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        4 L
                      </td>
                      <td>
                        ~700
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AE Lube Oil
                      </td>
                      <td>
                        SAE 40
                      </td>
                      <td>
                        1,420 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        7 L
                      </td>
                      <td>
                        ~200
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hydraulic Oil
                      </td>
                      <td>
                        ISO 46
                      </td>
                      <td>
                        650 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        1 L
                      </td>
                      <td>
                        ~650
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
              <div className={`tp${(portalHandlers.activeTabs['rb'] ?? 0) === 1 ? ' active' : ''}`} id="rb-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Capacity (MT)
                      </th>
                      <th>
                        ROB (MT)
                      </th>
                      <th>
                        Fill %
                      </th>
                      <th>
                        Quality
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        FW Tank (Port)
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        52%
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FW Tank (Stbd)
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        48%
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Distilled Water
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        48%
                      </td>
                      <td>
                        Good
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
              <div className={`tp${(portalHandlers.activeTabs['rb'] ?? 0) === 2 ? ' active' : ''}`} id="rb-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Chemical / Gas
                      </th>
                      <th>
                        ROB
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Monthly Use
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Boiler Treatment
                      </td>
                      <td>
                        45 L
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        8 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CW Treatment
                      </td>
                      <td>
                        30 L
                      </td>
                      <td>
                        15 L
                      </td>
                      <td>
                        5 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oxygen (Cutting)
                      </td>
                      <td>
                        2 bottles
                      </td>
                      <td>
                        1 bottle
                      </td>
                      <td>
                        0.5 bottle
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Acetylene
                      </td>
                      <td>
                        2 bottles
                      </td>
                      <td>
                        1 bottle
                      </td>
                      <td>
                        0.3 bottle
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Refrigerant R404A
                      </td>
                      <td>
                        15 kg
                      </td>
                      <td>
                        10 kg
                      </td>
                      <td>
                        1 kg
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
              <div className={`tp${(portalHandlers.activeTabs['rb'] ?? 0) === 3 ? ' active' : ''}`} id="rb-3">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Daily Sounding / Ullage Record
                  </strong>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    Record Soundings
                  </button>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Sounding (m)
                      </th>
                      <th>
                        Volume (m³)
                      </th>
                      <th>
                        ROB (MT)
                      </th>
                      <th>
                        Temp (°C)
                      </th>
                      <th>
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        HFO Storage #1 (P)
                      </td>
                      <td>
                        4.85
                      </td>
                      <td>
                        218
                      </td>
                      <td>
                        195
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HFO Storage #2 (S)
                      </td>
                      <td>
                        5.20
                      </td>
                      <td>
                        234
                      </td>
                      <td>
                        210
                      </td>
                      <td>
                        43
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HFO Settling
                      </td>
                      <td>
                        3.80
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        68
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HFO Service
                      </td>
                      <td>
                        2.90
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        22
                      </td>
                      <td>
                        98
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MDO Storage
                      </td>
                      <td>
                        5.10
                      </td>
                      <td>
                        112
                      </td>
                      <td>
                        95
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-engcrew' ? ' active' : ''}`} id="s-engcrew">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-users-gear" style={{ color: 'var(--brand)' }}></i>
                  Engine Crew Overview
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  All Engine Crew
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Certificates
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Sign-On/Off Schedule
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ec'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Contact List
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} id="ec-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Nationality
                      </th>
                      <th>
                        Joined
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Certificates
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Capt. R. Mendes
                      </td>
                      <td>
                        Chief Engineer
                      </td>
                      <td>
                        Indian
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S. Kumar
                      </td>
                      <td>
                        Second Engineer
                      </td>
                      <td>
                        Indian
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park
                      </td>
                      <td>
                        Third Engineer
                      </td>
                      <td>
                        Korean
                      </td>
                      <td>
                        20 Mar 2026
                      </td>
                      <td>
                        20 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        Fourth Engineer
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        10 Apr 2026
                      </td>
                      <td>
                        10 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        1 Mar 2026
                      </td>
                      <td>
                        1 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        Russian
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        Vietnamese
                      </td>
                      <td>
                        20 Apr 2026
                      </td>
                      <td>
                        20 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        1 May 2026
                      </td>
                      <td>
                        1 Nov 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} id="ec-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        COC
                      </th>
                      <th>
                        COC Expiry
                      </th>
                      <th>
                        STCW
                      </th>
                      <th>
                        Medical
                      </th>
                      <th>
                        Passport
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        S. Kumar
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        II/2
                      </td>
                      <td>
                        Dec 2028
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        Apr 2030
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        III/2
                      </td>
                      <td>
                        Nov 2027
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Feb 2028
                      </td>
                      <td>
                        Jun 2029
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        III/3
                      </td>
                      <td>
                        Aug 2028
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Jan 2028
                      </td>
                      <td>
                        May 2030
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        III/4
                      </td>
                      <td>
                        Oct 2027
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Apr 2028
                      </td>
                      <td>
                        Sep 2029
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} id="ec-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Days Remaining
                      </th>
                      <th>
                        Reliever
                      </th>
                      <th>
                        Reliever ETA
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        1 Sep 2026
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        TBN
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
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        1 Nov 2026
                      </td>
                      <td>
                        143
                      </td>
                      <td>
                        —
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
                <div className="alert-box alert-info" style={{ marginTop: '12px' }}>
                  <i className="fa-solid fa-info-circle"></i>
                  No engine crew changes due within next 60 days.
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ec'] ?? 0) === 3 ? ' active' : ''}`} id="ec-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Cabin #
                      </th>
                      <th>
                        Extension
                      </th>
                      <th>
                        Emergency Role
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Capt. R. Mendes
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        A-12
                      </td>
                      <td>
                        201
                      </td>
                      <td>
                        Engine Room Team Leader
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S. Kumar
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        A-14
                      </td>
                      <td>
                        202
                      </td>
                      <td>
                        ER Fire Party / Emergency Generator
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        B-08
                      </td>
                      <td>
                        203
                      </td>
                      <td>
                        Fire Party Member
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        B-10
                      </td>
                      <td>
                        204
                      </td>
                      <td>
                        Fire Party Member
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        C-05
                      </td>
                      <td>
                        205
                      </td>
                      <td>
                        Boundary Cooling
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        C-06
                      </td>
                      <td>
                        206
                      </td>
                      <td>
                        Emergency Pump
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        C-07
                      </td>
                      <td>
                        207
                      </td>
                      <td>
                        Fire Hose Team
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        C-08
                      </td>
                      <td>
                        208
                      </td>
                      <td>
                        Fire Hose Team
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        C-09
                      </td>
                      <td>
                        209
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-watchschedule' ? ' active' : ''}`} id="s-watchschedule">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-clock" style={{ color: 'var(--bl)' }}></i>
                  Watch Schedule
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Current Schedule
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Edit Schedule
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Watch Handover
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Port Watch
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-clock"></i>
                  Sea Watch: 3-watch system (4 hours on / 8 hours off). STCW compliant.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        Time
                      </th>
                      <th>
                        Officer
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Duties
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td rowSpan="2">
                        Morning
                      </td>
                      <td>
                        04:00–08:00
                      </td>
                      <td>
                        4/E (M. Santos)
                      </td>
                      <td>
                        Oiler (V. Petrov)
                      </td>
                      <td>
                        Routine rounds, FO transfer, bilge check
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08:00–12:00
                      </td>
                      <td>
                        2/E (S. Kumar)
                      </td>
                      <td>
                        Motorman (R. Dela Cruz)
                      </td>
                      <td>
                        Day work + watch duties
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Afternoon
                      </td>
                      <td>
                        12:00–16:00
                      </td>
                      <td>
                        3/E (J. Park)
                      </td>
                      <td>
                        Motorman (A. Reyes)
                      </td>
                      <td>
                        Routine rounds, maintenance support
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Evening
                      </td>
                      <td>
                        16:00–20:00
                      </td>
                      <td>
                        4/E (M. Santos)
                      </td>
                      <td>
                        Oiler (B. Nguyen)
                      </td>
                      <td>
                        Routine rounds, FO transfer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        First
                      </td>
                      <td>
                        20:00–00:00
                      </td>
                      <td>
                        2/E (S. Kumar)
                      </td>
                      <td>
                        Motorman (R. Dela Cruz)
                      </td>
                      <td>
                        Night rounds, alarms
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Middle
                      </td>
                      <td>
                        00:00–04:00
                      </td>
                      <td>
                        3/E (J. Park)
                      </td>
                      <td>
                        Motorman (A. Reyes)
                      </td>
                      <td>
                        Night rounds, bilge check
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Edit Watch Schedule
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Effective Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Watch System
                    </label>
                    <select>
                      <option>
                        3-Watch (4 on / 8 off)
                      </option>
                      <option>
                        2-Watch (6 on / 6 off)
                      </option>
                      <option>
                        UMS Night
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        Time
                      </th>
                      <th>
                        Officer
                      </th>
                      <th>
                        Rating
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        04-08 / 16-20
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" value="04:00-08:00 / 16:00-20:00" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            4/E
                          </option>
                          <option>
                            3/E
                          </option>
                          <option>
                            2/E
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            Oiler - V. Petrov
                          </option>
                          <option>
                            Oiler - B. Nguyen
                          </option>
                          <option>
                            Motorman - R. Dela Cruz
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08-12 / 20-00
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" value="08:00-12:00 / 20:00-00:00" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            2/E
                          </option>
                          <option>
                            3/E
                          </option>
                          <option>
                            4/E
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            Motorman - R. Dela Cruz
                          </option>
                          <option>
                            Motorman - A. Reyes
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12-16 / 00-04
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" value="12:00-16:00 / 00:00-04:00" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            3/E
                          </option>
                          <option>
                            4/E
                          </option>
                          <option>
                            2/E
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            Motorman - A. Reyes
                          </option>
                          <option>
                            Oiler - V. Petrov
                          </option>
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Save Schedule
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Watch Handover Notes
                  </strong>
                  <button className="btn btn-primary" data-form-target="ws-handover">
                    <i className="fa-solid fa-plus"></i>
                    New Handover
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="ws-handover">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Handing Over
                      </label>
                      <select data-se-crew-select="officer">
                        <option>
                          2/E
                        </option>
                        <option>
                          3/E
                        </option>
                        <option>
                          4/E
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Taking Over
                      </label>
                      <select data-se-crew-select="officer">
                        <option>
                          3/E
                        </option>
                        <option>
                          4/E
                        </option>
                        <option>
                          2/E
                        </option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>
                        Status Summary
                      </label>
                      <textarea placeholder="Machinery status, alarms, ongoing work, special instructions..."></textarea>
                    </div>
                    <div className="form-group full">
                      <label>
                        Pending Actions
                      </label>
                      <textarea placeholder="Items requiring attention during next watch..."></textarea>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save Handover
                    </button>
                    <button className="btn btn-outline" data-form-target="ws-handover">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        To
                      </th>
                      <th>
                        Key Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        11 Jun 12:00
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        M/E normal. FO pump OH in progress. A/E #2 standby for maintenance.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:00
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Night watch uneventful. Bilge levels normal. FO transferred 12 MT.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 04:00
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        All systems normal. LO purifier auto-cleaned at 03:15.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} id="ws-3">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-anchor"></i>
                  Port Watch: Reduced manning with duty engineer rotation.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Duty Engineer
                      </th>
                      <th>
                        Duty Rating
                      </th>
                      <th>
                        Hours
                      </th>
                      <th>
                        Special Duties
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        —
                      </td>
                      <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text2)' }}>
                        No port call currently scheduled. Port watch will be arranged when ETA confirmed.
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
                  <i className="fa-solid fa-bed" style={{ color: 'var(--gn)' }}></i>
                  Hours of Rest
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  My Rest Hours
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Review & Approve (Eng Crew)
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Non-Conformity Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  MLC 2006 / STCW: Min 10 hrs rest in 24h period (min 6 hrs consecutive). Min 77 hrs in 7-day period.
                </div>
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Today's Rest
                    </h4>
                    <div className="value">
                      10.5 hrs
                    </div>
                    <div className="sub">
                      Compliant ✓
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      7-Day Total
                    </h4>
                    <div className="value">
                      78.5 hrs
                    </div>
                    <div className="sub">
                      Min: 77 hrs ✓
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Record Work/Rest — 11 Jun 2026
                </h4>
                <div className="rest-grid">
                  <div className="rh">
                    Hour
                  </div>
                  <div className="rh">
                    00
                  </div>
                  <div className="rh">
                    01
                  </div>
                  <div className="rh">
                    02
                  </div>
                  <div className="rh">
                    03
                  </div>
                  <div className="rh">
                    04
                  </div>
                  <div className="rh">
                    05
                  </div>
                  <div className="rh">
                    06
                  </div>
                  <div className="rh">
                    07
                  </div>
                  <div className="rh">
                    08
                  </div>
                  <div className="rh">
                    09
                  </div>
                  <div className="rh">
                    10
                  </div>
                  <div className="rh">
                    11
                  </div>
                  <div className="rh">
                    12
                  </div>
                  <div className="rh">
                    13
                  </div>
                  <div className="rh">
                    14
                  </div>
                  <div className="rh">
                    15
                  </div>
                  <div className="rh">
                    16
                  </div>
                  <div className="rh">
                    17
                  </div>
                  <div className="rh">
                    18
                  </div>
                  <div className="rh">
                    19
                  </div>
                  <div className="rh">
                    20
                  </div>
                  <div className="rh">
                    21
                  </div>
                  <div className="rh">
                    22
                  </div>
                  <div className="rh">
                    23
                  </div>
                  <div className="rh">
                    2/E
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc rest">
                    R
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                  <div className="rc work">
                    W
                  </div>
                </div>
                <div style={{ marginTop: '8px', fontSize: '12px' }}>
                  <span style={{ display: 'inline-block', width: '20px', height: '14px', background: '#E8F5E9', border: '1px solid var(--border)', verticalAlign: 'middle' }}></span>
                  Rest &nbsp;
                  <span style={{ display: 'inline-block', width: '20px', height: '14px', background: '#FFF3E0', border: '1px solid var(--border)', verticalAlign: 'middle' }}></span>
                  Work &nbsp; Click cells to toggle
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Rest Hours
                  </button>
                  <button className="btn btn-outline">
                    Reset
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-check-circle"></i>
                  As 2/E, review and approve rest hours for engine ratings under your supervision.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Today Rest
                      </th>
                      <th>
                        7-Day Total
                      </th>
                      <th>
                        Compliant?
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
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        11.0 hrs
                      </td>
                      <td>
                        79.5 hrs
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        Submitted
                      </td>
                      <td>
                        <button className="btn btn-sm btn-success">
                          Approve
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        10.5 hrs
                      </td>
                      <td>
                        78.0 hrs
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        Submitted
                      </td>
                      <td>
                        <button className="btn btn-sm btn-success">
                          Approve
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        10.0 hrs
                      </td>
                      <td>
                        77.5 hrs
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        Submitted
                      </td>
                      <td>
                        <button className="btn btn-sm btn-success">
                          Approve
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        11.5 hrs
                      </td>
                      <td>
                        80.0 hrs
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        Pending
                      </td>
                      <td>
                        <span className="status status-grey">
                          Awaiting
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        12.0 hrs
                      </td>
                      <td>
                        82.0 hrs
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                      <td>
                        Submitted
                      </td>
                      <td>
                        <button className="btn btn-sm btn-success">
                          Approve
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
                        Type
                      </th>
                      <th>
                        Hours
                      </th>
                      <th>
                        Reason
                      </th>
                      <th>
                        Corrective Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text2)', padding: '24px' }}>
                        No non-conformities recorded in the last 90 days.
                        <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Familiarization
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Training Matrix
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Toolbox Talks
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Record Training
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} id="ft-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-ship"></i>
                  All new engine room crew must complete familiarization within 48 hours of joining.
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
                        Joined
                      </th>
                      <th>
                        Familiarization
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        1 May 2026
                      </td>
                      <td>
                        ER Safety, Equipment Layout, Emergency Procedures
                      </td>
                      <td>
                        3 May 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Complete
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        20 Apr 2026
                      </td>
                      <td>
                        ER Safety, Watch Duties, Equipment Layout
                      </td>
                      <td>
                        22 Apr 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Complete
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Familiarization Checklist Items
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Engine room layout and emergency exits
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Fire-fighting equipment locations
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Emergency shut-down procedures (M/E, A/E, Boiler)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Bilge & fire alarm systems
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    PPE requirements for engine room
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Hot work and enclosed space entry procedures
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Watch duties and handover procedures
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Oil spill response procedures
                  </span>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} id="ft-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Fire Fighting
                      </th>
                      <th>
                        PSC Prep
                      </th>
                      <th>
                        ESD Drill
                      </th>
                      <th>
                        SOPEP Drill
                      </th>
                      <th>
                        Enclosed Space
                      </th>
                      <th>
                        First Aid
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        S. Kumar (2/E)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park (3/E)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos (4/E)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Jul
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz (MM)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Aug
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} id="ft-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Toolbox Talk Records
                  </strong>
                  <button className="btn btn-primary" data-form-target="ft-tbt-form">
                    <i className="fa-solid fa-plus"></i>
                    Record TBT
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="ft-tbt-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Topic
                      </label>
                      <input type="text" placeholder="TBT topic" />
                    </div>
                    <div className="form-group">
                      <label>
                        Conducted By
                      </label>
                      <select data-se-crew-select="officer">
                        <option>
                          2/E
                        </option>
                        <option>
                          3/E
                        </option>
                        <option>
                          4/E
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Attendees
                      </label>
                      <input type="number" placeholder="Count" />
                    </div>
                    <div className="form-group full">
                      <label>
                        Summary
                      </label>
                      <textarea placeholder="Key points discussed..."></textarea>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save TBT
                    </button>
                    <button className="btn btn-outline" data-form-target="ft-tbt-form">
                      Cancel
                    </button>
                  </div>
                </div>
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
                        By
                      </th>
                      <th>
                        Attendees
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Hot Work Safety in Engine Room
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Enclosed Space Entry Procedures
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        9
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        MARPOL Oil Spill Prevention
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        7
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
              <div className={`tp${(portalHandlers.activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} id="ft-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Record Training Session
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Training Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Training Type
                    </label>
                    <select>
                      <option>
                        On-the-Job Training
                      </option>
                      <option>
                        Classroom
                      </option>
                      <option>
                        CBT (Computer Based)
                      </option>
                      <option>
                        Drill
                      </option>
                      <option>
                        External
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Topic
                    </label>
                    <input type="text" placeholder="Training topic" />
                  </div>
                  <div className="form-group">
                    <label>
                      Instructor
                    </label>
                    <select>
                      <option>
                        2/E
                      </option>
                      <option>
                        C/E
                      </option>
                      <option>
                        3/E
                      </option>
                      <option>
                        External
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Participants
                    </label>
                    <textarea placeholder="List participants..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (hours)
                    </label>
                    <input type="number" placeholder="0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                      <option>
                        Re-training Required
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Save Training Record
                  </button>
                  <button className="btn btn-outline">
                    Cancel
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
                <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Crew Appraisals
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Appraisal Form
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  My Appraisal
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-star"></i>
                  As 2/E, you appraise 3/E, 4/E, and engine ratings. C/E appraises you.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Last Appraisal
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        Rating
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
                        J. Park
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Jun 2026
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Appraise
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        10 Apr 2026
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        Satisfactory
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
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Jul 2026
                      </td>
                      <td>
                        Good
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
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Jun 2026
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Appraise
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Jul 2026
                      </td>
                      <td>
                        Satisfactory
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
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        20 Apr 2026
                      </td>
                      <td>
                        20 Jul 2026
                      </td>
                      <td>
                        Good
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
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        1 May 2026
                      </td>
                      <td>
                        1 Aug 2026
                      </td>
                      <td>
                        Satisfactory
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
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Crew Appraisal Form
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Crew Member
                    </label>
                    <select>
                      <option>
                        Select...
                      </option>
                      <option>
                        J. Park (3/E)
                      </option>
                      <option>
                        M. Santos (4/E)
                      </option>
                      <option>
                        R. Dela Cruz (Motorman)
                      </option>
                      <option>
                        A. Reyes (Motorman)
                      </option>
                      <option>
                        V. Petrov (Oiler)
                      </option>
                      <option>
                        B. Nguyen (Oiler)
                      </option>
                      <option>
                        C. Ramos (Wiper)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Appraisal Period
                    </label>
                    <input type="text" placeholder="e.g., Apr - Jun 2026" />
                  </div>
                  <div className="form-group">
                    <label>
                      Technical Competence
                    </label>
                    <select>
                      <option>
                        Excellent
                      </option>
                      <option>
                        Good
                      </option>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                      <option>
                        Unsatisfactory
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Safety Awareness
                    </label>
                    <select>
                      <option>
                        Excellent
                      </option>
                      <option>
                        Good
                      </option>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Teamwork
                    </label>
                    <select>
                      <option>
                        Excellent
                      </option>
                      <option>
                        Good
                      </option>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Reliability
                    </label>
                    <select>
                      <option>
                        Excellent
                      </option>
                      <option>
                        Good
                      </option>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Overall Rating
                    </label>
                    <select>
                      <option>
                        Excellent
                      </option>
                      <option>
                        Good
                      </option>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                      <option>
                        Unsatisfactory
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Recommend Re-employment?
                    </label>
                    <select>
                      <option>
                        Yes — Highly Recommended
                      </option>
                      <option>
                        Yes
                      </option>
                      <option>
                        Yes — With Reservations
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Comments & Observations
                    </label>
                    <textarea placeholder="Detailed comments on performance, strengths, areas for improvement..."></textarea>
                  </div>
                  <div className="form-group full">
                    <label>
                      Training Needs Identified
                    </label>
                    <textarea placeholder="Any specific training or development needs..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Appraisal
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} id="ap-2">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-user"></i>
                  Your appraisal is conducted by the Chief Engineer.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Period
                      </th>
                      <th>
                        Appraised By
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Jan - Mar 2026
                      </td>
                      <td>
                        C/E (Capt. R. Mendes)
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        15 Mar 2026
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
                  <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                  ISM / SMS
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Dept Procedures
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  NCR Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Audit Findings
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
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
                        Title
                      </th>
                      <th>
                        Rev
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        SMS-ENG-001
                      </td>
                      <td>
                        Engine Room Operations Manual
                      </td>
                      <td>
                        Rev 5
                      </td>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-002
                      </td>
                      <td>
                        Maintenance & PMS Procedures
                      </td>
                      <td>
                        Rev 4
                      </td>
                      <td>
                        Feb 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-003
                      </td>
                      <td>
                        Fuel Oil Management Plan
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-004
                      </td>
                      <td>
                        Emergency Procedures (Engine)
                      </td>
                      <td>
                        Rev 6
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-005
                      </td>
                      <td>
                        Bunkering Procedures
                      </td>
                      <td>
                        Rev 4
                      </td>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-SAF-010
                      </td>
                      <td>
                        Permit to Work System
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Feb 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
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
                        Raised
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Target Close
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NCR-026
                      </td>
                      <td>
                        PMS job deferred without C/E approval
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <span className="status status-warning">
                          Open
                        </span>
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Respond
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NCR-024
                      </td>
                      <td>
                        Incomplete hot work PTW checklist
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                      <td>
                        5 Jun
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
                        Description
                      </th>
                      <th>
                        Date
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
                        IAF-2026-012
                      </td>
                      <td>
                        Internal Audit
                      </td>
                      <td>
                        Oil record book entry format inconsistency
                      </td>
                      <td>
                        Apr 2026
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
                        EAF-2025-008
                      </td>
                      <td>
                        External Audit
                      </td>
                      <td>
                        M/E performance log gap (2 days)
                      </td>
                      <td>
                        Nov 2025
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
              <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} id="is-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Report Non-Conformity
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      NCR Title
                    </label>
                    <input type="text" placeholder="Brief description" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Maintenance
                      </option>
                      <option>
                        Safety
                      </option>
                      <option>
                        Environmental
                      </option>
                      <option>
                        Documentation
                      </option>
                      <option>
                        Equipment Failure
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      SMS Reference
                    </label>
                    <input type="text" placeholder="SMS procedure number" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Major
                      </option>
                      <option>
                        Minor
                      </option>
                      <option>
                        Observation
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Detailed description of the non-conformity..."></textarea>
                  </div>
                  <div className="form-group full">
                    <label>
                      Proposed Corrective Action
                    </label>
                    <textarea placeholder="Proposed action to address the NCR..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit NCR
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-ptw' ? ' active' : ''}`} id="s-ptw">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-lock" style={{ color: 'var(--rd)' }}></i>
                  PTW / LOTO
                </h3>
                <div className="ca">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Request PTW
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Active Permits
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Request PTW
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  LOTO Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Closed Permits
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  PTW is
                  <strong>
                    requested
                  </strong>
                  by 2/E →
                  <strong>
                    approved & issued
                  </strong>
                  by C/E (engine room) or Master (deck/enclosed spaces). 2/E prepares safety checklist and supervises work.
                </div>
                <div className="kpi-grid">
                  <div className="kpi-card red">
                    <h4>
                      Active PTW
                    </h4>
                    <div className="value">
                      2
                    </div>
                    <div className="sub">
                      Currently open
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      My Pending Requests
                    </h4>
                    <div className="value">
                      0
                    </div>
                    <div className="sub">
                      Awaiting approval
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Closed Today
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Electrical isolation
                    </div>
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
                        Location
                      </th>
                      <th>
                        Work Description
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
                        PTW-247
                      </td>
                      <td>
                        <span className="status status-danger">
                          Hot Work
                        </span>
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        Welding — FO pump bracket
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        11 Jun 17:00
                      </td>
                      <td>
                        Active
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          Request Close
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-248
                      </td>
                      <td>
                        <span className="status status-warning">
                          Working Aloft
                        </span>
                      </td>
                      <td>
                        Funnel
                      </td>
                      <td>
                        Exhaust gas boiler inspection
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        11 Jun 14:00
                      </td>
                      <td>
                        Active
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          Request Close
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  PTW is approved & issued by the
                  <strong>
                    Master
                  </strong>
                  (deck areas) or
                  <strong>
                    Chief Engineer
                  </strong>
                  (engine room). 2/E submits the request with completed safety checklist.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  Request Permit to Work
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      PTW Type
                    </label>
                    <select>
                      <option>
                        Hot Work
                      </option>
                      <option>
                        Enclosed Space Entry
                      </option>
                      <option>
                        Working Aloft / Overside
                      </option>
                      <option>
                        Electrical Isolation
                      </option>
                      <option>
                        Cold Work
                      </option>
                      <option>
                        Pressure Testing
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="Exact location of work" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Work Description
                    </label>
                    <textarea placeholder="Detailed description of work to be carried out..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Start Date/Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      End Date/Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Person in Charge
                    </label>
                    <select>
                      <option>
                        2/E
                      </option>
                      <option>
                        3/E
                      </option>
                      <option>
                        4/E
                      </option>
                      <option>
                        Motorman
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Workers
                    </label>
                    <input type="text" placeholder="Names of workers" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Safety Checklist
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Area inspected and safe
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Gas testing completed (if enclosed space)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Fire extinguisher placed nearby (if hot work)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Fire watch assigned (if hot work)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    LOTO applied where required
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    PPE issued and confirmed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Communication devices provided
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Rescue plan briefed
                  </span>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit PTW Request to C/E
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                <h4 style={{ marginBottom: '12px' }}>
                  Lockout/Tagout Register
                </h4>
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
                        Energy Source
                      </th>
                      <th>
                        Locked By
                      </th>
                      <th>
                        Date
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
                        LOTO-089
                      </td>
                      <td>
                        A/E #2 (Maintenance)
                      </td>
                      <td>
                        Electrical + FO + LO
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <span className="status status-danger">
                          Locked
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Release
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO-088
                      </td>
                      <td>
                        Bilge Pump #2
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-danger">
                          Locked
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Release
                        </button>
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
                        Hot Work
                      </option>
                      <option>
                        Enclosed Space
                      </option>
                      <option>
                        Electrical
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
                        Location
                      </th>
                      <th>
                        Issued
                      </th>
                      <th>
                        Closed
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PTW-246
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        MSB
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-245
                      </td>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        3/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-244
                      </td>
                      <td>
                        Enclosed Space
                      </td>
                      <td>
                        Ballast Tank #3
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        2/E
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
                  <i className="fa-solid fa-scale-balanced" style={{ color: 'var(--am)' }}></i>
                  Risk Assessment
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Active RAs
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  New Assessment
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Risk Register
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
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
                        Location
                      </th>
                      <th>
                        Risk Level
                      </th>
                      <th>
                        Created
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
                        RA-180
                      </td>
                      <td>
                        M/E FO Pump Overhaul
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-179
                      </td>
                      <td>
                        Hot Work — Welding in Workshop
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
                        </span>
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-178
                      </td>
                      <td>
                        A/E #2 Injector Replacement
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        12 Jun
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
                      Activity / Task
                    </label>
                    <input type="text" placeholder="Describe the activity" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="Where the work will take place" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Assessed By
                    </label>
                    <input className="se-readonly se-recorded-by" type="text" readOnly />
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
                        Risk
                      </th>
                      <th>
                        Likelihood (1-5)
                      </th>
                      <th>
                        Severity (1-5)
                      </th>
                      <th>
                        Risk Score
                      </th>
                      <th>
                        Control Measures
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Hazard" />
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Potential harm" />
                      </td>
                      <td>
                        <select className="se-inline-select">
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
                        <select className="se-inline-select">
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
                        <strong>
                          9
                        </strong>
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Controls" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button className="btn btn-sm btn-outline" style={{ marginTop: '8px' }}>
                  <i className="fa-solid fa-plus"></i>
                  Add Hazard Row
                </button>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Risk Assessment
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        High Risk
                      </th>
                      <th>
                        Medium Risk
                      </th>
                      <th>
                        Low Risk
                      </th>
                      <th>
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        25
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Machinery Overhaul
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        31
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        10
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Electrical Work
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        16
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Chemical Handling
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        12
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
                        Activity Type
                      </th>
                      <th>
                        Pre-identified Hazards
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        RA-T01
                      </td>
                      <td>
                        Main Engine Overhaul
                      </td>
                      <td>
                        12 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T02
                      </td>
                      <td>
                        Hot Work in ER
                      </td>
                      <td>
                        15 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T03
                      </td>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        18 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T04
                      </td>
                      <td>
                        Electrical Isolation Work
                      </td>
                      <td>
                        10 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T05
                      </td>
                      <td>
                        Bunkering Operations
                      </td>
                      <td>
                        14 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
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
                  <i className="fa-solid fa-burst" style={{ color: 'var(--rd)' }}></i>
                  Incident Reporting
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Incident Log
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Report Incident
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Near-Miss Log
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Investigation
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Inc #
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
                        INC-042
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Near Miss
                      </td>
                      <td>
                        LO spill during purifier maintenance — contained
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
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
                        INC-040
                      </td>
                      <td>
                        22 May
                      </td>
                      <td>
                        Equipment Failure
                      </td>
                      <td>
                        A/E #3 emergency shutdown — overspeed
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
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
                  Report Safety Incident
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Incident Date/Time
                    </label>
                    <input type="datetime-local" />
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
                        Unsafe Act
                      </option>
                      <option>
                        Unsafe Condition
                      </option>
                      <option>
                        Equipment Failure
                      </option>
                      <option>
                        Injury
                      </option>
                      <option>
                        Environmental Release
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="Exact location" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Low
                      </option>
                      <option>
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
                  <div className="form-group full">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="What happened, sequence of events..."></textarea>
                  </div>
                  <div className="form-group full">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="What was done immediately to address the situation..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Injuries?
                    </label>
                    <select>
                      <option>
                        No injuries
                      </option>
                      <option>
                        First Aid
                      </option>
                      <option>
                        Medical Treatment
                      </option>
                      <option>
                        Lost Time
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Environmental Impact?
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        Contained on deck
                      </option>
                      <option>
                        Overboard release
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-danger">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Report
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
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
                        Category
                      </th>
                      <th>
                        Action Taken
                      </th>
                      <th>
                        Reported By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NM-089
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Loose floor plate near A/E #1 — tripping hazard
                      </td>
                      <td>
                        Housekeeping
                      </td>
                      <td>
                        Secured immediately
                      </td>
                      <td>
                        Motorman
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NM-088
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        LO spill from purifier overflow — not cleaned promptly
                      </td>
                      <td>
                        Spillage
                      </td>
                      <td>
                        Cleaned, absorbent placed
                      </td>
                      <td>
                        Oiler
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NM-087
                      </td>
                      <td>
                        3 Jun
                      </td>
                      <td>
                        Missing safety guard on grinder
                      </td>
                      <td>
                        Equipment
                      </td>
                      <td>
                        Guard refitted
                      </td>
                      <td>
                        3/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                <h4 style={{ marginBottom: '12px' }}>
                  5-Why Investigation Form
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Incident Reference
                    </label>
                    <select>
                      <option>
                        Select incident...
                      </option>
                      <option>
                        INC-042 — LO spill
                      </option>
                      <option>
                        INC-040 — A/E overspeed
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Investigation Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #1
                    </label>
                    <input type="text" placeholder="Why did the incident occur?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #2
                    </label>
                    <input type="text" placeholder="Why did that happen?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #3
                    </label>
                    <input type="text" placeholder="Why?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #4
                    </label>
                    <input type="text" placeholder="Why?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #5 (Root Cause)
                    </label>
                    <input type="text" placeholder="Root cause identified" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Corrective Action
                    </label>
                    <textarea placeholder="Actions to prevent recurrence..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Investigation
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-psc' ? ' active' : ''}`} id="s-psc">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--bl)' }}></i>
                  PSC Readiness
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Dept Checklist
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Common Deficiencies
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Last PSC Report
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} id="pc-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-shield-halved"></i>
                  Engine department PSC readiness checklist — 2/E responsibility items.
                </div>
                <h4 style={{ marginBottom: '8px' }}>
                  Engine Room Items
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Oil Record Book Part I — up to date, no gaps
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Engine room log book — current entries
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    M/E parameters logged and within limits
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Oily water separator — operational, 15 ppm alarm tested
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Bilge water management — no unauthorized discharges
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Emergency generator — tested, starts within 45 seconds
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Steering gear — tested, emergency changeover functional
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Fire pumps — all operational, tested
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Fuel changeover records (if in ECA)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    BDN records available (3 years)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    MARPOL equipment operational
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Boiler safety valve test — overdue (DEF-089)
                  </span>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} id="pc-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        #
                      </th>
                      <th>
                        Common PSC Finding
                      </th>
                      <th>
                        Area
                      </th>
                      <th>
                        Our Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Oil Record Book entries incomplete
                      </td>
                      <td>
                        Documentation
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        OWS 15 ppm alarm malfunction
                      </td>
                      <td>
                        MARPOL
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Emergency generator fails to start
                      </td>
                      <td>
                        Emergency Equip
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Boiler safety valve overdue test
                      </td>
                      <td>
                        Boiler
                      </td>
                      <td>
                        <span className="status status-danger">
                          Action Req
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Steering gear emergency changeover
                      </td>
                      <td>
                        Steering
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        Fire pump pressure inadequate
                      </td>
                      <td>
                        Fire Safety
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
              <div className={`tp${(portalHandlers.activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} id="pc-2">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Last PSC
                    </h4>
                    <div className="value">
                      Apr 2026
                    </div>
                    <div className="sub">
                      Jebel Ali, UAE
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Result
                    </h4>
                    <div className="value">
                      0 Deficiencies
                    </div>
                    <div className="sub">
                      Clean inspection
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Inspection
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Deficiencies
                      </th>
                      <th>
                        Detentions
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PSC
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PSC
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        Dec 2025
                      </td>
                      <td>
                        1 (observation)
                      </td>
                      <td>
                        0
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
          <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                  Emergency Plan
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  2/E Emergency Role
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Engine Room Fire
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Flooding
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Blackout Recovery
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4">
                  Emergency Contacts
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-user-shield"></i>
                  <strong>
                    2/E Emergency Duties:
                  </strong>
                  Engine Room Fire Party, Emergency Generator, ER Flooding Response
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Emergency
                      </th>
                      <th>
                        2/E Role
                      </th>
                      <th>
                        Primary Action
                      </th>
                      <th>
                        Report To
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Fire in Engine Room
                      </td>
                      <td>
                        ER Fire Party Leader
                      </td>
                      <td>
                        Lead firefighting team, control ventilation, isolate fuel
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Flooding in ER
                      </td>
                      <td>
                        Damage Control — Engine
                      </td>
                      <td>
                        Start emergency bilge pump, identify source, isolate
                      </td>
                      <td>
                        C/E → Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Blackout
                      </td>
                      <td>
                        Power Restoration Lead
                      </td>
                      <td>
                        Start emergency generator, restore main power
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Abandon Ship
                      </td>
                      <td>
                        Engine Room Shutdown
                      </td>
                      <td>
                        Stop M/E, stop all fuel pumps, secure ER
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Man Overboard
                      </td>
                      <td>
                        Standby in ECR
                      </td>
                      <td>
                        Prepare for manoeuvring orders, full speed readiness
                      </td>
                      <td>
                        Bridge via C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                <h4 style={{ marginBottom: '8px' }}>
                  Engine Room Fire — 2/E Actions
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    1. Sound ER fire alarm, report to C/E and bridge
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    2. Muster ER fire party at fire station
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    3. Identify fire location and type
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    4. Stop ER ventilation fans (from outside ER)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    5. Isolate fuel supply to affected area
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    6. Deploy appropriate extinguishing medium
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    7. If uncontrollable: evacuate ER, seal, prepare CO₂ release
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    8. Boundary cooling from outside
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    9. Maintain communication with bridge and C/E
                  </span>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                <h4 style={{ marginBottom: '8px' }}>
                  Engine Room Flooding — 2/E Actions
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    1. Report flooding to C/E and bridge immediately
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    2. Start emergency bilge pump
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    3. Identify source of flooding
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    4. Attempt to isolate / reduce ingress
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    5. Monitor water level — protect critical equipment
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    6. If water reaches M/E level — prepare for controlled shutdown
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    7. Prepare emergency generator
                  </span>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} id="ep-3">
                <h4 style={{ marginBottom: '8px' }}>
                  Blackout Recovery — 2/E Procedure
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    1. Start emergency generator (auto-start should trigger within 45 sec)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    2. Verify emergency lighting and essential services
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    3. Investigate cause of blackout
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    4. Clear fault on tripped generator
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    5. Restart A/E — synchronize and connect to bus
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    6. Gradually restore load — essential equipment first
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    7. Restart M/E LO pump → M/E CW pump → M/E FO pump
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    8. Restart M/E when bridge ready
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    9. Transfer from emergency generator to main power
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    10. Record all actions and times in ER log
                  </span>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Contact
                      </th>
                      <th>
                        Name / Office
                      </th>
                      <th>
                        Phone
                      </th>
                      <th>
                        Available
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Chief Engineer
                      </td>
                      <td>
                        Capt. R. Mendes
                      </td>
                      <td>
                        Ext 201
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bridge
                      </td>
                      <td>
                        Officer on Watch
                      </td>
                      <td>
                        Ext 101
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Superintendent
                      </td>
                      <td>
                        Tech. Supt. Office
                      </td>
                      <td>
                        SAT: +XXX
                      </td>
                      <td>
                        Office hours + emergency
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DPA
                      </td>
                      <td>
                        DPA Office
                      </td>
                      <td>
                        SAT: +XXX
                      </td>
                      <td>
                        24/7 emergency line
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Class Surveyor
                      </td>
                      <td>
                        Lloyd's Register
                      </td>
                      <td>
                        +44 XXX
                      </td>
                      <td>
                        Office hours
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-marpol' ? ' active' : ''}`} id="s-marpol">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                  MARPOL / Environmental
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Oil Record Book
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Garbage Record
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  OWS Status
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  SOPEP Equipment
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-book"></i>
                  Oil Record Book Part I — Machinery Space Operations. 2/E entries for engine department.
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    ORB Part I Entries
                  </strong>
                  <button className="btn btn-primary" data-form-target="mp-orb-form">
                    <i className="fa-solid fa-plus"></i>
                    New Entry
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="mp-orb-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Code
                      </label>
                      <select>
                        <option>
                          (C) Collection of oil residues
                        </option>
                        <option>
                          (D) Disposal of oil residues
                        </option>
                        <option>
                          (E) Discharge overboard through OWS
                        </option>
                        <option>
                          (G) Bunkering operations
                        </option>
                        <option>
                          (H) Condition of OWS
                        </option>
                        <option>
                          (I) Accidental discharge
                        </option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>
                        Item Details
                      </label>
                      <textarea placeholder="Entry per MARPOL format..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Position
                      </label>
                      <input type="text" placeholder="Lat/Long or At Sea/Port" />
                    </div>
                    <div className="form-group">
                      <label>
                        Signed By
                      </label>
                      <input type="text" value="2/E - S. Kumar" readOnly />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save ORB Entry
                    </button>
                    <button className="btn btn-outline" data-form-target="mp-orb-form">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Code
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        (C)
                      </td>
                      <td>
                        Bilge water collected from ER bilge wells — 2.5 m³ to slop tank
                      </td>
                      <td>
                        At Sea
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        (C)
                      </td>
                      <td>
                        Sludge from FO purifier — 0.8 m³ to sludge tank
                      </td>
                      <td>
                        At Sea
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        (G)
                      </td>
                      <td>
                        Received 450 MT VLSFO + 80 MT MDO, Fujairah
                      </td>
                      <td>
                        26°N 056°E
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Garbage Record Book
                  </strong>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New Entry
                  </button>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Est. Amount
                      </th>
                      <th>
                        Method
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        E (Machinery waste, oily rags)
                      </td>
                      <td>
                        0.2 m³
                      </td>
                      <td>
                        Retained onboard
                      </td>
                      <td>
                        At Sea
                      </td>
                      <td>
                        Wiper
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        E (Oil filters, gaskets)
                      </td>
                      <td>
                        0.3 m³
                      </td>
                      <td>
                        Landed ashore
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      OWS Status
                    </h4>
                    <div className="value">
                      Operational
                    </div>
                    <div className="sub">
                      15 ppm alarm tested 8 Jun
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Oil Content Monitor
                    </h4>
                    <div className="value">
                      Working
                    </div>
                    <div className="sub">
                      Calibrated May 2026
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
                        Last Tested
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Next Test
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        OWS Operation Test
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Pass
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 ppm Alarm
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Triggered at 12 ppm
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3-Way Valve
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Auto-close OK
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OCM Calibration
                      </td>
                      <td>
                        15 May
                      </td>
                      <td>
                        Pass
                      </td>
                      <td>
                        15 Aug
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
              <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-ship"></i>
                  SOPEP equipment maintained by 2/E — checked quarterly.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Last Checked
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Oil Absorbent Pads
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        50 pads
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oil Absorbent Booms
                      </td>
                      <td>
                        Deck Store
                      </td>
                      <td>
                        4 x 3m
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Portable Pump
                      </td>
                      <td>
                        ER Upper Platform
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Tested OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oil Dispersant
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        40 L
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good, exp 2028
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sawdust / Sand
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        25 kg
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Dry, available
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SOPEP Manual
                      </td>
                      <td>
                        ECR + Bridge
                      </td>
                      <td>
                        2 copies
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Current Rev
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-bunker' ? ' active' : ''}`} id="s-bunker">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-fill-drip" style={{ color: 'var(--am)' }}></i>
                  Bunker Management
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Bunker Plan
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Bunkering Checklist
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Bunker History
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Fuel Changeover
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} id="bk-0">
                <div className="kpi-grid">
                  <div className="kpi-card amber">
                    <h4>
                      Next Bunkering
                    </h4>
                    <div className="value">
                      Singapore
                    </div>
                    <div className="sub">
                      ETA: 18 Jun 2026
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Planned Qty
                    </h4>
                    <div className="value">
                      600 MT
                    </div>
                    <div className="sub">
                      HFO: 500 + MDO: 100
                    </div>
                  </div>
                  <div className="kpi-card teal">
                    <h4>
                      Current ROB
                    </h4>
                    <div className="value">
                      485.6 MT
                    </div>
                    <div className="sub">
                      HFO + MDO combined
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Port
                      </th>
                      <th>
                        ETA
                      </th>
                      <th>
                        Grade
                      </th>
                      <th>
                        Planned Qty (MT)
                      </th>
                      <th>
                        Supplier
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Singapore
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        VLSFO 0.5%
                      </td>
                      <td>
                        500
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending Confirmation
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Singapore
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        MDO
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending Confirmation
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} id="bk-1">
                <h4 style={{ marginBottom: '8px' }}>
                  Pre-Bunkering Checklist
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Bunker plan approved by C/E
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Tank soundings taken — all tanks
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Receiving tanks identified and valves set
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Scupper plugs in place
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    SOPEP equipment ready at manifold
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Bunker hose condition checked
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Communication established with barge/terminal
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Pumping rate agreed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Emergency stop signal agreed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    No smoking signs displayed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Fire hose laid out at manifold
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Sample bottles ready (MARPOL representative sample)
                  </span>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} id="bk-2">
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
                        Grade
                      </th>
                      <th>
                        Qty (MT)
                      </th>
                      <th>
                        Supplier
                      </th>
                      <th>
                        BDN #
                      </th>
                      <th>
                        Sulphur %
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        VLSFO
                      </td>
                      <td>
                        450
                      </td>
                      <td>
                        Gulf Petrochem
                      </td>
                      <td>
                        BDN-2024-015
                      </td>
                      <td>
                        0.47
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        MDO
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        Gulf Petrochem
                      </td>
                      <td>
                        BDN-2024-014
                      </td>
                      <td>
                        0.08
                      </td>
                    </tr>
                    <tr>
                      <td>
                        18 May
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        VLSFO
                      </td>
                      <td>
                        380
                      </td>
                      <td>
                        Lanka Marine
                      </td>
                      <td>
                        BDN-2024-013
                      </td>
                      <td>
                        0.49
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} id="bk-3">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-exchange-alt"></i>
                  Fuel changeover required when entering/leaving ECA zones (0.1% sulphur limit).
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        To
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Volume in System (m³)
                      </th>
                      <th>
                        Time Taken
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No ECA fuel changeovers recorded recently. Vessel not currently on ECA route.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-noon' ? ' active' : ''}`} id="s-noon">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                  Noon Report (Engine)
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Submit Report
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Report History
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} id="nr-0">
                <h4 style={{ marginBottom: '12px' }}>
                  Engine Noon Report — 11 Jun 2026
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" value="2026-06-11" />
                  </div>
                  <div className="form-group">
                    <label>
                      Time
                    </label>
                    <input type="time" value="12:00" />
                  </div>
                  <div className="form-group">
                    <label>
                      M/E Speed (RPM)
                    </label>
                    <input type="number" value="85" />
                  </div>
                  <div className="form-group">
                    <label>
                      M/E Power (kW)
                    </label>
                    <input type="number" value="8420" />
                  </div>
                  <div className="form-group">
                    <label>
                      M/E Running Hours (24h)
                    </label>
                    <input type="number" value="24" />
                  </div>
                  <div className="form-group">
                    <label>
                      Slip (%)
                    </label>
                    <input type="number" value="3.2" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      HFO Consumption (MT)
                    </label>
                    <input type="number" value="24.5" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      MDO Consumption (MT)
                    </label>
                    <input type="number" value="4.0" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      HFO ROB (MT)
                    </label>
                    <input type="number" value="385.2" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      MDO ROB (MT)
                    </label>
                    <input type="number" value="100.4" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      ME Cyl Oil Cons (L)
                    </label>
                    <input type="number" value="28" />
                  </div>
                  <div className="form-group">
                    <label>
                      ME System Oil ROB (L)
                    </label>
                    <input type="number" value="2800" />
                  </div>
                  <div className="form-group">
                    <label>
                      FW Produced (MT)
                    </label>
                    <input type="number" value="8.5" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      FW Consumed (MT)
                    </label>
                    <input type="number" value="6.5" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      FW ROB (MT)
                    </label>
                    <input type="number" value="80" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      Avg Exhaust Temp (°C)
                    </label>
                    <input type="number" value="358" />
                  </div>
                  <div className="form-group">
                    <label>
                      Scav Air Pressure (bar)
                    </label>
                    <input type="number" value="2.1" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      A/E Running Hours (24h)
                    </label>
                    <input type="number" value="48" placeholder="All A/E combined" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Engineer's Remarks
                    </label>
                    <textarea placeholder="Any notable events, machinery issues, maintenance conducted...">
                      M/E running steady at 85 RPM. Cyl #3 exhaust temp high — investigation in progress. FO pump (Stbd) overhaul ongoing.
                    </textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Noon Report
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} id="nr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        ME RPM
                      </th>
                      <th>
                        HFO (MT)
                      </th>
                      <th>
                        MDO (MT)
                      </th>
                      <th>
                        HFO ROB
                      </th>
                      <th>
                        FW Prod
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        25.1
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        409.7
                      </td>
                      <td>
                        8.2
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
                        9 Jun
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        24.8
                      </td>
                      <td>
                        4.2
                      </td>
                      <td>
                        434.8
                      </td>
                      <td>
                        8.5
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
                        8 Jun
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        23.5
                      </td>
                      <td>
                        4.0
                      </td>
                      <td>
                        459.6
                      </td>
                      <td>
                        0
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
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-officiallog' ? ' active' : ''}`} id="s-officiallog">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-book" style={{ color: 'var(--brand)' }}></i>
                  Official Log Book
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Log Entries
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  New Entry
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} id="ol-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Entry #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Entry
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        OL-428
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Routine
                      </td>
                      <td>
                        M/E running 85 RPM. All machinery normal. A/E #2 under maintenance.
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-427
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        Completed M/E Cyl #2 piston overhaul. Running hours: 12,800. All measurements within limits.
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-426
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        Emergency steering gear drill conducted. Both pumps tested. Hard over time: 28 sec. Satisfactory.
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-425
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Bunkering
                      </td>
                      <td>
                        Received 450 MT VLSFO + 80 MT MDO at Fujairah. BDN numbers: 015 & 014. Samples retained.
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} id="ol-1">
                <h4 style={{ marginBottom: '12px' }}>
                  New Official Log Entry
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
                        Bunkering
                      </option>
                      <option>
                        Safety
                      </option>
                      <option>
                        Emergency
                      </option>
                      <option>
                        Equipment Failure
                      </option>
                      <option>
                        Environmental
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Log Entry
                    </label>
                    <textarea placeholder="Official log book entry..." rows="4"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Entered By
                    </label>
                    <input className="se-readonly se-recorded-by" type="text" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Countersigned By
                    </label>
                    <select>
                      <option>
                        C/E
                      </option>
                      <option>
                        Master
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Entry
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-monthlyreport' ? ' active' : ''}`} id="s-monthlyreport">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chart-bar" style={{ color: 'var(--bl)' }}></i>
                  Monthly Report
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Generate Report
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Report History
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['mr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  KPIs
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} id="mr-0">
                <h4 style={{ marginBottom: '12px' }}>
                  Monthly Engine Department Report
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Report Month
                    </label>
                    <select>
                      <option>
                        June 2026
                      </option>
                      <option>
                        May 2026
                      </option>
                      <option>
                        April 2026
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      &nbsp;
                    </label>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                      <i className="fa-solid fa-file-export"></i>
                      Generate Report
                    </button>
                  </div>
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  Monthly report includes: running hours, fuel/lube consumption, PMS compliance, deficiencies, spare parts usage, and safety statistics.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Section
                      </th>
                      <th>
                        Data Source
                      </th>
                      <th>
                        Auto-populated
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Running Hours Summary
                      </td>
                      <td>
                        Engine Room Log
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fuel Consumption
                      </td>
                      <td>
                        Noon Reports
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lube Oil Consumption
                      </td>
                      <td>
                        LO Consumption Log
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PMS Compliance
                      </td>
                      <td>
                        TechDex PMS
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deficiency Summary
                      </td>
                      <td>
                        Deficiency Register
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Statistics
                      </td>
                      <td>
                        Incident Reports
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Engineer's Commentary
                      </td>
                      <td>
                        Manual entry
                      </td>
                      <td>
                        <span className="status status-grey">
                          Manual
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} id="mr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Month
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        May 2026
                      </td>
                      <td>
                        1 Jun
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
                        April 2026
                      </td>
                      <td>
                        1 May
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
                        March 2026
                      </td>
                      <td>
                        1 Apr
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
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['mr'] ?? 0) === 2 ? ' active' : ''}`} id="mr-2">
                <div className="kpi-grid">
                  <div className="kpi-card teal">
                    <h4>
                      M/E SFOC
                    </h4>
                    <div className="value">
                      168.5
                    </div>
                    <div className="sub">
                      g/kWh (Target: 165)
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      PMS Compliance
                    </h4>
                    <div className="value">
                      94.2%
                    </div>
                    <div className="sub">
                      Target: 95%
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Safety
                    </h4>
                    <div className="value">
                      0 LTI
                    </div>
                    <div className="sub">
                      180 days LTI free
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Deficiencies
                    </h4>
                    <div className="value">
                      4 Open
                    </div>
                    <div className="sub">
                      6 closed this month
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        KPI
                      </th>
                      <th>
                        Target
                      </th>
                      <th>
                        Actual
                      </th>
                      <th>
                        Trend
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PMS Compliance
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        94.2%
                      </td>
                      <td>
                        ↑ Improving
                      </td>
                      <td>
                        <span className="status status-warning">
                          Near Target
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M/E SFOC
                      </td>
                      <td>
                        165 g/kWh
                      </td>
                      <td>
                        168.5 g/kWh
                      </td>
                      <td>
                        → Stable
                      </td>
                      <td>
                        <span className="status status-warning">
                          Above Target
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety (Near Misses)
                      </td>
                      <td>
                        >5/month
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        ↓
                      </td>
                      <td>
                        <span className="status status-warning">
                          Below Target
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Overdue Deficiencies
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        → Stable
                      </td>
                      <td>
                        <span className="status status-danger">
                          Action Required
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--bl)' }}></i>
                  Shore Communication
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Messages
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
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
                        10 Jun
                      </td>
                      <td>
                        Tech. Superintendent
                      </td>
                      <td>
                        RE: Cyl #3 Exhaust Temp — advice
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        Read
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Reply
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Procurement
                      </td>
                      <td>
                        REQ-2843 Purifier seals — shipped
                      </td>
                      <td>
                        Normal
                      </td>
                      <td>
                        Read
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Tech. Superintendent
                      </td>
                      <td>
                        Monthly report feedback — May
                      </td>
                      <td>
                        Normal
                      </td>
                      <td>
                        Read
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
                  Send Message
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      To
                    </label>
                    <select>
                      <option>
                        Technical Superintendent
                      </option>
                      <option>
                        Procurement
                      </option>
                      <option>
                        DPA
                      </option>
                      <option>
                        Crewing Department
                      </option>
                      <option>
                        Class Society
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
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Subject
                    </label>
                    <input type="text" placeholder="Message subject" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Message
                    </label>
                    <textarea placeholder="Type your message..." rows="5"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Attach Reference
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        Work Order
                      </option>
                      <option>
                        Deficiency Report
                      </option>
                      <option>
                        Requisition
                      </option>
                      <option>
                        Incident Report
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      CC
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        C/E
                      </option>
                      <option>
                        Master
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send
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
                  <i className="fa-solid fa-link" style={{ color: 'var(--tl)' }}></i>
                  Superintendent Link
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Pending Items
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Supt. Instructions
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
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
                        Category
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Supt. Response
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Cyl #3 high exhaust temp investigation
                      </td>
                      <td>
                        Technical Query
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Responded
                        </span>
                      </td>
                      <td>
                        Advise check injector timing & compression. Report back.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2847 ME spares approval
                      </td>
                      <td>
                        Procurement
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Monthly report — May 2026
                      </td>
                      <td>
                        Reporting
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Acknowledged
                        </span>
                      </td>
                      <td>
                        Good report. Improve NM reporting.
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
                        10 Jun
                      </td>
                      <td>
                        Submit performance data for Cyl #3 — last 30 days trend
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Respond
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Prepare DD job list — engine dept items first draft
                      </td>
                      <td>
                        Normal
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Update
                        </button>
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
                        Superintendent
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Items Discussed
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Mr. K. Tanaka
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        PMS review, bunker quality, DD planning
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        18 May
                      </td>
                      <td>
                        Mr. K. Tanaka
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        A/E #3 overspeed investigation, spare parts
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
          <div className={`screen${portalHandlers.activeScreen === 's-dpachannel' ? ' active' : ''}`} id="s-dpachannel">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-user-shield" style={{ color: 'var(--rd)' }}></i>
                  DPA Channel
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  DPA Communication
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Confidential Report
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} id="dp-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-user-shield"></i>
                  Direct confidential channel to the Designated Person Ashore (DPA) per ISM Code.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Type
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
                      <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No DPA communications in the last 90 days.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} id="dp-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Confidential Safety Report to DPA
                </h4>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-lock"></i>
                  This report is sent directly to the DPA. It is confidential and will not be shared with vessel management unless you authorize it.
                </div>
                <div className="form-grid">
                  <div className="form-group full">
                    <label>
                      Subject
                    </label>
                    <input type="text" placeholder="Brief subject" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Safety Concern
                      </option>
                      <option>
                        Environmental Concern
                      </option>
                      <option>
                        Manning / Fatigue
                      </option>
                      <option>
                        Equipment Deficiency
                      </option>
                      <option>
                        Harassment / Bullying
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Urgency
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Urgent
                      </option>
                      <option>
                        Critical — Immediate Response Needed
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Report Details
                    </label>
                    <textarea placeholder="Describe your concern in detail..." rows="5"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Anonymous?
                    </label>
                    <select>
                      <option>
                        No — include my identity
                      </option>
                      <option>
                        Yes — submit anonymously
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-danger">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send to DPA
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`screen${portalHandlers.activeScreen === 's-circulars' ? ' active' : ''}`} id="s-circulars">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bullhorn" style={{ color: 'var(--tl)' }}></i>
                  Circulars
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Company Circulars
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Flag State Notices
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Class Circulars
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} id="cr-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Circular #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Read
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        CC-2026-048
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Updated fuel changeover procedure for EU ETS compliance
                      </td>
                      <td>
                        Operations
                      </td>
                      <td>
                        <i className="fa-solid fa-check" style={{ color: 'var(--gn)' }}></i>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CC-2026-045
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Revised PMS compliance targets — Q3 2026
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <i className="fa-solid fa-check" style={{ color: 'var(--gn)' }}></i>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CC-2026-042
                      </td>
                      <td>
                        25 May
                      </td>
                      <td>
                        Engine room fire prevention — enhanced procedures
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <i className="fa-solid fa-check" style={{ color: 'var(--gn)' }}></i>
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
              <div className={`tp${(portalHandlers.activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} id="cr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Notice #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Flag
                      </th>
                      <th>
                        Applicable
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        MSC.1-Circ.1624
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Guidelines on fatigue mitigation
                      </td>
                      <td>
                        IMO
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MGN 680
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        MARPOL Annex VI — EU MRV updates
                      </td>
                      <td>
                        UK MCA
                      </td>
                      <td>
                        Yes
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
              <div className={`tp${(portalHandlers.activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} id="cr-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Circular #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Class
                      </th>
                      <th>
                        Action Required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        LR-TC-2026-05
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Updated requirements for condition monitoring
                      </td>
                      <td>
                        Lloyd's Register
                      </td>
                      <td>
                        Review & implement
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LR-TC-2026-03
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Revised survey requirements for engine components
                      </td>
                      <td>
                        Lloyd's Register
                      </td>
                      <td>
                        Noted for next survey
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <SecondEngineerAiAlertsScreen
            portalHandlers={portalHandlers}
            activeScreen={portalHandlers.activeScreen}
          />
          <PortalMyProfileScreen
            portalHandlers={portalHandlers}
            sessionInfo={sessionInfo}
            prefix="se"
            defaultRank="2nd Engineer"
            defaultNationality="Indian"
            cdc="IND-MEO-44210"
            passport="P7654321"
            seaman="SB-IN-2020-8834"
            imo="9887654"
            flag="Panama"
            certificates={SE_PROFILE_CERTIFICATES}
          />
          <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
            <div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-sliders" style={{ color: 'var(--gy)' }}></i>
                  Settings & Audit Log
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Profile
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Notifications
                </button>
                <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Audit Log
                </button>
              </div>
              <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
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
                    <input type="email" id="se-profile-email" placeholder="your.email@crewdex.com" />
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

export default SecondEngineerPortalMainArea;
