import React from 'react';

const IsmScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                    ISM / SMS Management
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('is', 0)}>
                    SMS Overview
                  </button>
                  <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('is', 1)}>
                    Procedures & Forms
                  </button>
                  <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('is', 2)}>
                    Non-Conformity
                  </button>
                  <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('is', 3)}>
                    Internal Audit
                  </button>
                </div>
                <div className={`tp${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} id="is-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        SMS Status
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--gn)' }}>
                        COMPLIANT
                      </div>
                      <div className="sub">
                        DOC valid until Feb 2028
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Open NCRs
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        2
                      </div>
                      <div className="sub">
                        1 major, 1 minor
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Overdue Procedures
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        0
                      </div>
                      <div className="sub">
                        All reviewed
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Last Internal Audit
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--tl)' }}>
                        May 26
                      </div>
                      <div className="sub">
                        Next: Nov 2026
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    SMS Document Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Document
                      </th>
                      <th>
                        Rev.
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Review Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Safety & Environmental Policy
                      </td>
                      <td>
                        Rev 12
                      </td>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        Jan 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Procedures Manual
                      </td>
                      <td>
                        Rev 8
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        Jun 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shipboard Operations Manual
                      </td>
                      <td>
                        Rev 15
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Operations Procedures
                      </td>
                      <td>
                        Rev 6
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        Apr 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} id="is-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Key Procedures — Quick Access
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Procedure
                      </th>
                      <th>
                        Reference
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        SOP-DK-012
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at Height
                      </td>
                      <td>
                        SOP-DK-015
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hot Work Procedure
                      </td>
                      <td>
                        SOP-SF-008
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Hold Entry
                      </td>
                      <td>
                        SOP-CG-003
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Operations
                      </td>
                      <td>
                        SOP-DK-020
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bunkering Operations
                      </td>
                      <td>
                        SOP-EN-005
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} id="is-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Non-Conformity Reports
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        NCR #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Corrective Action
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        NCR-2026-012
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Safety Equipment
                      </td>
                      <td>
                        Fire extinguisher missing seal — gallery
                      </td>
                      <td>
                        Replaced seal. All FE checked.
                      </td>
                      <td>
                        <span className="b gn">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NCR-2026-015
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Procedure
                      </td>
                      <td>
                        Enclosed space entry permit not completed before hold inspection
                      </td>
                      <td>
                        Crew briefed. Procedure reinforced at TBT.
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Raise New NCR
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Safety Equipment
                        </option>
                        <option>
                          Procedure Deviation
                        </option>
                        <option>
                          Structural
                        </option>
                        <option>
                          Environmental
                        </option>
                        <option>
                          Documentation
                        </option>
                        <option>
                          Crew Competency
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Severity
                      </label>
                      <select>
                        <option>
                          Observation
                        </option>
                        <option>
                          Minor NCR
                        </option>
                        <option>
                          Major NCR
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date Found
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Describe the non-conformity..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Proposed Corrective Action
                      </label>
                      <textarea placeholder="Corrective and preventive action..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit NCR
                  </button>
                </div>
                <div className={`tp${(activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} id="is-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Internal Audit Schedule
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Last Audit
                      </th>
                      <th>
                        Next Audit
                      </th>
                      <th>
                        Auditor
                      </th>
                      <th>
                        Findings
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Navigation & Bridge
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        0 major, 1 obs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Operations
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        0 major, 0 obs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Equipment (LSA/FFA)
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        1 minor, 0 obs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew Familiarization
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        0 major, 0 obs
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default IsmScreen;
