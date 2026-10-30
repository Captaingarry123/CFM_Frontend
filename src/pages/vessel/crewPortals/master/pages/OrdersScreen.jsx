import React from 'react';

const OrdersScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-scroll" style={{ color: 'var(--bl)' }}></i>
                        Master's Standing Orders
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-pen"></i>
                          Night Order
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ord'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ord', 0)}>
                        Standing Orders
                      </button>
                      <button type="button" className={`tb${(activeTabs['ord'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ord', 1)}>
                        Night Orders
                      </button>
                      <button type="button" className={`tb${(activeTabs['ord'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ord', 2)}>
                        Issue Night Order
                      </button>
                      <button type="button" className={`tb${(activeTabs['ord'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ord', 3)}>
                        Order History
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ord'] ?? 0) === 0 ? ' active' : ''}`} id="ord-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Master's Standing Orders — Current
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-scroll" style={{ color: '#06122B' }}></i>
                        Standing orders must be read and signed by all watchkeeping officers. Updated: Jun 1, 2026.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Section
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Last Updated
                          </th>
                          <th>
                            Read By All
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            1
                          </td>
                          <td>
                            General Navigation Orders
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            2
                          </td>
                          <td>
                            Restricted Waters & Traffic Separation
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            3
                          </td>
                          <td>
                            Heavy Weather Precautions
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            4
                          </td>
                          <td>
                            Cargo Operations
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            5
                          </td>
                          <td>
                            Engine Room Orders
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            6
                          </td>
                          <td>
                            Anchoring & Mooring
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            7
                          </td>
                          <td>
                            Emergency Procedures
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ord'] ?? 0) === 1 ? ' active' : ''}`} id="ord-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Current Night Order — Jun 3, 2026
                      </h4>
                      <div className="card" style={{ margin: '0', border: '2px solid var(--brand)', padding: '16px' }}>
                        <h4 style={{ color: 'var(--brand)', marginBottom: '10px' }}>
                          <i className="fa-solid fa-moon"></i>
                          Night Order #V14-003
                        </h4>
                        <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
                          <p>
                            <strong>
                              Voyage:
                            </strong>
                            V-2026/14 — Jebel Ali to Fujairah OPL
                          </p>
                          <p>
                            <strong>
                              Expected Position at 0600:
                            </strong>
                            Approaching Fujairah OPL
                          </p>
                          <p>
                            <strong>
                              Course:
                            </strong>
                            145°T |
                            <strong>
                              Speed:
                            </strong>
                            12 kts |
                            <strong>
                              UKC Min:
                            </strong>
                            15m
                          </p>
                          <p style={{ marginTop: '10px' }}>
                            <strong>
                              Special Instructions:
                            </strong>
                          </p>
                          <p>
                            1. Maintain sharp lookout for small craft and fishing vessels — heavy traffic area.
                          </p>
                          <p>
                            2. Call me when Fujairah VTS is raised on VHF Ch 16 / Ch 10.
                          </p>
                          <p>
                            3. Call me for any vessel within 5 NM CPA.
                          </p>
                          <p>
                            4. Reduce speed to 8 kts when within 10 NM of pilot boarding ground.
                          </p>
                          <p>
                            5. Call C/E at 0400 for engine standby preparation.
                          </p>
                          <p>
                            6. Have anchoring equipment ready by 0500.
                          </p>
                          <p style={{ marginTop: '10px' }}>
                            <strong>
                              Weather Forecast:
                            </strong>
                            Wind S 10-15 kts, sea slight, visibility good.
                          </p>
                          <p style={{ marginTop: '10px' }}>
                            <strong>
                              Signed:
                            </strong>
                            Capt. V. Mehta, Master
                          </p>
                        </div>
                        <div style={{ marginTop: '12px', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                          <table className="tbl"><tbody>
                            <tr>
                              <th>
                                Officer
                              </th>
                              <th>
                                Read
                              </th>
                              <th>
                                Time
                              </th>
                            </tr>
                            <tr>
                              <td>
                                C/O Raghavan
                              </td>
                              <td>
                                <span className="b gn">
                                  Read & Signed
                                </span>
                              </td>
                              <td>
                                Jun 3, 1830
                              </td>
                            </tr>
                            <tr>
                              <td>
                                2/O Tanaka
                              </td>
                              <td>
                                <span className="b gn">
                                  Read & Signed
                                </span>
                              </td>
                              <td>
                                Jun 3, 1900
                              </td>
                            </tr>
                            <tr>
                              <td>
                                3/O Fernandez
                              </td>
                              <td>
                                <span className="b gn">
                                  Read & Signed
                                </span>
                              </td>
                              <td>
                                Jun 3, 1845
                              </td>
                            </tr>
                          </tbody></table>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ord'] ?? 0) === 2 ? ' active' : ''}`} id="ord-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Issue New Night Order
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-04" />
                        </div>
                        <div className="fi">
                          <label>
                            Night Order #
                          </label>
                          <input type="text" defaultValue="V14-004" />
                        </div>
                        <div className="fi">
                          <label>
                            Voyage
                          </label>
                          <input type="text" defaultValue="V-2026/14" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Expected Position at 0600
                          </label>
                          <input type="text" placeholder="e.g., Alongside Fujairah Berth A-3" />
                        </div>
                        <div className="fi">
                          <label>
                            Course
                          </label>
                          <input type="text" placeholder="e.g., N/A (alongside)" />
                        </div>
                        <div className="fi">
                          <label>
                            Speed
                          </label>
                          <input type="text" placeholder="e.g., N/A" />
                        </div>
                        <div className="fi">
                          <label>
                            UKC Min (m)
                          </label>
                          <input type="number" step="0.1" placeholder="e.g., 2.5" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Special Instructions
                          </label>
                          <textarea rows="6" placeholder="1. [Instruction]
            2. [Instruction]
            3. Call Master if...
            4. ..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Weather Forecast
                          </label>
                          <textarea placeholder="Wind, sea state, visibility, tidal info..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-file-signature"></i>
                          Issue Night Order
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ord'] ?? 0) === 3 ? ' active' : ''}`} id="ord-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Night Order History
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Order #
                          </th>
                          <th>
                            Key Instructions
                          </th>
                          <th>
                            Read by All
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            V14-003
                          </td>
                          <td>
                            Approach Fujairah, sharp lookout, call at 5NM CPA
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            Jun 2
                          </td>
                          <td>
                            V14-002
                          </td>
                          <td>
                            Departure Jebel Ali, TSS crossing
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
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
                            Jun 1
                          </td>
                          <td>
                            V14-001
                          </td>
                          <td>
                            In port — cargo watch, gangway security
                          </td>
                          <td>
                            <span className="b gn">
                              Yes
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default OrdersScreen;
