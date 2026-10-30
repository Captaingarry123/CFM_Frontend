import React from 'react';

const SafetyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved" style={{ color: 'var(--danger)' }}></i>
                        Safety & Compliance
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['sf'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sf', 0)}>
                        Safety Dashboard
                      </button>
                      <button type="button" className={`tb${(activeTabs['sf'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sf', 1)}>
                        Incident Reports
                      </button>
                      <button type="button" className={`tb${(activeTabs['sf'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sf', 2)}>
                        Near-Miss Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['sf'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sf', 3)}>
                        Safety Equipment
                      </button>
                      <button type="button" className={`tb${(activeTabs['sf'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('sf', 4)}>
                        Risk Assessments
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sf'] ?? 0) === 0 ? ' active' : ''}`} id="sf-0">
                      <div className="section-title">
                        <i className="fa-solid fa-hard-hat"></i>
                        Safety & Compliance Dashboard
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Days Without LTI
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            847
                          </div>
                          <div className="kpi-sub">
                            Last LTI: 12 Feb 2024
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Near-Misses (YTD)
                          </div>
                          <div className="kpi-val">
                            14
                          </div>
                          <div className="kpi-sub">
                            All investigated & closed
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Safety Drills (Q2)
                          </div>
                          <div className="kpi-val">
                            12/12
                          </div>
                          <div className="kpi-sub">
                            Fire, abandon, man overboard
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            SIRE/CDI Score
                          </div>
                          <div className="kpi-val">
                            92%
                          </div>
                          <div className="kpi-sub">
                            Last SIRE: 15 May 2026
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Upcoming Safety Activities
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Activity
                            </th>
                            <th>
                              Responsible
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              07 Jun
                            </td>
                            <td>
                              Weekly Fire & Safety Round
                            </td>
                            <td>
                              C/E + Safety Officer
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Tomorrow
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              08 Jun
                            </td>
                            <td>
                              Emergency Fire Pump Drill
                            </td>
                            <td>
                              2/E
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              10 Jun
                            </td>
                            <td>
                              Abandon Ship Drill
                            </td>
                            <td>
                              Master
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              12 Jun
                            </td>
                            <td>
                              ER CO₂ System Inspection
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sf'] ?? 0) === 1 ? ' active' : ''}`} id="sf-1">
                      <div className="section-title">
                        <i className="fa-solid fa-file-medical"></i>
                        Incident Reports
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Report #
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Type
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
                              IR-2026-003
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              First Aid
                            </td>
                            <td>
                              Engine Room
                            </td>
                            <td>
                              Minor burn during hot surface contact — FO pipe
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Minor
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              IR-2026-002
                            </td>
                            <td>
                              15 Apr
                            </td>
                            <td>
                              Property Damage
                            </td>
                            <td>
                              Workshop
                            </td>
                            <td>
                              Lathe tool breakage — no injury
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Negligible
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Report New Incident
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date/Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fg">
                          <label>
                            Type
                          </label>
                          <select>
                            <option>
                              Near-Miss
                            </option>
                            <option>
                              First Aid
                            </option>
                            <option>
                              Medical Treatment
                            </option>
                            <option>
                              Property Damage
                            </option>
                            <option>
                              Environmental
                            </option>
                            <option>
                              LTI
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Location
                          </label>
                          <input type="text" placeholder="Where did it occur?" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Description
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea placeholder="Detailed description of the incident..."></textarea>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Immediate Action Taken
                          </label>
                          <textarea placeholder="What was done immediately?"></textarea>
                        </div>
                        <div className="fg">
                          <label>
                            Root Cause (preliminary)
                          </label>
                          <textarea placeholder="Initial assessment of root cause..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-file-circle-plus"></i>
                        Submit Incident Report
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sf'] ?? 0) === 2 ? ' active' : ''}`} id="sf-2">
                      <div className="section-title">
                        <i className="fa-solid fa-eye"></i>
                        Near-Miss Log
                      </div>
                      <table className="tbl">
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
                              Reported By
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              NM-2026-014
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Engine Room
                            </td>
                            <td>
                              Oil spray from loose flange on FO heater drain line
                            </td>
                            <td>
                              Oiler Garcia
                            </td>
                            <td>
                              Flange re-torqued, lagging replaced
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              NM-2026-013
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              ER Workshop
                            </td>
                            <td>
                              Grinding disc crack found during pre-use check
                            </td>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              Disc replaced, batch checked
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              NM-2026-012
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              Pump Room
                            </td>
                            <td>
                              Missing guardrail bolt on platform level 2
                            </td>
                            <td>
                              4/E Tanaka
                            </td>
                            <td>
                              Bolt replaced, all guardrails checked
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sf'] ?? 0) === 3 ? ' active' : ''}`} id="sf-3">
                      <div className="section-title">
                        <i className="fa-solid fa-fire-extinguisher"></i>
                        Safety Equipment Inventory
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Qty
                            </th>
                            <th>
                              Last Inspection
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
                              ER CO₂ Fixed System
                            </td>
                            <td>
                              CO₂ Room
                            </td>
                            <td>
                              82 bottles
                            </td>
                            <td>
                              Mar 2024
                            </td>
                            <td>
                              Mar 2026 (overdue flag)
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Inspection Due
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fire Extinguishers (CO₂)
                            </td>
                            <td>
                              Engine Room (8 units)
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Sep
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fire Extinguishers (Foam)
                            </td>
                            <td>
                              Engine Room (4 units)
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Sep
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              EEBD (Emergency Escape)
                            </td>
                            <td>
                              ER exits (6 units)
                            </td>
                            <td>
                              6
                            </td>
                            <td>
                              15 May
                            </td>
                            <td>
                              15 Aug
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              SCBA Sets
                            </td>
                            <td>
                              Fire Station / ER
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              20 May
                            </td>
                            <td>
                              20 Aug
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fire Hoses
                            </td>
                            <td>
                              ER (6 stations)
                            </td>
                            <td>
                              6
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Gas Detectors (portable)
                            </td>
                            <td>
                              Safety Locker
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul (monthly cal)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sf'] ?? 0) === 4 ? ' active' : ''}`} id="sf-4">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-list"></i>
                        Risk Assessments
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              RA #
                            </th>
                            <th>
                              Task
                            </th>
                            <th>
                              Risk Level
                            </th>
                            <th>
                              Last Reviewed
                            </th>
                            <th>
                              Next Review
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              RA-ENG-001
                            </td>
                            <td>
                              Main Engine Crankcase Inspection
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              Sep 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-002
                            </td>
                            <td>
                              Enclosed Space Entry — Ballast Tanks
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              Apr 2026
                            </td>
                            <td>
                              Oct 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-003
                            </td>
                            <td>
                              Hot Work in Engine Room
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              May 2026
                            </td>
                            <td>
                              Nov 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-004
                            </td>
                            <td>
                              FO/LO Purifier Overhaul
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Medium
                              </span>
                            </td>
                            <td>
                              Feb 2026
                            </td>
                            <td>
                              Aug 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-005
                            </td>
                            <td>
                              Auxiliary Engine Piston Pull
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Medium
                              </span>
                            </td>
                            <td>
                              Jan 2026
                            </td>
                            <td>
                              Jul 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default SafetyScreen;
