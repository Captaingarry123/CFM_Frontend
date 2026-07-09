import React from 'react';

const FamiliarizationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }}></i>
                  Familiarization & Training
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Familiarization
                </button>
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Training Matrix
                </button>
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Toolbox Talks
                </button>
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Record Training
                </button>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} id="ft-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-ship"></i>
                  All new engine room crew must complete familiarization within 48 hours of joining.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Crew Member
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
                        Completed
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        1 May 2026
                      </td>
                      <td>
                        ER Safety, Equipment Layout, Emergency Procedures
                      </td>
                      <td>
                        3 May 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Complete
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        20 Apr 2026
                      </td>
                      <td>
                        ER Safety, Watch Duties, Equipment Layout
                      </td>
                      <td>
                        22 Apr 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Complete
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Familiarization Checklist Items
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Engine room layout and emergency exits
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Fire-fighting equipment locations
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Emergency shut-down procedures (M/E, A/E, Boiler)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Bilge & fire alarm systems
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    PPE requirements for engine room
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Hot work and enclosed space entry procedures
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Watch duties and handover procedures
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked disabled />
                  <span>
                    Oil spill response procedures
                  </span>
                </div>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} id="ft-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Fire Fighting
                      </th>
                      <th>
                        PSC Prep
                      </th>
                      <th>
                        ESD Drill
                      </th>
                      <th>
                        SOPEP Drill
                      </th>
                      <th>
                        Enclosed Space
                      </th>
                      <th>
                        First Aid
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        S. Kumar (2/E)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park (3/E)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos (4/E)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Jul
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz (MM)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Aug
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} id="ft-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Toolbox Talk Records
                  </strong>
                  <button className="btn btn-primary" data-form-target="ft-tbt-form">
                    <i className="fa-solid fa-plus"></i>
                    Record TBT
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="ft-tbt-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Topic
                      </label>
                      <input type="text" placeholder="TBT topic" />
                    </div>
                    <div className="form-group">
                      <label>
                        Conducted By
                      </label>
                      <select data-se-crew-select="officer">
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
                    <div className="form-group">
                      <label>
                        Attendees
                      </label>
                      <input type="number" placeholder="Count" />
                    </div>
                    <div className="form-group full">
                      <label>
                        Summary
                      </label>
                      <textarea placeholder="Key points discussed..."></textarea>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save TBT
                    </button>
                    <button className="btn btn-outline" data-form-target="ft-tbt-form">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Topic
                      </th>
                      <th>
                        By
                      </th>
                      <th>
                        Attendees
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Hot Work Safety in Engine Room
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Enclosed Space Entry Procedures
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        9
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        MARPOL Oil Spill Prevention
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        7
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
              <div className={`tp${(activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} id="ft-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Record Training Session
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Training Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Training Type
                    </label>
                    <select>
                      <option>
                        On-the-Job Training
                      </option>
                      <option>
                        Classroom
                      </option>
                      <option>
                        CBT (Computer Based)
                      </option>
                      <option>
                        Drill
                      </option>
                      <option>
                        External
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Topic
                    </label>
                    <input type="text" placeholder="Training topic" />
                  </div>
                  <div className="form-group">
                    <label>
                      Instructor
                    </label>
                    <select>
                      <option>
                        2/E
                      </option>
                      <option>
                        C/E
                      </option>
                      <option>
                        3/E
                      </option>
                      <option>
                        External
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Participants
                    </label>
                    <textarea placeholder="List participants..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (hours)
                    </label>
                    <input type="number" placeholder="0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        Satisfactory
                      </option>
                      <option>
                        Needs Improvement
                      </option>
                      <option>
                        Re-training Required
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Save Training Record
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

export default FamiliarizationScreen;
