import React from 'react';

const ShoreCommScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-envelope" style={{ color: 'var(--bl)' }}></i>
                  Shore Communication
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sk', 0)}>
                  Messages
                </button>
                <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sk', 1)}>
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
                        13 Jun
                      </td>
                      <td>
                        Tech Superintendent
                      </td>
                      <td>
                        RE: ER Vent Fan Motor #2 â€” assessment guidance
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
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
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        IT Manager (Shore)
                      </td>
                      <td>
                        Antivirus definition update v24.06.14 â€” manual install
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
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Purchasing
                      </td>
                      <td>
                        REQ-EL-089 confirmed â€” magnetron shipping to Busan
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
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Tech Superintendent
                      </td>
                      <td>
                        PLC backup schedule â€” quarterly verification reminder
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
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} id="sk-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Compose Message
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      To
                    </label>
                    <select>
                      <option>
                        Tech Superintendent
                      </option>
                      <option>
                        Fleet IT Manager
                      </option>
                      <option>
                        Purchasing Department
                      </option>
                      <option>
                        Class Surveyor
                      </option>
                      <option>
                        Equipment Maker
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
                        Urgent
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Subject
                    </label>
                    <input type="text" placeholder="Message subject..." />
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: '12px' }}>
                  <label>
                    Message
                  </label>
                  <textarea placeholder="Type your message..." style={{ minHeight: '120px' }}></textarea>
                </div>
                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label>
                    Attachments
                  </label>
                  <input type="file" multiple />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Message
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
