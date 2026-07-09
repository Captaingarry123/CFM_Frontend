import React from 'react';

const PtwScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-lock" style={{ color: 'var(--rd)' }}></i>
                    Permit to Work / LOTO
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New PTW
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pw', 0)}>
                    Active Permits
                  </button>
                  <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pw', 1)}>
                    Issue New PTW
                  </button>
                  <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pw', 2)}>
                    Completed Permits
                  </button>
                  <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pw', 3)}>
                    LOTO Register
                  </button>
                </div>
                <div className={`tp${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Active Permits to Work
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Issued To
                      </th>
                      <th>
                        Authorized By
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        PTW-2026-089
                      </td>
                      <td>
                        <span className="b rd">
                          Hot Work
                        </span>
                      </td>
                      <td>
                        Main Deck — Fwd
                      </td>
                      <td>
                        11 Jun 17:00
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-2026-088
                      </td>
                      <td>
                        <span className="b am">
                          Working at Height
                        </span>
                      </td>
                      <td>
                        Mast
                      </td>
                      <td>
                        11 Jun 16:00
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Active
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Issue New Permit to Work
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Permit Type
                      </label>
                      <select>
                        <option>
                          Hot Work
                        </option>
                        <option>
                          Working at Height
                        </option>
                        <option>
                          Enclosed Space Entry
                        </option>
                        <option>
                          Working Over Side
                        </option>
                        <option>
                          Electrical Work
                        </option>
                        <option>
                          Cold Work
                        </option>
                        <option>
                          Diving Operations
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="Specific location..." />
                    </div>
                    <div className="fi">
                      <label>
                        Valid From
                      </label>
                      <input type="datetime-local" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Valid Until
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Person in Charge
                      </label>
                      <select>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        No. of Workers
                      </label>
                      <input type="number" placeholder="e.g., 3" />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Safety Checklist
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <input type="checkbox" />
                        Risk assessment completed
                      </td>
                      <td>
                        <input type="checkbox" />
                        Area inspected
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                        PPE verified
                      </td>
                      <td>
                        <input type="checkbox" />
                        Fire watch arranged (hot work)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                        Gas test completed
                      </td>
                      <td>
                        <input type="checkbox" />
                        Communication arranged
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                        Adjacent spaces checked
                      </td>
                      <td>
                        <input type="checkbox" />
                        Rescue equipment standby
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Special Precautions
                      </label>
                      <textarea placeholder="Additional safety measures..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-file-circle-check"></i>
                    Issue Permit
                  </button>
                </div>
                <div className={`tp${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Completed Permits — Last 30 Days
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Incidents
                      </th>
                    </tr>
                    <tr>
                      <td>
                        PTW-087
                      </td>
                      <td>
                        Enclosed Space
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        4 hrs
                      </td>
                      <td>
                        <span className="b gn">
                          None
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-086
                      </td>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        6 hrs
                      </td>
                      <td>
                        <span className="b gn">
                          None
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-085
                      </td>
                      <td>
                        Working at Height
                      </td>
                      <td>
                        02 Jun
                      </td>
                      <td>
                        Funnel
                      </td>
                      <td>
                        3 hrs
                      </td>
                      <td>
                        <span className="b gn">
                          None
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    LOTO (Lock-Out Tag-Out) Register
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        LOTO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Locked By
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Reason
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        LOTO-041
                      </td>
                      <td>
                        Mooring winch #3 — Fwd Port
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Brake band replacement
                      </td>
                      <td>
                        <span className="b rd">
                          Locked
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO-040
                      </td>
                      <td>
                        Cargo crane #2
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Wire rope replacement
                      </td>
                      <td>
                        <span className="b gn">
                          Released
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default PtwScreen;
