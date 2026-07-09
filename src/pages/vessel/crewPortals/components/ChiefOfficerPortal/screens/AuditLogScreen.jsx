import React from 'react';

const AuditLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--gy)' }}></i>
                    Audit Log
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('al', 0)}>
                    Recent Activity
                  </button>
                  <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('al', 1)}>
                    Search Log
                  </button>
                </div>
                <div className={`tp${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Recent Activity — C/O S. Raghavan
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Timestamp
                      </th>
                      <th>
                        Action
                      </th>
                      <th>
                        Module
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:15
                      </td>
                      <td>
                        Viewed
                      </td>
                      <td>
                        Dashboard
                      </td>
                      <td>
                        Login — session started
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:20
                      </td>
                      <td>
                        Updated
                      </td>
                      <td>
                        Cargo Ops
                      </td>
                      <td>
                        Updated cargo status — loading complete
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:45
                      </td>
                      <td>
                        Submitted
                      </td>
                      <td>
                        Noon Report
                      </td>
                      <td>
                        Noon report for 11 Jun submitted
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        Issued
                      </td>
                      <td>
                        PTW
                      </td>
                      <td>
                        PTW-2026-089 — Hot Work main deck
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 15:00
                      </td>
                      <td>
                        Approved
                      </td>
                      <td>
                        Hours of Rest
                      </td>
                      <td>
                        Approved rest hours — 3 crew members
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Search Audit Log
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date From
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Date To
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Module
                      </label>
                      <select>
                        <option>
                          All Modules
                        </option>
                        <option>
                          Dashboard
                        </option>
                        <option>
                          Cargo
                        </option>
                        <option>
                          Safety
                        </option>
                        <option>
                          Crew
                        </option>
                        <option>
                          Documents
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-search"></i>
                    Search
                  </button>
                </div>
              </div>
    </>
  );
};

export default AuditLogScreen;
