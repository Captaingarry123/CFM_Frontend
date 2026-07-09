import React from 'react';

const AuditLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--muted)' }}></i>
                        Audit Log
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('al', 0)}>
                        System Audit Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('al', 1)}>
                        User Activity
                      </button>
                      <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('al', 2)}>
                        Data Sync Status
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
                      <div className="section-title">
                        <i className="fa-solid fa-clock-rotate-left"></i>
                        System Audit Log
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date From
                          </label>
                          <input type="date" value="2026-06-01" />
                        </div>
                        <div className="fg">
                          <label>
                            Date To
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            User
                          </label>
                          <select>
                            <option>
                              All Users
                            </option>
                            <option>
                              C/E — Rajesh Kumar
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
                          </select>
                        </div>
                      </div>
                      <table className="tbl" style={{ fontSize: '11px' }}>
                        <thead>
                          <tr>
                            <th>
                              Timestamp
                            </th>
                            <th>
                              User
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
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun 10:45
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Approved
                            </td>
                            <td>
                              PTW
                            </td>
                            <td>
                              PTW-2026-087 (Hot Work — FO Sep #2)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 10:30
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Approved
                            </td>
                            <td>
                              PTW
                            </td>
                            <td>
                              PTW-2026-088 (Hot Work — Boiler casing)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 09:15
                            </td>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              Created
                            </td>
                            <td>
                              Work Order
                            </td>
                            <td>
                              CDX/JOB/202606-0092 (Scav space inspection)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 08:30
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Sent
                            </td>
                            <td>
                              Shore Comm
                            </td>
                            <td>
                              T/C vibration update to Supt. Chen
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Submitted
                            </td>
                            <td>
                              ER Log
                            </td>
                            <td>
                              ELB-2026-1142 (daily status)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 19:00
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Created
                            </td>
                            <td>
                              Requisition
                            </td>
                            <td>
                              REQ-2026-0234 (FO Sep gasket kit)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 18:00
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Submitted
                            </td>
                            <td>
                              ER Log
                            </td>
                            <td>
                              ELB-2026-1141 (bunkering completed)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 14:20
                            </td>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              Raised
                            </td>
                            <td>
                              Defect
                            </td>
                            <td>
                              CDX/DEF/202606-0005 (FO Sep #2 bowl gasket)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
                      <div className="section-title">
                        <i className="fa-solid fa-users"></i>
                        User Activity Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              User
                            </th>
                            <th>
                              Last Login
                            </th>
                            <th>
                              Actions (7d)
                            </th>
                            <th>
                              WOs Created
                            </th>
                            <th>
                              WOs Completed
                            </th>
                            <th>
                              Approvals
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <strong>
                                C/E — Rajesh Kumar
                              </strong>
                            </td>
                            <td>
                              06 Jun 07:30
                            </td>
                            <td>
                              48
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              12
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2/E — Chen Wei
                            </td>
                            <td>
                              06 Jun 06:00
                            </td>
                            <td>
                              32
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              5
                            </td>
                            <td>
                              3
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3/E — Arjun Patel
                            </td>
                            <td>
                              06 Jun 00:15
                            </td>
                            <td>
                              28
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              4/E — Yuki Tanaka
                            </td>
                            <td>
                              05 Jun 20:30
                            </td>
                            <td>
                              22
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ETO — Mikhail Petrov
                            </td>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              14
                            </td>
                            <td>
                              1
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} id="al-2">
                      <div className="section-title">
                        <i className="fa-solid fa-arrows-rotate"></i>
                        Data Sync Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Data Source
                            </th>
                            <th>
                              Last Sync
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Latency
                            </th>
                            <th>
                              Records
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              VSAT Uplink (PMS → Shore)
                            </td>
                            <td>
                              06 Jun 10:30
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              1.2s
                            </td>
                            <td>
                              All synced
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ECS/AMS Sensor Feed
                            </td>
                            <td>
                              06 Jun 10:45
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Live
                              </span>
                            </td>
                            <td>
                              60s intervals
                            </td>
                            <td>
                              Streaming
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shore → Vessel (Approvals)
                            </td>
                            <td>
                              06 Jun 10:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              2.4s
                            </td>
                            <td>
                              3 pending
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fleet Analytics Platform
                            </td>
                            <td>
                              06 Jun 09:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              Batch (6h)
                            </td>
                            <td>
                              Last batch OK
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Class Portal (DNV Veracity)
                            </td>
                            <td>
                              05 Jun 22:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              Batch (24h)
                            </td>
                            <td>
                              Cert status synced
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default AuditLogScreen;
