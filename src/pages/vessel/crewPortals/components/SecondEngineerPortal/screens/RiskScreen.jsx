import React from 'react';

const RiskScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-scale-balanced" style={{ color: 'var(--am)' }}></i>
                  Risk Assessment
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Active RAs
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  New Assessment
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Risk Register
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Templates
                </button>
              </div>
              <div className={`tp${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        RA #
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Risk Level
                      </th>
                      <th>
                        Created
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        RA-180
                      </td>
                      <td>
                        M/E FO Pump Overhaul
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-179
                      </td>
                      <td>
                        Hot Work — Welding in Workshop
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
                        </span>
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-178
                      </td>
                      <td>
                        A/E #2 Injector Replacement
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        12 Jun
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
              <div className={`tp${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                <h4 style={{ marginBottom: '12px' }}>
                  New Risk Assessment
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Activity / Task
                    </label>
                    <input type="text" placeholder="Describe the activity" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="Where the work will take place" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Assessed By
                    </label>
                    <input className="se-readonly se-recorded-by" type="text" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Hazard Identification
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Hazard
                      </th>
                      <th>
                        Risk
                      </th>
                      <th>
                        Likelihood (1-5)
                      </th>
                      <th>
                        Severity (1-5)
                      </th>
                      <th>
                        Risk Score
                      </th>
                      <th>
                        Control Measures
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Hazard" />
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Potential harm" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <strong>
                          9
                        </strong>
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Controls" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button className="btn btn-sm btn-outline" style={{ marginTop: '8px' }}>
                  <i className="fa-solid fa-plus"></i>
                  Add Hazard Row
                </button>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Risk Assessment
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        High Risk
                      </th>
                      <th>
                        Medium Risk
                      </th>
                      <th>
                        Low Risk
                      </th>
                      <th>
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        25
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Machinery Overhaul
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        31
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        10
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Electrical Work
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        16
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Chemical Handling
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        12
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Template
                      </th>
                      <th>
                        Activity Type
                      </th>
                      <th>
                        Pre-identified Hazards
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        RA-T01
                      </td>
                      <td>
                        Main Engine Overhaul
                      </td>
                      <td>
                        12 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T02
                      </td>
                      <td>
                        Hot Work in ER
                      </td>
                      <td>
                        15 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T03
                      </td>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        18 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T04
                      </td>
                      <td>
                        Electrical Isolation Work
                      </td>
                      <td>
                        10 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-T05
                      </td>
                      <td>
                        Bunkering Operations
                      </td>
                      <td>
                        14 hazards
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Use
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

export default RiskScreen;
