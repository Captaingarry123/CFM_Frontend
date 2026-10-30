import React from 'react';

const RiskScreen = ({ portalHandlers }) => {
  const { activeTabs, onOpenModal } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-scale-balanced" style={{ color: 'var(--am)' }}></i>
                  Risk Assessment
                </h3>
                <div className="ca">
                  <button type="button" className="btn btn-primary" onClick={() => onOpenModal('modal-new-risk-assessment')}>
                    <i className="fa-solid fa-plus"></i> New Assessment
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Active RAs
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Risk Register
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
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
              <div className={`tp${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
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
