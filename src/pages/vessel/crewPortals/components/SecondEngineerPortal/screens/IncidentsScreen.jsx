import React from 'react';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-burst" style={{ color: 'var(--rd)' }}></i>
                  Incident Reporting
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Incident Log
                </button>
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Report Incident
                </button>
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Near-Miss Log
                </button>
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Investigation
                </button>
              </div>
              <div className={`tp${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Inc #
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
                        INC-042
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Near Miss
                      </td>
                      <td>
                        LO spill during purifier maintenance — contained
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
                        INC-040
                      </td>
                      <td>
                        22 May
                      </td>
                      <td>
                        Equipment Failure
                      </td>
                      <td>
                        A/E #3 emergency shutdown — overspeed
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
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
              <div className={`tp${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Report Safety Incident
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Incident Date/Time
                    </label>
                    <input type="datetime-local" />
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
                        Unsafe Act
                      </option>
                      <option>
                        Unsafe Condition
                      </option>
                      <option>
                        Equipment Failure
                      </option>
                      <option>
                        Injury
                      </option>
                      <option>
                        Environmental Release
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="Exact location" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Low
                      </option>
                      <option>
                        Medium
                      </option>
                      <option>
                        High
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="What happened, sequence of events..."></textarea>
                  </div>
                  <div className="form-group full">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="What was done immediately to address the situation..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Injuries?
                    </label>
                    <select>
                      <option>
                        No injuries
                      </option>
                      <option>
                        First Aid
                      </option>
                      <option>
                        Medical Treatment
                      </option>
                      <option>
                        Lost Time
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Environmental Impact?
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        Contained on deck
                      </option>
                      <option>
                        Overboard release
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-danger">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Report
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        NM #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Action Taken
                      </th>
                      <th>
                        Reported By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NM-089
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Loose floor plate near A/E #1 — tripping hazard
                      </td>
                      <td>
                        Housekeeping
                      </td>
                      <td>
                        Secured immediately
                      </td>
                      <td>
                        Motorman
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NM-088
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        LO spill from purifier overflow — not cleaned promptly
                      </td>
                      <td>
                        Spillage
                      </td>
                      <td>
                        Cleaned, absorbent placed
                      </td>
                      <td>
                        Oiler
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NM-087
                      </td>
                      <td>
                        3 Jun
                      </td>
                      <td>
                        Missing safety guard on grinder
                      </td>
                      <td>
                        Equipment
                      </td>
                      <td>
                        Guard refitted
                      </td>
                      <td>
                        3/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                <h4 style={{ marginBottom: '12px' }}>
                  5-Why Investigation Form
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Incident Reference
                    </label>
                    <select>
                      <option>
                        Select incident...
                      </option>
                      <option>
                        INC-042 — LO spill
                      </option>
                      <option>
                        INC-040 — A/E overspeed
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Investigation Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #1
                    </label>
                    <input type="text" placeholder="Why did the incident occur?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #2
                    </label>
                    <input type="text" placeholder="Why did that happen?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #3
                    </label>
                    <input type="text" placeholder="Why?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #4
                    </label>
                    <input type="text" placeholder="Why?" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Why #5 (Root Cause)
                    </label>
                    <input type="text" placeholder="Root cause identified" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Corrective Action
                    </label>
                    <textarea placeholder="Actions to prevent recurrence..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Investigation
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default IncidentsScreen;
