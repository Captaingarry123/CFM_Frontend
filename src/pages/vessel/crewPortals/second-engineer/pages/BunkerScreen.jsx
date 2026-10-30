import React from 'react';

const BunkerScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-fill-drip" style={{ color: 'var(--am)' }}></i>
                  Bunker Management
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Bunker Plan
                </button>
                <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Bunkering Checklist
                </button>
                <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Bunker History
                </button>
                <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Fuel Changeover
                </button>
              </div>
              <div className={`tp${(activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} id="bk-0">
                <div className="kpi-grid">
                  <div className="kpi-card amber">
                    <h4>
                      Next Bunkering
                    </h4>
                    <div className="value">
                      Singapore
                    </div>
                    <div className="sub">
                      ETA: 18 Jun 2026
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Planned Qty
                    </h4>
                    <div className="value">
                      600 MT
                    </div>
                    <div className="sub">
                      HFO: 500 + MDO: 100
                    </div>
                  </div>
                  <div className="kpi-card teal">
                    <h4>
                      Current ROB
                    </h4>
                    <div className="value">
                      485.6 MT
                    </div>
                    <div className="sub">
                      HFO + MDO combined
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Port
                      </th>
                      <th>
                        ETA
                      </th>
                      <th>
                        Grade
                      </th>
                      <th>
                        Planned Qty (MT)
                      </th>
                      <th>
                        Supplier
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Singapore
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        VLSFO 0.5%
                      </td>
                      <td>
                        500
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending Confirmation
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Singapore
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        MDO
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending Confirmation
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} id="bk-1">
                <h4 style={{ marginBottom: '8px' }}>
                  Pre-Bunkering Checklist
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Bunker plan approved by C/E
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Tank soundings taken — all tanks
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Receiving tanks identified and valves set
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Scupper plugs in place
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    SOPEP equipment ready at manifold
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Bunker hose condition checked
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Communication established with barge/terminal
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Pumping rate agreed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Emergency stop signal agreed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    No smoking signs displayed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Fire hose laid out at manifold
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Sample bottles ready (MARPOL representative sample)
                  </span>
                </div>
              </div>
              <div className={`tp${(activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} id="bk-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Grade
                      </th>
                      <th>
                        Qty (MT)
                      </th>
                      <th>
                        Supplier
                      </th>
                      <th>
                        BDN #
                      </th>
                      <th>
                        Sulphur %
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        VLSFO
                      </td>
                      <td>
                        450
                      </td>
                      <td>
                        Gulf Petrochem
                      </td>
                      <td>
                        BDN-2024-015
                      </td>
                      <td>
                        0.47
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        MDO
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        Gulf Petrochem
                      </td>
                      <td>
                        BDN-2024-014
                      </td>
                      <td>
                        0.08
                      </td>
                    </tr>
                    <tr>
                      <td>
                        18 May
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        VLSFO
                      </td>
                      <td>
                        380
                      </td>
                      <td>
                        Lanka Marine
                      </td>
                      <td>
                        BDN-2024-013
                      </td>
                      <td>
                        0.49
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} id="bk-3">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-exchange-alt"></i>
                  Fuel changeover required when entering/leaving ECA zones (0.1% sulphur limit).
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        To
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Volume in System (m³)
                      </th>
                      <th>
                        Time Taken
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No ECA fuel changeovers recorded recently. Vessel not currently on ECA route.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default BunkerScreen;
