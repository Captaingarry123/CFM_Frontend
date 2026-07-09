import React from 'react';

const DpaChannelScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-user-shield" style={{ color: 'var(--rd)' }}></i>
                  DPA Channel
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  DPA Communication
                </button>
                <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Confidential Report
                </button>
              </div>
              <div className={`tp${(activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} id="dp-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-user-shield"></i>
                  Direct confidential channel to the Designated Person Ashore (DPA) per ISM Code.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Type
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
                      <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No DPA communications in the last 90 days.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} id="dp-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Confidential Safety Report to DPA
                </h4>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-lock"></i>
                  This report is sent directly to the DPA. It is confidential and will not be shared with vessel management unless you authorize it.
                </div>
                <div className="form-grid">
                  <div className="form-group full">
                    <label>
                      Subject
                    </label>
                    <input type="text" placeholder="Brief subject" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Safety Concern
                      </option>
                      <option>
                        Environmental Concern
                      </option>
                      <option>
                        Manning / Fatigue
                      </option>
                      <option>
                        Equipment Deficiency
                      </option>
                      <option>
                        Harassment / Bullying
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Urgency
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Urgent
                      </option>
                      <option>
                        Critical — Immediate Response Needed
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Report Details
                    </label>
                    <textarea placeholder="Describe your concern in detail..." rows="5"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Anonymous?
                    </label>
                    <select>
                      <option>
                        No — include my identity
                      </option>
                      <option>
                        Yes — submit anonymously
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-danger">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send to DPA
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default DpaChannelScreen;
