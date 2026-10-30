import React from 'react';

const PmsOverviewScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gears" style={{ color: 'var(--yl)' }}></i>
                        Planned Maintenance System (PMS)
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-file-export"></i>
                          Export
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['pms'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pms', 0)}>
                        PMS Dashboard
                      </button>
                      <button type="button" className={`tb${(activeTabs['pms'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pms', 1)}>
                        Overdue Jobs
                      </button>
                      <button type="button" className={`tb${(activeTabs['pms'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pms', 2)}>
                        Create Job
                      </button>
                      <button type="button" className={`tb${(activeTabs['pms'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pms', 3)}>
                        Class Surveys
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pms'] ?? 0) === 0 ? ' active' : ''}`} id="pms-0">
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            94%
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            PMS Compliance
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--rd)' }}>
                            3
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Overdue Jobs
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--yl)' }}>
                            12
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Due This Month
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            156
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Completed (2026)
                          </div>
                        </div>
                      </div>
                      <h4>
                        PMS Status by Department
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Department
                          </th>
                          <th>
                            Total Jobs
                          </th>
                          <th>
                            Completed
                          </th>
                          <th>
                            Due
                          </th>
                          <th>
                            Overdue
                          </th>
                          <th>
                            Compliance
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Deck
                          </td>
                          <td>
                            85
                          </td>
                          <td>
                            80
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            <span className="b gn">
                              94%
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Engine
                          </td>
                          <td>
                            120
                          </td>
                          <td>
                            112
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            <span className="b gn">
                              93%
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Equipment
                          </td>
                          <td>
                            45
                          </td>
                          <td>
                            44
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <span className="b gn">
                              98%
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Navigation
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            29
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <span className="b gn">
                              97%
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Total
                            </strong>
                          </td>
                          <td>
                            <strong>
                              280
                            </strong>
                          </td>
                          <td>
                            <strong>
                              265
                            </strong>
                          </td>
                          <td>
                            <strong>
                              12
                            </strong>
                          </td>
                          <td>
                            <strong>
                              3
                            </strong>
                          </td>
                          <td>
                            <span className="b gn">
                              <strong>
                                94%
                              </strong>
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick PMS Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Department
                          </label>
                          <select>
                            <option>
                              All
                            </option>
                            <option>
                              Deck
                            </option>
                            <option>
                              Engine
                            </option>
                            <option>
                              Safety Equipment
                            </option>
                            <option>
                              Navigation
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Filter
                          </label>
                          <select>
                            <option>
                              All Jobs
                            </option>
                            <option>
                              Overdue Only
                            </option>
                            <option>
                              Due This Week
                            </option>
                            <option>
                              Due This Month
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              View Jobs
                            </option>
                            <option>
                              Export Report
                            </option>
                            <option>
                              Send Status to Shore
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-filter"></i>
                        Apply
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pms'] ?? 0) === 1 ? ' active' : ''}`} id="pms-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Overdue PMS Jobs
                      </h4>
                      <table className="tbl"><tbody>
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
                            Due
                          </th>
                          <th>
                            Days Overdue
                          </th>
                          <th>
                            Dept
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            PMS-1245
                          </td>
                          <td>
                            ME Cylinder Lube Oil
                          </td>
                          <td>
                            Analysis & top-up
                          </td>
                          <td>
                            May 31
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            Engine
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Complete
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS-1238
                          </td>
                          <td>
                            FO Purifier #2
                          </td>
                          <td>
                            Overhaul — bowl assembly
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            Engine
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Complete
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS-1230
                          </td>
                          <td>
                            Fore Peak Tank
                          </td>
                          <td>
                            Internal inspection
                          </td>
                          <td>
                            May 25
                          </td>
                          <td>
                            9
                          </td>
                          <td>
                            Deck
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Complete
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Complete PMS Job
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Job Reference
                          </label>
                          <select>
                            <option>
                              PMS-1245 — ME Cylinder Lube
                            </option>
                            <option>
                              PMS-1238 — FO Purifier #2
                            </option>
                            <option>
                              PMS-1230 — FP Tank Inspection
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Completion Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Done By
                          </label>
                          <select>
                            <option>
                              C/E Rajendra
                            </option>
                            <option>
                              2/E Hassan
                            </option>
                            <option>
                              3/E Petrov
                            </option>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              Bosun Osei
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Work Done Description
                          </label>
                          <textarea placeholder="Describe work done, readings taken, parts used..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Running Hours (if applicable)
                          </label>
                          <input type="number" placeholder="e.g., 12450" />
                        </div>
                        <div className="fi">
                          <label>
                            Next Due
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Spare Parts Used
                          </label>
                          <input type="text" placeholder="Part numbers..." />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Mark Completed
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pms'] ?? 0) === 2 ? ' active' : ''}`} id="pms-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Create New PMS Job
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Equipment
                          </label>
                          <input type="text" placeholder="e.g., Main Engine, Cargo Pump #1" />
                        </div>
                        <div className="fi">
                          <label>
                            Department
                          </label>
                          <select>
                            <option>
                              Deck
                            </option>
                            <option>
                              Engine
                            </option>
                            <option>
                              Safety Equipment
                            </option>
                            <option>
                              Navigation
                            </option>
                            <option>
                              Electrical
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Task Type
                          </label>
                          <select>
                            <option>
                              Inspection
                            </option>
                            <option>
                              Overhaul
                            </option>
                            <option>
                              Replacement
                            </option>
                            <option>
                              Testing
                            </option>
                            <option>
                              Calibration
                            </option>
                            <option>
                              Lubrication
                            </option>
                            <option>
                              Cleaning
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Frequency
                          </label>
                          <select>
                            <option>
                              Monthly
                            </option>
                            <option>
                              Quarterly
                            </option>
                            <option>
                              Semi-Annual
                            </option>
                            <option>
                              Annual
                            </option>
                            <option>
                              Running Hours Based
                            </option>
                            <option>
                              One-Time
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Due Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Assigned To
                          </label>
                          <select>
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
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              Bosun
                            </option>
                            <option>
                              ETO
                            </option>
                          </select>
                        </div>
                        <div className="fi">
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
                              Critical
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Job Description
                          </label>
                          <textarea placeholder="Describe the maintenance task..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-plus"></i>
                        Create Job
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pms'] ?? 0) === 3 ? ' active' : ''}`} id="pms-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Class Survey Status
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Survey
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Window
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Annual Survey
                          </td>
                          <td>
                            Safety Equipment
                          </td>
                          <td>
                            Jun 2026
                          </td>
                          <td>
                            <span className="b yl">
                              Due This Month
                            </span>
                          </td>
                          <td>
                            Arranged at Fujairah — surveyor confirmed
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Intermediate Survey
                          </td>
                          <td>
                            Bottom/Underwater
                          </td>
                          <td>
                            Nov-Dec 2026
                          </td>
                          <td>
                            <span className="b bl">
                              Upcoming
                            </span>
                          </td>
                          <td>
                            Planning for Singapore or Fujairah
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Special Survey
                          </td>
                          <td>
                            SS #4 (5-yearly)
                          </td>
                          <td>
                            Jun 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                          <td>
                            2+ years remaining
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Condition of Class
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="b gn">
                              None
                            </span>
                          </td>
                          <td>
                            No outstanding COC items
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default PmsOverviewScreen;
