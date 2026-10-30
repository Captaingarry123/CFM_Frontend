import React from 'react';

const PtwScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved" style={{ color: 'var(--warn)' }}></i>
                        Permit to Work / LOTO
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pw', 0)}>
                        Active Permits
                      </button>
                      <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pw', 1)}>
                        Issue New Permit
                      </button>
                      <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pw', 2)}>
                        LOTO Register
                      </button>
                      <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pw', 3)}>
                        Closed Permits
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                      <div className="section-title">
                        <i className="fa-solid fa-shield-halved"></i>
                        Permit to Work — Active Permits
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-warn">
                          <div className="kpi-label">
                            Active Permits
                          </div>
                          <div className="kpi-val">
                            3
                          </div>
                          <div className="kpi-sub">
                            2 Hot Work · 1 Enclosed Space
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Permits Issued (30d)
                          </div>
                          <div className="kpi-val">
                            18
                          </div>
                          <div className="kpi-sub">
                            All properly closed
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            LOTO Active
                          </div>
                          <div className="kpi-val">
                            2
                          </div>
                          <div className="kpi-sub">
                            FO Sep #2 · ER Fan #3 duct
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            Incidents (YTD)
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            0
                          </div>
                          <div className="kpi-sub">
                            No PTW-related incidents
                          </div>
                        </div>
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Permit #
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Work Description
                            </th>
                            <th>
                              Issued To
                            </th>
                            <th>
                              Valid Until
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF3E0' }}>
                            <td>
                              PTW-2026-087
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Hot Work
                              </span>
                            </td>
                            <td>
                              ER — FO Sep #2 foundation
                            </td>
                            <td>
                              Welding repair to separator mounting bolts
                            </td>
                            <td>
                              3/E + Fitter
                            </td>
                            <td>
                              06 Jun 18:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Active
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Close
                              </button>
                            </td>
                          </tr>
                          <tr style={{ background: '#FFF3E0' }}>
                            <td>
                              PTW-2026-088
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Hot Work
                              </span>
                            </td>
                            <td>
                              ER — Aux Boiler casing
                            </td>
                            <td>
                              Flame eye sensor bracket fabrication
                            </td>
                            <td>
                              2/E + Welder
                            </td>
                            <td>
                              06 Jun 16:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Active
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Close
                              </button>
                            </td>
                          </tr>
                          <tr style={{ background: '#E3F2FD' }}>
                            <td>
                              PTW-2026-089
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Enclosed Space
                              </span>
                            </td>
                            <td>
                              Ballast Tank #4 (S)
                            </td>
                            <td>
                              Internal inspection for coating condition
                            </td>
                            <td>
                              Bosun + AB
                            </td>
                            <td>
                              06 Jun 15:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Active
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Close
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                      <div className="section-title">
                        <i className="fa-solid fa-file-circle-plus"></i>
                        Issue New Permit to Work
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Permit Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Select permit type...
                            </option>
                            <option>
                              Hot Work
                            </option>
                            <option>
                              Cold Work
                            </option>
                            <option>
                              Enclosed Space Entry
                            </option>
                            <option>
                              Working at Height
                            </option>
                            <option>
                              Working Over Side
                            </option>
                            <option>
                              Electrical Work (High Voltage)
                            </option>
                            <option>
                              Diving Operations
                            </option>
                            <option>
                              Working Aloft
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Permit Number
                          </label>
                          <input type="text" value="PTW-2026-090" readOnly />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Location
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" placeholder="Specific location of work" />
                        </div>
                        <div className="fg">
                          <label>
                            Work Description
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" placeholder="Brief description of work to be done" />
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Issued To (Person in Charge)
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Select...
                            </option>
                            <option>
                              2/E — Chen Wei
                            </option>
                            <option>
                              3/E — Arjun Patel
                            </option>
                            <option>
                              4/E — Yuki Tanaka
                            </option>
                            <option>
                              ETO — Mikhail Petrov
                            </option>
                            <option>
                              Bosun
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Valid From
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fg">
                          <label>
                            Valid Until
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="sub-title">
                        Pre-Work Checklist
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Area inspected and hazards identified
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Fire/safety equipment positioned
                          </label>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Gas testing completed (O₂ / LEL / H₂S / CO)
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Ventilation adequate
                          </label>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            LOTO applied where required
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            PPE requirements briefed
                          </label>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Communication plan established
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Rescue/emergency plan in place
                          </label>
                        </div>
                      </div>
                      <div className="fg" style={{ marginTop: '8px' }}>
                        <label>
                          Gas Test Results (if applicable)
                        </label>
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            O₂ (%)
                          </label>
                          <input type="number" step="0.1" placeholder="20.9%" />
                        </div>
                        <div className="fg">
                          <label>
                            LEL (%)
                          </label>
                          <input type="number" step="0.1" placeholder="<1%" />
                        </div>
                        <div className="fg">
                          <label>
                            H₂S (ppm)
                          </label>
                          <input type="number" step="0.1" placeholder="<5 ppm" />
                        </div>
                        <div className="fg">
                          <label>
                            CO (ppm)
                          </label>
                          <input type="number" step="0.1" placeholder="<25 ppm" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Additional Precautions
                        </label>
                        <textarea placeholder="Any additional safety precautions for this specific work..."></textarea>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Authorized By (C/E)
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" value="C/E Rajesh Kumar" readOnly />
                        </div>
                        <div className="fg">
                          <label>
                            Master Approval Required?
                          </label>
                          <select>
                            <option>
                              No — C/E authority sufficient
                            </option>
                            <option>
                              Yes — Hot Work / Enclosed Space
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-file-circle-check"></i>
                        Issue Permit
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                      <div className="section-title">
                        <i className="fa-solid fa-lock"></i>
                        LOTO (Lock Out / Tag Out) Register
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              LOTO ID
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Isolation Point
                            </th>
                            <th>
                              Lock Applied By
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Associated PTW
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              LOTO-2026-034
                            </td>
                            <td>
                              FO Separator #2
                            </td>
                            <td>
                              Main breaker 4B-12 · FO suction valve V-721
                            </td>
                            <td>
                              3/E Arjun Patel
                            </td>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              PTW-2026-087
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Locked
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Release
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              LOTO-2026-035
                            </td>
                            <td>
                              ER Vent Fan #3
                            </td>
                            <td>
                              Breaker 2A-08 · Damper valve
                            </td>
                            <td>
                              2/E Chen Wei
                            </td>
                            <td>
                              06 Jun 09:00
                            </td>
                            <td>
                              PTW-2026-088
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Locked
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Release
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          New LOTO Entry
                        </label>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Equipment
                          </label>
                          <input type="text" placeholder="Equipment to be isolated" />
                        </div>
                        <div className="fg">
                          <label>
                            Isolation Points
                          </label>
                          <input type="text" placeholder="Breaker, valve, switch details" />
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Lock Applied By
                          </label>
                          <select>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                            <option>
                              ETO
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Associated PTW
                          </label>
                          <input type="text" placeholder="PTW-2026-XXX" />
                        </div>
                        <div className="fg">
                          <label>
                            <br />
                          </label>
                          <button type="button" className="tbtn tbtn-p tbtn-sm">
                            <i className="fa-solid fa-lock"></i>
                            Apply LOTO
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                      <div className="section-title">
                        <i className="fa-solid fa-check-double"></i>
                        Closed Permits — Last 30 Days
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Permit #
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Work
                            </th>
                            <th>
                              Closed
                            </th>
                            <th>
                              Duration
                            </th>
                            <th>
                              Outcome
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              PTW-2026-086
                            </td>
                            <td>
                              Cold Work
                            </td>
                            <td>
                              Steering Gear Room
                            </td>
                            <td>
                              Hydraulic pipe replacement
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              4h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-085
                            </td>
                            <td>
                              Electrical (HV)
                            </td>
                            <td>
                              MSB Room
                            </td>
                            <td>
                              AE #2 generator insulation test
                            </td>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              3h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-084
                            </td>
                            <td>
                              Hot Work
                            </td>
                            <td>
                              Engine Room
                            </td>
                            <td>
                              Exhaust gas economizer tube plug welding
                            </td>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              6h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-083
                            </td>
                            <td>
                              Working at Height
                            </td>
                            <td>
                              Funnel
                            </td>
                            <td>
                              Exhaust gas scrubber sensor replacement
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              2h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-082
                            </td>
                            <td>
                              Enclosed Space
                            </td>
                            <td>
                              FO Tank 2P
                            </td>
                            <td>
                              Internal inspection before cleaning
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              3h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default PtwScreen;
