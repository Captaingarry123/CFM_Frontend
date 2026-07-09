import React from 'react';

const CabinsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-door-open" style={{ color: 'var(--tl)' }}></i>
                    Cabin Assignment
                    <span className="owner-badge">
                      <i className="fa-solid fa-crown"></i>
                      OWNER
                    </span>
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-pen"></i>
                      Edit
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cb', 0)}>
                    Cabin Layout
                  </button>
                  <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cb', 1)}>
                    Assign Cabins
                  </button>
                  <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cb', 2)}>
                    Cabin Inventory
                  </button>
                  <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cb', 3)}>
                    History Log
                  </button>
                </div>
                <div className={`tp${(activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} id="cb-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      You are the Cabin Assignment Owner.
                    </strong>
                    C/O assigns cabins for all crew. Cabin changes must be logged.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Cabin Assignments
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2', gap: '14px', marginBottom: '16px' }}>
                    <div style={{ padding: '12px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px' }}>
                      <h4 style={{ color: 'var(--am)', marginBottom: '8px' }}>
                        <i className="fa-solid fa-arrow-up"></i>
                        Bridge Deck
                      </h4>
                      <table className="tbl" style={{ margin: '0' }}>
                        <tr>
                          <td>
                            Cabin B01
                          </td>
                          <td>
                            <strong>
                              Master — Capt. V. Mehta
                            </strong>
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr style={{ background: '#FFF3E0' }}>
                          <td>
                            Cabin B02
                          </td>
                          <td>
                            <strong>
                              C/O — S. Raghavan
                            </strong>
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin B03
                          </td>
                          <td>
                            C/E — P. Rajendra
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div style={{ padding: '12px', background: '#E3F2FD', border: '2px solid var(--bl)', borderRadius: '8px' }}>
                      <h4 style={{ color: 'var(--bl)', marginBottom: '8px' }}>
                        <i className="fa-solid fa-layer-group"></i>
                        A Deck
                      </h4>
                      <table className="tbl" style={{ margin: '0' }}>
                        <tr>
                          <td>
                            Cabin A01
                          </td>
                          <td>
                            2/O — K. Tanaka
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A02
                          </td>
                          <td>
                            3/O — R. Fernandez
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A03
                          </td>
                          <td>
                            2/E — M. Hassan
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A04
                          </td>
                          <td>
                            3/E — A. Petrov
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A05
                          </td>
                          <td>
                            ETO — J. Santos
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div style={{ padding: '12px', background: '#E8F5E9', border: '2px solid var(--gn)', borderRadius: '8px' }}>
                      <h4 style={{ color: 'var(--gn)', marginBottom: '8px' }}>
                        <i className="fa-solid fa-layer-group"></i>
                        Main Deck
                      </h4>
                      <table className="tbl" style={{ margin: '0' }}>
                        <tr>
                          <td>
                            Cabin M01
                          </td>
                          <td>
                            Bosun — B. Osei
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M02
                          </td>
                          <td>
                            AB 1 — M. Volkov
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M03
                          </td>
                          <td>
                            AB 2 — J. Santos
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M04
                          </td>
                          <td>
                            AB 3 — A. Popov
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M05
                          </td>
                          <td>
                            OS 1 — D. Mensah
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M06
                          </td>
                          <td>
                            OS 2 — L. Nguyen
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M07
                          </td>
                          <td>
                            Cook — R. Perera
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M08
                          </td>
                          <td>
                            — (Spare)
                          </td>
                          <td>
                            <span className="b gy">
                              Vacant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M09
                          </td>
                          <td>
                            — (Spare)
                          </td>
                          <td>
                            <span className="b gy">
                              Vacant
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`tp${(activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} id="cb-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Assign / Reassign Cabin
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Crew Member
                      </label>
                      <select>
                        <option>
                          Select crew member...
                        </option>
                        <option>
                          Capt. V. Mehta
                        </option>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                        <option>
                          C/E P. Rajendra
                        </option>
                        <option>
                          2/E M. Hassan
                        </option>
                        <option>
                          3/E A. Petrov
                        </option>
                        <option>
                          ETO J. Santos
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB 1 M. Volkov
                        </option>
                        <option>
                          AB 2 J. Santos
                        </option>
                        <option>
                          AB 3 A. Popov
                        </option>
                        <option>
                          OS 1 D. Mensah
                        </option>
                        <option>
                          OS 2 L. Nguyen
                        </option>
                        <option>
                          Cook R. Perera
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Assign to Cabin
                      </label>
                      <select>
                        <option>
                          Select cabin...
                        </option>
                        <option>
                          B01 — Bridge Deck
                        </option>
                        <option>
                          B02 — Bridge Deck
                        </option>
                        <option>
                          B03 — Bridge Deck
                        </option>
                        <option>
                          A01 — A Deck
                        </option>
                        <option>
                          A02 — A Deck
                        </option>
                        <option>
                          A03 — A Deck
                        </option>
                        <option>
                          A04 — A Deck
                        </option>
                        <option>
                          A05 — A Deck
                        </option>
                        <option>
                          M01 — Main Deck
                        </option>
                        <option>
                          M02 — Main Deck
                        </option>
                        <option>
                          M03 — Main Deck
                        </option>
                        <option>
                          M04 — Main Deck
                        </option>
                        <option>
                          M05 — Main Deck
                        </option>
                        <option>
                          M06 — Main Deck
                        </option>
                        <option>
                          M07 — Main Deck
                        </option>
                        <option>
                          M08 — Main Deck (Spare)
                        </option>
                        <option>
                          M09 — Main Deck (Spare)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Reason for Change
                      </label>
                      <select>
                        <option>
                          Crew change — new crew
                        </option>
                        <option>
                          Crew change — relief
                        </option>
                        <option>
                          Maintenance — cabin repair
                        </option>
                        <option>
                          Request — crew preference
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
                        Remarks
                      </label>
                      <textarea placeholder="Additional notes..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Assign Cabin
                  </button>
                </div>
                <div className={`tp${(activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} id="cb-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cabin Inventory Checklist
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Cabin
                      </label>
                      <select>
                        <option>
                          Select cabin...
                        </option>
                        <option>
                          B01
                        </option>
                        <option>
                          B02
                        </option>
                        <option>
                          M08 (Spare)
                        </option>
                        <option>
                          M09 (Spare)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Inspection Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Bed / Mattress
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bedding (sheets, pillow)
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Desk & Chair
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wardrobe / Locker
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bathroom / Sanitary
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lighting
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/C & Ventilation
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Save Inspection
                  </button>
                </div>
                <div className={`tp${(activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} id="cb-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cabin Assignment History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Cabin
                      </th>
                      <th>
                        Previous
                      </th>
                      <th>
                        New
                      </th>
                      <th>
                        Reason
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        M04
                      </td>
                      <td>
                        V. Kozlov (AB 3)
                      </td>
                      <td>
                        A. Popov (AB 3)
                      </td>
                      <td>
                        Crew change
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        M06
                      </td>
                      <td>
                        — (Vacant)
                      </td>
                      <td>
                        L. Nguyen (OS 2)
                      </td>
                      <td>
                        New crew
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Apr 2026
                      </td>
                      <td>
                        M05
                      </td>
                      <td>
                        — (Vacant)
                      </td>
                      <td>
                        D. Mensah (OS 1)
                      </td>
                      <td>
                        New crew
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default CabinsScreen;
