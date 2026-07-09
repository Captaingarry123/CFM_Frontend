import React from 'react';

const GrievanceScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-hand-holding-heart" style={{ color: 'var(--tl)' }}></i>
                    Grievance Handling
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['gh'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('gh', 0)}>
                    Open Grievances
                  </button>
                  <button type="button" className={`tb${(activeTabs['gh'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('gh', 1)}>
                    File Grievance
                  </button>
                  <button type="button" className={`tb${(activeTabs['gh'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('gh', 2)}>
                    MLC Compliance
                  </button>
                </div>
                <div className={`tp${(activeTabs['gh'] ?? 0) === 0 ? ' active' : ''}`} id="gh-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Open Grievances
                  </h4>
                  <div className="info-bar" style={{ background: '#E0F2F1', borderColor: 'var(--tl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--tl)' }}></i>
                    MLC 2006 requires onboard grievance procedures. C/O is designated grievance officer.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Ref
                      </th>
                      <th>
                        Date Filed
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Summary
                      </th>
                      <th>
                        Stage
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        GR-003
                      </td>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Working Hours
                      </td>
                      <td>
                        Excessive overtime during cargo operations
                      </td>
                      <td>
                        Stage 1 — C/O
                      </td>
                      <td>
                        <span className="b am">
                          Under Review
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['gh'] ?? 0) === 1 ? ' active' : ''}`} id="gh-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    File New Grievance
                  </h4>
                  <div style={{ padding: '10px 14px', background: '#E0F2F1', borderLeft: '4px solid var(--tl)', borderRadius: '4px', marginBottom: '14px', fontSize: '12px' }}>
                    <strong>
                      Grievance Procedure (MLC 2006):
                    </strong>
                    Stage 1 → C/O (7 days) → Stage 2 → Master (14 days) → Stage 3 → Company DPA (30 days) → Stage 4 → Flag State
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Filed By
                      </label>
                      <input type="text" placeholder="Name and rank (or Anonymous)" />
                    </div>
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Working Hours
                        </option>
                        <option>
                          Wages / Overtime
                        </option>
                        <option>
                          Living Conditions
                        </option>
                        <option>
                          Food & Water
                        </option>
                        <option>
                          Bullying / Harassment
                        </option>
                        <option>
                          Safety Concern
                        </option>
                        <option>
                          Repatriation
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Grievance Details
                      </label>
                      <textarea placeholder="Describe the grievance in detail..." rows="4"></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Desired Outcome
                      </label>
                      <textarea placeholder="What resolution is sought..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-file-circle-plus"></i>
                    Submit Grievance
                  </button>
                </div>
                <div className={`tp${(activeTabs['gh'] ?? 0) === 2 ? ' active' : ''}`} id="gh-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    MLC Compliance — Grievance Related
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Requirement
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Grievance procedure posted in working language
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Grievance officer designated (C/O)
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Confidential filing option available
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        External contact details posted (Flag State, ITF)
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No victimization policy in place
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default GrievanceScreen;
