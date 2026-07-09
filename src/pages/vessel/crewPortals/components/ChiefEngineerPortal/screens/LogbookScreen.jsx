import React from 'react';

const LogbookScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-book" style={{ color: 'var(--brand-dark)' }}></i>
                        Official Log Book
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['lb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('lb', 0)}>
                        Engine Log Entries
                      </button>
                      <button type="button" className={`tb${(activeTabs['lb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('lb', 1)}>
                        New Entry
                      </button>
                      <button type="button" className={`tb${(activeTabs['lb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('lb', 2)}>
                        Standing Orders
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['lb'] ?? 0) === 0 ? ' active' : ''}`} id="lb-0">
                      <div className="section-title">
                        <i className="fa-solid fa-book"></i>
                        Official Engine Log Book
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Entry #
                            </th>
                            <th>
                              Date/Time
                            </th>
                            <th>
                              Category
                            </th>
                            <th>
                              Entry
                            </th>
                            <th>
                              Recorded By
                            </th>
                            <th>
                              Verified
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ELB-2026-1142
                            </td>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              Daily Status
                            </td>
                            <td>
                              ME running 78 RPM, 72% MCR. AE#1 & #3 online, #2 standby. All parameters normal except T/C vibration advisory 4.2mm/s (monitoring). FO Sep #2 repair in progress (PTW-087).
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ELB-2026-1141
                            </td>
                            <td>
                              05 Jun 18:00
                            </td>
                            <td>
                              Bunkering
                            </td>
                            <td>
                              Completed VLSFO bunkering at Singapore anchorage. Received 285 MT from Shell Eastern. BDN-2026-0187. Samples retained. No spills. Scuppers plugged throughout.
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ELB-2026-1140
                            </td>
                            <td>
                              05 Jun 14:20
                            </td>
                            <td>
                              Defect
                            </td>
                            <td>
                              FO Separator #2 — bowl gasket leak detected during routine operation. Separator shut down. WO CDX/JOB/202606-0087 raised. Defect CDX/DEF/202606-0005 logged.
                            </td>
                            <td>
                              3/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ELB-2026-1139
                            </td>
                            <td>
                              04 Jun 22:45
                            </td>
                            <td>
                              Alarm
                            </td>
                            <td>
                              ME scavenge air temperature high alarm — transient to 48°C (limit 45°C). Auto-cleared after 3 minutes. No action required. Likely thermal spike during load change.
                            </td>
                            <td>
                              4/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['lb'] ?? 0) === 1 ? ' active' : ''}`} id="lb-1">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        New Engine Log Entry
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date/Time
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fg">
                          <label>
                            Category
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Daily Status
                            </option>
                            <option>
                              Defect / Breakdown
                            </option>
                            <option>
                              Alarm / Emergency
                            </option>
                            <option>
                              Bunkering
                            </option>
                            <option>
                              Testing / Drill
                            </option>
                            <option>
                              Maintenance Completed
                            </option>
                            <option>
                              Port Arrival / Departure
                            </option>
                            <option>
                              Speed / Course Change
                            </option>
                            <option>
                              Weather / Sea State
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Recorded By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Entry
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea rows="5" placeholder="Detailed log entry..."></textarea>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Linked WO / Defect
                          </label>
                          <input type="text" placeholder="e.g. CDX/JOB/202606-0087" />
                        </div>
                        <div className="fg">
                          <label>
                            Requires Master Countersign?
                          </label>
                          <select>
                            <option>
                              No
                            </option>
                            <option>
                              Yes
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Log Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['lb'] ?? 0) === 2 ? ' active' : ''}`} id="lb-2">
                      <div className="section-title">
                        <i className="fa-solid fa-scroll"></i>
                        C/E Standing Orders
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-info-circle" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            Chief Engineer's Standing Orders — Effective 01 Jun 2026
                          </strong>
                          <ol style={{ marginTop: '8px', fontSize: '12px', lineHeight: '1.8' }}>
                            <li>
                              All engine room entries to be logged with the duty engineer. No lone working in ER between 22:00 and 06:00.
                            </li>
                            <li>
                              ME T/C vibration readings to be taken every 4 hours and reported if > 4.5 mm/s.
                            </li>
                            <li>
                              FO Separator #2 is isolated (LOTO-2026-034). Do NOT attempt to start without C/E authorization.
                            </li>
                            <li>
                              All hot work in ER requires C/E approval and valid PTW. No exceptions.
                            </li>
                            <li>
                              Bilge wells to be sounded every watch. Report any unexpected accumulation immediately.
                            </li>
                            <li>
                              AE load sharing to be monitored. If total load exceeds 1,400 kW, start AE #2 standby.
                            </li>
                            <li>
                              Duty engineer to carry portable gas detector at all times when in pump room.
                            </li>
                            <li>
                              Report all near-misses immediately. No blame culture — every report is valued.
                            </li>
                          </ol>
                          <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '8px' }}>
                            Signed: C/E Rajesh Kumar | Acknowledged by: All Engine Officers
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default LogbookScreen;
