import React from 'react';

const OpsReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-chart-line" style={{ color: 'var(--muted)' }}></i>
                        Operations Reporting
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['op'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('op', 0)}>
                        Noon Report (View)
                      </button>
                      <button type="button" className={`tb${(activeTabs['op'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('op', 1)}>
                        Voyage Summary
                      </button>
                      <button type="button" className={`tb${(activeTabs['op'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('op', 2)}>
                        Port Schedule
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['op'] ?? 0) === 0 ? ' active' : ''}`} id="op-0">
                      <div className="section-title">
                        <i className="fa-solid fa-file-lines"></i>
                        Noon Report — View Only (Deck Managed)
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-info-circle" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            View Only Module
                          </strong>
                          — Noon Reports are prepared by the Master/C/O. C/E has read access for fuel consumption data cross-referencing.
                        </div>
                      </div>
                      <div className="sub-title">
                        Latest Noon Report — 06 Jun 2026 (1200 LT)
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Position
                            </span>
                            <span>
                              05°12'N 098°42'E
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Course
                            </span>
                            <span>
                              315° (T)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Speed (SOG)
                            </span>
                            <span>
                              12.8 kts
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Distance (24h)
                            </span>
                            <span>
                              282 nm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Distance Rem.
                            </span>
                            <span>
                              1,420 nm
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              ETA Fujairah
                            </span>
                            <span>
                              12 Jun 0600 LT
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Wind
                            </span>
                            <span>
                              SW Force 4
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Sea State
                            </span>
                            <span>
                              Moderate (2-3m)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Draft F/A
                            </span>
                            <span>
                              8.2m / 10.4m
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Cargo
                            </span>
                            <span>
                              40,000 MT Crude (Laden)
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="sub-title" style={{ marginTop: '14px' }}>
                        Fuel Consumption (Noon to Noon)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Consumer
                            </th>
                            <th>
                              HFO/VLSFO
                            </th>
                            <th>
                              MGO
                            </th>
                            <th>
                              LO
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Main Engine
                            </td>
                            <td>
                              24.2 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0.18 m³
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Aux Engines
                            </td>
                            <td>
                              4.8 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0.04 m³
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Boiler
                            </td>
                            <td>
                              0.6 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600', background: 'var(--hover)' }}>
                            <td>
                              Total
                            </td>
                            <td>
                              29.6 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0.22 m³
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['op'] ?? 0) === 1 ? ' active' : ''}`} id="op-1">
                      <div className="section-title">
                        <i className="fa-solid fa-route"></i>
                        Current Voyage Summary
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Voyage
                            </span>
                            <span>
                              V-2026-14
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Charterer
                            </span>
                            <span>
                              Shell Trading
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Load Port
                            </span>
                            <span>
                              Singapore (departed 05 Jun)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Discharge Port
                            </span>
                            <span>
                              Fujairah (ETA 12 Jun)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Total Distance
                            </span>
                            <span>
                              1,702 nm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Completed
                            </span>
                            <span>
                              282 nm (16.6%)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Avg Speed
                            </span>
                            <span>
                              12.8 kts
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              CP Speed
                            </span>
                            <span>
                              13.0 kts
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['op'] ?? 0) === 2 ? ' active' : ''}`} id="op-2">
                      <div className="section-title">
                        <i className="fa-solid fa-anchor"></i>
                        Port Schedule
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Port
                            </th>
                            <th>
                              ETA
                            </th>
                            <th>
                              ETD
                            </th>
                            <th>
                              Purpose
                            </th>
                            <th>
                              Eng. Activities
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#E8F5E9' }}>
                            <td>
                              <strong>
                                Fujairah
                              </strong>
                            </td>
                            <td>
                              12 Jun 0600
                            </td>
                            <td>
                              14 Jun 1800
                            </td>
                            <td>
                              Discharge + Bunker
                            </td>
                            <td>
                              FO Sep repair completion, T/C inspection, spares delivery (3 POs), bunker stem 350 MT VLSFO
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Jebel Ali
                            </td>
                            <td>
                              18 Jun (TBC)
                            </td>
                            <td>
                              20 Jun (TBC)
                            </td>
                            <td>
                              Load
                            </td>
                            <td>
                              AE #1 PM (if alongside), routine stores
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Singapore
                            </td>
                            <td>
                              02 Jul (TBC)
                            </td>
                            <td>
                              04 Jul (TBC)
                            </td>
                            <td>
                              Discharge
                            </td>
                            <td>
                              Class survey (bottom survey due), LO analysis samples
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default OpsReportScreen;
