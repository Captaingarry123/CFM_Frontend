import React from 'react';

const CircularsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bullhorn" style={{ color: 'var(--cy)' }}></i>
                        Company Circulars & Policies
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cir', 0)}>
                        Recent Circulars
                      </button>
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cir', 1)}>
                        Policy Documents
                      </button>
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cir', 2)}>
                        Acknowledge Circular
                      </button>
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cir', 3)}>
                        Archive
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 0 ? ' active' : ''}`} id="cir-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Recent Company Circulars
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Circular #
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Priority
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
                            Jun 1
                          </td>
                          <td>
                            CIRC-024
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            Q2 Fleet Safety Performance Bulletin
                          </td>
                          <td>
                            <span className="b bl">
                              Info
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            CIRC-023
                          </td>
                          <td>
                            DPA
                          </td>
                          <td>
                            Updated SIRE VIQ 8 Preparation Guide
                          </td>
                          <td>
                            <span className="b yl">
                              Important
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            CIRC-022
                          </td>
                          <td>
                            HR Director
                          </td>
                          <td>
                            Revised Crew Welfare Policy
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 15
                          </td>
                          <td>
                            CIRC-021
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            CII Rating Improvement Measures
                          </td>
                          <td>
                            <span className="b yl">
                              Important
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 1 ? ' active' : ''}`} id="cir-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Company Policy Documents
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Document
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Version
                          </th>
                          <th>
                            Updated
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Drug & Alcohol Policy
                          </td>
                          <td>
                            HR/Safety
                          </td>
                          <td>
                            Rev 4
                          </td>
                          <td>
                            Jan 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Anti-Harassment Policy
                          </td>
                          <td>
                            HR
                          </td>
                          <td>
                            Rev 3
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Environmental Policy
                          </td>
                          <td>
                            Environment
                          </td>
                          <td>
                            Rev 5
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fatigue Management Policy
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Rev 2
                          </td>
                          <td>
                            Feb 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cyber Security Policy
                          </td>
                          <td>
                            IT/Security
                          </td>
                          <td>
                            Rev 1
                          </td>
                          <td>
                            Apr 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 2 ? ' active' : ''}`} id="cir-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Acknowledge Circular / Policy
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Document
                          </label>
                          <select>
                            <option>
                              CIRC-024 — Q2 Fleet Safety Bulletin
                            </option>
                            <option>
                              CIRC-023 — SIRE VIQ 8 Guide
                            </option>
                            <option>
                              CIRC-022 — Crew Welfare Policy
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Acknowledged By
                          </label>
                          <select>
                            <option>
                              Master — Capt. Mehta
                            </option>
                            <option>
                              All Officers
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-03" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Comments
                          </label>
                          <textarea placeholder="Any comments or clarifications needed..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Acknowledge & Confirm
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 3 ? ' active' : ''}`} id="cir-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Circular Archive — 2026
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Circular #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            CIRC-020
                          </td>
                          <td>
                            May 10
                          </td>
                          <td>
                            Fleet bunker procurement policy update
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            CIRC-019
                          </td>
                          <td>
                            Apr 25
                          </td>
                          <td>
                            PSC detention analysis — lessons learned
                          </td>
                          <td>
                            DPA
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            CIRC-018
                          </td>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            Updated crew appraisal form
                          </td>
                          <td>
                            HR Director
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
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

export default CircularsScreen;
