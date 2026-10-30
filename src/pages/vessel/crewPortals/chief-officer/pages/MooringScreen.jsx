import React from 'react';

const MooringScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--bl)' }}></i>
                    Mooring & Anchoring
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ma'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ma', 0)}>
                    Mooring Plan
                  </button>
                  <button type="button" className={`tb${(activeTabs['ma'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ma', 1)}>
                    Mooring Equipment
                  </button>
                  <button type="button" className={`tb${(activeTabs['ma'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ma', 2)}>
                    Anchoring Log
                  </button>
                  <button type="button" className={`tb${(activeTabs['ma'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ma', 3)}>
                    Mooring Inspection
                  </button>
                </div>
                <div className={`tp${(activeTabs['ma'] ?? 0) === 0 ? ' active' : ''}`} id="ma-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Mooring Arrangement
                  </h4>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--bl)' }}></i>
                    <strong>
                      Jebel Ali — Berth #12
                    </strong>
                    | Starboard side to | 6+2+2 arrangement | All lines good tension
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Line
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Material
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Tension
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Headline 1
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Head
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Headline 2
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Head
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fwd Spring
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Spring
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fwd Breast
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Breast
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Spring
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Spring
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Breast
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Breast
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Line 1
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Stern
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Line 2
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Stern
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ma'] ?? 0) === 1 ? ' active' : ''}`} id="ma-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Mooring Equipment Inventory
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
                        Material
                      </th>
                      <th>
                        Length (m)
                      </th>
                      <th>
                        MBL (kN)
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Last Inspected
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #3
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        <span className="b am">
                          Fair
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #4
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Spare Rope
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          New
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Heaving Line
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Anchor & Chain Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Size
                      </th>
                      <th>
                        Length
                      </th>
                      <th>
                        Last Survey
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Port Anchor
                      </td>
                      <td>
                        6,000 kg
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Starboard Anchor
                      </td>
                      <td>
                        6,000 kg
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port Chain
                      </td>
                      <td>
                        78mm stud
                      </td>
                      <td>
                        12 shackles (330m)
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Starboard Chain
                      </td>
                      <td>
                        78mm stud
                      </td>
                      <td>
                        12 shackles (330m)
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ma'] ?? 0) === 2 ? ' active' : ''}`} id="ma-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Anchoring Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port/Anchorage
                      </th>
                      <th>
                        Anchor
                      </th>
                      <th>
                        Shackles
                      </th>
                      <th>
                        Depth (m)
                      </th>
                      <th>
                        Holding
                      </th>
                      <th>
                        Duration
                      </th>
                    </tr>
                    <tr>
                      <td>
                        07 Jun 2026
                      </td>
                      <td>
                        Jebel Ali Anchorage
                      </td>
                      <td>
                        Port
                      </td>
                      <td>
                        7
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        Good (sand/mud)
                      </td>
                      <td>
                        14 hrs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        24 May 2026
                      </td>
                      <td>
                        Singapore Anchorage
                      </td>
                      <td>
                        Starboard
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        22
                      </td>
                      <td>
                        Good (mud)
                      </td>
                      <td>
                        8 hrs
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    New Anchoring Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Position
                      </label>
                      <input type="text" placeholder="Lat/Long" />
                    </div>
                    <div className="fi">
                      <label>
                        Anchor Used
                      </label>
                      <select>
                        <option>
                          Port
                        </option>
                        <option>
                          Starboard
                        </option>
                        <option>
                          Both
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Shackles in Water
                      </label>
                      <input type="number" placeholder="e.g., 7" />
                    </div>
                    <div className="fi">
                      <label>
                        Depth (m)
                      </label>
                      <input type="number" placeholder="e.g., 18" />
                    </div>
                    <div className="fi">
                      <label>
                        Bottom Type
                      </label>
                      <select>
                        <option>
                          Mud
                        </option>
                        <option>
                          Sand
                        </option>
                        <option>
                          Sand/Mud
                        </option>
                        <option>
                          Clay
                        </option>
                        <option>
                          Rock
                        </option>
                        <option>
                          Coral
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(activeTabs['ma'] ?? 0) === 3 ? ' active' : ''}`} id="ma-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Mooring Equipment Inspection
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Inspection Type
                      </label>
                      <select>
                        <option>
                          Monthly — visual
                        </option>
                        <option>
                          Quarterly — detailed
                        </option>
                        <option>
                          Annual — comprehensive
                        </option>
                        <option>
                          Pre-arrival
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Inspected By
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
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
                        Mooring winch — fwd (P)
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
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — fwd (S)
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
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — aft (P)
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
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — aft (S)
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
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fairleads & rollers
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
                            Seized
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bollards
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Corroded
                          </option>
                          <option>
                            Cracked
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Snap-back zones marked
                      </td>
                      <td>
                        <select>
                          <option>
                            Yes — clearly visible
                          </option>
                          <option>
                            Faded — repaint
                          </option>
                          <option>
                            Missing
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Save Inspection
                  </button>
                </div>
              </div>
    </>
  );
};

export default MooringScreen;
