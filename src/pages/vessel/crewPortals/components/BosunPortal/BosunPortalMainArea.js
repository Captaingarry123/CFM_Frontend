import React from 'react';
import { PortalTopbar } from '../PortalSidebar';

const BosunPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="bosun-topbar-user"
      sessionInfo={sessionInfo}
      rankPrefix="Bosun"
    />
    <div className="content" ref={contentRef}>
            <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-chart-line"></i>
                    Dashboard
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        Today's Tasks
                      </h4>
                      <div className="value">
                        6
                      </div>
                      <div className="sub">
                        2 priority, 4 routine
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Crew Available
                      </h4>
                      <div className="value">
                        6/7
                      </div>
                      <div className="sub">
                        1 on medical leave
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        PMS Overdue
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Launch DeckDex PMS
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Active Permits
                      </h4>
                      <div className="value">
                        2
                      </div>
                      <div className="sub">
                        Working aloft, hot work
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Next Port
                      </h4>
                      <div className="value">
                        Shanghai
                      </div>
                      <div className="sub">
                        ETA 21-Jun-2026
                      </div>
                    </div>
                    <div className="kpi-card purple">
                      <h4>
                        Weather
                      </h4>
                      <div className="value">
                        BF 4
                      </div>
                      <div className="sub">
                        NE 15 kt, moderate sea
                      </div>
                    </div>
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
                          Location
                        </th>
                        <th>
                          Crew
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
                          <span className="status status-danger">
                            Urgent
                          </span>
                        </td>
                        <td>
                          Railing corrosion repair S/B sections 12-14
                        </td>
                        <td>
                          Main Deck S/B
                        </td>
                        <td>
                          AB Lee, AB Tanaka
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-danger">
                            Urgent
                          </span>
                        </td>
                        <td>
                          Spring line fwd — inspect chafe at eye splice
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          AB Santos
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-warning">
                            Normal
                          </span>
                        </td>
                        <td>
                          Deck wash — main deck port side
                        </td>
                        <td>
                          Main Deck P/S
                        </td>
                        <td>
                          OS Park, OS Kim
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-warning">
                            Normal
                          </span>
                        </td>
                        <td>
                          Lifeboat No.1 — weekly inspection
                        </td>
                        <td>
                          Boat Deck
                        </td>
                        <td>
                          AB Lee, OS Chen
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-">
                            Routine
                          </span>
                        </td>
                        <td>
                          Chipping & painting — bollard No.3 fwd
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          OS Chen
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-">
                            Routine
                          </span>
                        </td>
                        <td>
                          Toolbox talk — working aloft safety
                        </td>
                        <td>
                          Crew Mess
                        </td>
                        <td>
                          All Deck
                        </td>
                        <td>
                          <span className="status status-good">
                            0800
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Go
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '16px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-cloud-sun"></i>
                      <div>
                        <strong>
                          Weather:
                        </strong>
                        Wind NE 15 kt (BF 4), Sea moderate, Swell 1.5m NE. All deck work permitted. Monitor for BF 5+ before working aloft.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gears"></i>
                    DeckDex PMS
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
                  <div className="pms-launch" style={{ padding: '40px', textAlign: 'center' }}>
                    <i className="fa-solid fa-gears" style={{ fontSize: '56px', color: 'var(--brand)', opacity: '.7', display: 'block', marginBottom: '16px' }}></i>
                    <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>
                      DeckDex PMS — Deck Maintenance System
                    </h3>
                    <p style={{ color: 'var(--text2)', marginBottom: '20px', fontSize: '14px' }}>
                      Planned Maintenance for deck equipment, mooring, rigging, LSA, FFA, stores, and safety drills
                    </p>
                    <button className="btn btn-primary" style={{ fontSize: '14px', padding: '10px 24px' }}>
                      <i className="fa-solid fa-external-link"></i>
                      Launch DeckDex PMS
                    </button>
                  </div>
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
                        14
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
                        31
                      </div>
                      <div className="sub">
                        Deck equipment & safety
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
                          Category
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
                          PMS-DK-0301
                        </td>
                        <td>
                          Deck Maint.
                        </td>
                        <td>
                          Main deck steel renewal survey — S/B sections 12-14
                        </td>
                        <td>
                          As Required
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
                          PMS-DK-0302
                        </td>
                        <td>
                          Mooring
                        </td>
                        <td>
                          Mooring wire No.3 — end-for-end / renew
                        </td>
                        <td>
                          30 months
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
                          PMS-DK-0303
                        </td>
                        <td>
                          LSA
                        </td>
                        <td>
                          Lifeboat No.1 — monthly inspection (SOLAS)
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
                          PMS-DK-0304
                        </td>
                        <td>
                          FFA
                        </td>
                        <td>
                          Fire extinguisher inspection — accommodation deck
                        </td>
                        <td>
                          Monthly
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
                          PMS-DK-0305
                        </td>
                        <td>
                          Rigging
                        </td>
                        <td>
                          Crane wire rope inspection — broken wire count
                        </td>
                        <td>
                          Monthly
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
                          PMS-DK-0306
                        </td>
                        <td>
                          Deck Maint.
                        </td>
                        <td>
                          Forecastle deck — chipping, priming, painting
                        </td>
                        <td>
                          6 Months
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
                          PMS-DK-0307
                        </td>
                        <td>
                          Stores
                        </td>
                        <td>
                          Paint store inventory check & requisition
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
                          PMS-DK-0308
                        </td>
                        <td>
                          LSA
                        </td>
                        <td>
                          Life raft hydrostatic release — visual check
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
                      <tr>
                        <td>
                          PMS-DK-0309
                        </td>
                        <td>
                          FFA
                        </td>
                        <td>
                          Fire hose pressure test — all stations
                        </td>
                        <td>
                          Quarterly
                        </td>
                        <td>
                          28-Jun-2026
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
                          PMS-DK-0310
                        </td>
                        <td>
                          Drills
                        </td>
                        <td>
                          Abandon ship drill — quarterly SOLAS requirement
                        </td>
                        <td>
                          Monthly
                        </td>
                        <td>
                          12-Jul-2026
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
                      Select a job, record findings and actions, attach evidence, and submit to C/O for acknowledgment.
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
                          PMS-DK-0301 — Deck steel renewal S/B 12-14
                        </option>
                        <option>
                          PMS-DK-0302 — Mooring wire No.3 end-for-end
                        </option>
                        <option>
                          PMS-DK-0303 — Lifeboat No.1 monthly insp
                        </option>
                        <option>
                          PMS-DK-0304 — Fire extinguisher insp (accom)
                        </option>
                        <option>
                          PMS-DK-0305 — Crane wire rope inspection
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Completed By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Completion Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Deck Maintenance
                        </option>
                        <option>
                          Mooring Operations
                        </option>
                        <option>
                          Paint & Deck Store
                        </option>
                        <option>
                          Rigging & Wire Rope
                        </option>
                        <option>
                          Life-Saving Appliances
                        </option>
                        <option>
                          Fire Fighting Equipment
                        </option>
                        <option>
                          Safety Drills
                        </option>
                      </select>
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
                      Materials / Parts Used
                    </label>
                    <textarea placeholder="List paint, stores, spare parts, consumables used..."></textarea>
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
                        Upload Photos (Before / After)
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Inspection Reports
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
                        C/O — Chief Officer
                      </option>
                      <option>
                        Master — Capt. Anderson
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
            <div className={`screen${portalHandlers.activeScreen === 's-workplan' ? ' active' : ''}`} id="s-workplan">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list"></i>
                    Daily Work Plan
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-list"></i>
                    <div>
                      <strong>
                        Day Work Hours:
                      </strong>
                      0600-1800. Plan tasks for deck crew considering weather, port proximity, and ongoing PMS jobs.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Time
                        </th>
                        <th>
                          Task
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Crew Assigned
                        </th>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          0600-0700
                        </td>
                        <td>
                          Deck rounds — inspection fwd to aft
                        </td>
                        <td>
                          All Decks
                        </td>
                        <td>
                          Bosun
                        </td>
                        <td>
                          Torch, notebook
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          0700-0800
                        </td>
                        <td>
                          Toolbox talk — working aloft safety
                        </td>
                        <td>
                          Crew Mess
                        </td>
                        <td>
                          All Deck Crew
                        </td>
                        <td>
                          Safety briefing cards
                        </td>
                        <td>
                          <span className="status status-good">
                            Done
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          0800-1000
                        </td>
                        <td>
                          Railing corrosion repair S/B 12-14
                        </td>
                        <td>
                          Main Deck S/B
                        </td>
                        <td>
                          AB Lee, AB Tanaka
                        </td>
                        <td>
                          Grinder, welder, PPE
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          0800-1000
                        </td>
                        <td>
                          Spring line inspection — eye splice
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          AB Santos
                        </td>
                        <td>
                          Mooring line chart
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          0800-1200
                        </td>
                        <td>
                          Deck wash — main deck port side
                        </td>
                        <td>
                          Main Deck P/S
                        </td>
                        <td>
                          OS Park, OS Kim
                        </td>
                        <td>
                          Hose, squeegee
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          1000-1200
                        </td>
                        <td>
                          Lifeboat No.1 weekly inspection
                        </td>
                        <td>
                          Boat Deck
                        </td>
                        <td>
                          AB Lee, OS Chen
                        </td>
                        <td>
                          Checklist, tools
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          1300-1500
                        </td>
                        <td>
                          Chipping & painting — bollard No.3 fwd
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          OS Chen, OS Park
                        </td>
                        <td>
                          Needle gun, primer, paint
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          1500-1700
                        </td>
                        <td>
                          Stores preparation — Shanghai arrival
                        </td>
                        <td>
                          Paint Store
                        </td>
                        <td>
                          AB Santos, OS Kim
                        </td>
                        <td>
                          Requisition forms
                        </td>
                        <td>
                          <span className="status status-info">
                            Planned
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    <i className="fa-solid fa-plus-circle"></i>
                    Add Task
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Task Description
                      </label>
                      <input type="text" placeholder="e.g. Deck painting fwd bollards" />
                    </div>
                    <div className="form-group">
                      <label>
                        Time
                      </label>
                      <select>
                        <option>
                          0600-0800
                        </option>
                        <option>
                          0800-1000
                        </option>
                        <option>
                          1000-1200
                        </option>
                        <option>
                          1300-1500
                        </option>
                        <option>
                          1500-1700
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck P/S
                        </option>
                        <option>
                          Main Deck S/B
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Paint Store
                        </option>
                        <option>
                          Bosun Store
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Crew
                      </label>
                      <select multiple style={{ minHeight: '80px' }}>
                        <option>
                          AB Lee Jun-seo
                        </option>
                        <option>
                          AB Tanaka Yuki
                        </option>
                        <option>
                          AB Santos Marco
                        </option>
                        <option>
                          OS Park Hyun-woo
                        </option>
                        <option>
                          OS Kim Sang-min
                        </option>
                        <option>
                          OS Chen Xiao
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Equipment Needed
                      </label>
                      <input type="text" placeholder="e.g. Needle gun, primer" />
                    </div>
                    <div className="form-group">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Urgent
                        </option>
                        <option>
                          Normal
                        </option>
                        <option>
                          Routine
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Related Permit
                      </label>
                      <select>
                        <option>
                          None
                        </option>
                        <option>
                          PTW-D-2026-018 — Working Aloft
                        </option>
                        <option>
                          PTW-D-2026-019 — Hot Work
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      Add to Plan
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-crewassign' ? ' active' : ''}`} id="s-crewassign">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-users"></i>
                    AB/OS Work Assignment
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-users"></i>
                    <div>
                      <strong>
                        Deck Crew Roster:
                      </strong>
                      Assign daily tasks, track availability, and manage PPE requirements.
                    </div>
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
                          Today's Assignment
                        </th>
                        <th>
                          Status
                        </th>
                        <th>
                          PPE
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Lee, Jun-seo
                          </strong>
                        </td>
                        <td>
                          AB
                        </td>
                        <td>
                          Railing repair S/B 12-14 then Lifeboat insp
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                        <td>
                          Helmet, harness, gloves
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Edit
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Tanaka, Yuki
                          </strong>
                        </td>
                        <td>
                          AB
                        </td>
                        <td>
                          Railing repair S/B 12-14 (welder assist)
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                        <td>
                          Welding mask, gloves, apron
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Edit
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Santos, Marco
                          </strong>
                        </td>
                        <td>
                          AB
                        </td>
                        <td>
                          Spring line inspection then stores prep
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                        <td>
                          Gloves, safety shoes
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Edit
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Park, Hyun-woo
                          </strong>
                        </td>
                        <td>
                          OS
                        </td>
                        <td>
                          Deck wash P/S then chipping bollard No.3
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                        <td>
                          Helmet, goggles, gloves
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Edit
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Kim, Sang-min
                          </strong>
                        </td>
                        <td>
                          OS
                        </td>
                        <td>
                          Deck wash P/S then stores prep
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                        <td>
                          Gloves, safety shoes
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Edit
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Chen, Xiao
                          </strong>
                        </td>
                        <td>
                          OS
                        </td>
                        <td>
                          Lifeboat insp then chipping bollard No.3
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                        <td>
                          Helmet, gloves
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Edit
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Gonzalez, Carlos
                          </strong>
                        </td>
                        <td>
                          AB
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-danger">
                            Medical Leave
                          </span>
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline" disabled>
                            Edit
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    <i className="fa-solid fa-plus-circle"></i>
                    Assign Task
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Crew Member
                      </label>
                      <select>
                        <option>
                          AB Lee Jun-seo
                        </option>
                        <option>
                          AB Tanaka Yuki
                        </option>
                        <option>
                          AB Santos Marco
                        </option>
                        <option>
                          OS Park Hyun-woo
                        </option>
                        <option>
                          OS Kim Sang-min
                        </option>
                        <option>
                          OS Chen Xiao
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Task
                      </label>
                      <input type="text" placeholder="e.g. Chipping forecastle deck" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck P/S
                        </option>
                        <option>
                          Main Deck S/B
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Paint Store
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Time
                      </label>
                      <select>
                        <option>
                          0600-0800
                        </option>
                        <option>
                          0800-1000
                        </option>
                        <option>
                          1000-1200
                        </option>
                        <option>
                          1300-1500
                        </option>
                        <option>
                          1500-1700
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        PPE Required
                      </label>
                      <select multiple style={{ minHeight: '60px' }}>
                        <option>
                          Safety Helmet
                        </option>
                        <option>
                          Safety Goggles
                        </option>
                        <option>
                          Work Gloves
                        </option>
                        <option>
                          Safety Harness
                        </option>
                        <option>
                          Welding Mask
                        </option>
                        <option>
                          Ear Protection
                        </option>
                        <option>
                          Respirator
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Buddy / Partner
                      </label>
                      <select>
                        <option>
                          None (solo)
                        </option>
                        <option>
                          AB Lee Jun-seo
                        </option>
                        <option>
                          AB Tanaka Yuki
                        </option>
                        <option>
                          AB Santos Marco
                        </option>
                        <option>
                          OS Park Hyun-woo
                        </option>
                        <option>
                          OS Kim Sang-min
                        </option>
                        <option>
                          OS Chen Xiao
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-user-plus"></i>
                      Assign Task
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-toolbox' ? ' active' : ''}`} id="s-toolbox">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-comments"></i>
                    Toolbox Talks
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['tt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('tt', 0)}>
                    Recent Talks
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['tt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('tt', 1)}>
                    New Talk
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['tt'] ?? 0) === 0 ? ' active' : ''}`} id="tt-0">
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
                          Duration
                        </th>
                        <th>
                          Attendees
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
                          19-Jun-2026
                        </td>
                        <td>
                          Working Aloft — Harness & Lifeline
                        </td>
                        <td>
                          15 min
                        </td>
                        <td>
                          7/7
                        </td>
                        <td>
                          <span className="status status-good">
                            Completed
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
                          18-Jun-2026
                        </td>
                        <td>
                          Mooring Safety — Snap-Back Zones
                        </td>
                        <td>
                          20 min
                        </td>
                        <td>
                          6/7
                        </td>
                        <td>
                          <span className="status status-good">
                            Completed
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
                          17-Jun-2026
                        </td>
                        <td>
                          Heat Stress Prevention
                        </td>
                        <td>
                          10 min
                        </td>
                        <td>
                          7/7
                        </td>
                        <td>
                          <span className="status status-good">
                            Completed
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
                          16-Jun-2026
                        </td>
                        <td>
                          Enclosed Space Entry — Awareness
                        </td>
                        <td>
                          15 min
                        </td>
                        <td>
                          6/7
                        </td>
                        <td>
                          <span className="status status-good">
                            Completed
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
                <div className={`tp${(portalHandlers.activeTabs['tt'] ?? 0) === 1 ? ' active' : ''}`} id="tt-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-20" />
                    </div>
                    <div className="form-group">
                      <label>
                        Topic
                      </label>
                      <select>
                        <option>
                          Working Aloft — Harness & Lifeline
                        </option>
                        <option>
                          Mooring Safety — Snap-Back Zones
                        </option>
                        <option>
                          Enclosed Space Entry
                        </option>
                        <option>
                          Heat Stress Prevention
                        </option>
                        <option>
                          Manual Handling
                        </option>
                        <option>
                          Chemical Safety — MSDS
                        </option>
                        <option>
                          Slips, Trips & Falls
                        </option>
                        <option>
                          PPE — Correct Use
                        </option>
                        <option>
                          Fire Prevention on Deck
                        </option>
                        <option>
                          Other (specify below)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Duration (minutes)
                      </label>
                      <input type="number" value="15" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Crew Mess
                        </option>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck
                        </option>
                        <option>
                          Boat Deck
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Key Points Discussed
                    </label>
                    <textarea placeholder="Summarize the main safety points covered..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px' }}>
                    Attendance
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Bosun Kim, Dong-hyun
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    AB Lee, Jun-seo
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    AB Tanaka, Yuki
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    AB Santos, Marco
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    OS Park, Hyun-woo
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    OS Kim, Sang-min
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    OS Chen, Xiao
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    AB Gonzalez, Carlos (Medical Leave)
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Talk Record
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-weather' ? ' active' : ''}`} id="s-weather">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cloud-sun"></i>
                    Weather & Sea State
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card blue">
                      <h4>
                        Wind
                      </h4>
                      <div className="value">
                        NE 15 kt
                      </div>
                      <div className="sub">
                        Beaufort Force 4
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Sea State
                      </h4>
                      <div className="value">
                        Moderate
                      </div>
                      <div className="sub">
                        Wave height 1.5m
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Swell
                      </h4>
                      <div className="value">
                        1.5m NE
                      </div>
                      <div className="sub">
                        Period 8 sec
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Visibility
                      </h4>
                      <div className="value">
                        Good
                      </div>
                      <div className="sub">
                        > 10 nm
                      </div>
                    </div>
                  </div>
                  <div className="alert-box alert-success">
                    <i className="fa-solid fa-check-circle"></i>
                    <div>
                      <strong>
                        All Deck Work Permitted:
                      </strong>
                      Current conditions BF 4 — all routine and planned maintenance may proceed. Monitor for changes.
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    Work Restrictions by Beaufort Scale
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          BF Scale
                        </th>
                        <th>
                          Wind
                        </th>
                        <th>
                          Sea State
                        </th>
                        <th>
                          Deck Work
                        </th>
                        <th>
                          Working Aloft
                        </th>
                        <th>
                          Staging / OBS
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <span className="status status-good">
                            BF 0-3
                          </span>
                        </td>
                        <td>
                          0-10 kt
                        </td>
                        <td>
                          Calm / Slight
                        </td>
                        <td>
                          <span className="status status-good">
                            All Permitted
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Permitted
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Permitted
                          </span>
                        </td>
                      </tr>
                      <tr style={{ background: '#FFF8E1' }}>
                        <td>
                          <span className="status status-warning">
                            BF 4
                          </span>
                        </td>
                        <td>
                          11-16 kt
                        </td>
                        <td>
                          Moderate
                        </td>
                        <td>
                          <span className="status status-good">
                            All Permitted
                          </span>
                        </td>
                        <td>
                          <span className="status status-warning">
                            With Caution
                          </span>
                        </td>
                        <td>
                          <span className="status status-warning">
                            C/O Approval
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-warning">
                            BF 5
                          </span>
                        </td>
                        <td>
                          17-21 kt
                        </td>
                        <td>
                          Rough
                        </td>
                        <td>
                          <span className="status status-warning">
                            Essential Only
                          </span>
                        </td>
                        <td>
                          <span className="status status-danger">
                            Suspended
                          </span>
                        </td>
                        <td>
                          <span className="status status-danger">
                            Suspended
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="status status-danger">
                            BF 6+
                          </span>
                        </td>
                        <td>
                          22+ kt
                        </td>
                        <td>
                          Very Rough
                        </td>
                        <td>
                          <span className="status status-danger">
                            Suspended
                          </span>
                        </td>
                        <td>
                          <span className="status status-danger">
                            Suspended
                          </span>
                        </td>
                        <td>
                          <span className="status status-danger">
                            Suspended
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    48-Hour Forecast
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date/Time
                        </th>
                        <th>
                          Wind
                        </th>
                        <th>
                          Sea
                        </th>
                        <th>
                          Swell
                        </th>
                        <th>
                          Visibility
                        </th>
                        <th>
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun PM
                        </td>
                        <td>
                          NE 15 kt (BF 4)
                        </td>
                        <td>
                          Moderate
                        </td>
                        <td>
                          1.5m NE
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          Conditions stable
                        </td>
                      </tr>
                      <tr>
                        <td>
                          20-Jun AM
                        </td>
                        <td>
                          NE 12 kt (BF 4)
                        </td>
                        <td>
                          Slight-Moderate
                        </td>
                        <td>
                          1.0m NE
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          Easing slightly
                        </td>
                      </tr>
                      <tr>
                        <td>
                          20-Jun PM
                        </td>
                        <td>
                          E 10 kt (BF 3)
                        </td>
                        <td>
                          Slight
                        </td>
                        <td>
                          0.8m E
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          Favorable for deck work
                        </td>
                      </tr>
                      <tr>
                        <td>
                          21-Jun AM
                        </td>
                        <td>
                          E 8 kt (BF 3)
                        </td>
                        <td>
                          Slight
                        </td>
                        <td>
                          0.5m E
                        </td>
                        <td>
                          Moderate — Fog
                        </td>
                        <td>
                          Shanghai approach — fog possible
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-permits' ? ' active' : ''}`} id="s-permits">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-file-shield"></i>
                    Permit to Work
                  </h3>
                  <div className="ca"></div>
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
                          PTW-D-2026-018
                        </td>
                        <td>
                          Working Aloft
                        </td>
                        <td>
                          Lifeboat davit greasing — Boat Deck
                        </td>
                        <td>
                          Boat Deck
                        </td>
                        <td>
                          19-Jun 1700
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
                        <td>
                          PTW-D-2026-019
                        </td>
                        <td>
                          Hot Work
                        </td>
                        <td>
                          Railing welding repair — S/B sections 12-14
                        </td>
                        <td>
                          Main Deck S/B
                        </td>
                        <td>
                          19-Jun 1700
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
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        RBAC:
                      </strong>
                      Bosun can REQUEST permits. C/O must APPROVE before work begins.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Permit Type
                      </label>
                      <select>
                        <option>
                          Working Aloft
                        </option>
                        <option>
                          Hot Work
                        </option>
                        <option>
                          Enclosed Space Entry
                        </option>
                        <option>
                          Working Over Side
                        </option>
                        <option>
                          Electrical Isolation
                        </option>
                        <option>
                          Cold Work
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Requested By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Work Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck P/S
                        </option>
                        <option>
                          Main Deck S/B
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Engine Room
                        </option>
                        <option>
                          Cargo Hold
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Valid From
                      </label>
                      <input type="datetime-local" value="2026-06-20T08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Valid Until
                      </label>
                      <input type="datetime-local" value="2026-06-20T17:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Crew Involved
                      </label>
                      <select multiple style={{ minHeight: '60px' }}>
                        <option>
                          AB Lee Jun-seo
                        </option>
                        <option>
                          AB Tanaka Yuki
                        </option>
                        <option>
                          AB Santos Marco
                        </option>
                        <option>
                          OS Park Hyun-woo
                        </option>
                        <option>
                          OS Kim Sang-min
                        </option>
                        <option>
                          OS Chen Xiao
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Description
                    </label>
                    <textarea placeholder="Describe the work to be carried out, equipment needed, hazards identified..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Safety Precautions
                    </label>
                    <textarea placeholder="PPE required, isolation procedures, emergency arrangements..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (Approval Required)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit PTW Request
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Job:
                      </strong>
                      Complete all checklist items, attach evidence, and submit to C/O for acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Permit to Close
                      </label>
                      <select>
                        <option>
                          PTW-D-2026-018 — Working Aloft (Boat Deck)
                        </option>
                        <option>
                          PTW-D-2026-019 — Hot Work (S/B 12-14)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Closure Date/Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T17:00" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px' }}>
                    Job Closure Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    All work completed as described in permit
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Work area cleaned and secured
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    All equipment/tools returned and accounted for
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Safety barriers / signs removed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Fire watch maintained for required period (hot work)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    All crew accounted for and clear of work area
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    No outstanding hazards or abnormal conditions
                  </div>
                  <div className="form-group">
                    <label>
                      Work Completion Summary
                    </label>
                    <textarea placeholder="Describe what was completed, any issues encountered, follow-up needed..." style={{ minHeight: '80px' }}></textarea>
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
                        Documents
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Documents
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (Acknowledgment)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check-circle"></i>
                      Submit Job Closure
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
                          Closed
                        </th>
                        <th>
                          Acknowledged By
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PTW-D-2026-017
                        </td>
                        <td>
                          Working Aloft
                        </td>
                        <td>
                          Accommodation ladder painting
                        </td>
                        <td>
                          18-Jun 1630
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PTW-D-2026-016
                        </td>
                        <td>
                          Cold Work
                        </td>
                        <td>
                          Anchor chain locker inspection
                        </td>
                        <td>
                          17-Jun 1500
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PTW-D-2026-015
                        </td>
                        <td>
                          Hot Work
                        </td>
                        <td>
                          Pipe clamp welding — forecastle drain
                        </td>
                        <td>
                          16-Jun 1700
                        </td>
                        <td>
                          C/O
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
                    <i className="fa-solid fa-clipboard-check"></i>
                    Risk Assessment
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ra', 0)}>
                    Active
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ra', 1)}>
                    New Assessment
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ra', 2)}>
                    Close Assessment
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          RA No.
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
                          RA-D-2026-031
                        </td>
                        <td>
                          Working aloft — lifeboat davit greasing
                        </td>
                        <td>
                          <span className="status status-danger">
                            High
                          </span>
                        </td>
                        <td>
                          19-Jun-2026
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
                        <td>
                          RA-D-2026-032
                        </td>
                        <td>
                          Hot work — railing welding repair
                        </td>
                        <td>
                          <span className="status status-danger">
                            High
                          </span>
                        </td>
                        <td>
                          19-Jun-2026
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
                        <td>
                          RA-D-2026-030
                        </td>
                        <td>
                          Mooring operation — Shanghai arrival
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
                            Preparing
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
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        RBAC:
                      </strong>
                      Bosun can prepare risk assessments. C/O reviews and approves before work begins.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Activity
                      </label>
                      <input type="text" placeholder="e.g. Working aloft on mast" />
                    </div>
                    <div className="form-group">
                      <label>
                        Prepared By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck P/S
                        </option>
                        <option>
                          Main Deck S/B
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Mast / Funnel
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-20" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Hazards Identified
                    </label>
                    <textarea placeholder="List all hazards: fall from height, moving parts, weather, etc." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Risk Level
                    </label>
                    <select>
                      <option>
                        Low — Routine task, minimal risk
                      </option>
                      <option>
                        Medium — Some hazards, controls available
                      </option>
                      <option>
                        High — Significant hazards, strict controls required
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Control Measures
                    </label>
                    <textarea placeholder="PPE, buddy system, isolation, barriers, permits..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Residual Risk
                    </label>
                    <select>
                      <option>
                        Low — Acceptable with controls
                      </option>
                      <option>
                        Medium — Proceed with caution
                      </option>
                      <option>
                        High — Additional measures needed
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (Review & Approve)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Risk Assessment
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Assessment:
                      </strong>
                      Verify all controls were effective and submit closure to C/O.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Assessment
                      </label>
                      <select>
                        <option>
                          RA-D-2026-031 — Working aloft davit greasing
                        </option>
                        <option>
                          RA-D-2026-032 — Hot work railing repair
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Closure Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px' }}>
                    Closure Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    All identified hazards were controlled
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    No incidents or near-misses during work
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    All control measures were effective
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Work area restored to safe condition
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Lessons learned documented
                  </div>
                  <div className="form-group">
                    <label>
                      Effectiveness Summary
                    </label>
                    <textarea placeholder="Were controls effective? Any lessons learned?" style={{ minHeight: '80px' }}></textarea>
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
                        Documents
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Documents
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (Acknowledgment)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check-circle"></i>
                      Submit Closure
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bed"></i>
                    Hours of Rest
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Today
                      </h4>
                      <div className="value">
                        10h
                      </div>
                      <div className="sub">
                        Day work 0600-1800, 2h OT
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        24h Rest
                      </h4>
                      <div className="value">
                        14h
                      </div>
                      <div className="sub">
                        Min 10h required
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        7-Day Avg
                      </h4>
                      <div className="value">
                        76h
                      </div>
                      <div className="sub">
                        Min 77h required
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Compliance
                      </h4>
                      <div className="value">
                        OK
                      </div>
                      <div className="sub">
                        MLC 2006 compliant
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                    This Week — Bosun Kim, Dong-hyun
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Work Period
                        </th>
                        <th>
                          Rest Period
                        </th>
                        <th>
                          Total Work
                        </th>
                        <th>
                          Total Rest
                        </th>
                        <th>
                          Compliant
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Mon 16-Jun
                        </td>
                        <td>
                          0600-1800
                        </td>
                        <td>
                          1800-0600
                        </td>
                        <td>
                          12h
                        </td>
                        <td>
                          12h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Tue 17-Jun
                        </td>
                        <td>
                          0600-1800
                        </td>
                        <td>
                          1800-0600
                        </td>
                        <td>
                          12h
                        </td>
                        <td>
                          12h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Wed 18-Jun
                        </td>
                        <td>
                          0600-1800, 2000-2200
                        </td>
                        <td>
                          1800-2000, 2200-0600
                        </td>
                        <td>
                          14h
                        </td>
                        <td>
                          10h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Thu 19-Jun
                        </td>
                        <td>
                          0600-1800
                        </td>
                        <td>
                          1800-0600
                        </td>
                        <td>
                          12h
                        </td>
                        <td>
                          12h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    <i className="fa-solid fa-plus-circle"></i>
                    Record Hours
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Work Start
                      </label>
                      <input type="time" value="06:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Work End
                      </label>
                      <input type="time" value="18:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Overtime
                      </label>
                      <select>
                        <option>
                          None
                        </option>
                        <option>
                          1 hour
                        </option>
                        <option>
                          2 hours
                        </option>
                        <option>
                          3 hours
                        </option>
                        <option>
                          4 hours
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Overtime Reason
                    </label>
                    <textarea placeholder="Reason for overtime if applicable..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Hours
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-deficiency' ? ' active' : ''}`} id="s-deficiency">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    Deficiency Log
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                    Open
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                    Report New
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                    Close Deficiency
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('df', 3)}>
                    Closed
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
                          Area
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Severity
                        </th>
                        <th>
                          Reported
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
                          DEF-D-041
                        </td>
                        <td>
                          Main Deck S/B
                        </td>
                        <td>
                          Heavy railing corrosion sections 12-14 — structural concern
                        </td>
                        <td>
                          <span className="status status-danger">
                            Critical
                          </span>
                        </td>
                        <td>
                          15-Jun-2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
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
                          DEF-D-042
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          Spring line fwd — chafe wear at eye splice
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          17-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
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
                          DEF-D-043
                        </td>
                        <td>
                          Boat Deck
                        </td>
                        <td>
                          Lifeboat No.1 davit grease nipple — blocked
                        </td>
                        <td>
                          <span className="status status-info">
                            Low
                          </span>
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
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
                          DEF-D-044
                        </td>
                        <td>
                          Fire Station 2
                        </td>
                        <td>
                          Hydrant valve — stiff to operate, needs greasing
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          <span className="status status-info">
                            Open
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
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <div>
                      <strong>
                        Report Deficiency:
                      </strong>
                      Document any equipment defect, damage, or non-compliance. Submit to C/O for review.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Area / Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck P/S
                        </option>
                        <option>
                          Main Deck S/B
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Accommodation
                        </option>
                        <option>
                          Fire Station 1
                        </option>
                        <option>
                          Fire Station 2
                        </option>
                        <option>
                          Paint Store
                        </option>
                        <option>
                          Bosun Store
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Date Found
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Severity
                      </label>
                      <select>
                        <option>
                          Low — Cosmetic / minor
                        </option>
                        <option>
                          Medium — Functional impact
                        </option>
                        <option>
                          Critical — Safety concern
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe the deficiency in detail — what, where, extent of damage..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="Any temporary repair or safety measures applied..."></textarea>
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
                        Submit To
                      </label>
                      <select>
                        <option>
                          C/O — Chief Officer
                        </option>
                      </select>
                    </div>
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
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Deficiency:
                      </strong>
                      Verify repair complete, attach evidence, submit to C/O.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Deficiency
                      </label>
                      <select>
                        <option>
                          DEF-D-041 — Railing corrosion S/B 12-14
                        </option>
                        <option>
                          DEF-D-042 — Spring line chafe fwd
                        </option>
                        <option>
                          DEF-D-043 — Lifeboat davit grease nipple
                        </option>
                        <option>
                          DEF-D-044 — Hydrant valve stiff
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Closure Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px' }}>
                    Closure Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Deficiency has been fully rectified
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Repair quality verified by Bosun
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Equipment tested and functional
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Area cleaned and restored
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Photo evidence of completed repair attached
                  </div>
                  <div className="form-group">
                    <label>
                      Repair Summary
                    </label>
                    <textarea placeholder="Describe the repair work done, materials used, current condition..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Before Photo
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload Before
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        After Photo
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Upload After
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (Acknowledgment)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check-circle"></i>
                      Submit Closure
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} id="df-3">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Def. No.
                        </th>
                        <th>
                          Area
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Closed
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
                          DEF-D-040
                        </td>
                        <td>
                          Poop Deck
                        </td>
                        <td>
                          Fairlead roller — seized, greased and freed
                        </td>
                        <td>
                          14-Jun-2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DEF-D-039
                        </td>
                        <td>
                          Paint Store
                        </td>
                        <td>
                          Ventilation fan — noisy bearing, replaced
                        </td>
                        <td>
                          12-Jun-2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DEF-D-038
                        </td>
                        <td>
                          Main Deck P/S
                        </td>
                        <td>
                          Scupper blocked — cleared debris
                        </td>
                        <td>
                          10-Jun-2026
                        </td>
                        <td>
                          C/O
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
            <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-burst"></i>
                    Incident Reporting
                  </h3>
                  <div className="ca"></div>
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
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Inc. No.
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
                          INC-D-008
                        </td>
                        <td>
                          16-Jun-2026
                        </td>
                        <td>
                          Near Miss
                        </td>
                        <td>
                          Unsecured paint drum rolled during swell — no injury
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
                          INC-D-007
                        </td>
                        <td>
                          10-Jun-2026
                        </td>
                        <td>
                          Minor Injury
                        </td>
                        <td>
                          OS minor hand abrasion during chipping — first aid applied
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
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-burst"></i>
                    <div>
                      <strong>
                        Report any incident, near miss, or unsafe condition immediately.
                      </strong>
                      All reports are confidential and reviewed by C/O and Master.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Incident Type
                      </label>
                      <select>
                        <option>
                          Near Miss
                        </option>
                        <option>
                          Minor Injury
                        </option>
                        <option>
                          Major Injury
                        </option>
                        <option>
                          Property Damage
                        </option>
                        <option>
                          Environmental
                        </option>
                        <option>
                          Unsafe Condition
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Date / Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T10:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck P/S
                        </option>
                        <option>
                          Main Deck S/B
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Accommodation
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe what happened, who was involved, what conditions existed..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="First aid applied, area secured, work stopped..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Low — No injury, minor concern
                      </option>
                      <option>
                        Medium — Near miss, potential for injury
                      </option>
                      <option>
                        High — Injury occurred or significant risk
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Persons Involved
                    </label>
                    <input type="text" placeholder="Names of crew involved or witnesses" />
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
                        Submit To
                      </label>
                      <select>
                        <option>
                          C/O — Chief Officer
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Incident Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Close Incident:
                      </strong>
                      Document root cause, corrective actions, and submit for C/O acknowledgment.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Incident
                      </label>
                      <select>
                        <option>
                          INC-D-008 — Paint drum rolled (Near Miss)
                        </option>
                        <option>
                          INC-D-007 — OS hand abrasion
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Closed By
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Closure Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px' }}>
                    Closure Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Root cause identified
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Corrective action implemented
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Preventive measures in place
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Crew briefed on lessons learned
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Evidence attached
                  </div>
                  <div className="form-group">
                    <label>
                      Root Cause Analysis
                    </label>
                    <textarea placeholder="What was the underlying cause?" style={{ minHeight: '60px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Corrective Actions
                    </label>
                    <textarea placeholder="What was done to fix the immediate issue?"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Preventive Actions
                    </label>
                    <textarea placeholder="What will prevent recurrence?"></textarea>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Documents
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit To
                      </label>
                      <select>
                        <option>
                          C/O — Chief Officer (Acknowledgment)
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check-circle"></i>
                      Submit Incident Closure
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-certs' ? ' active' : ''}`} id="s-certs">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-certificate"></i>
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
                      Keep STCW and flag-state certificates current. Submit renewals to Master for verification.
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
                          Authority
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Able Seaman Certificate
                        </td>
                        <td>
                          KOR-AB-2018-5542
                        </td>
                        <td>
                          20-Mar-2018
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          KMA, Korea
                        </td>
                        <td>
                          <span className="status status-good">
                            No Expiry
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          STCW Basic Safety Training
                        </td>
                        <td>
                          BST-2022-8810
                        </td>
                        <td>
                          15-Jan-2022
                        </td>
                        <td>
                          15-Jan-2027
                        </td>
                        <td>
                          KMA, Korea
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Proficiency in Survival Craft
                        </td>
                        <td>
                          PSC-2022-3301
                        </td>
                        <td>
                          20-Feb-2022
                        </td>
                        <td>
                          20-Feb-2027
                        </td>
                        <td>
                          KMA, Korea
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Advanced Fire Fighting
                        </td>
                        <td>
                          AFF-2022-4410
                        </td>
                        <td>
                          10-Mar-2022
                        </td>
                        <td>
                          10-Mar-2027
                        </td>
                        <td>
                          KMA, Korea
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Medical First Aid
                        </td>
                        <td>
                          MFA-2022-5520
                        </td>
                        <td>
                          25-Mar-2022
                        </td>
                        <td>
                          25-Mar-2027
                        </td>
                        <td>
                          KMA, Korea
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Security Awareness (ISPS)
                        </td>
                        <td>
                          ISPS-2022-6630
                        </td>
                        <td>
                          05-Apr-2022
                        </td>
                        <td>
                          05-Apr-2027
                        </td>
                        <td>
                          KMA, Korea
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Panama Endorsement
                        </td>
                        <td>
                          PAN-R-2024-7701
                        </td>
                        <td>
                          01-May-2024
                        </td>
                        <td>
                          01-May-2029
                        </td>
                        <td>
                          Panama Maritime Auth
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
            <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell"></i>
                    Emergency Procedures
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-bell"></i>
                    <div>
                      <strong>
                        EMERGENCY PROCEDURES — Bosun
                      </strong>
                      <br />
                      Senior deck rating. Lead the forward muster and mooring party in emergencies.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Fire — Deck
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-fire" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Fire team, hose deployment, boundary cooling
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
                        Lifeboat No.1 — davit operation, head count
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
                        Rescue boat crew, MOB equipment, recovery
                      </div>
                    </div>
                  </div>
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
                          Fire — Deck
                        </td>
                        <td>
                          Fire Station 1
                        </td>
                        <td>
                          Lead hose team No.1, fire boundary fwd
                        </td>
                        <td>
                          Fire hose, BA set, axe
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
                          Assist C/O, search & rescue if needed
                        </td>
                        <td>
                          BA set, fire suit
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Abandon Ship
                        </td>
                        <td>
                          Lifeboat No.1
                        </td>
                        <td>
                          Davit operation, head count, embark crew fwd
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
                          Rescue Boat
                        </td>
                        <td>
                          Rescue boat coxswain / crew, recovery
                        </td>
                        <td>
                          Rescue boat, lifeline, first aid
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Flooding
                        </td>
                        <td>
                          Forward Spaces
                        </td>
                        <td>
                          Sound fore peak, assess damage, plug leaks
                        </td>
                        <td>
                          Damage control kit, portable pump
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Grounding
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          Sound tanks, check anchors, report to bridge
                        </td>
                        <td>
                          Sounding tape, communication
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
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
                      </tr>
                      <tr>
                        <td>
                          C/O — Chief Officer
                        </td>
                        <td>
                          Phone 301 / Cabin 2-01
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Master — Capt. Anderson
                        </td>
                        <td>
                          Phone 100 / Cabin 1-01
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
                    <i className="fa-solid fa-robot"></i>
                    AI Alerts
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-robot"></i>
                    <div>
                      <strong>
                        DeckDex AI:
                      </strong>
                      Monitoring deck equipment, maintenance schedules, and safety compliance.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Critical
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        Immediate action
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
                        Monitor
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Info
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Awareness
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
                          Area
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
                          19-Jun 07:00
                        </td>
                        <td>
                          <span className="status status-danger">
                            Critical
                          </span>
                        </td>
                        <td>
                          Railings S/B
                        </td>
                        <td>
                          Heavy corrosion sections 12-14. Structural integrity risk. Schedule welding repair before next port inspection.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 16:00
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          Paint Store
                        </td>
                        <td>
                          Anti-corrosive primer below minimum (15L vs 20L min). Request replenishment at Shanghai.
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
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          Mooring
                        </td>
                        <td>
                          Spring line fwd — chafe at eye splice reported. Inspect before arrival Shanghai.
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
                          LSA
                        </td>
                        <td>
                          Lifeboat weekly inspection due today (19-Jun). Schedule crew for 10:00.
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
                          Drills
                        </td>
                        <td>
                          Next fire drill due by 12-Jul. Consider scheduling before Shanghai port call.
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            Acknowledge
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          16-Jun 12:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          Weather
                        </td>
                        <td>
                          Shanghai arrival 21-Jun: fog possible AM. Prepare extra lookout and sound signals.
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
                    <i className="fa-solid fa-cog"></i>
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
                      <input type="text" value="Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Rank
                      </label>
                      <input type="text" value="Bosun (Boatswain)" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Employee ID
                      </label>
                      <input type="text" value="EMP-KOR-2018-0234" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Nationality
                      </label>
                      <input type="text" value="Korean" readOnly />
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
                    Duty
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Work Hours
                      </label>
                      <input type="text" value="Day Work (0600-1800)" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Responsibility
                      </label>
                      <input type="text" value="Deck Crew Supervision, DeckDex PMS" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Reports To
                      </label>
                      <input type="text" value="C/O — Chief Officer" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Supervises
                      </label>
                      <input type="text" value="3 ABs, 3 OSs" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Notifications
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    DeckDex PMS job reminders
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
                    Weather warnings
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Certificate expiry (90 days)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Drill reminders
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
                Your submission has been saved and forwarded to the responsible officer.
              </p>
              <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
                <button className="btn btn-outline">
                  Close
                </button>
              </div>
            </div>
          </div>
          <div className={`modal${portalHandlers.activeModal === 'm-viewjob' ? ' active' : ''}`} id="m-viewjob">
            <div className="modal-overlay"></div>
            <div className="modal-content">
              <h3>
                <i className="fa-solid fa-gears" style={{ color: 'var(--brand)', fontSize: '24px' }}></i>
                PMS Job Details
              </h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>
                    Job ID
                  </label>
                  <input type="text" value="PMS-DK-0301" readOnly />
                </div>
                <div className="form-group">
                  <label>
                    Category
                  </label>
                  <input type="text" value="Deck Maintenance" readOnly />
                </div>
                <div className="form-group">
                  <label>
                    Status
                  </label>
                  <input type="text" value="Overdue" readOnly />
                </div>
                <div className="form-group">
                  <label>
                    Due Date
                  </label>
                  <input type="text" value="17-Jun-2026" readOnly />
                </div>
              </div>
              <div className="form-group">
                <label>
                  Task Description
                </label>
                <textarea readOnly>
                  Main deck steel renewal survey — S/B sections 12-14. Heavy corrosion identified during routine inspection. Structural integrity assessment required before next port state control inspection. Coordinate with shore welding team if needed at Shanghai.
                </textarea>
              </div>
              <div className="form-group">
                <label>
                  Interval
                </label>
                <input type="text" value="As Required" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Last Completed
                </label>
                <input type="text" value="12-Mar-2026" readOnly />
              </div>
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
                    PTW No.
                  </label>
                  <input type="text" value="PTW-D-2026-018" readOnly />
                </div>
                <div className="form-group">
                  <label>
                    Type
                  </label>
                  <input type="text" value="Working Aloft" readOnly />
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
                  <input type="text" value="C/O" readOnly />
                </div>
              </div>
              <div className="form-group">
                <label>
                  Work Description
                </label>
                <textarea readOnly>
                  Lifeboat davit greasing — Boat Deck. Safety harness and lifeline required. Buddy system mandatory. Work to be suspended if wind exceeds BF 5.
                </textarea>
              </div>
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
        </div>
);

export default BosunPortalMainArea;
