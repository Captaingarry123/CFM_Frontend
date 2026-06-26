import React from 'react';
import { PortalTopbar } from '../PortalSidebar';

const OilerWiperPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="oiler-topbar-user"
      sessionInfo={sessionInfo}
      rankPrefix="Oiler"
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
                    <div className="kpi-card blue">
                      <h4>
                        Tasks Today
                      </h4>
                      <div className="value">
                        4
                      </div>
                      <div className="sub">
                        Assigned by 3/E Raj, Vikram
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Completed
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        Morning rounds done
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Watch
                      </h4>
                      <div className="value">
                        0800-1200
                      </div>
                      <div className="sub">
                        Engine room watch-keeping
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
                  </div>
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-list-check"></i>
                      Today's Tasks — 19-Jun-2026
                    </h3>
                  </div>
                  <div style={{ padding: '16px 22px' }}>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Task
                          </th>
                          <th>
                            Assigned By
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            PPE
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
                            Engine room morning rounds — check all running machinery, log readings
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            0800
                          </td>
                          <td>
                            Boiler suit, ear protection, safety boots
                          </td>
                          <td>
                            <span className="status status-good">
                              Done
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2
                          </td>
                          <td>
                            Grease stern tube bearing — apply grease gun per schedule
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            0900
                          </td>
                          <td>
                            Boiler suit, gloves, safety glasses
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            3
                          </td>
                          <td>
                            Clean purifier room bilge — pump out and wipe down
                          </td>
                          <td>
                            2/E Chen Wei
                          </td>
                          <td>
                            1030
                          </td>
                          <td>
                            Boiler suit, rubber gloves, safety boots
                          </td>
                          <td>
                            <span className="status status-info">
                              Pending
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            4
                          </td>
                          <td>
                            Assist 3/E — fuel oil transfer from No.3 to settling tank
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            1400
                          </td>
                          <td>
                            Boiler suit, gloves, safety glasses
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
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved"></i>
                        Safety Briefing
                      </h3>
                    </div>
                    <div style={{ padding: '16px 22px' }}>
                      <div className="alert-box alert-warning">
                        <i className="fa-solid fa-ear-listen"></i>
                        <div>
                          <strong>
                            Hearing Protection:
                          </strong>
                          Always wear ear protection in engine room. Noise levels exceed 90 dB. Double protection (plugs + muffs) near generators.
                        </div>
                      </div>
                      <div className="alert-box alert-info">
                        <i className="fa-solid fa-temperature-high"></i>
                        <div>
                          <strong>
                            Hot Surfaces:
                          </strong>
                          Exhaust pipes, turbocharger casings, and steam lines exceed 200°C. Maintain safe distance. Report any missing lagging.
                        </div>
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
                  <div className="pms-launch">
                    <i className="fa-solid fa-gears"></i>
                    <h3>
                      TechDex PMS
                    </h3>
                    <p>
                      Planned Maintenance System — View PMS jobs assigned to you and report completion to Engineers.
                    </p>
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-rocket"></i>
                      Launch TechDex PMS
                    </button>
                  </div>
                  <div style={{ padding: '0 22px 20px' }}>
                    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                      My Assigned PMS Jobs
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Job #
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
                            Due
                          </th>
                          <th>
                            Assigned By
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            PMS-E-1204
                          </td>
                          <td>
                            Stern Tube Bearing
                          </td>
                          <td>
                            Grease bearing — 10 pumps each side
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            19-Jun
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due Today
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS-E-1198
                          </td>
                          <td>
                            Main Engine
                          </td>
                          <td>
                            Clean LO sump strainer
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            22-Jun
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            <span className="status status-info">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS-E-1195
                          </td>
                          <td>
                            Aux Engine #1
                          </td>
                          <td>
                            Check/top up coolant expansion tank
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            23-Jun
                          </td>
                          <td>
                            2/E Chen Wei
                          </td>
                          <td>
                            <span className="status status-info">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS-E-1190
                          </td>
                          <td>
                            Bilge System
                          </td>
                          <td>
                            Test bilge high-level alarm
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            25-Jun
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            <span className="status status-info">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS-E-1185
                          </td>
                          <td>
                            Emergency Generator
                          </td>
                          <td>
                            Run weekly test — record load and runtime
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            26-Jun
                          </td>
                          <td>
                            3/E Raj
                          </td>
                          <td>
                            <span className="status status-info">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Complete PMS Job
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select PMS Job
                      </label>
                      <select>
                        <option>
                          PMS-E-1204 — Grease stern tube bearing (Due 19-Jun)
                        </option>
                        <option>
                          PMS-E-1198 — Clean LO sump strainer (Due 22-Jun)
                        </option>
                        <option>
                          PMS-E-1195 — Check coolant expansion tank (Due 23-Jun)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date Completed
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe what you did...">
                      Greased stern tube bearing — 10 pumps port side, 10 pumps starboard side using grease gun. No leaks observed. Bearing temperature normal by touch.
                    </textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment Condition
                    </label>
                    <select>
                      <option selected>
                        Good — no defect
                      </option>
                      <option>
                        Satisfactory — minor wear
                      </option>
                      <option>
                        Needs attention — report to Engineer
                      </option>
                      <option>
                        Defective — do not operate
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Findings / Observations
                    </label>
                    <textarea placeholder="Any unusual wear, leaks, noise, temperature..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Materials Used
                    </label>
                    <textarea placeholder="e.g. Grease cartridge x1, cotton waste, wiping rags"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo Evidence
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        3/E — Raj, Vikram (for review)
                      </option>
                      <option>
                        2/E — Chen Wei (for review)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check-circle"></i>
                      Submit PMS Completion
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-mytasks' ? ' active' : ''}`} id="s-mytasks">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-list-check"></i>
                    My Tasks Today
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-list-check"></i>
                    <div>
                      <strong>
                        Tasks assigned to you by Engineers.
                      </strong>
                      Complete each task and report back. If you find any deficiency while working, report it immediately.
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Active Tasks
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Task
                        </th>
                        <th>
                          Assigned By
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          PPE Required
                        </th>
                        <th>
                          Permit Needed
                        </th>
                        <th>
                          Working With
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Grease stern tube bearing
                          </strong>
                          <br />
                          <span style={{ color: 'var(--text2)', fontSize: '12px' }}>
                            Apply grease gun — 10 pumps each side per schedule card
                          </span>
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          Shaft tunnel
                        </td>
                        <td>
                          Boiler suit, gloves, safety glasses
                        </td>
                        <td>
                          No
                        </td>
                        <td>
                          Solo
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Clean purifier room bilge
                          </strong>
                          <br />
                          <span style={{ color: 'var(--text2)', fontSize: '12px' }}>
                            Pump out bilge water, wipe down, check for oil traces
                          </span>
                        </td>
                        <td>
                          2/E Chen Wei
                        </td>
                        <td>
                          Purifier Room
                        </td>
                        <td>
                          Boiler suit, rubber gloves, boots
                        </td>
                        <td>
                          No
                        </td>
                        <td>
                          Solo
                        </td>
                        <td>
                          <span className="status status-info">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Assist fuel oil transfer
                          </strong>
                          <br />
                          <span style={{ color: 'var(--text2)', fontSize: '12px' }}>
                            Open/close valves as directed by 3/E. Monitor tank levels.
                          </span>
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          Engine Room — Fuel system
                        </td>
                        <td>
                          Boiler suit, gloves, safety glasses
                        </td>
                        <td>
                          No
                        </td>
                        <td>
                          With 3/E Raj
                        </td>
                        <td>
                          <span className="status status-info">
                            Pending
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Completed Today
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Task
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Reported To
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Engine room morning rounds — all readings normal, logged on round sheet
                        </td>
                        <td>
                          0830
                        </td>
                        <td>
                          3/E Raj
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-taskreport' ? ' active' : ''}`} id="s-taskreport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-check"></i>
                    Task Completion Report
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['tr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('tr', 0)}>
                    Report Task
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['tr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('tr', 1)}>
                    My Reports
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['tr'] ?? 0) === 0 ? ' active' : ''}`} id="tr-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Report task completion to the assigning Engineer.
                      </strong>
                      Include what you did, condition of equipment, and any issues found.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Task
                      </label>
                      <select>
                        <option>
                          Grease stern tube bearing (assigned by 3/E Raj)
                        </option>
                        <option>
                          Clean purifier room bilge (assigned by 2/E Chen Wei)
                        </option>
                        <option>
                          Assist fuel oil transfer (assigned by 3/E Raj)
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
                        Time Completed
                      </label>
                      <input type="time" value="09:45" />
                    </div>
                    <div className="form-group">
                      <label>
                        Time Taken
                      </label>
                      <select>
                        <option>
                          30 min
                        </option>
                        <option selected>
                          45 min
                        </option>
                        <option>
                          1 hour
                        </option>
                        <option>
                          1.5 hours
                        </option>
                        <option>
                          2 hours
                        </option>
                        <option>
                          2+ hours
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe what you did...">
                      Applied grease gun to stern tube bearing — 10 pumps port side, 10 pumps starboard side. Checked for leaks, bearing temperature normal.
                    </textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment Condition After Work
                    </label>
                    <select>
                      <option selected>
                        Good — no issues
                      </option>
                      <option>
                        Satisfactory — minor wear noted
                      </option>
                      <option>
                        Needs attention — deficiency found
                      </option>
                      <option>
                        Poor — requires engineer inspection
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Any Issues Found?
                    </label>
                    <textarea placeholder="Report any deficiencies, leaks, abnormal readings, unusual noise..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Materials Used
                    </label>
                    <textarea placeholder="e.g. Grease cartridge x1, wiping rags, cotton waste..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo Evidence
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        3/E — Raj, Vikram
                      </option>
                      <option>
                        2/E — Chen Wei
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Report
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['tr'] ?? 0) === 1 ? ' active' : ''}`} id="tr-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    My Recent Reports
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Task
                        </th>
                        <th>
                          Reported To
                        </th>
                        <th>
                          Condition
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun 0830
                        </td>
                        <td>
                          Engine room morning rounds
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 1600
                        </td>
                        <td>
                          Clean E/R floor plates — aft section
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 1100
                        </td>
                        <td>
                          Bilge pumping — engine room bilge well
                        </td>
                        <td>
                          2/E Chen Wei
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 0830
                        </td>
                        <td>
                          Engine room morning rounds
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun 1500
                        </td>
                        <td>
                          Grease aux engine turnings gear
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-warning">
                            Needs attention
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Acknowledged
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-roundslog' ? ' active' : ''}`} id="s-roundslog">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-route"></i>
                    Engine Room Rounds
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['rr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('rr', 0)}>
                    Latest Round
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['rr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('rr', 1)}>
                    Record Round
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['rr'] ?? 0) === 0 ? ' active' : ''}`} id="rr-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-route"></i>
                    <div>
                      <strong>
                        Engine room rounds log.
                      </strong>
                      Walk-through readings during your watch. Check all running machinery, record temperatures, pressures, and levels. Report abnormalities to OOW (Engineer on Watch).
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Latest Round — 19-Jun 0800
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
                          Reading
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
                          Main Engine
                        </td>
                        <td>
                          Exhaust temp (avg)
                        </td>
                        <td>
                          385°C
                        </td>
                        <td>
                          350-420°C
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          LO pressure
                        </td>
                        <td>
                          4.2 bar
                        </td>
                        <td>
                          3.5-5.0 bar
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          Coolant temp
                        </td>
                        <td>
                          78°C
                        </td>
                        <td>
                          70-85°C
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Aux Engine #1
                        </td>
                        <td>
                          Load
                        </td>
                        <td>
                          380 kW
                        </td>
                        <td>
                          200-500 kW
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Aux Engine #1
                        </td>
                        <td>
                          Exhaust temp
                        </td>
                        <td>
                          340°C
                        </td>
                        <td>
                          300-400°C
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Boiler
                        </td>
                        <td>
                          Steam pressure
                        </td>
                        <td>
                          6.5 bar
                        </td>
                        <td>
                          6.0-7.0 bar
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          FO Purifier
                        </td>
                        <td>
                          Running
                        </td>
                        <td>
                          Yes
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
                          Steering Gear
                        </td>
                        <td>
                          Oil level
                        </td>
                        <td>
                          Sight glass OK
                        </td>
                        <td>
                          Between marks
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Bilge Well
                        </td>
                        <td>
                          Level
                        </td>
                        <td>
                          Low
                        </td>
                        <td>
                          Below alarm
                        </td>
                        <td>
                          <span className="status status-good">
                            Normal
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          E/R Temp
                        </td>
                        <td>
                          Ambient
                        </td>
                        <td>
                          42°C
                        </td>
                        <td>
                          35-45°C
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
                <div className={`tp${(portalHandlers.activeTabs['rr'] ?? 0) === 1 ? ' active' : ''}`} id="rr-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Record Engine Room Rounds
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
                        Time
                      </label>
                      <input type="time" value="12:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Watch Period
                      </label>
                      <select>
                        <option>
                          0800-1200
                        </option>
                        <option>
                          1200-1600
                        </option>
                        <option>
                          1600-2000
                        </option>
                        <option>
                          2000-0000
                        </option>
                        <option>
                          0000-0400
                        </option>
                        <option>
                          0400-0800
                        </option>
                      </select>
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>
                    Main Engine
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Exhaust Temp Avg (°C)
                      </label>
                      <input type="number" placeholder="350-420" />
                    </div>
                    <div className="form-group">
                      <label>
                        LO Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="3.5-5.0" />
                    </div>
                    <div className="form-group">
                      <label>
                        Coolant Temp (°C)
                      </label>
                      <input type="number" placeholder="70-85" />
                    </div>
                    <div className="form-group">
                      <label>
                        RPM
                      </label>
                      <input type="number" placeholder="80-120" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>
                    Auxiliary Engine (Running)
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Which A/E Running
                      </label>
                      <select>
                        <option>
                          A/E #1
                        </option>
                        <option>
                          A/E #2
                        </option>
                        <option>
                          A/E #3
                        </option>
                        <option>
                          A/E #1 + #2
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Load (kW)
                      </label>
                      <input type="number" placeholder="200-500" />
                    </div>
                    <div className="form-group">
                      <label>
                        Exhaust Temp (°C)
                      </label>
                      <input type="number" placeholder="300-400" />
                    </div>
                    <div className="form-group">
                      <label>
                        LO Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="3.0-5.0" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>
                    Other Checks
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Boiler Steam Pressure (bar)
                      </label>
                      <input type="number" step="0.1" placeholder="6.0-7.0" />
                    </div>
                    <div className="form-group">
                      <label>
                        Bilge Well Level
                      </label>
                      <select>
                        <option>
                          Low (normal)
                        </option>
                        <option>
                          Medium
                        </option>
                        <option>
                          High (alarm)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Steering Gear Oil Level
                      </label>
                      <select>
                        <option>
                          Normal
                        </option>
                        <option>
                          Low — report to OOW
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        E/R Ambient Temp (°C)
                      </label>
                      <input type="number" placeholder="35-45" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Abnormalities / Notes
                    </label>
                    <textarea placeholder="Report any unusual noise, vibration, leaks, smells, alarm activations..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        3/E — Raj, Vikram (OOW)
                      </option>
                      <option>
                        2/E — Chen Wei
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Rounds Log
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-defreport' ? ' active' : ''}`} id="s-defreport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    Deficiency Report
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                    My Reports
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                    Report New
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <div>
                      <strong>
                        Report any equipment or structural deficiencies you find during rounds or tasks.
                      </strong>
                      Submit to the responsible Engineer for action.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          ID
                        </th>
                        <th>
                          Date
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Reported To
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          DEF-E-045
                        </td>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          Shaft Tunnel
                        </td>
                        <td>
                          Minor oil leak at stern tube seal — dripping slowly
                        </td>
                        <td>
                          2/E Chen Wei
                        </td>
                        <td>
                          <span className="status status-warning">
                            Under Review
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DEF-E-044
                        </td>
                        <td>
                          14-Jun
                        </td>
                        <td>
                          Engine Room
                        </td>
                        <td>
                          Floor plate loose — section near purifier room entrance
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Fixed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DEF-E-043
                        </td>
                        <td>
                          10-Jun
                        </td>
                        <td>
                          Workshop
                        </td>
                        <td>
                          Bench grinder guard cracked — needs replacement
                        </td>
                        <td>
                          3/E Raj
                        </td>
                        <td>
                          <span className="status status-good">
                            Fixed
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Report New Deficiency
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date Found
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Engine Room — Main
                        </option>
                        <option>
                          Engine Room — Lower Platform
                        </option>
                        <option>
                          Shaft Tunnel
                        </option>
                        <option>
                          Purifier Room
                        </option>
                        <option>
                          Workshop
                        </option>
                        <option>
                          Steering Gear Room
                        </option>
                        <option>
                          Boiler Room
                        </option>
                        <option>
                          Fuel Oil Tank Area
                        </option>
                        <option>
                          ECR (Engine Control Room)
                        </option>
                        <option>
                          E/R Store
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Severity
                      </label>
                      <select>
                        <option>
                          Low — Inconvenience
                        </option>
                        <option selected>
                          Medium — Needs repair
                        </option>
                        <option>
                          High — Safety concern
                        </option>
                        <option>
                          Critical — Immediate danger
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Oil/Fuel leak
                        </option>
                        <option>
                          Water leak
                        </option>
                        <option>
                          Unusual noise/vibration
                        </option>
                        <option>
                          High temperature
                        </option>
                        <option>
                          Structural (floor plates, handrails, ladders)
                        </option>
                        <option>
                          Electrical
                        </option>
                        <option>
                          Safety equipment
                        </option>
                        <option>
                          Lighting
                        </option>
                        <option>
                          Ventilation
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      What Did You Find?
                    </label>
                    <textarea placeholder="Describe the deficiency — where exactly, what it looks like, how serious..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      What Did You Do Right Away?
                    </label>
                    <textarea placeholder="e.g. Placed drip tray, secured area, informed OOW verbally..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Report To
                    </label>
                    <select>
                      <option>
                        3/E — Raj, Vikram
                      </option>
                      <option>
                        2/E — Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-incident' ? ' active' : ''}`} id="s-incident">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-burst"></i>
                    Incident / Near Miss
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ic'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ic', 0)}>
                    Recent Incidents
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ic'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ic', 1)}>
                    Report New
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ic'] ?? 0) === 0 ? ' active' : ''}`} id="ic-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-burst"></i>
                    <div>
                      <strong>
                        Report any engine room incidents immediately.
                      </strong>
                      Burns, falls, machinery contact, chemical exposure, near misses. Notify 3/E and 2/E.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          ID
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
                          Injury
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          INC-E-014
                        </td>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            Near Miss
                          </span>
                        </td>
                        <td>
                          Slipped on oily floor plate near purifier — grabbed handrail, no fall
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          <span className="status status-good">
                            Closed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          INC-E-013
                        </td>
                        <td>
                          02-Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            Near Miss
                          </span>
                        </td>
                        <td>
                          Hot steam leak from auxiliary line — detected during rounds, reported to 3/E
                        </td>
                        <td>
                          None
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
                <div className={`tp${(portalHandlers.activeTabs['ic'] ?? 0) === 1 ? ' active' : ''}`} id="ic-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Report Incident / Near Miss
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
                        Time
                      </label>
                      <input type="time" value="10:00" />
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
                          Minor Injury (first aid)
                        </option>
                        <option>
                          Major Injury
                        </option>
                        <option>
                          Slip / Fall
                        </option>
                        <option>
                          Burn (heat/chemical)
                        </option>
                        <option>
                          Machinery Contact
                        </option>
                        <option>
                          Falling Object
                        </option>
                        <option>
                          Chemical Exposure
                        </option>
                        <option>
                          Confined Space Incident
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Engine Room — Main
                        </option>
                        <option>
                          Engine Room — Lower Platform
                        </option>
                        <option>
                          Shaft Tunnel
                        </option>
                        <option>
                          Purifier Room
                        </option>
                        <option>
                          Workshop
                        </option>
                        <option>
                          Steering Gear Room
                        </option>
                        <option>
                          Boiler Room
                        </option>
                        <option>
                          ECR
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      What Happened?
                    </label>
                    <textarea placeholder="Describe the incident — be specific about what, where, when..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Was Anyone Hurt?
                    </label>
                    <select>
                      <option>
                        No — near miss only
                      </option>
                      <option>
                        Yes — minor injury (first aid)
                      </option>
                      <option>
                        Yes — medical attention needed
                      </option>
                      <option>
                        Yes — serious injury
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Person Injured (if applicable)
                    </label>
                    <input type="text" placeholder="Name and rank" />
                  </div>
                  <div className="form-group">
                    <label>
                      What Did You Do Right Away?
                    </label>
                    <textarea placeholder="First aid, area secured, machinery stopped, informed OOW..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Why Did It Happen? (if you know)
                    </label>
                    <textarea placeholder="e.g. Oil on floor plates, missing guard, poor lighting, fatigue..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      How to Prevent It?
                    </label>
                    <textarea placeholder="e.g. More frequent cleaning, better lighting, warning signs..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Report To
                    </label>
                    <select>
                      <option>
                        3/E — Raj, Vikram
                      </option>
                      <option>
                        2/E — Chen Wei
                      </option>
                      <option>
                        C/E — Mr. Petrov
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-danger">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Incident Report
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
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                    My Hours
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                    Record Hours
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Today
                      </h4>
                      <div className="value">
                        8h
                      </div>
                      <div className="sub">
                        Watch 0800-1200, day work 1300-1700
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        24h Rest
                      </h4>
                      <div className="value">
                        16h
                      </div>
                      <div className="sub">
                        Min 10h required
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        7-Day Total
                      </h4>
                      <div className="value">
                        112h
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
                          0800-1200, 1300-1700
                        </td>
                        <td>
                          0000-0800, 1200-1300, 1700-2400
                        </td>
                        <td>
                          8h
                        </td>
                        <td>
                          16h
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
                          0800-1200, 1300-1700
                        </td>
                        <td>
                          0000-0800, 1200-1300, 1700-2400
                        </td>
                        <td>
                          8h
                        </td>
                        <td>
                          16h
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
                          0800-1200, 1300-1700
                        </td>
                        <td>
                          0000-0800, 1200-1300, 1700-2400
                        </td>
                        <td>
                          8h
                        </td>
                        <td>
                          16h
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
                          0800-1200, 1300-1700
                        </td>
                        <td>
                          0000-0800, 1200-1300, 1700-2400
                        </td>
                        <td>
                          8h
                        </td>
                        <td>
                          16h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-bed"></i>
                    <div>
                      <strong>
                        Record your daily hours.
                      </strong>
                      Oiler typically works watch 0800-1200 + day work 1300-1700 (8h). Submit to 3/E for verification.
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
                        Watch Start
                      </label>
                      <input type="time" value="08:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Watch End
                      </label>
                      <input type="time" value="12:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Day Work Start
                      </label>
                      <input type="time" value="13:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Day Work End
                      </label>
                      <input type="time" value="17:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Overtime (hours)
                      </label>
                      <select>
                        <option selected>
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
                      Overtime Reason (if any)
                    </label>
                    <textarea placeholder="If overtime worked, state reason..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        3/E — Raj, Vikram
                      </option>
                      <option>
                        2/E — Chen Wei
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
                        Your STCW and flag-state certificates.
                      </strong>
                      Check expiry dates. If renewal needed, inform 3/E who will forward to C/E and Master.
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
                          Engine Rating Certificate
                        </td>
                        <td>
                          IND-ER-2019-4521
                        </td>
                        <td>
                          15-Jun-2019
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
                      </tr>
                      <tr>
                        <td>
                          STCW Basic Safety Training
                        </td>
                        <td>
                          BST-IND-2021-7712
                        </td>
                        <td>
                          10-Feb-2021
                        </td>
                        <td>
                          10-Feb-2026
                        </td>
                        <td>
                          DG Shipping, India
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
                          PSC-IND-2021-8823
                        </td>
                        <td>
                          25-Feb-2021
                        </td>
                        <td>
                          25-Feb-2026
                        </td>
                        <td>
                          DG Shipping, India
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
                          AFF-IND-2021-9934
                        </td>
                        <td>
                          15-Mar-2021
                        </td>
                        <td>
                          15-Mar-2026
                        </td>
                        <td>
                          DG Shipping, India
                        </td>
                        <td>
                          <span className="status status-warning">
                            Expiring Soon
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Medical First Aid
                        </td>
                        <td>
                          MFA-IND-2021-1045
                        </td>
                        <td>
                          01-Apr-2021
                        </td>
                        <td>
                          01-Apr-2026
                        </td>
                        <td>
                          DG Shipping, India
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
                          ISPS-IND-2021-1156
                        </td>
                        <td>
                          15-Apr-2021
                        </td>
                        <td>
                          15-Apr-2026
                        </td>
                        <td>
                          DG Shipping, India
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
                          PAN-R-2024-2267
                        </td>
                        <td>
                          01-Aug-2024
                        </td>
                        <td>
                          01-Aug-2029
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
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-clock"></i>
                    <div>
                      <strong>
                        AFF certificate expiring 15-Mar-2026.
                      </strong>
                      Plan renewal at next crew change. Inform 3/E.
                    </div>
                  </div>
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
                        KNOW YOUR MUSTER DUTIES.
                      </strong>
                      Engine room crew — when alarm sounds, secure your work area, proceed to muster station. Know your emergency escape routes!
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Fire — E/R
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-fire" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Evacuate, report to fire station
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
                        Lifeboat No.2 — crew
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
                        Muster station — headcount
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
                          Your Station
                        </th>
                        <th>
                          Your Duty
                        </th>
                        <th>
                          First Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Fire — Engine Room
                          </strong>
                        </td>
                        <td>
                          E/R Emergency Exit
                        </td>
                        <td>
                          EVACUATE immediately via nearest escape route. Report to fire station on deck. Stand by for boundary cooling.
                        </td>
                        <td>
                          Stop work, close watertight door if safe, evacuate UP
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Fire — Elsewhere
                          </strong>
                        </td>
                        <td>
                          Fire Station 2
                        </td>
                        <td>
                          Stand by as fire team support. Assist with hose handling and boundary cooling.
                        </td>
                        <td>
                          Report to muster station with lifejacket
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Abandon Ship
                          </strong>
                        </td>
                        <td>
                          Lifeboat No.2
                        </td>
                        <td>
                          Proceed to lifeboat station. Assist with embarkation as directed by officer.
                        </td>
                        <td>
                          Grab lifejacket, proceed to boat deck
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Man Overboard
                          </strong>
                        </td>
                        <td>
                          Muster Station
                        </td>
                        <td>
                          Report for headcount. Stand by for further instructions.
                        </td>
                        <td>
                          Report to muster station
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Flooding — E/R
                          </strong>
                        </td>
                        <td>
                          Engine Room
                        </td>
                        <td>
                          Assist with bilge pumping, portable pumps. Close watertight doors as directed by C/E.
                        </td>
                        <td>
                          Start bilge pump, report level to ECR
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    Engine Room Escape Routes
                  </h4>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-door-open"></i>
                    <div>
                      <strong>
                        PRIMARY:
                      </strong>
                      Main stairway to engine casing deck.
                      <strong>
                        SECONDARY:
                      </strong>
                      Emergency escape trunk (aft, port side) — direct to open deck. NEVER use elevator during emergency!
                    </div>
                  </div>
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
                          How to Reach
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          ECR (Engine Control Room)
                        </td>
                        <td>
                          Phone 201 / Intercom
                        </td>
                      </tr>
                      <tr>
                        <td>
                          3/E — Raj, Vikram
                        </td>
                        <td>
                          Phone 205 / Radio CH 5
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2/E — Chen Wei
                        </td>
                        <td>
                          Phone 203 / Cabin 2-06
                        </td>
                      </tr>
                      <tr>
                        <td>
                          C/E — Mr. Petrov
                        </td>
                        <td>
                          Phone 200 / Cabin 2-05
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Bridge (OOW)
                        </td>
                        <td>
                          Phone 101 / CH 1
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '16px' }}>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-location-dot"></i>
                      <div>
                        <strong>
                          Your Lifejacket:
                        </strong>
                        Cabin locker.
                        <strong>
                          Immersion Suit:
                        </strong>
                        Cabin locker.
                        <strong>
                          Muster Station:
                        </strong>
                        Lifeboat No.2, Boat Deck Starboard Side.
                      </div>
                    </div>
                  </div>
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
                        TechDex AI:
                      </strong>
                      Safety reminders and maintenance alerts relevant to your assigned tasks.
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
                          Alert
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun 08:00
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          <strong>
                            PMS Job Due Today:
                          </strong>
                          Stern tube bearing greasing (PMS-E-1204). Complete and report to 3/E before end of watch.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          19-Jun 07:30
                        </td>
                        <td>
                          <span className="status status-info">
                            Reminder
                          </span>
                        </td>
                        <td>
                          <strong>
                            Purifier room bilge cleaning:
                          </strong>
                          Assigned by 2/E. Use rubber gloves — check for oil traces in bilge water before pumping.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 16:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          <strong>
                            DEF-E-045 acknowledged:
                          </strong>
                          Stern tube seal leak — 2/E will inspect during Shanghai alongside. Continue monitoring and report any increase.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 08:00
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          <strong>
                            AFF certificate expiring:
                          </strong>
                          Advanced Fire Fighting expires 15-Mar-2026. Plan renewal at next crew change.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun 12:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          <strong>
                            Shanghai arrival 21-Jun:
                          </strong>
                          E/R stores delivery expected. Assist with receiving and storage as directed by 3/E.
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
                    My Profile
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Name
                      </label>
                      <input type="text" value="Kumar, Rajesh" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Rank
                      </label>
                      <input type="text" value="Oiler" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Employee ID
                      </label>
                      <input type="text" value="EMP-IND-2019-0789" readOnly />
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
                    Duty
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Work Hours
                      </label>
                      <input type="text" value="Watch 0800-1200 + Day Work 1300-1700" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Department
                      </label>
                      <input type="text" value="Engine" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Reports To
                      </label>
                      <input type="text" value="3/E Raj, Vikram / 2/E Chen Wei" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Role
                      </label>
                      <input type="text" value="Engine Rating — Watch-keeping, Oiling, Maintenance Assist & Reporting" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Notifications
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Task assignments from Engineers
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    PMS job due reminders
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Safety alerts
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Certificate expiry (90 days)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Emergency drill reminders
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
                Submitted Successfully
              </h3>
              <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
                Your report has been submitted. You will be notified when it is reviewed by the Engineer.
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

export default OilerWiperPortalMainArea;
