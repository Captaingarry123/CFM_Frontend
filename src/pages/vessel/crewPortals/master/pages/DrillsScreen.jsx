import React from 'react';

const DrillsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-fire-extinguisher" style={{ color: 'var(--rd)' }}></i>
                        Drills & Exercises
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['drl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('drl', 0)}>
                        Drill Schedule
                      </button>
                      <button type="button" className={`tb${(activeTabs['drl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('drl', 1)}>
                        Record Drill
                      </button>
                      <button type="button" className={`tb${(activeTabs['drl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('drl', 2)}>
                        Drill History
                      </button>
                      <button type="button" className={`tb${(activeTabs['drl'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('drl', 3)}>
                        SOLAS Requirements
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['drl'] ?? 0) === 0 ? ' active' : ''}`} id="drl-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Upcoming Drill Schedule
                      </h4>
                      <div className="info-bar" style={{ background: '#FFEBEE', borderColor: '#E53935' }}>
                        <i className="fa-solid fa-calendar-check" style={{ color: '#C62828' }}></i>
                        <strong>
                          SOLAS Requirements:
                        </strong>
                        Fire drill & abandon ship — monthly. MOB — quarterly. Oil spill (SOPEP) — quarterly. Enclosed space rescue — quarterly.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Drill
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
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-fire" style={{ color: 'var(--rd)' }}></i>
                            Fire Drill
                          </td>
                          <td>
                            SOLAS III/19
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Jul 1
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="Fire Drill (Jul 1)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-life-ring" style={{ color: 'var(--yl)' }}></i>
                            Abandon Ship
                          </td>
                          <td>
                            SOLAS III/19
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Jul 1
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="Abandon Ship (Jul 1)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-person-drowning" style={{ color: 'var(--bl)' }}></i>
                            Man Overboard
                          </td>
                          <td>
                            SOLAS III/19
                          </td>
                          <td>
                            May 15
                          </td>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            <span className="b yl">
                              Due Soon
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm" data-prefill="Man Overboard (Due Jun 15)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-oil-can" style={{ color: 'var(--cy)' }}></i>
                            Oil Spill (SOPEP)
                          </td>
                          <td>
                            MARPOL
                          </td>
                          <td>
                            May 25
                          </td>
                          <td>
                            Aug 25
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="Oil Spill / SOPEP (Aug 25)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-box-open" style={{ color: 'var(--vt)' }}></i>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            SOLAS XI-1/7
                          </td>
                          <td>
                            May 10
                          </td>
                          <td>
                            Aug 10
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="Enclosed Space Rescue (Aug 10)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-ship" style={{ color: 'var(--bl)' }}></i>
                            Steering Gear Failure
                          </td>
                          <td>
                            SOLAS V/26
                          </td>
                          <td>
                            Apr 20
                          </td>
                          <td>
                            Jul 20
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="Steering Gear Failure (Jul 20)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-lock" style={{ color: 'var(--yl)' }}></i>
                            ISPS Security Drill
                          </td>
                          <td>
                            ISPS Code
                          </td>
                          <td>
                            May 5
                          </td>
                          <td>
                            Aug 5
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="ISPS Security Drill (Aug 5)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-helicopter" style={{ color: 'var(--pk)' }}></i>
                            Helicopter Operations
                          </td>
                          <td>
                            As Required
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Before ops
                          </td>
                          <td>
                            <span className="b gy">
                              N/A
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" data-prefill="Helicopter Operations (Before ops)" onClick={() => onOpenModal('modal-schedule-drill')}>
                              Schedule
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['drl'] ?? 0) === 1 ? ' active' : ''}`} id="drl-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Record Drill / Exercise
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
                              Abandon Ship Drill
                            </option>
                            <option>
                              Man Overboard (MOB)
                            </option>
                            <option>
                              Oil Spill (SOPEP/SMPEP)
                            </option>
                            <option>
                              Enclosed Space Rescue
                            </option>
                            <option>
                              Steering Gear Failure
                            </option>
                            <option>
                              ISPS Security Drill
                            </option>
                            <option>
                              Helicopter Operations
                            </option>
                            <option>
                              Cargo Emergency
                            </option>
                            <option>
                              Medical Emergency
                            </option>
                            <option>
                              Collision / Grounding
                            </option>
                            <option>
                              Blackout Recovery
                            </option>
                            <option>
                              Custom Drill
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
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
                            Scenario Description
                          </label>
                          <input type="text" placeholder="e.g., Fire in engine room - CO2 release" />
                        </div>
                        <div className="fi">
                          <label>
                            Conducted By
                          </label>
                          <select>
                            <option>
                              Master
                            </option>
                            <option>
                              C/O
                            </option>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/O
                            </option>
                            <option>
                              SSO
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
                              Selected Crew
                            </option>
                          </select>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Drill Assessment
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Item
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Comment
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Muster time (target &lt;4 min)
                          </td>
                          <td>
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
                          </td>
                          <td>
                            <input type="text" placeholder="Actual time..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment readiness
                          </td>
                          <td>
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
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Communication effectiveness
                          </td>
                          <td>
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
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew response & knowledge
                          </td>
                          <td>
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
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Overall drill rating
                          </td>
                          <td>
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
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                      </tbody></table>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Observations & Lessons Learned
                          </label>
                          <textarea rows="4" placeholder="Record any observations, deficiencies, or lessons learned..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Drill Record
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
                    <div className={`tp${(activeTabs['drl'] ?? 0) === 2 ? ' active' : ''}`} id="drl-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Drill History — Last 6 Months
                      </h4>
                      <table className="tbl"><tbody>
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
                            Crew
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
                            ER fire — CO2
                          </td>
                          <td>
                            24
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
                              View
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
                            Lifeboat launch
                          </td>
                          <td>
                            24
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
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            SOPEP
                          </td>
                          <td>
                            Bunker spill
                          </td>
                          <td>
                            16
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
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 15
                          </td>
                          <td>
                            MOB
                          </td>
                          <td>
                            Port side MOB
                          </td>
                          <td>
                            12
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
                              View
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
                            Ballast tank rescue
                          </td>
                          <td>
                            8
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
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 5
                          </td>
                          <td>
                            ISPS Security
                          </td>
                          <td>
                            Unauthorized boarding
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            30 min
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 1
                          </td>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            Accommodation fire
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            40 min
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 1
                          </td>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            Liferaft deploy
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            30 min
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['drl'] ?? 0) === 3 ? ' active' : ''}`} id="drl-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        SOLAS / Regulatory Drill Requirements
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Drill / Exercise
                          </th>
                          <th>
                            Regulation
                          </th>
                          <th>
                            Frequency
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Our Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            SOLAS III/19.3
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            All crew
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            SOLAS III/19.3
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            All crew
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Man Overboard
                          </td>
                          <td>
                            SOLAS III/19.3
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            Bridge + Deck
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SOPEP / Oil Spill
                          </td>
                          <td>
                            MARPOL I/26
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            Deck + Engine
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Enclosed Space
                          </td>
                          <td>
                            SOLAS XI-1/7
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            Selected
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Steering Gear Failure
                          </td>
                          <td>
                            SOLAS V/26
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            Bridge + Engine
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Blackout Recovery
                          </td>
                          <td>
                            ISM Code
                          </td>
                          <td>
                            Semi-Annual
                          </td>
                          <td>
                            Engine
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ISPS Security
                          </td>
                          <td>
                            ISPS Code A/13
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            All crew
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50', marginTop: '14px' }}>
                        <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                        All SOLAS drill requirements are current and compliant for MV DexCentral Pioneer.
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default DrillsScreen;
