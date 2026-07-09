import React from 'react';

const BunkerScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gas-pump" style={{ color: 'var(--brand)' }}></i>
                        Bunker Management
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('bk', 0)}>
                        Bunker Status
                      </button>
                      <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('bk', 1)}>
                        Consumption Tracking
                      </button>
                      <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('bk', 2)}>
                        Bunkering Record
                      </button>
                      <button type="button" className={`tb${(activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('bk', 3)}>
                        BDN Register
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} id="bk-0">
                      <div className="section-title">
                        <i className="fa-solid fa-gas-pump"></i>
                        Current Bunker Status
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            VLSFO (0.50%S)
                          </div>
                          <div className="kpi-val">
                            1,245 MT
                          </div>
                          <div className="kpi-sub">
                            Storage: 72% capacity · ~18 days steaming
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            LSMGO (0.10%S)
                          </div>
                          <div className="kpi-val">
                            142 MT
                          </div>
                          <div className="kpi-sub">
                            Storage: 65% · For ECA / port use
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            ME Lub Oil
                          </div>
                          <div className="kpi-val">
                            12.4 m³
                          </div>
                          <div className="kpi-sub">
                            System + Storage · Adequate
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            AE Lub Oil
                          </div>
                          <div className="kpi-val">
                            3.8 m³
                          </div>
                          <div className="kpi-sub">
                            System + Storage · Adequate
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Tank Sounding Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Tank
                            </th>
                            <th>
                              Content
                            </th>
                            <th>
                              Capacity (m³)
                            </th>
                            <th>
                              Current (m³)
                            </th>
                            <th>
                              %
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              FO Storage #1 (P)
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              420
                            </td>
                            <td>
                              312
                            </td>
                            <td>
                              74%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Storage #2 (S)
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              420
                            </td>
                            <td>
                              298
                            </td>
                            <td>
                              71%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Settling Tank
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              85
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              73%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Service Tank
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              45
                            </td>
                            <td>
                              38
                            </td>
                            <td>
                              84%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DO Storage
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              120
                            </td>
                            <td>
                              78
                            </td>
                            <td>
                              65%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DO Service Tank
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              35
                            </td>
                            <td>
                              28
                            </td>
                            <td>
                              80%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Sludge Tank
                            </td>
                            <td>
                              Sludge
                            </td>
                            <td>
                              28
                            </td>
                            <td>
                              6.2
                            </td>
                            <td>
                              22%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Bilge Water Tank
                            </td>
                            <td>
                              Bilge
                            </td>
                            <td>
                              15
                            </td>
                            <td>
                              3.4
                            </td>
                            <td>
                              23%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} id="bk-1">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-area"></i>
                        Daily Fuel Consumption
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              ME HFO (MT)
                            </th>
                            <th>
                              ME MGO (MT)
                            </th>
                            <th>
                              AE HFO (MT)
                            </th>
                            <th>
                              AE MGO (MT)
                            </th>
                            <th>
                              Boiler (MT)
                            </th>
                            <th>
                              Total (MT)
                            </th>
                            <th>
                              Distance (nm)
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              24.2
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.8
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.6
                            </td>
                            <td>
                              29.6
                            </td>
                            <td>
                              282
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              23.8
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.6
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              28.9
                            </td>
                            <td>
                              278
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              24.5
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.9
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.6
                            </td>
                            <td>
                              30.0
                            </td>
                            <td>
                              285
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              24.0
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.7
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              29.2
                            </td>
                            <td>
                              280
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              23.6
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.5
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              28.6
                            </td>
                            <td>
                              276
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Enter Daily Consumption
                        </label>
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
                            ME HFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            ME MGO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            AE HFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            AE MGO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Boiler (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Distance (nm)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Consumption
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} id="bk-2">
                      <div className="section-title">
                        <i className="fa-solid fa-ship"></i>
                        Bunkering Record
                      </div>
                      <table className="tbl">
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
                              BDN No.
                            </th>
                            <th>
                              Sulphur %
                            </th>
                            <th>
                              Viscosity
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              285
                            </td>
                            <td>
                              Shell Eastern
                            </td>
                            <td>
                              BDN-2026-0187
                            </td>
                            <td>
                              0.48%
                            </td>
                            <td>
                              48.2 cSt
                            </td>
                          </tr>
                          <tr>
                            <td>
                              18 May
                            </td>
                            <td>
                              Jebel Ali
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              320
                            </td>
                            <td>
                              ENOC
                            </td>
                            <td>
                              BDN-2026-0164
                            </td>
                            <td>
                              0.46%
                            </td>
                            <td>
                              46.8 cSt
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 May
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              85
                            </td>
                            <td>
                              Vitol
                            </td>
                            <td>
                              BDN-2026-0142
                            </td>
                            <td>
                              0.08%
                            </td>
                            <td>
                              3.2 cSt
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Record Bunkering
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="Bunkering port" />
                        </div>
                        <div className="fg">
                          <label>
                            Grade
                          </label>
                          <select>
                            <option>
                              VLSFO (0.50%S)
                            </option>
                            <option>
                              LSMGO (0.10%S)
                            </option>
                            <option>
                              HFO (3.50%S — with scrubber)
                            </option>
                            <option>
                              Lub Oil — ME System
                            </option>
                            <option>
                              Lub Oil — ME Cylinder
                            </option>
                            <option>
                              Lub Oil — AE
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Quantity (MT)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Supplier
                          </label>
                          <input type="text" />
                        </div>
                        <div className="fg">
                          <label>
                            BDN Number
                          </label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Sulphur Content (%)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fg">
                          <label>
                            Viscosity (cSt @ 50°C)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Bunkering
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} id="bk-3">
                      <div className="section-title">
                        <i className="fa-solid fa-file-invoice"></i>
                        BDN Register
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Bunker Delivery Notes must be retained onboard for 3 years (MARPOL Annex VI Reg. 18).
                      </p>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              BDN No.
                            </th>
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
                              Qty
                            </th>
                            <th>
                              Sulphur
                            </th>
                            <th>
                              Supplier
                            </th>
                            <th>
                              Retained Until
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              BDN-2026-0187
                            </td>
                            <td>
                              05 Jun 2026
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              285 MT
                            </td>
                            <td>
                              0.48%
                            </td>
                            <td>
                              Shell Eastern
                            </td>
                            <td>
                              05 Jun 2029
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              BDN-2026-0164
                            </td>
                            <td>
                              18 May 2026
                            </td>
                            <td>
                              Jebel Ali
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              320 MT
                            </td>
                            <td>
                              0.46%
                            </td>
                            <td>
                              ENOC
                            </td>
                            <td>
                              18 May 2029
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              BDN-2026-0142
                            </td>
                            <td>
                              02 May 2026
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              85 MT
                            </td>
                            <td>
                              0.08%
                            </td>
                            <td>
                              Vitol
                            </td>
                            <td>
                              02 May 2029
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Upload BDN Document
                        </label>
                        <input type="file" accept=".pdf,.jpg,.png" />
                      </div>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                        <i className="fa-solid fa-upload"></i>
                        Upload BDN
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default BunkerScreen;
