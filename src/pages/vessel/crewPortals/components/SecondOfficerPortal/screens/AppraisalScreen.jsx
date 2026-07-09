import React from 'react';

const AppraisalScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-star" style={{ color: 'var(--am)' }}></i>
                      Appraisal
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ap', 0)}>
                      My Appraisal
                    </button>
                    <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ap', 1)}>
                      Crew Under Me
                    </button>
                    <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ap', 2)}>
                      Submit Appraisal
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Overall Rating
                        </h4>
                        <div className="value">
                          4.2/5
                        </div>
                        <div className="sub">
                          Last appraisal: 01 May 2024
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Contract
                        </h4>
                        <div className="value">
                          6+1
                        </div>
                        <div className="sub">
                          Started: 10 May 2024
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Sea Service
                        </h4>
                        <div className="value">
                          3.5 yrs
                        </div>
                        <div className="sub">
                          Total as officer
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Competency
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Comments
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Navigation & Watchkeeping
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent (5)
                            </span>
                          </td>
                          <td>
                            Strong passage planning, reliable watchkeeper
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Awareness
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good (4)
                            </span>
                          </td>
                          <td>
                            Proactive with safety equipment checks
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Duties
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good (4)
                            </span>
                          </td>
                          <td>
                            Handles medical cases confidently
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership
                          </td>
                          <td>
                            <span className="status status-good">
                              Good (4)
                            </span>
                          </td>
                          <td>
                            Good team management on watch
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Communication
                          </td>
                          <td>
                            <span className="status status-good">
                              Good (4)
                            </span>
                          </td>
                          <td>
                            Clear reporting, professional radio procedures
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Last Appraisal
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Next Due
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 May
                          </td>
                          <td>
                            <span className="status status-good">
                              4.0/5
                            </span>
                          </td>
                          <td>
                            01 Aug
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 May
                          </td>
                          <td>
                            <span className="status status-good">
                              4.5/5
                            </span>
                          </td>
                          <td>
                            01 Aug
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 May
                          </td>
                          <td>
                            <span className="status status-good">
                              3.8/5
                            </span>
                          </td>
                          <td>
                            01 Aug
                          </td>
                        </tr>
                        <tr>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            01 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              3.5/5
                            </span>
                          </td>
                          <td>
                            01 Sep
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} id="ap-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Submit Crew Appraisal
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <select>
                          <option>
                            AB Singh
                          </option>
                          <option>
                            AB Ramos
                          </option>
                          <option>
                            AB Kim
                          </option>
                          <option>
                            OS Chen
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Appraisal Period
                        </label>
                        <input type="text" placeholder="e.g., May-Jul 2024" />
                      </div>
                      <div className="form-group">
                        <label>
                          Seamanship
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Safety Awareness
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Discipline
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Teamwork
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Strengths
                        </label>
                        <textarea placeholder="Key strengths observed..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Areas for Improvement
                        </label>
                        <textarea placeholder="Areas to develop..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Recommendation
                        </label>
                        <select>
                          <option>
                            Recommend for promotion
                          </option>
                          <option>
                            Recommend for re-employment
                          </option>
                          <option>
                            Additional training recommended
                          </option>
                          <option>
                            Not recommended for re-employment
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Appraisal
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default AppraisalScreen;
