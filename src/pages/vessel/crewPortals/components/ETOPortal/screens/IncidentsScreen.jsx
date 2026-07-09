import React from 'react';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-medical" style={{ color: 'var(--rd)' }}></i>
                  Incident Reporting
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ir', 0)}>
                  Incident Log
                </button>
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ir', 1)}>
                  Report Incident
                </button>
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ir', 2)}>
                  Near-Miss Reports
                </button>
                <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ir', 3)}>
                  Investigation
                </button>
              </div>
              <div className={`tp${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Incident #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Severity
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
                        INC-2024-008
                      </td>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        Blackout
                      </td>
                      <td>
                        Main bus blackout â€” DG2 AVR failure
                      </td>
                      <td>
                        <span className="status status-danger">
                          Serious
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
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
                        INC-2024-003
                      </td>
                      <td>
                        20 Jan
                      </td>
                      <td>
                        Near-Miss
                      </td>
                      <td>
                        Arc flash near-miss during ACB racking
                      </td>
                      <td>
                        <span className="status status-warning">
                          Moderate
                        </span>
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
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
              <div className={`tp${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Report New Incident
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Incident Type
                    </label>
                    <select>
                      <option>
                        Equipment Failure
                      </option>
                      <option>
                        Blackout / Power Loss
                      </option>
                      <option>
                        Fire / Smoke
                      </option>
                      <option>
                        Injury
                      </option>
                      <option>
                        Near-Miss
                      </option>
                      <option>
                        Environmental
                      </option>
                      <option>
                        Cyber Incident
                      </option>
                      <option>
                        Communication Failure
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date & Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., Main Switchboard Room" />
                  </div>
                  <div className="form-group">
                    <label>
                      Severity
                    </label>
                    <select>
                      <option>
                        Minor
                      </option>
                      <option>
                        Moderate
                      </option>
                      <option>
                        Serious
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Detailed description of the incident..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Actions Taken
                    </label>
                    <textarea placeholder="What was done immediately..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment Affected
                    </label>
                    <input type="text" placeholder="e.g., DG2, Main Bus" />
                  </div>
                  <div className="form-group">
                    <label>
                      Injuries
                    </label>
                    <select>
                      <option>
                        None
                      </option>
                      <option>
                        First Aid
                      </option>
                      <option>
                        Medical Treatment
                      </option>
                      <option>
                        Serious
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Incident Report
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        NM #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Potential Consequence
                      </th>
                      <th>
                        Corrective Action
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        NM-2024-015
                      </td>
                      <td>
                        20 Jan
                      </td>
                      <td>
                        Arc flash near-miss during ACB racking â€” incorrect PPE initially worn
                      </td>
                      <td>
                        Burns / injury
                      </td>
                      <td>
                        PPE checklist added to LOTO procedure, TBT conducted
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NM-2024-010
                      </td>
                      <td>
                        5 Mar
                      </td>
                      <td>
                        USB device with malware connected to bridge PC
                      </td>
                      <td>
                        Cyber compromise
                      </td>
                      <td>
                        USB port policy enforced, crew awareness training
                      </td>
                      <td>
                        <span className="status status-good">
                          Closed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Report Near-Miss
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date & Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., Engine Room upper platform" />
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe what happened â€” what could have gone wrong..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Potential Consequence
                    </label>
                    <select>
                      <option>
                        Injury
                      </option>
                      <option>
                        Burns
                      </option>
                      <option>
                        Electric Shock
                      </option>
                      <option>
                        Fire
                      </option>
                      <option>
                        Equipment Damage
                      </option>
                      <option>
                        Environmental
                      </option>
                      <option>
                        Cyber Compromise
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Root Cause
                    </label>
                    <textarea placeholder="What caused or contributed to this near-miss..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Proposed Corrective Action
                    </label>
                    <textarea placeholder="What should be done to prevent recurrence..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Reported By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Near-Miss Report
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Investigation â€” INC-2024-008 (Blackout)
                </h4>
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Incident
                    </label>
                    <input type="text" value="Main bus blackout â€” DG2 AVR failure" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="text" value="15 Feb 2024, 03:45 LT" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Investigator
                    </label>
                    <input type="text" value="C/E + ETO" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  5-Why Analysis
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Level
                      </th>
                      <th>
                        Why?
                      </th>
                      <th>
                        Answer
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Why 1
                      </td>
                      <td>
                        Why did blackout occur?
                      </td>
                      <td>
                        DG2 output voltage collapsed, causing under-voltage trip on all bus sections
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 2
                      </td>
                      <td>
                        Why did voltage collapse?
                      </td>
                      <td>
                        DG2 AVR failed â€” output dropped to 180V
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 3
                      </td>
                      <td>
                        Why did AVR fail?
                      </td>
                      <td>
                        Capacitor C4 on AVR board failed (dry joint)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 4
                      </td>
                      <td>
                        Why was failure not detected earlier?
                      </td>
                      <td>
                        AVR running hours exceeded recommended service interval
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Why 5
                      </td>
                      <td>
                        Why was service interval exceeded?
                      </td>
                      <td>
                        PMS interval for AVR inspection was set too long (24 months vs maker's 12 months)
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Corrective Actions
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Action
                      </th>
                      <th>
                        Responsible
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Replace DG2 AVR
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        16 Feb
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Update PMS interval for all AVRs to 12 months
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        20 Feb
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Carry spare AVR onboard (already in critical spares)
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        28 Feb
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        TBT â€” blackout recovery procedure refresher
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Mar
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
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

export default IncidentsScreen;
