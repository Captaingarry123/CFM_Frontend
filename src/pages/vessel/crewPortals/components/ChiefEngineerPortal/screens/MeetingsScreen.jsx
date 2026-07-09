import React from 'react';

const MeetingsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-users" style={{ color: 'var(--brand)' }}></i>
                        Meetings & TBT
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mt', 0)}>
                        Safety Meetings
                      </button>
                      <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mt', 1)}>
                        Toolbox Talks
                      </button>
                      <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mt', 2)}>
                        Schedule New
                      </button>
                      <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mt', 3)}>
                        Minutes Archive
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} id="mt-0">
                      <div className="section-title">
                        <i className="fa-solid fa-users"></i>
                        Safety Committee Meetings
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Attendees
                            </th>
                            <th>
                              Key Topics
                            </th>
                            <th>
                              Action Items
                            </th>
                            <th>
                              Minutes
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              Master, C/E, C/O, 2/E, Bosun, Safety Off.
                            </td>
                            <td>
                              FO Sep repair, ER ventilation, PTW compliance
                            </td>
                            <td>
                              3 items (2 closed, 1 open)
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 May
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              Master, C/E, C/O, 2/E, Bosun
                            </td>
                            <td>
                              SIRE prep, near-miss trends, drill schedule Q2
                            </td>
                            <td>
                              4 items (all closed)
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
                    <div className={`tp${(activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} id="mt-1">
                      <div className="section-title">
                        <i className="fa-solid fa-wrench"></i>
                        Toolbox Talks
                      </div>
                      <table className="tbl">
                        <thead>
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
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              Hot Work Safety — FO Separator Welding
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              3/E, Fitter, 2 Oilers
                            </td>
                            <td>
                              15 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              LOTO Procedures Refresher
                            </td>
                            <td>
                              2/E Chen Wei
                            </td>
                            <td>
                              Engine Dept (8 pax)
                            </td>
                            <td>
                              20 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              Enclosed Space Entry — Awareness
                            </td>
                            <td>
                              C/O (with C/E support)
                            </td>
                            <td>
                              All crew (24 pax)
                            </td>
                            <td>
                              25 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Chemical Handling — Boiler Treatment
                            </td>
                            <td>
                              4/E Yuki Tanaka
                            </td>
                            <td>
                              Engine Dept (8 pax)
                            </td>
                            <td>
                              15 min
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Record Toolbox Talk
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            Topic
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" placeholder="TBT topic" />
                        </div>
                        <div className="fg">
                          <label>
                            Conducted By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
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
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Attendees
                          </label>
                          <input type="text" placeholder="e.g. Engine Dept (8 pax)" />
                        </div>
                        <div className="fg">
                          <label>
                            Duration (min)
                          </label>
                          <input type="number" placeholder="15" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Key Points Discussed
                        </label>
                        <textarea placeholder="Summary of points covered..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record TBT
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} id="mt-2">
                      <div className="section-title">
                        <i className="fa-solid fa-calendar-plus"></i>
                        Schedule Meeting / TBT
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Monthly Safety Committee Meeting
                            </option>
                            <option>
                              Engine Department Meeting
                            </option>
                            <option>
                              Toolbox Talk
                            </option>
                            <option>
                              Pre-Job Briefing
                            </option>
                            <option>
                              Emergency Drill Debrief
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Topic / Agenda
                          </label>
                          <input type="text" placeholder="Meeting topic or agenda items" />
                        </div>
                        <div className="fg">
                          <label>
                            Required Attendees
                          </label>
                          <select multiple style={{ height: '80px' }}>
                            <option>
                              Master
                            </option>
                            <option>
                              C/E
                            </option>
                            <option>
                              C/O
                            </option>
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
                              ETO
                            </option>
                            <option>
                              Bosun
                            </option>
                            <option>
                              All Engine Dept
                            </option>
                            <option>
                              All Crew
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Notes
                        </label>
                        <textarea placeholder="Pre-meeting notes or preparation required..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-calendar-check"></i>
                        Schedule
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} id="mt-3">
                      <div className="section-title">
                        <i className="fa-solid fa-folder-open"></i>
                        Minutes Archive
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Ref
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              01 Jun 2026
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              MSM-2026-06
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved by Master
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                PDF
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 May 2026
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              MSM-2026-05
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved by Master
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                PDF
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Apr 2026
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              MSM-2026-04
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved by Master
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                PDF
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

export default MeetingsScreen;
