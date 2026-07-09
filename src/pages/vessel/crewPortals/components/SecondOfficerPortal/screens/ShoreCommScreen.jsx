import React from 'react';

const ShoreCommScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-satellite" style={{ color: 'var(--tl)' }}></i>
                      Shore Communication
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sc', 0)}>
                      Message Inbox
                    </button>
                    <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sc', 1)}>
                      Send Message
                    </button>
                    <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sc', 2)}>
                      Escalation to Shore
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                    <table>
                      <thead>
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
                            Priority
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Marine Superintendent
                          </td>
                          <td>
                            EPIRB battery — confirm Busan agent arranged
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Unread
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-reply"></i>
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            DPA Office
                          </td>
                          <td>
                            NTM Week 24/2024 — distribution notice
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Crewing Manager
                          </td>
                          <td>
                            AB Santos medical — update requested
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Replied
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Shore Office
                          </td>
                          <td>
                            Busan arrival procedures and agent details
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Compose Message to Shore
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          To
                        </label>
                        <select>
                          <option>
                            Marine Superintendent
                          </option>
                          <option>
                            DPA Office
                          </option>
                          <option>
                            Crewing Manager
                          </option>
                          <option>
                            Technical Superintendent
                          </option>
                          <option>
                            Shore Office (General)
                          </option>
                          <option>
                            P&I Club
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          CC
                        </label>
                        <input type="text" placeholder="e.g., Master, C/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Subject
                        </label>
                        <input type="text" placeholder="Message subject" />
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Normal
                          </option>
                          <option>
                            Urgent
                          </option>
                          <option>
                            Emergency
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Medical
                          </option>
                          <option>
                            Safety Equipment
                          </option>
                          <option>
                            Deficiency Report
                          </option>
                          <option>
                            Crew Welfare
                          </option>
                          <option>
                            Administrative
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Message
                        </label>
                        <textarea placeholder="Compose your message..." style={{ minHeight: '120px' }}></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send Message
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      <strong>
                        Escalation:
                      </strong>
                      Use this form to escalate issues directly to shore management when immediate action is required.
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Escalation Category
                        </label>
                        <select>
                          <option>
                            Safety — Equipment deficiency critical
                          </option>
                          <option>
                            Medical — Crew evacuation required
                          </option>
                          <option>
                            Navigation — Equipment failure affecting seaworthiness
                          </option>
                          <option>
                            Regulatory — PSC / Flag State detention risk
                          </option>
                          <option>
                            Crew Welfare — Urgent intervention needed
                          </option>
                          <option>
                            Security — ISPS threat
                          </option>
                          <option>
                            Environmental — Pollution risk
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Escalate To
                        </label>
                        <select>
                          <option>
                            DPA (Designated Person Ashore)
                          </option>
                          <option>
                            Marine Superintendent
                          </option>
                          <option>
                            Fleet Director
                          </option>
                          <option>
                            Managing Director
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Summary
                        </label>
                        <input type="text" placeholder="One-line summary of escalation" />
                      </div>
                      <div className="form-group">
                        <label>
                          Full Description
                        </label>
                        <textarea placeholder="Detailed description of the issue requiring escalation..." style={{ minHeight: '100px' }}></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Immediate Risk
                        </label>
                        <textarea placeholder="What is at risk if not addressed immediately..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Action Requested from Shore
                        </label>
                        <textarea placeholder="What specific action do you need from shore management..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Supporting Evidence
                        </label>
                        <input type="text" placeholder="Reference photos, documents, incident reports..." />
                      </div>
                      <div className="form-group">
                        <label>
                          Raised By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        Submit Escalation
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default ShoreCommScreen;
