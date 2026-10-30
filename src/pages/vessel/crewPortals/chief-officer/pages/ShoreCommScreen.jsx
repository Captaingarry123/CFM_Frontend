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
                  <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sk', 0)}>
                    Message Center
                  </button>
                  <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sk', 1)}>
                    Send Message
                  </button>
                  <button type="button" className={`tb${(activeTabs['sk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sk', 2)}>
                    Communication Log
                  </button>
                </div>
                <div className={`tp${(activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} id="sk-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Recent Messages
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        From/To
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
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        ← Office (Ops)
                      </td>
                      <td>
                        Rotterdam berth confirmation — Berth 7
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
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        → Office (Tech)
                      </td>
                      <td>
                        Requisition: fire hose nozzle + mooring winch parts
                      </td>
                      <td>
                        <span className="b bl">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Sent
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        ← Charterer
                      </td>
                      <td>
                        Loading instruction — wheat grade specification
                      </td>
                      <td>
                        <span className="b am">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Read
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} id="sk-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Send Message
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        To
                      </label>
                      <select>
                        <option>
                          Office — Operations
                        </option>
                        <option>
                          Office — Technical
                        </option>
                        <option>
                          Office — Crewing
                        </option>
                        <option>
                          Superintendent
                        </option>
                        <option>
                          DPA
                        </option>
                        <option>
                          Charterer
                        </option>
                        <option>
                          Agent — Rotterdam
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
                        Category
                      </label>
                      <select>
                        <option>
                          Operational
                        </option>
                        <option>
                          Technical
                        </option>
                        <option>
                          Crew
                        </option>
                        <option>
                          Safety
                        </option>
                        <option>
                          Cargo
                        </option>
                        <option>
                          Stores
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Subject
                      </label>
                      <input type="text" placeholder="Message subject..." />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Message
                      </label>
                      <textarea placeholder="Type your message..." rows="5"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Message
                  </button>
                </div>
                <div className={`tp${(activeTabs['sk'] ?? 0) === 2 ? ' active' : ''}`} id="sk-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Communication Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Method
                      </th>
                      <th>
                        Contact
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Recorded By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:00
                      </td>
                      <td>
                        Email
                      </td>
                      <td>
                        Rotterdam Agent
                      </td>
                      <td>
                        ETA update, berth requirements
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 15:00
                      </td>
                      <td>
                        Sat Phone
                      </td>
                      <td>
                        Superintendent
                      </td>
                      <td>
                        Discuss mooring winch repair plan
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 10:00
                      </td>
                      <td>
                        Email
                      </td>
                      <td>
                        Charterer
                      </td>
                      <td>
                        Loading progress update
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default ShoreCommScreen;
