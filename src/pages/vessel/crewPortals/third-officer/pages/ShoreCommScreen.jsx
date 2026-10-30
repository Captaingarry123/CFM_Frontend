import React from 'react';

const ShoreCommScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Shore Communication
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sc', 0)}>
                      Inbox
                    </button>
                    <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sc', 1)}>
                      Compose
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
                            19-Jun-2026
                          </td>
                          <td>
                            DPA Office
                          </td>
                          <td>
                            Safety Bulletin #2026-15: Fire Detection System Update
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
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            Fleet Safety Manager
                          </td>
                          <td>
                            Monthly Safety Report Template — Updated Jun 2026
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
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            Classification Society (KR)
                          </td>
                          <td>
                            Annual Survey Schedule — Confirm LSA/FFA inspection dates
                          </td>
                          <td>
                            <span className="status status-warning">
                              Important
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Crewing Office
                          </td>
                          <td>
                            Crew Change Busan — Safety familiarization checklist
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
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          To
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            DPA Office
                          </option>
                          <option>
                            Fleet Safety Manager
                          </option>
                          <option>
                            Crewing Office
                          </option>
                          <option>
                            Technical Superintendent
                          </option>
                          <option>
                            Classification Society
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          CC
                        </label>
                        <select>
                          <option>
                            None
                          </option>
                          <option>
                            Master — Capt. Anderson
                          </option>
                          <option>
                            C/O Williams
                          </option>
                        </select>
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
                            Important
                          </option>
                          <option>
                            Urgent
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Subject
                        </label>
                        <input type="text" placeholder="Message subject" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Message
                      </label>
                      <textarea placeholder="Type your message..." style={{ minHeight: '120px' }}></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach File
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default ShoreCommScreen;
