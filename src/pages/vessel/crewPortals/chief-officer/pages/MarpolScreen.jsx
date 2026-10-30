import React from 'react';

const MarpolScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                    MARPOL / Environmental Logs
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mp', 0)}>
                    Oil Record Book
                  </button>
                  <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mp', 1)}>
                    Garbage Record Book
                  </button>
                  <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mp', 2)}>
                    Ballast Water Record
                  </button>
                  <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mp', 3)}>
                    SOPEP
                  </button>
                </div>
                <div className={`tp${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Oil Record Book — Part I (Machinery Space)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Code
                      </th>
                      <th>
                        Operation
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Signed
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        C.11.1
                      </td>
                      <td>
                        Bilge water discharge through OWS
                      </td>
                      <td>
                        Estimated qty: 2.5 m³. OWS alarm: N/A. Oil content: &lt;15 ppm
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        D.13
                      </td>
                      <td>
                        Bunkering — FO
                      </td>
                      <td>
                        Grade: VLSFO 0.5%. Qty: 850 MT. Supplier: ADNOC Jebel Ali
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add ORB Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Operation Code
                      </label>
                      <select>
                        <option>
                          C.11 — Discharge overboard / disposal
                        </option>
                        <option>
                          C.12 — Transfer to slop/holding tank
                        </option>
                        <option>
                          D.13 — Bunkering
                        </option>
                        <option>
                          D.15 — Internal transfer
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Signed By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          C/E P. Rajendra
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Details
                      </label>
                      <textarea placeholder="Operation details as per MARPOL Annex I..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Garbage Record Book
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Operation
                      </th>
                      <th>
                        Qty (m³)
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Signed
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        A — Plastics
                      </td>
                      <td>
                        Landed ashore
                      </td>
                      <td>
                        0.5
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        C — Domestic waste
                      </td>
                      <td>
                        Landed ashore
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        F — Food waste
                      </td>
                      <td>
                        Discharged at sea
                      </td>
                      <td>
                        0.3
                      </td>
                      <td>
                        24°N 56°E (>12nm)
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add GRB Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          A — Plastics
                        </option>
                        <option>
                          B — Food waste
                        </option>
                        <option>
                          C — Domestic waste
                        </option>
                        <option>
                          D — Cooking oil
                        </option>
                        <option>
                          E — Incinerator ash
                        </option>
                        <option>
                          F — Operational waste
                        </option>
                        <option>
                          I — E-waste
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Operation
                      </label>
                      <select>
                        <option>
                          Discharged at sea
                        </option>
                        <option>
                          Landed ashore
                        </option>
                        <option>
                          Incinerated
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Quantity (m³)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="Port name or position" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Ballast Water Record Book
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Tank
                      </th>
                      <th>
                        Operation
                      </th>
                      <th>
                        Volume (m³)
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Method
                      </th>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        No.2 DB (P/S)
                      </td>
                      <td>
                        Intake
                      </td>
                      <td>
                        400
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        BWTS
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Fore Peak
                      </td>
                      <td>
                        Intake
                      </td>
                      <td>
                        320
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        BWTS
                      </td>
                    </tr>
                    <tr>
                      <td>
                        25 May
                      </td>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        Intake
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        1.3°N 103.8°E
                      </td>
                      <td>
                        BWTS
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    SOPEP — Shipboard Oil Pollution Emergency Plan
                  </h4>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                    SOPEP current and approved. Last drill: 01 Jun 2026. Next drill due: 01 Sep 2026.
                  </div>
                  <h4 style={{ marginTop: '14px' }}>
                    SOPEP Equipment Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Oil booms
                      </td>
                      <td>
                        2 x 50m
                      </td>
                      <td>
                        Fwd store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Absorbent pads
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        Deck store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Absorbent rolls
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Deck store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dispersant
                      </td>
                      <td>
                        200 L
                      </td>
                      <td>
                        Chemical store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sawdust
                      </td>
                      <td>
                        5 bags
                      </td>
                      <td>
                        Deck store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Portable pump
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Engine store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default MarpolScreen;
