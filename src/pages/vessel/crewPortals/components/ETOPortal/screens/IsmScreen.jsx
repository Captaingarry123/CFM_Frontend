import React from 'react';

const IsmScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-shield-halved" style={{ color: 'var(--brand)' }}></i>
                  ISM / SMS
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('is', 0)}>
                  Procedures
                </button>
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('is', 1)}>
                  NCR Register
                </button>
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('is', 2)}>
                  Audit Findings
                </button>
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('is', 3)}>
                  Report NCR
                </button>
              </div>
              <div className={`tp${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} id="is-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Doc #
                      </th>
                      <th>
                        Procedure
                      </th>
                      <th>
                        Revision
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        SP-010
                      </td>
                      <td>
                        Electrical Isolation & LOTO
                      </td>
                      <td>
                        Rev 5
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-011
                      </td>
                      <td>
                        High Voltage Work Procedure
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-012
                      </td>
                      <td>
                        Shore Power Connection & Disconnection
                      </td>
                      <td>
                        Rev 4
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-013
                      </td>
                      <td>
                        Emergency Generator Testing
                      </td>
                      <td>
                        Rev 2
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-014
                      </td>
                      <td>
                        Navigation Equipment Maintenance
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-015
                      </td>
                      <td>
                        PLC/Automation Software Change Control
                      </td>
                      <td>
                        Rev 2
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-016
                      </td>
                      <td>
                        Cyber Risk Management
                      </td>
                      <td>
                        Rev 1
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SP-017
                      </td>
                      <td>
                        GMDSS Equipment Maintenance & Testing
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Jun 2023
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
              <div className={`tp${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} id="is-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        NCR #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Raised By
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Root Cause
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
                        NCR-EL-012
                      </td>
                      <td>
                        Emergency lighting test interval exceeded (quarterly vs monthly)
                      </td>
                      <td>
                        Internal Audit
                      </td>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Procedure misinterpreted â€” corrected to monthly
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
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
                        NCR-EL-011
                      </td>
                      <td>
                        PLC software change without prior backup
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        10 Feb
                      </td>
                      <td>
                        Oversight during urgent alarm point addition
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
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
              <div className={`tp${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} id="is-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Finding #
                      </th>
                      <th>
                        Audit Type
                      </th>
                      <th>
                        Finding
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        AF-2024-08
                      </td>
                      <td>
                        Internal (ISM)
                      </td>
                      <td>
                        Calibration register not updated for 2 items
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Apr 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AF-2024-03
                      </td>
                      <td>
                        External (Flag)
                      </td>
                      <td>
                        Cyber security policy not posted in ECR
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        Feb 2024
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
              <div className={`tp${(activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} id="is-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Report Non-Conformity
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      NCR Title
                    </label>
                    <input type="text" placeholder="Brief description of non-conformity" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical
                      </option>
                      <option>
                        Electronics
                      </option>
                      <option>
                        Automation
                      </option>
                      <option>
                        IT/Cyber
                      </option>
                      <option>
                        Safety
                      </option>
                      <option>
                        Procedural
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      SMS Reference
                    </label>
                    <input type="text" placeholder="e.g., SP-010" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Minor
                      </option>
                      <option>
                        Major
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Detailed description of the non-conformity..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Proposed Corrective Action
                    </label>
                    <textarea placeholder="Describe proposed corrective action..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit NCR
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default IsmScreen;
