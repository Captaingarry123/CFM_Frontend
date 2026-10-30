import React from 'react';

const AuditLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--text2)' }}></i>
                        System Audit Log
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('al', 0)}>
                        Recent Activity
                      </button>
                      <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('al', 1)}>
                        Search Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('al', 2)}>
                        Export
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Recent Activity — Last 48 Hours
                      </h4>
                      <table className="tbl"><tbody>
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
                        <tr>
                          <td>
                            Jun 3, 09:30
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Read Message
                          </td>
                          <td>
                            Shore Comm
                          </td>
                          <td>
                            Opened message from Superintendent
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 3, 08:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Login
                          </td>
                          <td>
                            System
                          </td>
                          <td>
                            Portal session started
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 18:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Issued Night Order
                          </td>
                          <td>
                            Standing Orders
                          </td>
                          <td>
                            Night Order V14-003
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 14:30
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Sent Message
                          </td>
                          <td>
                            Shore Comm
                          </td>
                          <td>
                            Departure report to Superintendent
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 14:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Updated Voyage
                          </td>
                          <td>
                            Voyage Planning
                          </td>
                          <td>
                            V-2026/14 departure recorded
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 12:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Submitted Noon Report
                          </td>
                          <td>
                            Noon Reports
                          </td>
                          <td>
                            Daily noon position report
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 10:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Approved PTW
                          </td>
                          <td>
                            Permit to Work
                          </td>
                          <td>
                            PTW-2026-040 — Working Aloft
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1, 16:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Recorded Drill
                          </td>
                          <td>
                            Drills
                          </td>
                          <td>
                            Fire drill + Abandon ship
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1, 14:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Updated Rest Hours
                          </td>
                          <td>
                            Rest Hours
                          </td>
                          <td>
                            May monthly records finalized
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1, 10:00
                          </td>
                          <td>
                            Capt. Mehta
                          </td>
                          <td>
                            Submitted Report
                          </td>
                          <td>
                            Monthly Report
                          </td>
                          <td>
                            Master's monthly report — May 2026
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Search Audit Log
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date From
                          </label>
                          <input type="date" defaultValue="2026-06-01" />
                        </div>
                        <div className="fi">
                          <label>
                            Date To
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            User
                          </label>
                          <select defaultValue={"All Users"}>
                            <option>
                              All Users
                            </option>
                            <option>
                              Capt. Mehta
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Module
                          </label>
                          <select defaultValue={"All Modules"}>
                            <option>
                              All Modules
                            </option>
                            <option>
                              Shore Comm
                            </option>
                            <option>
                              Voyage Planning
                            </option>
                            <option>
                              Noon Reports
                            </option>
                            <option>
                              Drills
                            </option>
                            <option>
                              Rest Hours
                            </option>
                            <option>
                              Permit to Work
                            </option>
                            <option>
                              Standing Orders
                            </option>
                            <option>
                              Crew Change
                            </option>
                            <option>
                              Documents
                            </option>
                            <option>
                              PMS
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Action Type
                          </label>
                          <select defaultValue={"All Actions"}>
                            <option>
                              All Actions
                            </option>
                            <option>
                              Create
                            </option>
                            <option>
                              Update
                            </option>
                            <option>
                              Delete
                            </option>
                            <option>
                              Submit
                            </option>
                            <option>
                              Approve
                            </option>
                            <option>
                              Login/Logout
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Search Text
                          </label>
                          <input type="text" placeholder="Search in details..." />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-search"></i>
                        Search
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} id="al-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Export Audit Log
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date Range
                          </label>
                          <select defaultValue={"Last 30 Days"}>
                            <option>
                              Last 7 Days
                            </option>
                            <option>
                              Last 30 Days
                            </option>
                            <option>
                              Last 90 Days
                            </option>
                            <option>
                              Custom Range
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Format
                          </label>
                          <select>
                            <option>
                              PDF
                            </option>
                            <option>
                              Excel (XLSX)
                            </option>
                            <option>
                              CSV
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Include
                          </label>
                          <select>
                            <option>
                              All Actions
                            </option>
                            <option>
                              Safety-Related Only
                            </option>
                            <option>
                              Document Changes Only
                            </option>
                            <option>
                              Login/Access Only
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-download"></i>
                        Export Log
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default AuditLogScreen;
