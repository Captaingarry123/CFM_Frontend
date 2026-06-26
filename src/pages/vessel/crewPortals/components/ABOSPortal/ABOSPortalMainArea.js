import React from 'react';
import { PortalTopbar } from '../PortalSidebar';

const ABOSPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="abos-topbar-user"
      sessionInfo={sessionInfo}
      rankPrefix="AB"
    />
    <div className="content" ref={contentRef}>
      <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
        <div className="card">
          <div className="ch">
            <h3>
              <i className="fa-solid fa-chart-line"></i>
              Dashboard
            </h3>
          </div>
          <div style={{ padding: '20px 22px' }}>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-hard-hat"></i>
                  <div>
                    <strong>
                      Good morning, AB Lee.
                    </strong>
                    You have
                    <strong>
                      3 tasks
                    </strong>
                    assigned today by Bosun Kim. Check your task list and report completion after each job.
                  </div>
                </div>
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        Tasks Today
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Assigned by Bosun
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
                        Deck rounds done
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Watch / Duty
                      </h4>
                      <div className="value">
                        Day Work
                      </div>
                      <div className="sub">
                        0600 — 1800
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Weather
                      </h4>
                      <div className="value">
                        BF 4
                      </div>
                      <div className="sub">
                        NE 15 kt — all work OK
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-list-check"></i>
                        Today's Tasks
                      </h3>
                    </div>
                    <div style={{ padding: '0' }}>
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
                              With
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
                              0800-1000
                            </td>
                            <td>
                              Railing corrosion repair — grinding & prep
                            </td>
                            <td>
                              Main Deck S/B 12-14
                            </td>
                            <td>
                              AB Tanaka
                            </td>
                            <td>
                              Helmet, harness, gloves
                            </td>
                            <td>
                              <span className="status status-warning">
                                In Progress
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              1000-1200
                            </td>
                            <td>
                              Lifeboat No.1 — weekly inspection
                            </td>
                            <td>
                              Boat Deck
                            </td>
                            <td>
                              OS Chen
                            </td>
                            <td>
                              Helmet, gloves
                            </td>
                            <td>
                              <span className="status status-info">
                                Upcoming
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              1300-1500
                            </td>
                            <td>
                              Mooring equipment check — fwd winch
                            </td>
                            <td>
                              Forecastle
                            </td>
                            <td>
                              Solo
                            </td>
                            <td>
                              Gloves, safety shoes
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
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved"></i>
                        Today's Safety Briefing
                      </h3>
                    </div>
                    <div style={{ padding: '16px 22px' }}>
                      <div className="alert-box alert-warning">
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        <div>
                          <strong>
                            Toolbox Talk — 0800:
                          </strong>
                          Working Aloft Safety. Always use safety harness and lifeline. Buddy system mandatory. Stop work if wind exceeds BF 5.
                        </div>
                      </div>
                      <div className="alert-box alert-info">
                        <i className="fa-solid fa-cloud-sun"></i>
                        <div>
                          <strong>
                            Weather:
                          </strong>
                          Wind NE 15 kt (BF 4), Sea moderate. All deck work permitted. Shanghai arrival ETA 21-Jun-2026.
                        </div>
                      </div>
                    </div>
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
                        Tasks assigned by Bosun Kim, Dong-hyun.
                      </strong>
                      View your assignments. When done, go to
                      <strong>
                        Task Completion Report
                      </strong>
                      to report.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          #
                        </th>
                        <th>
                          Time
                        </th>
                        <th>
                          Task Description
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Working With
                        </th>
                        <th>
                          PPE Required
                        </th>
                        <th>
                          Related Permit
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
                          0800-1000
                        </td>
                        <td>
                          Railing corrosion repair — grinding, cleaning, primer application
                        </td>
                        <td>
                          Main Deck S/B Sections 12-14
                        </td>
                        <td>
                          AB Tanaka Yuki
                        </td>
                        <td>
                          Safety helmet, safety harness, work gloves, goggles
                        </td>
                        <td>
                          PTW-D-2026-019 (Hot Work)
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2
                        </td>
                        <td>
                          1000-1200
                        </td>
                        <td>
                          Lifeboat No.1 weekly inspection — checklist items, engine run, provisions check
                        </td>
                        <td>
                          Boat Deck
                        </td>
                        <td>
                          OS Chen Xiao
                        </td>
                        <td>
                          Safety helmet, work gloves
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-info">
                            Upcoming
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          3
                        </td>
                        <td>
                          1300-1500
                        </td>
                        <td>
                          Mooring equipment check — fwd winch brake test, wire visual inspection
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          Solo
                        </td>
                        <td>
                          Work gloves, safety shoes
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          <span className="status status-info">
                            Upcoming
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '16px' }}>
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <div>
                        <strong>
                          Completed Earlier:
                        </strong>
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
                            Morning deck rounds — visual inspection fwd to aft
                          </td>
                          <td>
                            All Decks
                          </td>
                          <td>
                            <span className="status status-good">
                              Done ✓
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0700-0800
                          </td>
                          <td>
                            Toolbox talk attendance — Working Aloft Safety
                          </td>
                          <td>
                            Crew Mess
                          </td>
                          <td>
                            <span className="status status-good">
                              Done ✓
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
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
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-check"></i>
                    <div>
                      <strong>
                        Report task completion to Bosun.
                      </strong>
                      Select your task, describe what was done, note any issues found, and attach photo evidence if needed.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Task
                      </label>
                      <select>
                        <option>
                          Select assigned task...
                        </option>
                        <option>
                          Railing corrosion repair — Main Deck S/B 12-14
                        </option>
                        <option>
                          Lifeboat No.1 weekly inspection — Boat Deck
                        </option>
                        <option>
                          Mooring equipment check — Forecastle fwd winch
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="AB Lee, Jun-seo" readOnly />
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
                      <input type="time" value="10:00" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe what work you completed..." style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Condition Found
                    </label>
                    <select>
                      <option>
                        Good — No issues
                      </option>
                      <option>
                        Satisfactory — Minor wear noted
                      </option>
                      <option>
                        Fair — Needs monitoring
                      </option>
                      <option>
                        Poor — Needs follow-up repair
                      </option>
                      <option>
                        Defective — Report to Bosun immediately
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Issues / Observations
                    </label>
                    <textarea placeholder="Any problems found, abnormal conditions, safety concerns..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Materials Used
                    </label>
                    <textarea placeholder="List any paint, tools, consumables used..."></textarea>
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
                          Bosun Kim, Dong-hyun
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Completion Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                  <div style={{ marginTop: '20px' }}>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-history"></i>
                          My Recent Reports
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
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
                                Status
                              </th>
                              <th>
                                Acknowledged
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                18-Jun-2026
                              </td>
                              <td>
                                Deck wash — Main Deck P/S
                              </td>
                              <td>
                                <span className="status status-good">
                                  Completed
                                </span>
                              </td>
                              <td>
                                Bosun ✓
                              </td>
                            </tr>
                            <tr>
                              <td>
                                18-Jun-2026
                              </td>
                              <td>
                                Accommodation ladder painting — 2nd coat
                              </td>
                              <td>
                                <span className="status status-good">
                                  Completed
                                </span>
                              </td>
                              <td>
                                Bosun ✓
                              </td>
                            </tr>
                            <tr>
                              <td>
                                17-Jun-2026
                              </td>
                              <td>
                                Chipping forecastle bollard No.2
                              </td>
                              <td>
                                <span className="status status-good">
                                  Completed
                                </span>
                              </td>
                              <td>
                                Bosun ✓
                              </td>
                            </tr>
                            <tr>
                              <td>
                                17-Jun-2026
                              </td>
                              <td>
                                Wire rope lubrication — crane wire
                              </td>
                              <td>
                                <span className="status status-good">
                                  Completed
                                </span>
                              </td>
                              <td>
                                Bosun ✓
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
            <div className={`screen${portalHandlers.activeScreen === 's-defreport' ? ' active' : ''}`} id="s-defreport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    Deficiency Report
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <div>
                      <strong>
                        Report any equipment defect, damage, or unsafe condition you find during work.
                      </strong>
                      Your report goes directly to Bosun for action.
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
                          Paint Store
                        </option>
                        <option>
                          Bosun Store
                        </option>
                        <option>
                          Mooring Deck Fwd
                        </option>
                        <option>
                          Mooring Deck Aft
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="AB Lee, Jun-seo" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Date Found
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Time Found
                      </label>
                      <input type="time" value="09:30" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      What Did You Find?
                    </label>
                    <textarea placeholder="Describe what's wrong — broken, damaged, leaking, corroded, loose, missing..." style={{ minHeight: '100px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      How Serious Is It?
                    </label>
                    <select>
                      <option>
                        Low — Cosmetic / minor, no safety risk
                      </option>
                      <option>
                        Medium — Needs repair but not urgent
                      </option>
                      <option>
                        Urgent — Safety risk, needs immediate attention
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      What Did You Do Immediately?
                    </label>
                    <textarea placeholder="Any temporary fix, area secured, warning sign placed, told someone..."></textarea>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photo Evidence
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Take / Upload Photo
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit To
                      </label>
                      <select>
                        <option>
                          Bosun Kim, Dong-hyun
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
                  <div style={{ marginTop: '20px' }}>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-history"></i>
                          My Previous Reports
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
                        <table>
                          <thead>
                            <tr>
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
                                Severity
                              </th>
                              <th>
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                16-Jun-2026
                              </td>
                              <td>
                                Paint Store
                              </td>
                              <td>
                                Vent fan noisy bearing
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Medium
                                </span>
                              </td>
                              <td>
                                <span className="status status-good">
                                  Fixed ✓
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                12-Jun-2026
                              </td>
                              <td>
                                Main Deck P/S
                              </td>
                              <td>
                                Scupper blocked — debris
                              </td>
                              <td>
                                <span className="status status-info">
                                  Low
                                </span>
                              </td>
                              <td>
                                <span className="status status-good">
                                  Fixed ✓
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                08-Jun-2026
                              </td>
                              <td>
                                Forecastle
                              </td>
                              <td>
                                Fairlead roller seized
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Medium
                                </span>
                              </td>
                              <td>
                                <span className="status status-good">
                                  Fixed ✓
                                </span>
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
            <div className={`screen${portalHandlers.activeScreen === 's-incident' ? ' active' : ''}`} id="s-incident">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-burst"></i>
                    Incident / Near Miss
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-burst"></i>
                    <div>
                      <strong>
                        Report ANY incident, near miss, or unsafe condition IMMEDIATELY.
                      </strong>
                      No matter how small — your report helps keep everyone safe. All reports are confidential.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        What Happened?
                      </label>
                      <select>
                        <option>
                          Near Miss — Almost happened
                        </option>
                        <option>
                          Minor Injury — First aid only
                        </option>
                        <option>
                          Injury — Medical attention needed
                        </option>
                        <option>
                          Property Damage
                        </option>
                        <option>
                          Unsafe Condition — Hazard found
                        </option>
                        <option>
                          Environmental — Spill / leak
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Reported By
                      </label>
                      <input type="text" value="AB Lee, Jun-seo" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Date / Time
                      </label>
                      <input type="datetime-local" value="2026-06-19T09:00" />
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
                        <option>
                          Engine Room
                        </option>
                        <option>
                          Galley
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Describe What Happened
                    </label>
                    <textarea placeholder="Tell us what happened step by step — who was involved, what were they doing, what went wrong..." style={{ minHeight: '100px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Was Anyone Hurt?
                    </label>
                    <select>
                      <option>
                        No — No injury
                      </option>
                      <option>
                        Yes — Minor (first aid only)
                      </option>
                      <option>
                        Yes — Needed medical attention
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      What Did You Do Right Away?
                    </label>
                    <textarea placeholder="First aid applied, area secured, told Bosun, stopped work..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Witnesses
                    </label>
                    <input type="text" placeholder="Names of anyone who saw what happened" />
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Photo Evidence
                      </label>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Take / Upload Photo
                      </button>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit To
                      </label>
                      <select>
                        <option>
                          Bosun Kim, Dong-hyun
                        </option>
                        <option>
                          C/O — Chief Officer (if serious)
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-danger">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Incident Report
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                  <div style={{ marginTop: '20px' }}>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-history"></i>
                          My Previous Reports
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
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
                                Description
                              </th>
                              <th>
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                10-Jun-2026
                              </td>
                              <td>
                                <span className="status status-info">
                                  Near Miss
                                </span>
                              </td>
                              <td>
                                Unsecured paint drum rolled during swell — caught before hitting anyone
                              </td>
                              <td>
                                <span className="status status-good">
                                  Closed ✓
                                </span>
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
                        7-Day Total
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
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-bed"></i>
                    <div>
                      <strong>
                        Record your work and rest hours daily.
                      </strong>
                      Submit to Bosun for verification.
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
                    <textarea placeholder="If overtime, state reason..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        Bosun Kim, Dong-hyun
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
                      Check expiry dates. If renewal needed, inform Bosun who will forward to Master.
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
                          KOR-AB-2020-6614
                        </td>
                        <td>
                          15-May-2020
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
                          BST-2022-9920
                        </td>
                        <td>
                          10-Feb-2022
                        </td>
                        <td>
                          10-Feb-2027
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
                          PSC-2022-4412
                        </td>
                        <td>
                          25-Feb-2022
                        </td>
                        <td>
                          25-Feb-2027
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
                          AFF-2022-5523
                        </td>
                        <td>
                          15-Mar-2022
                        </td>
                        <td>
                          15-Mar-2027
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
                          MFA-2022-6634
                        </td>
                        <td>
                          01-Apr-2022
                        </td>
                        <td>
                          01-Apr-2027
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
                          ISPS-2022-7745
                        </td>
                        <td>
                          15-Apr-2022
                        </td>
                        <td>
                          15-Apr-2027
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
                          PAN-R-2024-8812
                        </td>
                        <td>
                          15-Jun-2024
                        </td>
                        <td>
                          15-Jun-2029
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
                        KNOW YOUR MUSTER DUTIES.
                      </strong>
                      When the alarm sounds, go to your assigned station immediately with your lifejacket.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Fire
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-fire" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Fire team — hose No.1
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
                        Lifeboat No.1 — crew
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
                        Rescue boat crew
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
                          Equipment to Bring
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Fire — Deck
                          </strong>
                        </td>
                        <td>
                          Fire Station 1
                        </td>
                        <td>
                          Hose team No.1 — deploy and operate fire hose under Bosun direction
                        </td>
                        <td>
                          Lifejacket, helmet, gloves
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Abandon Ship
                          </strong>
                        </td>
                        <td>
                          Lifeboat No.1
                        </td>
                        <td>
                          Assist Bosun with davit operation, embark as directed
                        </td>
                        <td>
                          Lifejacket, immersion suit
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Man Overboard
                          </strong>
                        </td>
                        <td>
                          Rescue Boat
                        </td>
                        <td>
                          Rescue boat crew — assist with launching and recovery
                        </td>
                        <td>
                          Lifejacket, lifeline
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Flooding
                          </strong>
                        </td>
                        <td>
                          Forward Spaces
                        </td>
                        <td>
                          Assist Bosun — portable pump, damage control, sounding
                        </td>
                        <td>
                          Lifejacket, torch
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Grounding
                          </strong>
                        </td>
                        <td>
                          Forecastle
                        </td>
                        <td>
                          Stand by anchors, assist with sounding
                        </td>
                        <td>
                          Lifejacket, communication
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
                          How to Reach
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
                          Bosun — Kim, Dong-hyun
                        </td>
                        <td>
                          Phone 401 / Radio CH 6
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
                        Lifeboat No.1, Boat Deck Port Side.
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
                        CrewDex AI:
                      </strong>
                      Safety reminders and notifications relevant to your assigned tasks.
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
                          19-Jun 07:00
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          <strong>
                            Railing repair S/B 12-14:
                          </strong>
                          Heavy corrosion area — wear safety harness at all times. Keep work area barricaded. Report any structural weakness to Bosun immediately.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          19-Jun 06:30
                        </td>
                        <td>
                          <span className="status status-info">
                            Reminder
                          </span>
                        </td>
                        <td>
                          <strong>
                            Toolbox Talk at 0800:
                          </strong>
                          Working Aloft Safety — attendance mandatory before starting railing repair work.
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
                            Weather update:
                          </strong>
                          Conditions stable BF 4 through tomorrow. All planned deck work can proceed.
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
                          <strong>
                            Shanghai arrival 21-Jun:
                          </strong>
                          Mooring stations will be assigned. Check mooring gloves and hard hat.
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
                      <input type="text" value="Lee, Jun-seo" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Rank
                      </label>
                      <input type="text" value="Able Seaman (AB)" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Employee ID
                      </label>
                      <input type="text" value="EMP-KOR-2020-0456" readOnly />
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
                        Department
                      </label>
                      <input type="text" value="Deck" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Reports To
                      </label>
                      <input type="text" value="Bosun Kim, Dong-hyun" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Role
                      </label>
                      <input type="text" value="Deck Rating — Task Execution & Reporting" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Notifications
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Task assignments from Bosun
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Safety alerts
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Weather warnings
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Drill reminders
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Certificate expiry (90 days)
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
      <div className="modal-overlay" onClick={() => portalHandlers.onCloseModal()} />
      <div className="modal-content">
        <h3>
          <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)', fontSize: '28px' }} />
          Report Submitted
        </h3>
        <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
          Your report has been submitted to the Bosun. You will be notified when it is acknowledged.
        </p>
        <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={() => portalHandlers.onCloseModal()}>
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default ABOSPortalMainArea;
