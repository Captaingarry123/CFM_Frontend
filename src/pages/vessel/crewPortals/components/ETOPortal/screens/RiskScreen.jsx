import React from 'react';

const RiskScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                  Risk Assessment
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ra', 0)}>
                  Active RAs
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ra', 1)}>
                  New Risk Assessment
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ra', 2)}>
                  RA Register
                </button>
                <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ra', 3)}>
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
                <h4 style={{ marginBottom: '12px' }}>
                  New Risk Assessment
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Activity
                    </label>
                    <input type="text" placeholder="e.g., Main switchboard ACB maintenance" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., MSB Room" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Assessor
                    </label>
                    <input type="text" value="ETO" />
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
                        Consequence
                      </th>
                      <th>
                        L
                      </th>
                      <th>
                        S
                      </th>
                      <th>
                        Risk
                      </th>
                      <th>
                        Controls
                      </th>
                      <th>
                        Residual
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Electric shock" />
                      </td>
                      <td>
                        <input type="text" placeholder="e.g., Injury/death" />
                      </td>
                      <td>
                        <select>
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
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option selected>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <span className="status status-danger">
                          12
                        </span>
                      </td>
                      <td>
                        <input type="text" placeholder="LOTO, voltage test, PPE" />
                      </td>
                      <td>
                        <span className="status status-good">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Arc flash" />
                      </td>
                      <td>
                        <input type="text" placeholder="e.g., Burns" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option selected>
                            2
                          </option>
                          <option>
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
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option selected>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <span className="status status-warning">
                          8
                        </span>
                      </td>
                      <td>
                        <input type="text" placeholder="Arc flash PPE, barriers" />
                      </td>
                      <td>
                        <span className="status status-good">
                          Low
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-plus"></i>
                    Add Hazard Row
                  </button>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Submit Risk Assessment
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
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
              <div className={`tp${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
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
