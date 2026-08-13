import React from 'react';

const PtwScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-signature" style={{ color: 'var(--rd)' }}></i>
                  PTW / LOTO
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pw', 0)}>
                  Request PTW
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pw', 1)}>
                  Active Permits
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pw', 2)}>
                  LOTO Register
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pw', 3)}>
                  Closed Permits
                </button>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    PTW Hierarchy:
                  </strong>
                  ETO requests PTW â†’ C/E approves (engine room / electrical) or Master approves (deck areas / enclosed spaces). ETO does NOT issue PTW.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  Request Permit to Work
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Permit Type
                    </label>
                    <select>
                      <option>
                        Hot Work
                      </option>
                      <option>
                        Cold Work
                      </option>
                      <option>
                        Enclosed Space Entry
                      </option>
                      <option>
                        Working at Height
                      </option>
                      <option>
                        Electrical Isolation
                      </option>
                      <option>
                        Working Over Side
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Location
                    </label>
                    <input type="text" placeholder="e.g., Main Switchboard Room" />
                  </div>
                  <div className="form-group">
                    <label>
                      Work Description
                    </label>
                    <textarea placeholder="Describe the work to be carried out..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment to be Isolated
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan #2 starter" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date & Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Estimated Duration
                    </label>
                    <input type="text" placeholder="e.g., 4 hours" />
                  </div>
                  <div className="form-group">
                    <label>
                      Personnel Involved
                    </label>
                    <textarea placeholder="Names and ranks..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Risk Assessment Ref
                    </label>
                    <input type="text" placeholder="e.g., RA-2024-025" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Safety Checklist
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Check
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Done
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        LOTO applied & verified
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Risk assessment completed & briefed
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE identified & available
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Voltage tested dead (for electrical)
                      </td>
                      <td>
                        Electrical only
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire watch posted (for hot work)
                      </td>
                      <td>
                        Hot work only
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Communication means established
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-group" style={{ marginTop: '12px' }}>
                  <label>Submit To</label>
                  <select defaultValue="C/E — Chief Engineer (Approval Required)">
                    <option>C/E — Chief Engineer (Approval Required)</option>
                    <option>Master — Capt. Anderson</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit PTW Request
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-save"></i>
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Work
                      </th>
                      <th>
                        Requested By
                      </th>
                      <th>
                        Approved By
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PTW-2024-045
                      </td>
                      <td>
                        <span className="tag" style={{ background: '#FFEBEE', color: 'var(--rd)' }}>
                          Electrical
                        </span>
                      </td>
                      <td>
                        MSB Room
                      </td>
                      <td>
                        Re-torque MCCB-11 terminals
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        14 Jun 18:00
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Request Close
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-success">
                  <i className="fa-solid fa-check-circle"></i>
                  1 active permit. All safety conditions met.
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>Close / Request Close Job</h4>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  Verify work complete, attach evidence, and submit closure request to C/E.
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Select Permit</label>
                    <select defaultValue="PTW-2024-045 — Electrical (MSB Room)">
                      <option>PTW-2024-045 — Electrical (MSB Room)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Closed By</label>
                    <input type="text" defaultValue="ETO" readOnly />
                  </div>
                  <div className="form-group">
                    <label>Closure Date</label>
                    <input type="date" defaultValue="2026-06-19" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Work Summary</label>
                  <textarea placeholder="Describe what was done, any deviations, final status..." style={{ minHeight: '70px' }} />
                </div>
                <div className="form-group"><label>Evidence</label></div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Photo Evidence</label>
                    <button type="button" className="btn btn-outline">
                      <i className="fa-solid fa-camera"></i> Upload Photos
                    </button>
                  </div>
                  <div className="form-group">
                    <label>Documents</label>
                    <button type="button" className="btn btn-outline">
                      <i className="fa-solid fa-paperclip"></i> Attach Documents
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label>Submit To</label>
                  <select defaultValue="C/E — Chief Engineer (Acknowledgment)">
                    <option>C/E — Chief Engineer (Acknowledgment)</option>
                    <option>Master — Capt. Anderson</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button type="button" className="btn btn-primary">
                    <i className="fa-solid fa-check-circle"></i> Submit Closure Request
                  </button>
                  <button type="button" className="btn btn-outline">
                    <i className="fa-solid fa-save"></i> Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-lock"></i>
                  <strong>
                    LOTO Policy:
                  </strong>
                  Never remove another person's lock. Each person involved must apply their own lock. ETO maintains the LOTO register.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        LOTO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Isolation Point
                      </th>
                      <th>
                        Lock Applied By
                      </th>
                      <th>
                        Date Applied
                      </th>
                      <th>
                        PTW Ref
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        LOTO-089
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        MCCB-11 (MSB)
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        13 Jun 14:00
                      </td>
                      <td>
                        PTW-2024-044
                      </td>
                      <td>
                        <span className="status status-danger">
                          LOCKED
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO-090
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Local isolator
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        14 Jun 09:00
                      </td>
                      <td>
                        PTW-2024-045
                      </td>
                      <td>
                        <span className="status status-danger">
                          LOCKED
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                      <option>
                        This Year
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Work
                      </th>
                      <th>
                        Opened
                      </th>
                      <th>
                        Closed
                      </th>
                      <th>
                        Approved By
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PTW-2024-044
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        ER Vent Fan #2 motor IR test & assessment
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        <span className="status status-good">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-2024-041
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        DG4 AVR replacement
                      </td>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        <span className="status status-good">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-2024-038
                      </td>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        Cable tray repair â€” ER upper platform
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        C/E + Master
                      </td>
                      <td>
                        <span className="status status-good">
                          Completed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default PtwScreen;
