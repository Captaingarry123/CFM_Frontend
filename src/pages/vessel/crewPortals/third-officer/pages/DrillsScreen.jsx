import React from 'react';

const DrillsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Safety Drills
                    </h3>
                    <div className="ca">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => onOpenModal('m-newdrill')}
                      >
                        <i className="fa-solid fa-plus"></i>
                        Propose Drill
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dr', 0)}>
                      Schedule
                    </button>
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dr', 1)}>
                      Conduct & Report
                    </button>
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dr', 2)}>
                      Close Drill
                    </button>
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dr', 3)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-person-running"></i>
                      <div>
                        <strong>
                          SOLAS Requirement:
                        </strong>
                        Abandon ship & fire drills must be conducted monthly (within 7 days of crew change). All crew must participate.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Scheduled Date
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Participants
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
                            Abandon Ship Drill
                          </td>
                          <td>
                            22-Jun-2026
                          </td>
                          <td>
                            10:00
                          </td>
                          <td>
                            All Crew (28)
                          </td>
                          <td>
                            <span className="status status-warning">
                              Upcoming
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Prepare
                            </button>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            25-Jun-2026
                          </td>
                          <td>
                            14:00
                          </td>
                          <td>
                            All Crew (28)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            Man Overboard (MOB) Drill
                          </td>
                          <td>
                            28-Jun-2026
                          </td>
                          <td>
                            11:00
                          </td>
                          <td>
                            Deck Team (12)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            Oil Spill Response Drill
                          </td>
                          <td>
                            05-Jul-2026
                          </td>
                          <td>
                            09:00
                          </td>
                          <td>
                            Deck + Engine (20)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            Enclosed Space Rescue Drill
                          </td>
                          <td>
                            10-Jul-2026
                          </td>
                          <td>
                            10:00
                          </td>
                          <td>
                            Rescue Team (8)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Drill Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Abandon Ship
                          </option>
                          <option>
                            Fire Drill
                          </option>
                          <option>
                            Man Overboard (MOB)
                          </option>
                          <option>
                            Oil Spill Response
                          </option>
                          <option>
                            Enclosed Space Rescue
                          </option>
                          <option>
                            Steering Gear Failure
                          </option>
                          <option>
                            Cargo Emergency
                          </option>
                          <option>
                            Security Drill (ISPS)
                          </option>
                          <option>
                            Emergency Towing
                          </option>
                          <option>
                            Lifeboat Lowering
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date & Time
                        </label>
                        <input type="datetime-local" value="2026-06-22T10:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location/Scenario
                        </label>
                        <input type="text" placeholder="e.g. Fire in Engine Room — Main Switchboard" />
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Drill Evaluation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Alarm Response Time
                        </label>
                        <select>
                          <option>
                            Excellent (&lt; 2 min)
                          </option>
                          <option>
                            Good (2-4 min)
                          </option>
                          <option>
                            Acceptable (4-6 min)
                          </option>
                          <option>
                            Poor (> 6 min)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Muster Completion
                        </label>
                        <select>
                          <option>
                            All crew mustered
                          </option>
                          <option>
                            1-2 crew missing
                          </option>
                          <option>
                            3+ crew missing
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment Operation
                        </label>
                        <select>
                          <option>
                            All equipment functional
                          </option>
                          <option>
                            Minor issues noted
                          </option>
                          <option>
                            Major issues found
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Communication
                        </label>
                        <select>
                          <option>
                            Clear & effective
                          </option>
                          <option>
                            Some confusion
                          </option>
                          <option>
                            Needs improvement
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Drill Narrative
                      </label>
                      <textarea placeholder="Describe drill scenario, actions taken, crew performance, and observations..." style={{ minHeight: '100px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Deficiencies / Areas for Improvement
                      </label>
                      <textarea placeholder="List any deficiencies found and corrective actions needed..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Drill Report
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-user-check"></i>
                        Record Attendance
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} id="dr-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Drill Job:
                        </strong>
                        After conducting a drill, close the job ticket with evidence, crew performance notes, and submit the report to C/O for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Select Drill
                        </label>
                        <select>
                          <option>
                            Select completed drill...
                          </option>
                          <option>
                            15-Jun — Fire Drill (All Crew)
                          </option>
                          <option>
                            10-Jun — Abandon Ship Drill (All Crew)
                          </option>
                          <option>
                            01-Jun — MOB Drill (Deck Team)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Drill Date
                        </label>
                        <input type="date" value="2026-06-15" />
                      </div>
                      <div className="form-group">
                        <label>
                          Completion Time
                        </label>
                        <input type="time" value="10:45" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Drill Closure Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Drill completed as per scenario
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All crew attendance recorded
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Equipment used has been returned and stowed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Any equipment deficiencies reported to C/O
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Debrief conducted with participating crew
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Lessons learned documented
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Follow-up training identified (if required)
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Drill Performance Summary
                      </label>
                      <textarea placeholder="Summarize crew performance, response times, effectiveness of procedures..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Corrective Actions Required
                      </label>
                      <textarea placeholder="List any corrective actions, additional training needs, or equipment replacements required..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Photo/Video Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Evidence
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Attendance Sheet
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Attendance
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Select officer...
                        </option>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Drill Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} id="dr-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Response Time
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            28/28
                          </td>
                          <td>
                            2 min 15 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            10-Jun-2026
                          </td>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            28/28
                          </td>
                          <td>
                            3 min 45 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            01-Jun-2026
                          </td>
                          <td>
                            MOB Drill
                          </td>
                          <td>
                            12/12
                          </td>
                          <td>
                            1 min 50 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent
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
                            25-May-2026
                          </td>
                          <td>
                            Oil Spill Response
                          </td>
                          <td>
                            20/20
                          </td>
                          <td>
                            4 min 10 sec
                          </td>
                          <td>
                            <span className="status status-warning">
                              Acceptable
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
                            15-May-2026
                          </td>
                          <td>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            8/8
                          </td>
                          <td>
                            3 min 30 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                </div>
    </>
  );
};

export default DrillsScreen;
