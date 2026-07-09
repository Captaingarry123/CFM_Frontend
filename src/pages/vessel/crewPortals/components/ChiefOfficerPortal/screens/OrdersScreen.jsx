import React from 'react';

const OrdersScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--am)' }}></i>
                    Standing Orders
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['so'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('so', 0)}>
                    Master's Standing Orders
                  </button>
                  <button type="button" className={`tb${(activeTabs['so'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('so', 1)}>
                    Night Orders
                  </button>
                  <button type="button" className={`tb${(activeTabs['so'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('so', 2)}>
                    C/O Directives
                  </button>
                </div>
                <div className={`tp${(activeTabs['so'] ?? 0) === 0 ? ' active' : ''}`} id="so-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Master's Standing Orders
                  </h4>
                  <div style={{ padding: '14px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px', marginBottom: '14px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--brand-dark)' }}>
                      <i className="fa-solid fa-gavel"></i>
                      Standing Order — Effective 01 Jun 2026
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      These Standing Orders are to be read and acknowledged by all watchkeeping officers. They supplement the company procedures and apply at all times unless specifically countermanded by the Master.
                    </p>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Section
                      </th>
                      <th>
                        Topic
                      </th>
                      <th>
                        Acknowledged
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        General navigation principles
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Calling the Master — thresholds
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Restricted visibility procedures
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Heavy weather preparations
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Anchoring / pilotage waters
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        UKC policy (minimum 2.0m at all times)
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        7
                      </td>
                      <td>
                        ECDIS / paper chart usage
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['so'] ?? 0) === 1 ? ' active' : ''}`} id="so-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Night Orders — 11 Jun 2026
                  </h4>
                  <div style={{ padding: '14px', background: '#F3E5F5', border: '2px solid #7B1FA2', borderRadius: '8px', marginBottom: '14px', fontSize: '13px', lineHeight: '1.8' }}>
                    <strong>
                      Master's Night Orders:
                    </strong>
                    <br />
                    1. Maintain course 285°, speed 12.5 kts.
                    <br />
                    2. Call me if visibility drops below 5 NM.
                    <br />
                    3. Call me for any vessel CPA less than 2 NM.
                    <br />
                    4. Several fishing vessels expected — maintain sharp lookout.
                    <br />
                    5. Call me at 0500 for Strait of Hormuz approach.
                    <br />
                    <div style={{ marginTop: '10px', textAlign: 'right', fontStyle: 'italic' }}>
                      — Capt. V. Mehta
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-check"></i>
                      Acknowledge
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['so'] ?? 0) === 2 ? ' active' : ''}`} id="so-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    C/O Directives to Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Directive
                      </th>
                      <th>
                        Acknowledged By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        All deck stores to be secured for sea before departure.
                      </td>
                      <td>
                        Bosun, 2/O, 3/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Snap-back zones re-painted before next mooring ops.
                      </td>
                      <td>
                        Bosun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        All ABs to practice BA set donning — target &lt;2 min.
                      </td>
                      <td>
                        All ABs
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Issue New Directive
                  </h4>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Directive
                      </label>
                      <textarea placeholder="Enter directive for deck department..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        To
                      </label>
                      <select multiple style={{ height: '60px' }}>
                        <option>
                          All Deck Officers
                        </option>
                        <option>
                          Bosun
                        </option>
                        <option>
                          All ABs
                        </option>
                        <option>
                          All OS
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Normal
                        </option>
                        <option>
                          Urgent
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Issue Directive
                  </button>
                </div>
              </div>
    </>
  );
};

export default OrdersScreen;
