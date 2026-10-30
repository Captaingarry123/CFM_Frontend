import React from 'react';

const ShoreCommScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--bl)' }}></i>
                  Shore Communication
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Messages
                </button>
                <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Send Message
                </button>
              </div>
              <div className={`tp${(activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} id="sk-0">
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
                        10 Jun
                      </td>
                      <td>
                        Tech. Superintendent
                      </td>
                      <td>
                        RE: Cyl #3 Exhaust Temp — advice
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        Read
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Reply
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Procurement
                      </td>
                      <td>
                        REQ-2843 Purifier seals — shipped
                      </td>
                      <td>
                        Normal
                      </td>
                      <td>
                        Read
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Tech. Superintendent
                      </td>
                      <td>
                        Monthly report feedback — May
                      </td>
                      <td>
                        Normal
                      </td>
                      <td>
                        Read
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
              <div className={`tp${(activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} id="sk-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Send Message
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      To
                    </label>
                    <select>
                      <option>
                        Technical Superintendent
                      </option>
                      <option>
                        Procurement
                      </option>
                      <option>
                        DPA
                      </option>
                      <option>
                        Crewing Department
                      </option>
                      <option>
                        Class Society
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
                        High
                      </option>
                      <option>
                        Urgent
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Subject
                    </label>
                    <input type="text" placeholder="Message subject" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Message
                    </label>
                    <textarea placeholder="Type your message..." rows="5"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Attach Reference
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        Work Order
                      </option>
                      <option>
                        Deficiency Report
                      </option>
                      <option>
                        Requisition
                      </option>
                      <option>
                        Incident Report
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
                        C/E
                      </option>
                      <option>
                        Master
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default ShoreCommScreen;
