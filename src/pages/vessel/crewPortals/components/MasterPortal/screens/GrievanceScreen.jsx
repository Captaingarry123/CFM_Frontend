import React from 'react';

const GrievanceScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-comments" style={{ color: 'var(--yl)' }}></i>
                        Crew Grievance Handling
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          File Grievance
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['grv'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('grv', 0)}>
                        Active Grievances
                      </button>
                      <button type="button" className={`tb${(activeTabs['grv'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('grv', 1)}>
                        File Grievance
                      </button>
                      <button type="button" className={`tb${(activeTabs['grv'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('grv', 2)}>
                        Resolution Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['grv'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('grv', 3)}>
                        MLC Requirements
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['grv'] ?? 0) === 0 ? ' active' : ''}`} id="grv-0">
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                        No active grievances. All previous grievances resolved satisfactorily.
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            Ref
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Summary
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
                            GRV-03
                          </td>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            Confidential
                          </td>
                          <td>
                            Working Hours
                          </td>
                          <td>
                            Request for more equitable overtime distribution
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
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
                            GRV-02
                          </td>
                          <td>
                            Mar 10
                          </td>
                          <td>
                            Confidential
                          </td>
                          <td>
                            Food Quality
                          </td>
                          <td>
                            Request for better fresh food provisions
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['grv'] ?? 0) === 1 ? ' active' : ''}`} id="grv-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        File / Record Crew Grievance
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-info-circle" style={{ color: '#06122B' }}></i>
                        <strong>
                          MLC 2006 Standard A5.1.5:
                        </strong>
                        Every seafarer has the right to submit a complaint through the onboard grievance procedure. Confidentiality must be maintained.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Complainant
                          </label>
                          <select>
                            <option>
                              Confidential Entry
                            </option>
                            <option>
                              Named — Select Crew
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              Working Hours / Rest
                            </option>
                            <option>
                              Wages / Payment
                            </option>
                            <option>
                              Food / Provisions
                            </option>
                            <option>
                              Accommodation
                            </option>
                            <option>
                              Working Conditions
                            </option>
                            <option>
                              Bullying / Harassment
                            </option>
                            <option>
                              Discrimination
                            </option>
                            <option>
                              Health & Safety
                            </option>
                            <option>
                              Shore Leave
                            </option>
                            <option>
                              Communication Facilities
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date Received
                          </label>
                          <input type="date" value="2026-06-03" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Description of Grievance
                          </label>
                          <textarea rows="4" placeholder="Record the details of the grievance as reported..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Initial Master's Response
                          </label>
                          <textarea placeholder="Your initial response and planned action..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Escalation Required?
                          </label>
                          <select>
                            <option>
                              No — Can be resolved on board
                            </option>
                            <option>
                              Yes — Escalate to Superintendent (L6)
                            </option>
                            <option>
                              Yes — Escalate to DPA (L4)
                            </option>
                            <option>
                              Yes — Escalate to HR Director (L3)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Target Resolution Date
                          </label>
                          <input type="date" />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Record Grievance
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Escalate to Shore
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['grv'] ?? 0) === 2 ? ' active' : ''}`} id="grv-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Grievance Resolution Log
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Ref
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Raised
                          </th>
                          <th>
                            Resolved
                          </th>
                          <th>
                            Days
                          </th>
                          <th>
                            Resolution
                          </th>
                          <th>
                            Satisfaction
                          </th>
                        </tr>
                        <tr>
                          <td>
                            GRV-03
                          </td>
                          <td>
                            Working Hours
                          </td>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            Apr 22
                          </td>
                          <td>
                            7
                          </td>
                          <td>
                            OT schedule revised for fair distribution
                          </td>
                          <td>
                            <span className="b gn">
                              Satisfied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GRV-02
                          </td>
                          <td>
                            Food Quality
                          </td>
                          <td>
                            Mar 10
                          </td>
                          <td>
                            Mar 20
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            Additional fresh provisions ordered at next port
                          </td>
                          <td>
                            <span className="b gn">
                              Satisfied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GRV-01
                          </td>
                          <td>
                            Communication
                          </td>
                          <td>
                            Feb 5
                          </td>
                          <td>
                            Feb 10
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            Wi-Fi hours extended to 2200 daily
                          </td>
                          <td>
                            <span className="b gn">
                              Satisfied
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['grv'] ?? 0) === 3 ? ' active' : ''}`} id="grv-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        MLC 2006 Grievance Requirements
                      </h4>
                      <ul className="checklist">
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Onboard complaint procedure posted in crew areas
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Complaints can be submitted directly to Master
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Shore-side escalation path available (DPA, Company HR)
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Confidentiality of complainants maintained
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          No retaliation policy communicated to all crew
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Records of complaints maintained on board
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Contact details of flag state authority posted (for external complaints)
                        </li>
                      </ul>
                    </div>
                  </div>
    </>
  );
};

export default GrievanceScreen;
