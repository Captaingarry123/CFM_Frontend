import React from 'react';

const AppraisalScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-star" style={{ color: 'var(--warn)' }}></i>
                    Crew Appraisal — Deck Dept.
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ap', 0)}>
                    Pending Appraisals
                  </button>
                  <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ap', 1)}>
                    Appraisal Form
                  </button>
                  <button type="button" className={`tb${(activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ap', 2)}>
                    Completed Appraisals
                  </button>
                </div>
                <div className={`tp${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pending Appraisals — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        30 Jun 2026
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="b am">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Start
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        AB 1
                      </td>
                      <td>
                        05 Jul 2026
                      </td>
                      <td>
                        Mid-Contract
                      </td>
                      <td>
                        <span className="b bl">
                          Upcoming
                        </span>
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          Schedule
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Appraisal Form
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Crew Member
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Appraisal Type
                      </label>
                      <select>
                        <option>
                          Mid-Contract
                        </option>
                        <option>
                          End of Contract
                        </option>
                        <option>
                          Special
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Period
                      </label>
                      <input type="text" placeholder="e.g., Jan 2026 — Jun 2026" />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Performance Ratings
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Rating (1-5)
                      </th>
                      <th>
                        Comments
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Professional Knowledge
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Awareness
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Teamwork & Cooperation
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Initiative & Reliability
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Discipline & Conduct
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Overall Recommendation
                      </label>
                      <select>
                        <option>
                          Recommend for re-employment
                        </option>
                        <option>
                          Recommend with reservations
                        </option>
                        <option>
                          Do not recommend
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Recommend for Promotion?
                      </label>
                      <select>
                        <option>
                          No
                        </option>
                        <option>
                          Yes — ready now
                        </option>
                        <option>
                          Yes — after next contract
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Overall Comments
                      </label>
                      <textarea placeholder="Summary of performance, areas for improvement, training needs..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit to Master
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} id="ap-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Completed Appraisals
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Period
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Overall
                      </th>
                      <th>
                        Recommendation
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        V. Kozlov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        Nov 2025–Apr 2026
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="b gn">
                          4.2/5
                        </span>
                      </td>
                      <td>
                        Re-employ
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        D. Mensah
                      </td>
                      <td>
                        OS 1
                      </td>
                      <td>
                        Apr 2026–Jun 2026
                      </td>
                      <td>
                        Mid-Contract
                      </td>
                      <td>
                        <span className="b gn">
                          3.8/5
                        </span>
                      </td>
                      <td>
                        Continue
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default AppraisalScreen;
