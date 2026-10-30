import React from 'react';

const CrewingLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-headset" style={{ color: 'var(--vt)' }}></i>
                        Crewing Office Link — Priya Sharma (L7)
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['col'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('col', 0)}>
                        Crew Change Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['col'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('col', 1)}>
                        Document Requests
                      </button>
                      <button type="button" className={`tb${(activeTabs['col'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('col', 2)}>
                        Travel Coordination
                      </button>
                      <button type="button" className={`tb${(activeTabs['col'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('col', 3)}>
                        Manning Queries
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['col'] ?? 0) === 0 ? ' active' : ''}`} id="col-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Communication with Crewing Office
                      </h4>
                      <div className="info-bar" style={{ background: '#EDE7F6', borderColor: '#7E57C2' }}>
                        <i className="fa-solid fa-headset" style={{ color: '#4527A0' }}></i>
                        <strong>
                          Crewing Officer:
                        </strong>
                        Priya Sharma (L7) | Coordinator: Rajesh Kumar (L9) | For crew change, documents, travel coordination.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            From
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
                            Jun 3
                          </td>
                          <td>
                            Priya Sharma (L7)
                          </td>
                          <td>
                            2/E Ramesh joining docs — all confirmed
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
                            Jun 1
                          </td>
                          <td>
                            Rajesh Kumar (L9)
                          </td>
                          <td>
                            Crew doc scan batch — 12 documents uploaded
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
                            May 28
                          </td>
                          <td>
                            Priya Sharma (L7)
                          </td>
                          <td>
                            C/E Prakash relief — itinerary issued
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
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
                        Send Message to Crewing Office
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            To
                          </label>
                          <select>
                            <option>
                              Priya Sharma — Crewing Officer (L7)
                            </option>
                            <option>
                              Rajesh Kumar — Coordinator (L9)
                            </option>
                            <option>
                              V. Iyer — Crewing Manager (L5)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Subject
                          </label>
                          <input type="text" placeholder="Subject" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Message
                          </label>
                          <textarea placeholder="Message to crewing office..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['col'] ?? 0) === 1 ? ' active' : ''}`} id="col-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Document Requests from/to Shore
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Direction
                          </th>
                          <th>
                            Document
                          </th>
                          <th>
                            Crew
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
                            Jun 2
                          </td>
                          <td>
                            <span className="b bl">
                              Requested by Shore
                            </span>
                          </td>
                          <td>
                            2/O Tanaka — GMDSS renewal application
                          </td>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            <span className="b yl">
                              Pending Scan
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Upload
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Sent to Shore
                            </span>
                          </td>
                          <td>
                            C/E Rajendra — sign-off report
                          </td>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            <span className="b gn">
                              Received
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
                        Upload Document to Shore
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              C/E P. Rajendra
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Document Type
                          </label>
                          <select>
                            <option>
                              Certificate Scan
                            </option>
                            <option>
                              Sign-on/off Report
                            </option>
                            <option>
                              Appraisal
                            </option>
                            <option>
                              Medical Report
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Send To
                          </label>
                          <select>
                            <option>
                              Coordinator (L9)
                            </option>
                            <option>
                              Crewing Officer (L7)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            File
                          </label>
                          <input type="file" accept=".pdf,.jpg,.png" multiple />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-upload"></i>
                        Upload & Send
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['col'] ?? 0) === 2 ? ' active' : ''}`} id="col-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Travel Coordination
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Movement
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Route
                          </th>
                          <th>
                            Itinerary
                          </th>
                          <th>
                            Port Agent
                          </th>
                        </tr>
                        <tr>
                          <td>
                            2/E Ramesh Kumar
                          </td>
                          <td>
                            Sign-On
                          </td>
                          <td>
                            Jun 4
                          </td>
                          <td>
                            Mumbai → Dubai → Fujairah
                          </td>
                          <td>
                            <span className="b gn">
                              Issued
                            </span>
                          </td>
                          <td>
                            Ahmed — Sharaf Shipping
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/E P. Rajendra
                          </td>
                          <td>
                            Sign-Off
                          </td>
                          <td>
                            Jun 8
                          </td>
                          <td>
                            Fujairah → Dubai → Mumbai
                          </td>
                          <td>
                            <span className="b gn">
                              Issued
                            </span>
                          </td>
                          <td>
                            Ahmed — Sharaf Shipping
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/E Prakash
                          </td>
                          <td>
                            Sign-On
                          </td>
                          <td>
                            Jun 8
                          </td>
                          <td>
                            Chennai → Dubai → Fujairah
                          </td>
                          <td>
                            <span className="b gn">
                              Issued
                            </span>
                          </td>
                          <td>
                            Ahmed — Sharaf Shipping
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['col'] ?? 0) === 3 ? ' active' : ''}`} id="col-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Manning Queries
                      </h4>
                      <h4 style={{ marginTop: '16px' }}>
                        Submit Manning Request / Query
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Query Type
                          </label>
                          <select>
                            <option>
                              Relief Request
                            </option>
                            <option>
                              Additional Manning
                            </option>
                            <option>
                              Rank Change
                            </option>
                            <option>
                              Contract Extension
                            </option>
                            <option>
                              Special Requirement
                            </option>
                            <option>
                              General Query
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Regarding Crew
                          </label>
                          <select>
                            <option>
                              General — All Crew
                            </option>
                            <option>
                              C/E Rajendra — Relief Due
                            </option>
                            <option>
                              Bosun Osei — 5 months OB
                            </option>
                            <option>
                              2/O Tanaka — GMDSS Issue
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
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Details
                          </label>
                          <textarea placeholder="Describe your manning query or request..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit to Crewing Office
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default CrewingLinkScreen;
