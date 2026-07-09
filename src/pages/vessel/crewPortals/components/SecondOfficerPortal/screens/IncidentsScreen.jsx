import React from 'react';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--rd)' }}></i>
                      Incident Reporting
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ir', 0)}>
                      Recent Incidents
                    </button>
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ir', 1)}>
                      Report Incident
                    </button>
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ir', 2)}>
                      Near Miss Log
                    </button>
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ir', 3)}>
                      Investigation
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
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
                            28 May
                          </td>
                          <td>
                            Cargo
                          </td>
                          <td>
                            Container lashing parted — heavy weather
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
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 May
                          </td>
                          <td>
                            Injury
                          </td>
                          <td>
                            Cook — minor burn to forearm
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Report New Incident
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Incident Type
                        </label>
                        <select>
                          <option>
                            Injury (crew)
                          </option>
                          <option>
                            Near Miss
                          </option>
                          <option>
                            Cargo Damage
                          </option>
                          <option>
                            Equipment Failure
                          </option>
                          <option>
                            Pollution
                          </option>
                          <option>
                            Collision / Grounding
                          </option>
                          <option>
                            Fire / Explosion
                          </option>
                          <option>
                            Security
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="e.g., Engine Room, Bridge, Main Deck" />
                      </div>
                      <div className="form-group">
                        <label>
                          Position (if at sea)
                        </label>
                        <input type="text" placeholder="e.g., 33°15'N 127°42'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Full description of what happened..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Persons Involved
                        </label>
                        <input type="text" placeholder="Names and ranks" />
                      </div>
                      <div className="form-group">
                        <label>
                          Injuries (if any)
                        </label>
                        <textarea placeholder="Nature and severity of injuries..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Immediate Actions Taken
                        </label>
                        <textarea placeholder="What was done immediately..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity
                        </label>
                        <select>
                          <option>
                            High — Serious injury / major damage
                          </option>
                          <option>
                            Medium — Minor injury / moderate damage
                          </option>
                          <option>
                            Low — No injury / minor damage
                          </option>
                          <option>
                            Near Miss — No consequence
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Weather Conditions
                        </label>
                        <input type="text" placeholder="e.g., NE 30kn, rough sea" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Submit Incident Report
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Potential Severity
                          </th>
                          <th>
                            Corrective Action
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Slip/Trip
                          </td>
                          <td>
                            Oil spill on E/R upper platform
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            Area cleaned, non-slip applied
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Falling object
                          </td>
                          <td>
                            Tool dropped from height
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            Tool tethering policy enforced
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            28 May
                          </td>
                          <td>
                            Electrical
                          </td>
                          <td>
                            Spark at junction box — C deck
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            ETO repaired loose connection
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Report Near Miss
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            Slip / Trip / Fall
                          </option>
                          <option>
                            Falling Object
                          </option>
                          <option>
                            Electrical
                          </option>
                          <option>
                            Chemical Exposure
                          </option>
                          <option>
                            Lifting / Manual Handling
                          </option>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Mooring
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="What happened and what could have happened..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Corrective Action
                        </label>
                        <textarea placeholder="What was done to prevent recurrence..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Near Miss
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Investigation Form
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Incident Reference
                        </label>
                        <input type="text" placeholder="e.g., INC-2024-005" />
                      </div>
                      <div className="form-group">
                        <label>
                          Root Cause
                        </label>
                        <select>
                          <option>
                            Human error
                          </option>
                          <option>
                            Equipment failure
                          </option>
                          <option>
                            Procedural failure
                          </option>
                          <option>
                            Environmental / Weather
                          </option>
                          <option>
                            Insufficient training
                          </option>
                          <option>
                            Design deficiency
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Contributing Factors
                        </label>
                        <textarea placeholder="What factors contributed to the incident..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Corrective Actions
                        </label>
                        <textarea placeholder="Actions to prevent recurrence..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Responsible Person
                        </label>
                        <input type="text" placeholder="Who will implement corrective actions" />
                      </div>
                      <div className="form-group">
                        <label>
                          Target Completion Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Investigated By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Investigation
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default IncidentsScreen;
