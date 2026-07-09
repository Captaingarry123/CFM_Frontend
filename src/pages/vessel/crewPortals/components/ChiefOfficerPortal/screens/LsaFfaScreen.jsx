import React from 'react';

const LsaFfaScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-life-ring" style={{ color: 'var(--rd)' }}></i>
                    LSA / FFA Inventory
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-file-export"></i>
                      Export
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['lf'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('lf', 0)}>
                    Life-Saving Appliances
                  </button>
                  <button type="button" className={`tb${(activeTabs['lf'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('lf', 1)}>
                    Fire-Fighting Appliances
                  </button>
                  <button type="button" className={`tb${(activeTabs['lf'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('lf', 2)}>
                    Service Schedule
                  </button>
                  <button type="button" className={`tb${(activeTabs['lf'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('lf', 3)}>
                    Inspection Form
                  </button>
                </div>
                <div className={`tp${(activeTabs['lf'] ?? 0) === 0 ? ' active' : ''}`} id="lf-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      C/O is responsible
                    </strong>
                    for all LSA and FFA equipment per SOLAS III/20 and II-2. Weekly checks, monthly inspections, annual servicing.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Life-Saving Appliances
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
                        Capacity
                      </th>
                      <th>
                        Last Service
                      </th>
                      <th>
                        Next Service
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Inflatable Life Raft
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Port & Stbd
                      </td>
                      <td>
                        20 persons each
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fast Rescue Craft (FRC)
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Starboard
                      </td>
                      <td>
                        6 persons
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifebuoys
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Various
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Monthly check
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifebuoys with light
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Bridge wings
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Monthly check
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifejackets (adult)
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        Cabins
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Immersion Suits
                      </td>
                      <td>
                        16
                      </td>
                      <td>
                        Cabins
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SART
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pyrotechnics (parachute rockets)
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Expiry: Aug 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['lf'] ?? 0) === 1 ? ' active' : ''}`} id="lf-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Fire-Fighting Appliances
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
                        Type
                      </th>
                      <th>
                        Last Check
                      </th>
                      <th>
                        Next Service
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        CO2 Extinguisher
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        E/R, Gallery, Accom
                      </td>
                      <td>
                        5 kg CO2
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dry Powder Ext.
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Deck, Holds, Bridge
                      </td>
                      <td>
                        9 kg DCP
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Foam Extinguisher
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Deck, Paint store
                      </td>
                      <td>
                        9 L AFFF
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA Sets
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Fire station
                      </td>
                      <td>
                        SCBA 300 bar
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA Spare Cylinders
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Fire station
                      </td>
                      <td>
                        300 bar
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        5-year hydro
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Hoses
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        Hydrant stations
                      </td>
                      <td>
                        45mm x 15m
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Annual pressure test
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fireman's Outfit
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Fire station
                      </td>
                      <td>
                        Complete set
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Blanket
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Gallery, Workshop
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Monthly
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['lf'] ?? 0) === 2 ? ' active' : ''}`} id="lf-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Service Schedule — Upcoming
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Service Type
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Service By
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Life Raft #2
                      </td>
                      <td>
                        Annual servicing
                      </td>
                      <td>
                        16 Jun 2026
                      </td>
                      <td>
                        Shore service station
                      </td>
                      <td>
                        <span className="b am">
                          Due in 5 days
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire extinguishers (all)
                      </td>
                      <td>
                        Annual inspection
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        Shore service
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        Annual test & battery
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        Shore approved
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA Sets — hydrostatic test
                      </td>
                      <td>
                        5-year pressure test
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        Shore approved
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['lf'] ?? 0) === 3 ? ' active' : ''}`} id="lf-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    LSA/FFA Weekly Inspection
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Inspection Date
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
                  <table className="tbl tbl-checklist">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Check
                      </th>
                      <th>
                        OK
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Lifebuoys
                      </td>
                      <td>
                        All in position, retroreflective tape
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Life raft HRU
                      </td>
                      <td>
                        Expiry date, painter attached
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FRC engine
                      </td>
                      <td>
                        Start test, fuel level
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        In bracket, HRU intact, battery date
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire extinguishers
                      </td>
                      <td>
                        Pressure gauge, seal, mounting
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA sets
                      </td>
                      <td>
                        Cylinder pressure, mask seal
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire hoses
                      </td>
                      <td>
                        Connected, nozzle condition
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency lighting
                      </td>
                      <td>
                        Battery test, all working
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Submit Inspection Report
                  </button>
                </div>
              </div>
    </>
  );
};

export default LsaFfaScreen;
