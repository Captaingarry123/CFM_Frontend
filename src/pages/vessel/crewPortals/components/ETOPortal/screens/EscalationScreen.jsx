import React from 'react';

const EscalationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-arrow-up-right-dots" style={{ color: 'var(--rd)' }}></i>
                  Escalation to Shore
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ec', 0)}>
                  New Escalation
                </button>
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ec', 1)}>
                  Active Escalations
                </button>
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ec', 2)}>
                  Escalation History
                </button>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} id="ec-0">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    Escalation Channel:
                  </strong>
                  Use this for urgent technical issues requiring immediate shore support. For emergencies, also notify Master and C/E directly.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  Escalate Issue to Shore
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Urgency Level
                    </label>
                    <select>
                      <option>
                        Urgent — Response needed within 4 h
                      </option>
                      <option>
                        Critical — Response needed within 1 h
                      </option>
                      <option>
                        Emergency â€” Immediate response required
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Escalate To
                    </label>
                    <select>
                      <option>
                        Tech Superintendent
                      </option>
                      <option>
                        Fleet IT Manager
                      </option>
                      <option>
                        Class Surveyor
                      </option>
                      <option>
                        Equipment Maker (OEM)
                      </option>
                      <option>
                        DPA
                      </option>
                      <option>
                        Multiple — see below
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical System Failure
                      </option>
                      <option>
                        Blackout / Power Loss
                      </option>
                      <option>
                        Navigation Equipment Failure
                      </option>
                      <option>
                        Communication / GMDSS Failure
                      </option>
                      <option>
                        Automation / PLC Failure
                      </option>
                      <option>
                        Cyber Security Incident
                      </option>
                      <option>
                        IT Infrastructure Failure
                      </option>
                      <option>
                        Safety System Failure
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment Affected
                    </label>
                    <input type="text" placeholder="e.g., Main Switchboard, DG2, X-band Radar" />
                  </div>
                  <div className="form-group">
                    <label>
                      Current Situation
                    </label>
                    <textarea placeholder="Describe the current situation — what happened, when, current impact on vessel operations..." style={{ minHeight: '100px' }}></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Actions Taken So Far
                    </label>
                    <textarea placeholder="What troubleshooting or corrective actions have been done onboard..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Shore Support Needed
                    </label>
                    <textarea placeholder="What specific help is needed from shore?
                        e.g., Remote PLC diagnostic, service engineer at next port, emergency spare parts, OEM technical support"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Impact on Operations
                    </label>
                    <select>
                      <option>
                        No impact — workaround in place
                      </option>
                      <option>
                        Reduced capability
                      </option>
                      <option>
                        Vessel operations affected
                      </option>
                      <option>
                        Safety critical — regulatory implications
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Next Port / ETA
                    </label>
                    <input type="text" placeholder="e.g., Busan — ETA 18 Jun" />
                  </div>
                  <div className="form-group">
                    <label>
                      Attachments
                    </label>
                    <input type="file" multiple />
                  </div>
                </div>
                <div className="form-group" style={{ marginTop: '12px' }}>
                  <label>
                    CC Notification
                  </label>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Notify
                      </th>
                      <th>
                        Person
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input type="checkbox" defaultChecked />
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" defaultChecked />
                      </td>
                      <td>
                        Chief Engineer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        DPA
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        Fleet Director
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-danger">
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Escalation
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-save"></i>
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} id="ec-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Esc #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Issue
                      </th>
                      <th>
                        Urgency
                      </th>
                      <th>
                        Sent To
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
                        ESC-2024-003
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        ER Vent Fan Motor #2 â€” low IR, possible rewind needed at Busan
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <span className="status status-warning">
                          Awaiting Response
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
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-clock"></i>
                  <strong>
                    ESC-2024-003:
                  </strong>
                  Sent 13 Jun 14:30. Last response: 13 Jun 16:00 â€” "Assess winding condition, if below 0.5MÎ© after drying, arrange rewind at Busan. Confirm spare motor availability."
                </div>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} id="ec-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 6 Months
                      </option>
                      <option>
                        This Year
                      </option>
                      <option>
                        All
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Esc #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Issue
                      </th>
                      <th>
                        Urgency
                      </th>
                      <th>
                        Resolved
                      </th>
                      <th>
                        Resolution Time
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ESC-2024-003
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        ER Vent Fan Motor #2 low IR
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESC-2024-002
                      </td>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        Main bus blackout â€” DG2 AVR failure
                      </td>
                      <td>
                        <span className="status status-danger">
                          Critical
                        </span>
                      </td>
                      <td>
                        16 Feb
                      </td>
                      <td>
                        18 hours
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESC-2024-001
                      </td>
                      <td>
                        20 Jan
                      </td>
                      <td>
                        AMS Controller CPU high â€” intermittent faults
                      </td>
                      <td>
                        <span className="status status-warning">
                          Urgent
                        </span>
                      </td>
                      <td>
                        25 Jan
                      </td>
                      <td>
                        5 days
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
            </div>
    </>
  );
};

export default EscalationScreen;
