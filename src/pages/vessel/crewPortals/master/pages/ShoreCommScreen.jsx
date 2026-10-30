import React from 'react';

const ShoreCommScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--bl)' }}></i>
                        Shore Communication Hub
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-pen"></i>
                          Compose
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['shr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('shr', 0)}>
                        All Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['shr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('shr', 1)}>
                        Send Message
                      </button>
                      <button type="button" className={`tb${(activeTabs['shr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('shr', 2)}>
                        Company Broadcasts
                      </button>
                      <button type="button" className={`tb${(activeTabs['shr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('shr', 3)}>
                        Communication Log
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['shr'] ?? 0) === 0 ? ' active' : ''}`} id="shr-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Shore Communication — Inbox
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Role/Level
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3, 09:15
                          </td>
                          <td>
                            Capt. Nair
                          </td>
                          <td>
                            Superintendent (L6)
                          </td>
                          <td>
                            SIRE VIQ 8 Navigation audit prep
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="b yl">
                              Unread
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Read
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 3, 08:30
                          </td>
                          <td>
                            Priya Sharma
                          </td>
                          <td>
                            Crewing Officer (L7)
                          </td>
                          <td>
                            2/E Ramesh joining docs confirmed
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Capt. Rao
                          </td>
                          <td>
                            DPA (L4)
                          </td>
                          <td>
                            ISM Audit follow-up NC-2024-07
                          </td>
                          <td>
                            <span className="b rd">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Rajesh Kumar
                          </td>
                          <td>
                            Coordinator (L9)
                          </td>
                          <td>
                            Crew document scan batch uploaded
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Fleet HQ
                          </td>
                          <td>
                            Fleet Director (L2)
                          </td>
                          <td>
                            Q2 fleet safety bulletin
                          </td>
                          <td>
                            <span className="b bl">
                              Info
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            V. Iyer
                          </td>
                          <td>
                            Crewing Manager (L5)
                          </td>
                          <td>
                            Q3 manning plan review
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Reply
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Reply To
                          </label>
                          <select>
                            <option>
                              Capt. Nair — Superintendent
                            </option>
                            <option>
                              Priya Sharma — CO
                            </option>
                            <option>
                              Capt. Rao — DPA
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Message
                          </label>
                          <input type="text" placeholder="Quick reply..." />
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-reply"></i>
                        Send Reply
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['shr'] ?? 0) === 1 ? ' active' : ''}`} id="shr-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Send Message to Shore
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            To
                          </label>
                          <select>
                            <option>
                              Capt. Nair — Superintendent (L6)
                            </option>
                            <option>
                              Priya Sharma — Crewing Officer (L7)
                            </option>
                            <option>
                              Capt. Rao — DPA (L4)
                            </option>
                            <option>
                              V. Iyer — Crewing Manager (L5)
                            </option>
                            <option>
                              Rajesh Kumar — Coordinator (L9)
                            </option>
                            <option>
                              R. Menon — Fleet Director (L2)
                            </option>
                            <option>
                              S. Pillai — HR Director (L3)
                            </option>
                            <option>
                              A. Krishnan — MD (L1)
                            </option>
                            <option>
                              All Shore Departments
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            CC
                          </label>
                          <select>
                            <option>
                              None
                            </option>
                            <option>
                              Superintendent
                            </option>
                            <option>
                              DPA
                            </option>
                            <option>
                              Crewing Manager
                            </option>
                            <option>
                              Fleet Director
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              General
                            </option>
                            <option>
                              Crew Change
                            </option>
                            <option>
                              Safety / ISM
                            </option>
                            <option>
                              Technical
                            </option>
                            <option>
                              Stores / Supplies
                            </option>
                            <option>
                              Medical
                            </option>
                            <option>
                              Voyage / Cargo
                            </option>
                            <option>
                              Certificates
                            </option>
                            <option>
                              Budget / Finance
                            </option>
                            <option>
                              Emergency
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Subject
                          </label>
                          <input type="text" placeholder="Message subject" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Message
                          </label>
                          <textarea rows="5" placeholder="Type your message..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Attachment
                          </label>
                          <input type="file" multiple />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Send Message
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['shr'] ?? 0) === 2 ? ' active' : ''}`} id="shr-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Company Broadcasts & Circulars
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Circular
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Fleet HQ
                          </td>
                          <td>
                            CIRC-2026-024
                          </td>
                          <td>
                            Q2 Fleet Safety Performance Bulletin
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            DPA
                          </td>
                          <td>
                            CIRC-2026-023
                          </td>
                          <td>
                            Updated SIRE VIQ 8 preparation guide
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            HR Director
                          </td>
                          <td>
                            CIRC-2026-022
                          </td>
                          <td>
                            Revised crew welfare policy — Wi-Fi allocation
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 15
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            CIRC-2026-021
                          </td>
                          <td>
                            CII Rating improvement measures for fleet
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['shr'] ?? 0) === 3 ? ' active' : ''}`} id="shr-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Communication Log
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Direction
                          </th>
                          <th>
                            To/From
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Method
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3, 09:15
                          </td>
                          <td>
                            <span className="b bl">
                              Inbound
                            </span>
                          </td>
                          <td>
                            Superintendent
                          </td>
                          <td>
                            SIRE prep list
                          </td>
                          <td>
                            Email/Portal
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 3, 08:30
                          </td>
                          <td>
                            <span className="b bl">
                              Inbound
                            </span>
                          </td>
                          <td>
                            CO (L7)
                          </td>
                          <td>
                            2/E joining docs
                          </td>
                          <td>
                            Email/Portal
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 18:00
                          </td>
                          <td>
                            <span className="b gn">
                              Outbound
                            </span>
                          </td>
                          <td>
                            Agent Fujairah
                          </td>
                          <td>
                            ETA confirmation
                          </td>
                          <td>
                            Email
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2, 14:30
                          </td>
                          <td>
                            <span className="b gn">
                              Outbound
                            </span>
                          </td>
                          <td>
                            Superintendent
                          </td>
                          <td>
                            Departure Jebel Ali report
                          </td>
                          <td>
                            Email/Portal
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default ShoreCommScreen;
