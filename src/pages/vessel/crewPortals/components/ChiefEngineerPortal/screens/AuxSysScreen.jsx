import React from 'react';

const AuxSysScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-plug-circle-bolt" style={{ color: 'var(--brand)' }}></i>
                        Auxiliary Systems
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ax'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ax', 0)}>
                        Aux Engines
                      </button>
                      <button type="button" className={`tb${(activeTabs['ax'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ax', 1)}>
                        Boiler System
                      </button>
                      <button type="button" className={`tb${(activeTabs['ax'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ax', 2)}>
                        Compressors & FWG
                      </button>
                      <button type="button" className={`tb${(activeTabs['ax'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ax', 3)}>
                        Electrical Distribution
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ax'] ?? 0) === 0 ? ' active' : ''}`} id="ax-0">
                      <div className="section-title">
                        <i className="fa-solid fa-car-battery"></i>
                        Auxiliary Engines — Yanmar 6EY22 (×3)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              AE
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Load (kW)
                            </th>
                            <th>
                              Load %
                            </th>
                            <th>
                              Running Hours
                            </th>
                            <th>
                              Next PM
                            </th>
                            <th>
                              LO Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <strong>
                                AE #1
                              </strong>
                              (CDX/AE/621010)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              680
                            </td>
                            <td>
                              85%
                            </td>
                            <td>
                              11,234
                            </td>
                            <td>
                              12,000h Major OVH (~42 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <strong>
                                AE #2
                              </strong>
                              (CDX/AE/621020)
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Standby
                              </span>
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              9,876
                            </td>
                            <td>
                              12,000h Major OVH (~175 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <strong>
                                AE #3
                              </strong>
                              (CDX/AE/621030)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              520
                            </td>
                            <td>
                              65%
                            </td>
                            <td>
                              7,543
                            </td>
                            <td>
                              8,000h Valve Svc (~53 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        AE Operating Schedule
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Scenario
                            </th>
                            <th>
                              AE #1
                            </th>
                            <th>
                              AE #2
                            </th>
                            <th>
                              AE #3
                            </th>
                            <th>
                              Total Capacity
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Sea Passage (normal)
                            </td>
                            <td>
                              Running (base load)
                            </td>
                            <td>
                              Standby
                            </td>
                            <td>
                              Running (peak shave)
                            </td>
                            <td>
                              1,200 kW
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Manoeuvring
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Standby
                            </td>
                            <td>
                              1,600 kW
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Port / Cargo Ops
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              2,400 kW
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Emergency
                            </td>
                            <td>
                              Auto-start
                            </td>
                            <td>
                              Auto-start
                            </td>
                            <td>
                              Auto-start
                            </td>
                            <td>
                              2,400 kW
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ax'] ?? 0) === 1 ? ' active' : ''}`} id="ax-1">
                      <div className="section-title">
                        <i className="fa-solid fa-fire-flame-curved"></i>
                        Aux Boiler — Aalborg OL
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Status
                            </span>
                            <span>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Steam Pressure
                            </span>
                            <span>
                              7.0 bar
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Steam Temp
                            </span>
                            <span>
                              175°C
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Fuel Type
                            </span>
                            <span>
                              VLSFO
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Running Hours
                            </span>
                            <span>
                              8,234
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Feed Water Temp
                            </span>
                            <span>
                              85°C
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              FW pH
                            </span>
                            <span>
                              10.2 (target 10.5-11.5)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Safety Valve Test
                            </span>
                            <span>
                              05 Jun (CDX/JOB/202606-0088)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Next Internal Inspection
                            </span>
                            <span>
                              Sep 2026 (class survey)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Active Defect
                            </span>
                            <span>
                              <span className="sts sts-y">
                                Flame eye sensor erratic
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Boiler Water Analysis Entry
                        </label>
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            pH
                          </label>
                          <input type="number" step="0.1" placeholder="10.5-11.5" />
                        </div>
                        <div className="fg">
                          <label>
                            Chloride (ppm)
                          </label>
                          <input type="number" placeholder="<200" />
                        </div>
                        <div className="fg">
                          <label>
                            P-Alkalinity
                          </label>
                          <input type="number" placeholder="200-400" />
                        </div>
                        <div className="fg">
                          <label>
                            Phosphate (ppm)
                          </label>
                          <input type="number" placeholder="30-60" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Analysis
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ax'] ?? 0) === 2 ? ' active' : ''}`} id="ax-2">
                      <div className="section-title">
                        <i className="fa-solid fa-wind"></i>
                        Air Compressors & Fresh Water Generator
                      </div>
                      <div className="sub-title">
                        Air Compressors — Sperre HL2/105 (×2)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Unit
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Running Hours
                            </th>
                            <th>
                              Start Air Press
                            </th>
                            <th>
                              Next PM
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <strong>
                                Comp #1
                              </strong>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              4,321
                            </td>
                            <td>
                              28 bar
                            </td>
                            <td>
                              4,500h Valve Svc (~12 days)
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Approaching
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <strong>
                                Comp #2
                              </strong>
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Standby
                              </span>
                            </td>
                            <td>
                              3,812
                            </td>
                            <td>
                              28 bar
                            </td>
                            <td>
                              4,500h Valve Svc (~67 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Fresh Water Generator — Alfa Laval
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Status
                            </span>
                            <span>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Daily Output
                            </span>
                            <span>
                              12.1 t/day
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Salinity
                            </span>
                            <span>
                              2 ppm (limit: 10 ppm)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Jacket Water Temp
                            </span>
                            <span>
                              72°C (min 65°C for operation)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Vacuum
                            </span>
                            <span>
                              -0.92 bar
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Chemical Dosing
                            </span>
                            <span>
                              Last checked: 04 Jun
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ax'] ?? 0) === 3 ? ' active' : ''}`} id="ax-3">
                      <div className="section-title">
                        <i className="fa-solid fa-bolt"></i>
                        Electrical Distribution
                      </div>
                      <div className="sub-title">
                        Main Switchboard — 450V / 60Hz
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Source
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Voltage (V)
                            </th>
                            <th>
                              Frequency (Hz)
                            </th>
                            <th>
                              Load (kW)
                            </th>
                            <th>
                              PF
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              AE #1 Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Online
                              </span>
                            </td>
                            <td>
                              448
                            </td>
                            <td>
                              60.0
                            </td>
                            <td>
                              680
                            </td>
                            <td>
                              0.87
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #2 Generator
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Standby
                              </span>
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #3 Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Online
                              </span>
                            </td>
                            <td>
                              449
                            </td>
                            <td>
                              60.0
                            </td>
                            <td>
                              520
                            </td>
                            <td>
                              0.85
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shaft Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Online
                              </span>
                            </td>
                            <td>
                              450
                            </td>
                            <td>
                              60.0
                            </td>
                            <td>
                              380
                            </td>
                            <td>
                              0.90
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Emergency Generator
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Auto-Start Ready
                              </span>
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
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
                              Total Load
                            </td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td>
                              1,580 kW
                            </td>
                            <td></td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Insulation Resistance Log
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Equipment
                          </label>
                          <select>
                            <option>
                              AE #1 Generator
                            </option>
                            <option>
                              AE #2 Generator
                            </option>
                            <option>
                              AE #3 Generator
                            </option>
                            <option>
                              Emergency Generator
                            </option>
                            <option>
                              Main Switchboard
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            IR Value (MΩ)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Min Acceptable (MΩ)
                          </label>
                          <input type="text" value="1.0" readOnly />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Log IR Reading
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default AuxSysScreen;
