import React from 'react';

const PortOpsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--am)' }}></i>
                    Port Operations
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['po'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('po', 0)}>
                    Arrival Checklist
                  </button>
                  <button type="button" className={`tb${(activeTabs['po'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('po', 1)}>
                    Departure Checklist
                  </button>
                  <button type="button" className={`tb${(activeTabs['po'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('po', 2)}>
                    Port Log
                  </button>
                  <button type="button" className={`tb${(activeTabs['po'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('po', 3)}>
                    Pilot Card
                  </button>
                </div>
                <div className={`tp${(activeTabs['po'] ?? 0) === 0 ? ' active' : ''}`} id="po-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Arrival Checklist — C/O Duties
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Task
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Time
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Anchor stations / mooring stations prepared
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring lines ready fore and aft
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pilot ladder rigged (SOLAS compliant)
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck lighting checked
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway / accommodation ladder ready
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo holds inspected (if applicable)
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft survey completed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ISPS security level confirmed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rat guards fitted
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ship-shore safety checklist with terminal
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check-double"></i>
                    Complete Arrival Checklist
                  </button>
                </div>
                <div className={`tp${(activeTabs['po'] ?? 0) === 1 ? ' active' : ''}`} id="po-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Departure Checklist — C/O Duties
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Task
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Time
                      </th>
                    </tr>
                    <tr>
                      <td>
                        All cargo secured / hatches closed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stability calculation verified
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft survey — departure
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway / ladder stowed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pilot ladder rigged
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        All crew on board — head count confirmed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore connections disconnected
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring stations manned
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation lights checked
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check-double"></i>
                    Complete Departure Checklist
                  </button>
                </div>
                <div className={`tp${(activeTabs['po'] ?? 0) === 2 ? ' active' : ''}`} id="po-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Log — Jebel Ali
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        Event
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 06:00
                      </td>
                      <td>
                        Pilot boarded
                      </td>
                      <td>
                        Pilot A. Khalid
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 07:30
                      </td>
                      <td>
                        All fast
                      </td>
                      <td>
                        Berth 14, Port side alongside
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 08:00
                      </td>
                      <td>
                        Gangway down
                      </td>
                      <td>
                        Security watch posted
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 09:00
                      </td>
                      <td>
                        Commenced loading
                      </td>
                      <td>
                        Hold 1 — bulk wheat
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        Loading completed
                      </td>
                      <td>
                        All holds
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 20:00
                      </td>
                      <td>
                        Draft survey
                      </td>
                      <td>
                        Fwd 8.2m / Aft 9.1m / Mid 8.65m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 04:00
                      </td>
                      <td>
                        Pilot boarded
                      </td>
                      <td>
                        Departure
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 05:30
                      </td>
                      <td>
                        Pilot away
                      </td>
                      <td>
                        Full away on passage
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['po'] ?? 0) === 3 ? ' active' : ''}`} id="po-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pilot Card — MV DexCentral Pioneer
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Vessel Name
                        </strong>
                      </td>
                      <td>
                        MV DexCentral Pioneer
                      </td>
                      <td>
                        <strong>
                          Call Sign
                        </strong>
                      </td>
                      <td>
                        VRBT7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Flag
                        </strong>
                      </td>
                      <td>
                        Marshall Islands
                      </td>
                      <td>
                        <strong>
                          IMO No.
                        </strong>
                      </td>
                      <td>
                        9876543
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          LOA
                        </strong>
                      </td>
                      <td>
                        189.99 m
                      </td>
                      <td>
                        <strong>
                          Breadth
                        </strong>
                      </td>
                      <td>
                        32.26 m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Displacement
                        </strong>
                      </td>
                      <td>
                        52,450 MT
                      </td>
                      <td>
                        <strong>
                          DWT
                        </strong>
                      </td>
                      <td>
                        38,200 MT
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          GT / NT
                        </strong>
                      </td>
                      <td>
                        28,350 / 15,200
                      </td>
                      <td>
                        <strong>
                          Draft (current)
                        </strong>
                      </td>
                      <td>
                        F: 8.2m A: 9.1m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Engine Type
                        </strong>
                      </td>
                      <td>
                        MAN B&W 6S50ME-C
                      </td>
                      <td>
                        <strong>
                          BHP
                        </strong>
                      </td>
                      <td>
                        11,275
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Propeller
                        </strong>
                      </td>
                      <td>
                        Fixed pitch, RH
                      </td>
                      <td>
                        <strong>
                          Bow Thruster
                        </strong>
                      </td>
                      <td>
                        Yes — 1,200 kW
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default PortOpsScreen;
