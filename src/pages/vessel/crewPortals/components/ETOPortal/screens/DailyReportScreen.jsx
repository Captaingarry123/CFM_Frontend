import React from 'react';
import { ETO_REPORT_DATE_DEFAULT } from '../data/etoPortalData';

const DailyReportScreen = ({ portalHandlers, sessionInfo }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                  ETO Daily Report
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dr', 0)}>
                  Submit Report
                </button>
                <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dr', 1)}>
                  Report History
                </button>
              </div>
              <div className={`tp${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Daily Report:
                  </strong>
                  Submit daily status of all electrical, electronic, IT, and automation systems to Tech Superintendent / Shore Office. Report due by 10:00 LT daily.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  ETO Daily Status Report
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Report Date
                    </label>
                    <input type="date" defaultValue={ETO_REPORT_DATE_DEFAULT} />
                  </div>
                  <div className="form-group">
                    <label>
                      Vessel / Voyage
                    </label>
                    <input type="text" defaultValue={`${sessionInfo?.vessel || 'MV Pacific Star'} — Voy 24-12`} />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-bolt" style={{ color: 'var(--brand)' }}></i>
                  Electrical Status
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Generators Online
                    </label>
                    <select>
                      <option>
                        3 of 4
                      </option>
                      <option>
                        4 of 4
                      </option>
                      <option>
                        2 of 4
                      </option>
                      <option>
                        1 of 4
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Total Load (kW)
                    </label>
                    <input type="number" placeholder="e.g., 1850" />
                  </div>
                  <div className="form-group">
                    <label>
                      Power Status
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Abnormal — see remarks
                      </option>
                      <option>
                        Shore Power
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Emergency Generator
                    </label>
                    <select>
                      <option>
                        Standby — Auto Armed
                      </option>
                      <option>
                        Running
                      </option>
                      <option>
                        Under Maintenance
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                  Active Alarms & Deficiencies
                </h4>
                <div className="form-group">
                  <label>
                    Critical / Active Alarms
                  </label>
                  <textarea
                    rows={4}
                    placeholder="List any active alarms and status... e.g., IR-M011 ER Vent Fan #2 insulation low — under investigation"
                  />
                </div>
                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label>
                    Open Deficiencies
                  </label>
                  <textarea
                    rows={4}
                    placeholder="List open deficiencies and progress... e.g., DEF-EL-015 ER Vent Fan Motor — motor drying attempt in progress"
                  />
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-check" style={{ color: 'var(--gn)', marginRight: '6px' }}></i>
                  Work Done Today
                </h4>
                <div className="form-group">
                  <label>
                    Maintenance / Work Completed
                  </label>
                  <textarea
                    rows={4}
                    placeholder="List work completed today... e.g., MSB thermographic survey completed — MCCB-11 terminals re-torqued"
                  />
                </div>
                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label>
                    Planned Work Tomorrow
                  </label>
                  <textarea rows={4} placeholder="List planned work for tomorrow..." />
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-network-wired" style={{ color: 'var(--bl)' }}></i>
                  IT & Communications
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      VSAT / Internet
                    </label>
                    <select>
                      <option>
                        Online — Normal
                      </option>
                      <option>
                        Degraded
                      </option>
                      <option>
                        Offline
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      GMDSS Status
                    </label>
                    <select>
                      <option>
                        All Operational
                      </option>
                      <option>
                        Partial — see remarks
                      </option>
                      <option>
                        Deficient
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Network / Cyber
                    </label>
                    <input type="text" defaultValue="Normal" placeholder="e.g., Normal, Issue — see remarks, Incident" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-microchip" style={{ color: 'var(--brand)' }}></i>
                  Automation & Navigation
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      PLC / Automation
                    </label>
                    <select>
                      <option>
                        All Systems Normal
                      </option>
                      <option>
                        Issue — see remarks
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Navigation Electronics
                    </label>
                    <input type="text" defaultValue="All Operational" placeholder="e.g., All Operational, Deficiency — see remarks" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                  Stores & Requisitions
                </h4>
                <div className="form-group">
                  <label>
                    Parts Required / Expected
                  </label>
                  <textarea
                    rows={4}
                    placeholder="List any parts expected at next port or urgent requirements... e.g., REQ-EL-089 Radar magnetron — expected Busan 18 Jun"
                  />
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  General Remarks
                </h4>
                <div className="form-group">
                  <label>
                    Additional Remarks
                  </label>
                  <textarea rows={4} placeholder="Any other information for shore office..." />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Daily Report to Shore
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-save"></i>
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Key Items
                      </th>
                      <th>
                        Sent To
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        DG4 returned to service, ER Vent Fan #2 IR low
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        DG4 AVR replacement completed, IR testing motors
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        Routine â€” all systems normal
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        ECDIS charts updated, nav light replaced
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        9 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        Routine â€” all systems normal
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default DailyReportScreen;
