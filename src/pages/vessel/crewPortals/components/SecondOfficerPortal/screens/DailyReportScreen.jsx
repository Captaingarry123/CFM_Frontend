import React from 'react';

const DailyReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                      Daily Report (2/O)
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dy', 0)}>
                      Todays Report
                    </button>
                    <button type="button" className={`tb${(activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dy', 1)}>
                      Submit Report
                    </button>
                    <button type="button" className={`tb${(activeTabs['dy'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dy', 2)}>
                      Report History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} id="dy-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Daily Report:
                      </strong>
                      2/O is responsible for reporting navigation status, medical cases, safety equipment status, and chart corrections to the Master and shore office.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Report Summary — 14 Jun 2024
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Section
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Key Points
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Navigation
                          </td>
                          <td>
                            <span className="status status-good">
                              Normal
                            </span>
                          </td>
                          <td>
                            On passage Shanghai → Busan. ETA 18 Jun 14:00 LT.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Charts & Publications
                          </td>
                          <td>
                            <span className="status status-warning">
                              Action Needed
                            </span>
                          </td>
                          <td>
                            NTM Week 24/2024 — 2 charts pending correction.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical
                          </td>
                          <td>
                            <span className="status status-warning">
                              1 Active Case
                            </span>
                          </td>
                          <td>
                            AB Santos — lower back pain, light duties.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Equipment
                          </td>
                          <td>
                            <span className="status status-warning">
                              1 Deficiency
                            </span>
                          </td>
                          <td>
                            EPIRB battery due — renewal ordered for Busan.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            LSA / FFA
                          </td>
                          <td>
                            <span className="status status-good">
                              Satisfactory
                            </span>
                          </td>
                          <td>
                            Weekly lifeboat checks completed.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Rest Hours
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                          <td>
                            All crew compliant — no exceptions.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Drills
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            All drills current. ISPS drill due 20 Jun.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} id="dy-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Submit Daily Report to Master / Shore
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Report Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Vessel Position (Noon)
                        </label>
                        <input type="text" placeholder="e.g., 33°15.2'N 127°42.1'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Course / Speed
                        </label>
                        <input type="text" placeholder="e.g., 068° T / 13.2 kn" />
                      </div>
                      <div className="form-group">
                        <label>
                          Weather Summary
                        </label>
                        <textarea placeholder="Wind, sea, swell, visibility, barometer..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Navigation Status
                        </label>
                        <textarea placeholder="Nav equipment status, compass errors, ECDIS updates..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Chart Corrections Status
                        </label>
                        <textarea placeholder="NTMs received/applied, charts pending..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Medical Report
                        </label>
                        <textarea placeholder="Active cases, treatments, fitness for duty..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Safety Equipment Status
                        </label>
                        <textarea placeholder="LSA/FFA status, deficiencies, tests conducted..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Crew Rest Hours Compliance
                        </label>
                        <select>
                          <option>
                            All Compliant
                          </option>
                          <option>
                            Exception(s) — see remarks
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Drills Conducted / Upcoming
                        </label>
                        <textarea placeholder="Drills done today, upcoming drill schedule..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Deficiencies Update
                        </label>
                        <textarea placeholder="New deficiencies, progress on existing ones..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Other Remarks
                        </label>
                        <textarea placeholder="Any other matters to report..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit to Master
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['dy'] ?? 0) === 2 ? ' active' : ''}`} id="dy-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Key Items
                          </th>
                          <th>
                            Submitted To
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
                            13 Jun
                          </td>
                          <td>
                            Departure Shanghai, all clear, compass errors noted
                          </td>
                          <td>
                            Master + Shore
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            12 Jun
                          </td>
                          <td>
                            Pre-departure checks, NTM W23 applied, pilot arrangements
                          </td>
                          <td>
                            Master + Shore
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            11 Jun
                          </td>
                          <td>
                            Port Shanghai — cargo watch, medical stores check
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            10 Jun
                          </td>
                          <td>
                            OS Chen laceration treated, EPIRB battery ordered
                          </td>
                          <td>
                            Master + Shore
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                </div>
    </>
  );
};

export default DailyReportScreen;
