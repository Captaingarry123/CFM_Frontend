import React from 'react';

const RiskScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                  Risk Assessment
                </h3>
                <div className="ca">
                  <button type="button" className="btn btn-primary" onClick={() => onOpenModal('modal-eto-risk-assessment')}>
                    <i className="fa-solid fa-plus"></i> New Assessment
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ra', 0)}>
                  Active RAs
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ra', 1)}>
                  RA Register
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ra', 2)}>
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
                        Risk Level
                      </th>
                      <th>
                        Date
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
                        RA-2024-025
                      </td>
                      <td>
                        MSB terminal re-torquing
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-024
                      </td>
                      <td>
                        ER Vent Fan motor winding assessment
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-023
                      </td>
                      <td>
                        DG4 AVR replacement (live bus adjacent)
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
                        </span>
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        13 Jun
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
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        This Year
                      </option>
                      <option>
                        Last Year
                      </option>
                      <option>
                        All
                      </option>
                    </select>
                  </div>
                </div>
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
                        Risk Level
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Assessor
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        RA-2024-025
                      </td>
                      <td>
                        MSB terminal re-torquing
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-024
                      </td>
                      <td>
                        ER Vent Fan motor assessment
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-023
                      </td>
                      <td>
                        DG4 AVR replacement
                      </td>
                      <td>
                        <span className="status status-danger">
                          High
                        </span>
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-2024-018
                      </td>
                      <td>
                        Shore power connection â€” Singapore
                      </td>
                      <td>
                        <span className="status status-warning">
                          Medium
                        </span>
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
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
                        Category
                      </th>
                      <th>
                        Last Used
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Electrical Isolation Work
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        High Voltage Work
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working in Switchboard Room
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore Power Connection
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antenna Work (Heights)
                      </td>
                      <td>
                        Electronics
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation Equipment Work (Live Bridge)
                      </td>
                      <td>
                        Electronics
                      </td>
                      <td>
                        Feb 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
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
