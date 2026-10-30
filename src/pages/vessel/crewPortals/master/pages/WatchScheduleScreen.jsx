import React from 'react';

const WatchScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--vt)' }}></i>
                        Watch Schedule & Rotation
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-calendar-days"></i>
                          Print Schedule
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ws', 0)}>
                        Current Schedule
                      </button>
                      <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ws', 1)}>
                        Weekly Planner
                      </button>
                      <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ws', 2)}>
                        Overtime Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ws', 3)}>
                        Port Watch
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                      <div className="info-bar" style={{ background: '#EDE7F6', borderColor: '#7E57C2' }}>
                        <i className="fa-solid fa-info-circle" style={{ color: '#4527A0' }}></i>
                        <strong>
                          Watch System:
                        </strong>
                        4-on / 8-off for navigation watches. 6-on / 6-off for engine (UMS mode). Port watches as per Master's orders.
                      </div>
                      <h4 style={{ marginBottom: '10px' }}>
                        Bridge Watch — At Sea
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Period
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Lookout
                          </th>
                          <th>
                            Helmsman
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Rest Compliant
                          </th>
                        </tr>
                        <tr>
                          <td>
                            0000–0400
                          </td>
                          <td>
                            2/O Tanaka
                          </td>
                          <td>
                            OS Alam
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            <span className="b bl">
                              Night
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0400–0800
                          </td>
                          <td>
                            3/O Fernandez
                          </td>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            AB Mendoza
                          </td>
                          <td>
                            <span className="b yl">
                              Dawn
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0800–1200
                          </td>
                          <td>
                            C/O Raghavan
                          </td>
                          <td>
                            AB Osei
                          </td>
                          <td>
                            AB Diaz
                          </td>
                          <td>
                            <span className="b gn">
                              Day
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1200–1600
                          </td>
                          <td>
                            2/O Tanaka
                          </td>
                          <td>
                            OS Alam
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            <span className="b gn">
                              Day
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1600–2000
                          </td>
                          <td>
                            3/O Fernandez
                          </td>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            AB Mendoza
                          </td>
                          <td>
                            <span className="b yl">
                              Evening
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2000–0000
                          </td>
                          <td>
                            C/O Raghavan
                          </td>
                          <td>
                            AB Park
                          </td>
                          <td>
                            AB Diaz
                          </td>
                          <td>
                            <span className="b bl">
                              Night
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Engine Room Watch — UMS Mode
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Period
                          </th>
                          <th>
                            Duty Engineer
                          </th>
                          <th>
                            Oiler
                          </th>
                          <th>
                            UMS Status
                          </th>
                          <th>
                            Alarms
                          </th>
                        </tr>
                        <tr>
                          <td>
                            0000–0600
                          </td>
                          <td>
                            3/E Petrov
                          </td>
                          <td>
                            Oiler Ramos
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            0 pending
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0600–1200
                          </td>
                          <td>
                            2/E Hassan
                          </td>
                          <td>
                            Oiler Bakshi
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            0 pending
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1200–1800
                          </td>
                          <td>
                            3/E Petrov
                          </td>
                          <td>
                            Oiler Ramos
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            0 pending
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1800–0000
                          </td>
                          <td>
                            2/E Hassan
                          </td>
                          <td>
                            Oiler Bakshi
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            0 pending
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Weekly Work & Watch Planner
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Mon
                          </th>
                          <th>
                            Tue
                          </th>
                          <th>
                            Wed
                          </th>
                          <th>
                            Thu
                          </th>
                          <th>
                            Fri
                          </th>
                          <th>
                            Sat
                          </th>
                          <th>
                            Sun
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              C/O Raghavan
                            </strong>
                          </td>
                          <td>
                            W+Cargo
                          </td>
                          <td>
                            W+Maint
                          </td>
                          <td>
                            W+Drill
                          </td>
                          <td>
                            W+Cargo
                          </td>
                          <td>
                            W+Maint
                          </td>
                          <td>
                            W
                          </td>
                          <td>
                            W
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/O Tanaka
                            </strong>
                          </td>
                          <td>
                            W+Nav
                          </td>
                          <td>
                            W+Nav
                          </td>
                          <td>
                            W+Drill
                          </td>
                          <td>
                            W+Nav
                          </td>
                          <td>
                            W+Nav
                          </td>
                          <td>
                            W
                          </td>
                          <td>
                            W
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3/O Fernandez
                            </strong>
                          </td>
                          <td>
                            W+Safety
                          </td>
                          <td>
                            W+Safety
                          </td>
                          <td>
                            W+Drill
                          </td>
                          <td>
                            W+Safety
                          </td>
                          <td>
                            W+Safety
                          </td>
                          <td>
                            W
                          </td>
                          <td>
                            W
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bosun Osei
                            </strong>
                          </td>
                          <td>
                            Deck Maint
                          </td>
                          <td>
                            Deck Maint
                          </td>
                          <td>
                            Drill
                          </td>
                          <td>
                            Deck Maint
                          </td>
                          <td>
                            Deck Maint
                          </td>
                          <td>
                            Day Work
                          </td>
                          <td>
                            Rest
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/E Hassan
                            </strong>
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            Drill+ER
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3/E Petrov
                            </strong>
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            Drill+ER
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                          <td>
                            ER Watch
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text2)' }}>
                        W = Navigation Watch | Maint = Maintenance | Nav = Navigation Duties | Drill = Scheduled Drill
                      </div>
                      <h4 style={{ marginTop: '16px' }}>
                        Edit Weekly Plan
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Select Crew
                          </label>
                          <select>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              2/O Tanaka
                            </option>
                            <option>
                              3/O Fernandez
                            </option>
                            <option>
                              Bosun Osei
                            </option>
                            <option>
                              2/E Hassan
                            </option>
                            <option>
                              3/E Petrov
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Day
                          </label>
                          <select>
                            <option>
                              Monday
                            </option>
                            <option>
                              Tuesday
                            </option>
                            <option>
                              Wednesday
                            </option>
                            <option>
                              Thursday
                            </option>
                            <option>
                              Friday
                            </option>
                            <option>
                              Saturday
                            </option>
                            <option>
                              Sunday
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Activity
                          </label>
                          <select>
                            <option>
                              Watch Only
                            </option>
                            <option>
                              Watch + Cargo
                            </option>
                            <option>
                              Watch + Maintenance
                            </option>
                            <option>
                              Watch + Navigation
                            </option>
                            <option>
                              Watch + Safety
                            </option>
                            <option>
                              Watch + Drill
                            </option>
                            <option>
                              Day Work
                            </option>
                            <option>
                              Rest Day
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Update Plan
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Monthly Overtime Record — June 2026
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Regular Hrs
                          </th>
                          <th>
                            OT Hrs
                          </th>
                          <th>
                            Total Hrs
                          </th>
                          <th>
                            Reason
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            240
                          </td>
                          <td>
                            18
                          </td>
                          <td>
                            258
                          </td>
                          <td>
                            Cargo ops + drill prep
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            240
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            252
                          </td>
                          <td>
                            Navigation + chart corrections
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B. Osei
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            240
                          </td>
                          <td>
                            22
                          </td>
                          <td>
                            262
                          </td>
                          <td>
                            Deck maintenance
                          </td>
                          <td>
                            <span className="b yl">
                              Pending
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            240
                          </td>
                          <td>
                            16
                          </td>
                          <td>
                            256
                          </td>
                          <td>
                            Engine maintenance
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A. Petrov
                          </td>
                          <td>
                            3/E
                          </td>
                          <td>
                            240
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            250
                          </td>
                          <td>
                            Purifier overhaul
                          </td>
                          <td>
                            <span className="b yl">
                              Pending
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Overtime
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              S. Raghavan — C/O
                            </option>
                            <option>
                              K. Tanaka — 2/O
                            </option>
                            <option>
                              R. Fernandez — 3/O
                            </option>
                            <option>
                              B. Osei — Bosun
                            </option>
                            <option>
                              M. Hassan — 2/E
                            </option>
                            <option>
                              A. Petrov — 3/E
                            </option>
                            <option>
                              J. Santos — ETO
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            OT Hours
                          </label>
                          <input type="number" step="0.5" placeholder="e.g., 2.5" />
                        </div>
                        <div className="fi">
                          <label>
                            Reason
                          </label>
                          <select>
                            <option>
                              Cargo Operations
                            </option>
                            <option>
                              Drill / Exercise
                            </option>
                            <option>
                              Maintenance / Repair
                            </option>
                            <option>
                              Navigation Duties
                            </option>
                            <option>
                              Arrival / Departure
                            </option>
                            <option>
                              Emergency
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Details
                          </label>
                          <textarea placeholder="Describe the overtime work..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check"></i>
                          Approve & Record
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} id="ws-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Port Watch Schedule — Fujairah (Expected Jun 4–10)
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-anchor" style={{ color: '#E65100' }}></i>
                        Port watches differ from sea watches. Gangway watch, cargo watch, and security watch must be maintained 24/7.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Watch Type
                          </th>
                          <th>
                            Period
                          </th>
                          <th>
                            Assigned
                          </th>
                          <th>
                            Duties
                          </th>
                        </tr>
                        <tr>
                          <td rowSpan="3">
                            <strong>
                              Gangway Watch
                            </strong>
                          </td>
                          <td>
                            0000–0800
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            Access control, visitor log, ISPS
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0800–1600
                          </td>
                          <td>
                            AB Mendoza
                          </td>
                          <td>
                            Access control, visitor log, ISPS
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1600–0000
                          </td>
                          <td>
                            AB Park
                          </td>
                          <td>
                            Access control, visitor log, ISPS
                          </td>
                        </tr>
                        <tr>
                          <td rowSpan="3">
                            <strong>
                              Cargo Watch
                            </strong>
                          </td>
                          <td>
                            0000–0800
                          </td>
                          <td>
                            3/O Fernandez + Pumpman
                          </td>
                          <td>
                            Cargo loading monitoring
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0800–1600
                          </td>
                          <td>
                            C/O Raghavan + Pumpman
                          </td>
                          <td>
                            Cargo loading, surveys
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1600–0000
                          </td>
                          <td>
                            2/O Tanaka + Pumpman
                          </td>
                          <td>
                            Cargo loading monitoring
                          </td>
                        </tr>
                        <tr>
                          <td rowSpan="2">
                            <strong>
                              Engine Duty
                            </strong>
                          </td>
                          <td>
                            0600–1800
                          </td>
                          <td>
                            2/E Hassan
                          </td>
                          <td>
                            Cargo pump monitoring, loading rate
                          </td>
                        </tr>
                        <tr>
                          <td>
                            1800–0600
                          </td>
                          <td>
                            3/E Petrov
                          </td>
                          <td>
                            Cargo pump monitoring
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Set Port Watch Schedule
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" defaultValue="Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Port Arrival
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Expected Departure
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Operations
                          </label>
                          <select>
                            <option>
                              Cargo Loading
                            </option>
                            <option>
                              Cargo Discharge
                            </option>
                            <option>
                              Bunkering Only
                            </option>
                            <option>
                              Dry Dock
                            </option>
                            <option>
                              Anchorage
                            </option>
                            <option>
                              STS Operations
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            ISPS Level
                          </label>
                          <select defaultValue={"Level 1 — Normal"}>
                            <option>
                              Level 1 — Normal
                            </option>
                            <option>
                              Level 2 — Heightened
                            </option>
                            <option>
                              Level 3 — Exceptional
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Shore Leave Permitted?
                          </label>
                          <select defaultValue={"Yes"}>
                            <option>
                              Yes
                            </option>
                            <option>
                              No
                            </option>
                            <option>
                              Restricted
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Save Port Watch Plan
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default WatchScheduleScreen;
