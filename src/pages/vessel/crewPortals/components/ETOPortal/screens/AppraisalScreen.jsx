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
                  View History
                </button>
              </div>
              <div className={`tp${(activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Appraisal Period:
                  </strong>
                  Mid-contract appraisal by C/E. End-of-contract final appraisal by C/E with Master review.
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Name
                    </label>
                    <input type="text" value="V. Petrov" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Rank
                    </label>
                    <input type="text" value="Electro-Technical Officer" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel
                    </label>
                    <input type="text" value="MV Pacific Star" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Contract Period
                    </label>
                    <input type="text" value="1 Jan â€” 30 Jun 2024" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Appraiser
                    </label>
                    <input type="text" value="C/E K. Tanaka" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Appraisal Type
                    </label>
                    <input type="text" value="End of Contract" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Performance Areas
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Area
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
                        Technical Knowledge (Electrical)
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Outstanding knowledge of power systems and automation
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Technical Knowledge (Electronics)
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        Strong nav electronics skills, radar troubleshooting
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IT & Cyber Security
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Proactive in cyber security awareness training for crew
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Awareness
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Strict LOTO compliance, excellent safety record
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maintenance Planning
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        Well-organized PMS, 96% compliance achieved
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Communication
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        Clear reporting, good shore coordination
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Teamwork
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        Excellent support to engine and deck departments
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
                        Period
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Appraiser
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Jul-Dec 2023
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="status status-good">
                          Excellent
                        </span>
                      </td>
                      <td>
                        C/E S. Kim
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Jan-Jun 2023
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="status status-good">
                          Very Good
                        </span>
                      </td>
                      <td>
                        C/E R. Patel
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
