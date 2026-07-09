import React from 'react';

const FamiliarizationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }}></i>
                  Familiarization & Training
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ft', 0)}>
                  My Checklist
                </button>
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ft', 1)}>
                  Training Matrix
                </button>
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ft', 2)}>
                  Toolbox Talks
                </button>
                <button type="button" className={`tb${(activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ft', 3)}>
                  Record Training
                </button>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 0 ? ' active' : ''}`} id="ft-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    ISM Code 6.3:
                  </strong>
                  Familiarization must be completed within 2 weeks of joining. Covers vessel-specific systems, emergency duties, and safety procedures.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Verified By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main switchboard layout & operation
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency switchboard & generator
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Power management system
                      </td>
                      <td>
                        Automation
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        2 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AMS alarm system operation
                      </td>
                      <td>
                        Automation
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        2 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GMDSS equipment & procedures
                      </td>
                      <td>
                        Communications
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        3 Jan
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation electronics overview
                      </td>
                      <td>
                        Electronics
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        3 Jan
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IT network & cyber security policy
                      </td>
                      <td>
                        IT
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        4 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency duties & muster station
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO procedures (vessel-specific)
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        4 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore power connection procedure
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        5 Jan
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 1 ? ' active' : ''}`} id="ft-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Training
                      </th>
                      <th>
                        Required By
                      </th>
                      <th>
                        Last Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        High Voltage Awareness
                      </td>
                      <td>
                        Company SMS
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Arc Flash Safety
                      </td>
                      <td>
                        Company SMS
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GMDSS GOC Refresher
                      </td>
                      <td>
                        STCW
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        Jan 2029
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cyber Security Awareness
                      </td>
                      <td>
                        IMO MSC.428
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Fighting (Advanced)
                      </td>
                      <td>
                        STCW
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        First Aid
                      </td>
                      <td>
                        STCW
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 2 ? ' active' : ''}`} id="ft-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Topic
                      </th>
                      <th>
                        Delivered By
                      </th>
                      <th>
                        Attendees
                      </th>
                      <th>
                        Duration
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        Electrical isolation & LOTO refresher
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        All engine dept
                      </td>
                      <td>
                        30 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Cyber security â€” phishing awareness
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        All crew
                      </td>
                      <td>
                        20 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        28 May
                      </td>
                      <td>
                        UPS battery safety & handling
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        Engine dept
                      </td>
                      <td>
                        25 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May
                      </td>
                      <td>
                        Fire detection system â€” false alarm response
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        All crew
                      </td>
                      <td>
                        30 min
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Schedule Toolbox Talk
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Topic
                    </label>
                    <input type="text" placeholder="e.g., Electrical safety in wet conditions" />
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (minutes)
                    </label>
                    <input type="number" placeholder="e.g., 30" />
                  </div>
                  <div className="form-group">
                    <label>
                      Target Audience
                    </label>
                    <select>
                      <option>
                        All Crew
                      </option>
                      <option>
                        Engine Department
                      </option>
                      <option>
                        Deck Department
                      </option>
                      <option>
                        Officers Only
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Delivered By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Materials / References
                    </label>
                    <textarea placeholder="Attach any reference materials or SMS procedures..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-calendar-plus"></i>
                    Schedule TBT
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ft'] ?? 0) === 3 ? ' active' : ''}`} id="ft-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Record Training Session
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Training Topic
                    </label>
                    <input type="text" placeholder="e.g., High Voltage Safety" />
                  </div>
                  <div className="form-group">
                    <label>
                      Type
                    </label>
                    <select>
                      <option>
                        Toolbox Talk
                      </option>
                      <option>
                        On-the-Job Training
                      </option>
                      <option>
                        Drill
                      </option>
                      <option>
                        CBT
                      </option>
                      <option>
                        External
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (minutes)
                    </label>
                    <input type="number" placeholder="30" />
                  </div>
                  <div className="form-group">
                    <label>
                      Trainer
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Attendees
                    </label>
                    <textarea placeholder="List attendees..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Training Record
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default FamiliarizationScreen;
