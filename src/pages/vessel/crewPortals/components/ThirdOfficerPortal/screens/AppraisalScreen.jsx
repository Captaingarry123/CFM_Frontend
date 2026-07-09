import React from 'react';

const AppraisalScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Appraisal
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-star"></i>
                      <div>
                        <strong>
                          Performance Review:
                        </strong>
                        Appraisals are conducted by C/O and Master. View your latest appraisal and training recommendations below.
                      </div>
                    </div>
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Overall Rating
                        </h4>
                        <div className="value">
                          4.2/5
                        </div>
                        <div className="sub">
                          Above Average
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Contract Period
                        </h4>
                        <div className="value">
                          6 months
                        </div>
                        <div className="sub">
                          Jun 2026 — Dec 2026
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Sea Service
                        </h4>
                        <div className="value">
                          18 months
                        </div>
                        <div className="sub">
                          Total as 3/O
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Latest Appraisal — Q2 2026
                    </h4>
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
                            Safety Equipment Knowledge
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent
                            </span>
                          </td>
                          <td>
                            Thorough knowledge of all LSA/FFA equipment
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Drill Conduct & Planning
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                          <td>
                            Well-organized drills, good crew engagement
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Navigation Watch-keeping
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                          <td>
                            Competent and vigilant OOW
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ISPS Security Duties
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good
                            </span>
                          </td>
                          <td>
                            Diligent in security rounds and documentation
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership & Communication
                          </td>
                          <td>
                            <span className="status status-info">
                              Satisfactory
                            </span>
                          </td>
                          <td>
                            Improving — continue developing crew management skills
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Emergency Response
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good
                            </span>
                          </td>
                          <td>
                            Quick and appropriate response in emergency scenarios
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Training Recommendations
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Course
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Recommended By
                          </th>
                          <th>
                            Target Date
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Bridge Resource Management (BRM) Refresher
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            Dec-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership & Teamwork Course
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            2027
                          </td>
                          <td>
                            <span className="status status-info">
                              Recommended
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
  </>
);

export default AppraisalScreen;
