import React from 'react';

const DrillsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell-concierge" style={{ color: 'var(--rd)' }}></i>
                    Drills & Training
                    <span className="owner-badge">
                      <i className="fa-solid fa-crown"></i>
                      COORDINATOR
                    </span>
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Drill
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-calendar"></i>
                      Calendar
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dr', 0)}>
                    Drill Schedule
                  </button>
                  <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dr', 1)}>
                    Record Drill
                  </button>
                  <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dr', 2)}>
                    Training Matrix
                  </button>
                  <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dr', 3)}>
                    Toolbox Talks
                  </button>
                </div>
                <div className={`tp${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      C/O coordinates all drills.
                    </strong>
                    Fire/abandon ship monthly (SOLAS), MOB quarterly. All drills must be logged and reported.
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Drills This Month
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        3
                      </div>
                      <div className="sub">
                        Fire, MOB, Pollution
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Overdue
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        1
                      </div>
                      <div className="sub">
                        Abandon ship — 3 days
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Next Drill
                      </h4>
                      <div className="val" style={{ fontSize: '18px', color: 'var(--bl)' }}>
                        13 Jun
                      </div>
                      <div className="sub">
                        Abandon Ship
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Drill Schedule — 2026
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Drill Type
                      </th>
                      <th>
                        SOLAS Req.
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
                    <tr>
                      <td>
                        Fire Drill
                      </td>
                      <td>
                        Monthly
                      </td>
                      <td>
                        05 Jun 2026
                      </td>
                      <td>
                        05 Jul 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Abandon Ship Drill
                      </td>
                      <td>
                        Monthly
                      </td>
                      <td>
                        28 May 2026
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                      <td>
                        <span className="b rd">
                          Overdue
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MOB Drill
                      </td>
                      <td>
                        Quarterly
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        20 Aug 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pollution / SOPEP Drill
                      </td>
                      <td>
                        Quarterly
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                      <td>
                        01 Sep 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Flooding Drill
                      </td>
                      <td>
                        6-Monthly
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Sep 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Security Drill (ISPS)
                      </td>
                      <td>
                        Quarterly
                      </td>
                      <td>
                        10 Apr 2026
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Record Completed Drill
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Drill Type
                      </label>
                      <select>
                        <option>
                          Fire Drill
                        </option>
                        <option>
                          Abandon Ship
                        </option>
                        <option>
                          Man Overboard
                        </option>
                        <option>
                          Pollution / SOPEP
                        </option>
                        <option>
                          Flooding
                        </option>
                        <option>
                          Security (ISPS)
                        </option>
                        <option>
                          Enclosed Space Rescue
                        </option>
                        <option>
                          Helicopter Operations
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Time
                      </label>
                      <input type="time" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Participants
                      </label>
                      <input type="number" placeholder="e.g., 13" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Muster station, Main deck" />
                    </div>
                    <div className="fi">
                      <label>
                        Duration (min)
                      </label>
                      <input type="number" placeholder="e.g., 45" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Scenario
                      </label>
                      <textarea placeholder="e.g., Fire in engine room — smoke detected by fire detection panel zone 3..."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Equipment Used
                      </label>
                      <textarea placeholder="e.g., 2x BA sets, fire hoses station 3 & 5, fire blanket..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Response Time (min)
                      </label>
                      <input type="number" placeholder="e.g., 5" />
                    </div>
                    <div className="fi">
                      <label>
                        Assessment
                      </label>
                      <select>
                        <option>
                          Satisfactory
                        </option>
                        <option>
                          Good
                        </option>
                        <option>
                          Needs Improvement
                        </option>
                        <option>
                          Unsatisfactory
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Observations & Lessons Learned
                      </label>
                      <textarea placeholder="What went well, what needs improvement..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save Drill Record
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Generate Drill Report
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} id="dr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Training Matrix — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Training
                      </th>
                      <th>
                        C/O
                      </th>
                      <th>
                        2/O
                      </th>
                      <th>
                        3/O
                      </th>
                      <th>
                        Bosun
                      </th>
                      <th>
                        AB1
                      </th>
                      <th>
                        AB2
                      </th>
                      <th>
                        AB3
                      </th>
                      <th>
                        OS1
                      </th>
                      <th>
                        OS2
                      </th>
                    </tr>
                    <tr>
                      <td>
                        BA Set Operation
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Hose Handling
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FRC Operation
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        First Aid
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} id="dr-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Toolbox Talks (TBT) Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Topic
                      </th>
                      <th>
                        Conducted By
                      </th>
                      <th>
                        Attendees
                      </th>
                      <th>
                        Duration
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 2026
                      </td>
                      <td>
                        Safe mooring operations — snap-back zones
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        15 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        07 Jun 2026
                      </td>
                      <td>
                        Cargo hold entry — ventilation & gas testing
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        20 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        03 Jun 2026
                      </td>
                      <td>
                        Heat stress awareness — summer operations
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        7
                      </td>
                      <td>
                        15 min
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Schedule New TBT
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Topic
                      </label>
                      <input type="text" placeholder="e.g., Working at height — harness inspection" />
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Conducted By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-plus"></i>
                    Schedule TBT
                  </button>
                </div>
              </div>
    </>
  );
};

export default DrillsScreen;
