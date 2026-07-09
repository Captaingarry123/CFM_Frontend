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
                <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Crew Appraisals
                </button>
                <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Appraisal Form
                </button>
                <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  My Appraisal
                </button>
              </div>
              <div className={`tp${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-star"></i>
                  As 2/E, you appraise 3/E, 4/E, and engine ratings. C/E appraises you.
                </div>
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
                        Next Due
                      </th>
                      <th>
                        Rating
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
                        J. Park
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Jun 2026
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Appraise
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        10 Apr 2026
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        Satisfactory
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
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
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Jul 2026
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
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
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Jun 2026
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Appraise
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Jul 2026
                      </td>
                      <td>
                        Satisfactory
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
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
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        20 Apr 2026
                      </td>
                      <td>
                        20 Jul 2026
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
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
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        1 May 2026
                      </td>
                      <td>
                        1 Aug 2026
                      </td>
                      <td>
                        Satisfactory
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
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
              <div className={`tp${(activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Crew Appraisal Form
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Crew Member
                    </label>
                    <select>
                      <option>
                        Select...
                      </option>
                      <option>
                        J. Park (3/E)
                      </option>
                      <option>
                        M. Santos (4/E)
                      </option>
                      <option>
                        R. Dela Cruz (Motorman)
                      </option>
                      <option>
                        A. Reyes (Motorman)
                      </option>
                      <option>
                        V. Petrov (Oiler)
                      </option>
                      <option>
                        B. Nguyen (Oiler)
                      </option>
                      <option>
                        C. Ramos (Wiper)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Appraisal Period
                    </label>
                    <input type="text" placeholder="e.g., Apr - Jun 2026" />
                  </div>
                  <div className="form-group">
                    <label>
                      Technical Competence
                    </label>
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
                      <option>
                        Unsatisfactory
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Safety Awareness
                    </label>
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
                  </div>
                  <div className="form-group">
                    <label>
                      Teamwork
                    </label>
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
                  </div>
                  <div className="form-group">
                    <label>
                      Reliability
                    </label>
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
                  </div>
                  <div className="form-group">
                    <label>
                      Overall Rating
                    </label>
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
                      <option>
                        Unsatisfactory
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Recommend Re-employment?
                    </label>
                    <select>
                      <option>
                        Yes — Highly Recommended
                      </option>
                      <option>
                        Yes
                      </option>
                      <option>
                        Yes — With Reservations
                      </option>
                      <option>
                        No
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Comments & Observations
                    </label>
                    <textarea placeholder="Detailed comments on performance, strengths, areas for improvement..."></textarea>
                  </div>
                  <div className="form-group full">
                    <label>
                      Training Needs Identified
                    </label>
                    <textarea placeholder="Any specific training or development needs..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Appraisal
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} id="ap-2">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-user"></i>
                  Your appraisal is conducted by the Chief Engineer.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Period
                      </th>
                      <th>
                        Appraised By
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Jan - Mar 2026
                      </td>
                      <td>
                        C/E (Capt. R. Mendes)
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        15 Mar 2026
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

export default AppraisalScreen;
