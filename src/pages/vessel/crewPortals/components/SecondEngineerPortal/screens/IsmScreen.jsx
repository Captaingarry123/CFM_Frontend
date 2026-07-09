import React from 'react';

const IsmScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                  ISM / SMS
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Dept Procedures
                </button>
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  NCR Register
                </button>
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Audit Findings
                </button>
                <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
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
                        Title
                      </th>
                      <th>
                        Rev
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        SMS-ENG-001
                      </td>
                      <td>
                        Engine Room Operations Manual
                      </td>
                      <td>
                        Rev 5
                      </td>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-002
                      </td>
                      <td>
                        Maintenance & PMS Procedures
                      </td>
                      <td>
                        Rev 4
                      </td>
                      <td>
                        Feb 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-003
                      </td>
                      <td>
                        Fuel Oil Management Plan
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-004
                      </td>
                      <td>
                        Emergency Procedures (Engine)
                      </td>
                      <td>
                        Rev 6
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-ENG-005
                      </td>
                      <td>
                        Bunkering Procedures
                      </td>
                      <td>
                        Rev 4
                      </td>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SMS-SAF-010
                      </td>
                      <td>
                        Permit to Work System
                      </td>
                      <td>
                        Rev 3
                      </td>
                      <td>
                        Feb 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Open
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
                        Raised
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Target Close
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NCR-026
                      </td>
                      <td>
                        PMS job deferred without C/E approval
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <span className="status status-warning">
                          Open
                        </span>
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Respond
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NCR-024
                      </td>
                      <td>
                        Incomplete hot work PTW checklist
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                      <td>
                        5 Jun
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
                        Description
                      </th>
                      <th>
                        Date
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
                        IAF-2026-012
                      </td>
                      <td>
                        Internal Audit
                      </td>
                      <td>
                        Oil record book entry format inconsistency
                      </td>
                      <td>
                        Apr 2026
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
                        EAF-2025-008
                      </td>
                      <td>
                        External Audit
                      </td>
                      <td>
                        M/E performance log gap (2 days)
                      </td>
                      <td>
                        Nov 2025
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
              <div className={`tp${(activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} id="is-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Report Non-Conformity
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      NCR Title
                    </label>
                    <input type="text" placeholder="Brief description" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Maintenance
                      </option>
                      <option>
                        Safety
                      </option>
                      <option>
                        Environmental
                      </option>
                      <option>
                        Documentation
                      </option>
                      <option>
                        Equipment Failure
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      SMS Reference
                    </label>
                    <input type="text" placeholder="SMS procedure number" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Major
                      </option>
                      <option>
                        Minor
                      </option>
                      <option>
                        Observation
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Detailed description of the non-conformity..."></textarea>
                  </div>
                  <div className="form-group full">
                    <label>
                      Proposed Corrective Action
                    </label>
                    <textarea placeholder="Proposed action to address the NCR..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit NCR
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default IsmScreen;
