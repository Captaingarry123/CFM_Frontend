import React from 'react';

const FamiliarizationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--cy)' }}></i>
                        Onboard Familiarization & Training
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          Record Training
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['fam'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('fam', 0)}>
                        Active Familiarizations
                      </button>
                      <button type="button" className={`tb${(activeTabs['fam'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('fam', 1)}>
                        Training Matrix
                      </button>
                      <button type="button" className={`tb${(activeTabs['fam'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('fam', 2)}>
                        Onboard Drills Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['fam'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('fam', 3)}>
                        Record Training
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['fam'] ?? 0) === 0 ? ' active' : ''}`} id="fam-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Familiarization Records
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Crew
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
                            Progress
                          </th>
                          <th>
                            Completed By
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            May 1
                          </td>
                          <td>
                            Initial + Vessel-Specific
                          </td>
                          <td>
                            <div className="pbar" style={{ width: '120px', display: 'inline-block', verticalAlign: 'middle' }}>
                              <div className="pfill" style={{ width: '100%', background: 'var(--gn)' }}></div>
                            </div>
                            100%
                          </td>
                          <td>
                            C/O Raghavan
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Record
                            </button>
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
                            Apr 15
                          </td>
                          <td>
                            Initial + Engine-Specific
                          </td>
                          <td>
                            <div className="pbar" style={{ width: '120px', display: 'inline-block', verticalAlign: 'middle' }}>
                              <div className="pfill" style={{ width: '100%', background: 'var(--gn)' }}></div>
                            </div>
                            100%
                          </td>
                          <td>
                            C/E Rajendra
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Record
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2/E Ramesh
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            Jun 4 (exp)
                          </td>
                          <td>
                            Planned
                          </td>
                          <td>
                            <div className="pbar" style={{ width: '120px', display: 'inline-block', verticalAlign: 'middle' }}>
                              <div className="pfill" style={{ width: '0%', background: 'var(--bl)' }}></div>
                            </div>
                            0%
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Prepare
                            </button>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Update Familiarization Status
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              2/E Ramesh (Expected Jun 4)
                            </option>
                            <option>
                              C/E Prakash (Expected Jun 8)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Status
                          </label>
                          <select>
                            <option>
                              Not Started
                            </option>
                            <option>
                              In Progress
                            </option>
                            <option>
                              Completed
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Assign Mentor
                          </label>
                          <select>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              C/E Rajendra
                            </option>
                            <option>
                              2/E Hassan
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Update
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['fam'] ?? 0) === 1 ? ' active' : ''}`} id="fam-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Training Matrix — MV DexCentral Pioneer
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Training
                          </th>
                          <th>
                            Frequency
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
                            ECDIS Proficiency
                          </td>
                          <td>
                            Annual
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Enclosed Space Entry
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            Apr 2026
                          </td>
                          <td>
                            Jul 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SOPEP/SMPEP Drill
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            Apr 2026
                          </td>
                          <td>
                            Jul 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cargo Handling (Tanker)
                          </td>
                          <td>
                            Annual
                          </td>
                          <td>
                            Jan 2026
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ISPS Security Training
                          </td>
                          <td>
                            Annual
                          </td>
                          <td>
                            Feb 2026
                          </td>
                          <td>
                            Feb 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First Aid Refresher
                          </td>
                          <td>
                            Annual
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            Dec 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Bridge Team Management
                          </td>
                          <td>
                            Annual
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            May 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Helicopter Operations
                          </td>
                          <td>
                            As Required
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Before offshore ops
                          </td>
                          <td>
                            <span className="b bl">
                              Standby
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['fam'] ?? 0) === 2 ? ' active' : ''}`} id="fam-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Onboard Drills Record
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Scenario
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            Engine room fire — CO2 system
                          </td>
                          <td>
                            All Crew (24)
                          </td>
                          <td>
                            45 min
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            Abandon ship — lifeboat launch
                          </td>
                          <td>
                            All Crew (24)
                          </td>
                          <td>
                            35 min
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            Oil Spill (SOPEP)
                          </td>
                          <td>
                            Bunker spill during transfer
                          </td>
                          <td>
                            Deck + Engine (16)
                          </td>
                          <td>
                            30 min
                          </td>
                          <td>
                            <span className="b gn">
                              Satisfactory
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 15
                          </td>
                          <td>
                            MOB Drill
                          </td>
                          <td>
                            Man overboard — port side
                          </td>
                          <td>
                            Bridge + Deck (12)
                          </td>
                          <td>
                            25 min
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 10
                          </td>
                          <td>
                            Enclosed Space
                          </td>
                          <td>
                            Ballast tank entry rescue
                          </td>
                          <td>
                            Selected (8)
                          </td>
                          <td>
                            40 min
                          </td>
                          <td>
                            <span className="b yl">
                              Fair
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Report
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['fam'] ?? 0) === 3 ? ' active' : ''}`} id="fam-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Record New Training / Drill
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Type
                          </label>
                          <select>
                            <option>
                              Onboard Training
                            </option>
                            <option>
                              Safety Drill
                            </option>
                            <option>
                              Familiarization
                            </option>
                            <option>
                              CBT Completion
                            </option>
                            <option>
                              Toolbox Talk
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Subject / Drill Name
                          </label>
                          <select>
                            <option>
                              Fire Drill
                            </option>
                            <option>
                              Abandon Ship
                            </option>
                            <option>
                              MOB Drill
                            </option>
                            <option>
                              Oil Spill (SOPEP)
                            </option>
                            <option>
                              Enclosed Space Entry
                            </option>
                            <option>
                              ISPS Security
                            </option>
                            <option>
                              Cargo Emergency
                            </option>
                            <option>
                              Steering Gear Failure
                            </option>
                            <option>
                              Helicopter Operations
                            </option>
                            <option>
                              Medical Emergency
                            </option>
                            <option>
                              Custom — Enter Below
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Duration (minutes)
                          </label>
                          <input type="number" placeholder="e.g., 45" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Conducted By
                          </label>
                          <select>
                            <option>
                              Master — Capt. Mehta
                            </option>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              C/E Rajendra
                            </option>
                            <option>
                              2/O Tanaka
                            </option>
                            <option>
                              3/O Fernandez
                            </option>
                            <option>
                              SSO/CSO
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Participants
                          </label>
                          <select>
                            <option>
                              All Crew
                            </option>
                            <option>
                              Officers Only
                            </option>
                            <option>
                              Deck Department
                            </option>
                            <option>
                              Engine Department
                            </option>
                            <option>
                              Catering
                            </option>
                            <option>
                              Selected — Specify Below
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Rating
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
                              Fair
                            </option>
                            <option>
                              Needs Improvement
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Scenario / Description
                          </label>
                          <textarea placeholder="Describe the drill scenario or training content..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Observations & Lessons Learned
                          </label>
                          <textarea placeholder="Note any observations, areas for improvement, or corrective actions..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Record
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit to Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Report
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default FamiliarizationScreen;
