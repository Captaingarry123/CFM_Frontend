import React from 'react';

const DpaChannelScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                    DPA Channel
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dp', 0)}>
                    DPA Contact
                  </button>
                  <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dp', 1)}>
                    Safety Reports
                  </button>
                  <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dp', 2)}>
                    Confidential Channel
                  </button>
                </div>
                <div className={`tp${(activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} id="dp-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Designated Person Ashore (DPA)
                  </h4>
                  <div style={{ padding: '14px', background: '#E8F5E9', border: '2px solid var(--gn)', borderRadius: '8px', marginBottom: '14px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--gn)' }}>
                      <i className="fa-solid fa-shield-halved"></i>
                      ISM Code — Direct Line to DPA
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      Any crew member can contact the DPA directly and confidentially regarding safety or pollution concerns, without going through the chain of command.
                    </p>
                  </div>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          DPA Name
                        </strong>
                      </td>
                      <td>
                        Capt. A. Petrov
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Email
                        </strong>
                      </td>
                      <td>
                        dpa@DexCentral-shipping.com
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Direct Phone
                        </strong>
                      </td>
                      <td>
                        +65 6789 0100
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Emergency
                        </strong>
                      </td>
                      <td>
                        +65 9100 0001 (24/7)
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} id="dp-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Safety Reports to DPA
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Report Type
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Monthly Safety Report
                      </td>
                      <td>
                        May 2026 — 0 LTI, 2 near miss, 3 drills
                      </td>
                      <td>
                        <span className="b gn">
                          Acknowledged
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        05 May
                      </td>
                      <td>
                        Monthly Safety Report
                      </td>
                      <td>
                        Apr 2026 — 0 LTI, 1 near miss, 4 drills
                      </td>
                      <td>
                        <span className="b gn">
                          Acknowledged
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} id="dp-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Confidential Safety Report to DPA
                  </h4>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-lock" style={{ color: 'var(--gn)' }}></i>
                    This report goes directly to the DPA. It is confidential and does not pass through the Master or company management chain.
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Your Identity (optional)
                      </label>
                      <input type="text" placeholder="Anonymous if left blank" />
                    </div>
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Safety Concern
                        </option>
                        <option>
                          Pollution Risk
                        </option>
                        <option>
                          Unsafe Practice
                        </option>
                        <option>
                          Fatigue / Rest Hours
                        </option>
                        <option>
                          Equipment Failure
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Confidential Report
                      </label>
                      <textarea placeholder="Describe the safety or pollution concern..." rows="5"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-d" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-lock"></i>
                    Submit Confidential Report
                  </button>
                </div>
              </div>
    </>
  );
};

export default DpaChannelScreen;
