import React from 'react';

const ElecOverviewScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bolt" style={{ color: 'var(--brand)' }}></i>
                  Electrical Systems Overview
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['eo'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('eo', 0)}>
                  Live Status
                </button>
                <button type="button" className={`tb${(activeTabs['eo'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('eo', 1)}>
                  Record Daily Round
                </button>
                <button type="button" className={`tb${(activeTabs['eo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('eo', 2)}>
                  Single Line Diagram
                </button>
                <button type="button" className={`tb${(activeTabs['eo'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('eo', 3)}>
                  Insulation Log
                </button>
                <button type="button" className={`tb${(activeTabs['eo'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('eo', 4)}>
                  Electrical Log
                </button>
              </div>
              <div className={`tp${(activeTabs['eo'] ?? 0) === 0 ? ' active' : ''}`} id="eo-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Main Generators
                    </h4>
                    <div className="value">
                      3 / 4
                    </div>
                    <div className="sub">
                      Running / Installed
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Total Load
                    </h4>
                    <div className="value">
                      1,850 kW
                    </div>
                    <div className="sub">
                      68% capacity
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Bus Voltage
                    </h4>
                    <div className="value">
                      440V
                    </div>
                    <div className="sub">
                      60 Hz â€” Normal
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Shore Power
                    </h4>
                    <div className="value">
                      OFF
                    </div>
                    <div className="sub">
                      At sea
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Generator Status
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Generator
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Load %
                      </th>
                      <th>
                        Voltage
                      </th>
                      <th>
                        Frequency
                      </th>
                      <th>
                        Running Hrs
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DG #1
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        69%
                      </td>
                      <td>
                        442V
                      </td>
                      <td>
                        60.1 Hz
                      </td>
                      <td>
                        12,450
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #2
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                      <td>
                        615
                      </td>
                      <td>
                        68%
                      </td>
                      <td>
                        441V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        11,890
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #3
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                      <td>
                        615
                      </td>
                      <td>
                        68%
                      </td>
                      <td>
                        441V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        10,220
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #4
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        9,870
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['eo'] ?? 0) === 1 ? ' active' : ''}`} id="eo-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-clipboard-check"></i>
                  <strong>
                    Daily Electrical Round:
                  </strong>
                  Record readings from your physical round. Complete for each watch / round period.
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Time
                    </label>
                    <input type="time" />
                  </div>
                  <div className="form-group">
                    <label>
                      Round Type
                    </label>
                    <select>
                      <option>
                        Morning (06:00)
                      </option>
                      <option>
                        Noon (12:00)
                      </option>
                      <option>
                        Evening (18:00)
                      </option>
                      <option>
                        Night (00:00)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Recorded By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Generator Readings
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Generator
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Voltage (V)
                      </th>
                      <th>
                        Frequency (Hz)
                      </th>
                      <th>
                        Exhaust Temp (&deg;C)
                      </th>
                      <th>
                        LO Press (bar)
                      </th>
                      <th>
                        CW Temp (&deg;C)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>
                          DG #1
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Running
                          </option>
                          <option>
                            Standby
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          DG #2
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Running
                          </option>
                          <option>
                            Standby
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          DG #3
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Running
                          </option>
                          <option>
                            Standby
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          DG #4
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option>
                            Standby
                          </option>
                          <option>
                            Running
                          </option>
                          <option>
                            Stopped
                          </option>
                          <option>
                            Maintenance
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="number" placeholder="kW" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="V" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="Hz" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" step="0.1" placeholder="bar" style={{ width: '70px' }} />
                      </td>
                      <td>
                        <input type="number" placeholder="Â°C" style={{ width: '70px' }} />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Main Bus & Distribution
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Bus Voltage (V)
                    </label>
                    <input type="number" placeholder="e.g., 440" />
                  </div>
                  <div className="form-group">
                    <label>
                      Bus Frequency (Hz)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 60.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Total Load (kW)
                    </label>
                    <input type="number" placeholder="e.g., 1850" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load Balance
                    </label>
                    <select>
                      <option>
                        Balanced (within 2%)
                      </option>
                      <option>
                        Slightly Unbalanced (2-5%)
                      </option>
                      <option>
                        Unbalanced (>5%)
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Emergency Generator & Shore Power
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Emergency Gen Status
                    </label>
                    <select>
                      <option>
                        Standby — Auto Armed
                      </option>
                      <option>
                        Running
                      </option>
                      <option>
                        Under Maintenance
                      </option>
                      <option>
                        Defective
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Emerg. Battery Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 24.8" />
                  </div>
                  <div className="form-group">
                    <label>
                      Shore Power
                    </label>
                    <select>
                      <option>
                        Not Connected (At Sea)
                      </option>
                      <option>
                        Connected â€” Normal
                      </option>
                      <option>
                        Connected â€” Standby
                      </option>
                      <option>
                        Changeover in Progress
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Earth Fault Indicator
                    </label>
                    <select>
                      <option>
                        Normal â€” No Earth Fault
                      </option>
                      <option>
                        Earth Fault Detected
                      </option>
                      <option>
                        Intermittent
                      </option>
                    </select>
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 10px' }}>
                  General Observations
                </h4>
                <div className="form-grid">
                  <div className="form-group" style={{ gridColumn: '1/-1' }}>
                    <label>
                      Abnormalities / Remarks
                    </label>
                    <textarea rows="3" placeholder="Record any abnormal readings, unusual sounds, smells, vibrations, or other observations during the round..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Daily Round
                  </button>
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-print"></i>
                    Save & Print
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['eo'] ?? 0) === 2 ? ' active' : ''}`} id="eo-2">
                <div style={{ textAlign: 'center', padding: '40px 20px', background: '#F8F9FA', borderRadius: '8px' }}>
                  <i className="fa-solid fa-diagram-project" style={{ fontSize: '48px', color: 'var(--brand)', marginBottom: '16px' }}></i>
                  <h4>
                    Single Line Diagram
                  </h4>
                  <p style={{ color: 'var(--text2)', margin: '8px 0 16px' }}>
                    Interactive single line diagram showing power distribution
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4', gap: '12px', maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ background: '#EDE7F6', padding: '16px', borderRadius: '8px', border: '2px solid var(--brand)' }}>
                      <strong>
                        DG1
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gn)' }}>
                        620kW
                      </span>
                    </div>
                    <div style={{ background: '#EDE7F6', padding: '16px', borderRadius: '8px', border: '2px solid var(--brand)' }}>
                      <strong>
                        DG2
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gn)' }}>
                        615kW
                      </span>
                    </div>
                    <div style={{ background: '#EDE7F6', padding: '16px', borderRadius: '8px', border: '2px solid var(--brand)' }}>
                      <strong>
                        DG3
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gn)' }}>
                        615kW
                      </span>
                    </div>
                    <div style={{ background: '#F5F5F5', padding: '16px', borderRadius: '8px', border: '2px dashed var(--gy)' }}>
                      <strong>
                        DG4
                      </strong>
                      <br />
                      <span style={{ color: 'var(--gy)' }}>
                        Standby
                      </span>
                    </div>
                  </div>
                  <div style={{ width: '80%', height: '3px', background: 'var(--brand)', margin: '0 auto', position: 'relative', top: '-1px' }}></div>
                  <div style={{ background: 'var(--brand)', color: '#fff', padding: '12px', borderRadius: '8px', maxWidth: '300px', margin: '12px auto' }}>
                    <strong>
                      MAIN BUS
                    </strong>
                    <br />
                    440V / 60Hz
                  </div>
                </div>
              </div>
              <div className={`tp${(activeTabs['eo'] ?? 0) === 3 ? ' active' : ''}`} id="eo-3">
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
                        Last 12 Months
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        IR Value (MÎ©)
                      </th>
                      <th>
                        Min Standard
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Tested By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        0.8
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-danger">
                          FAIL
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        FW Pump Motor
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        52.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Steering Gear Motor #1
                      </td>
                      <td>
                        Steering Flat
                      </td>
                      <td>
                        85.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Bow Thruster Motor
                      </td>
                      <td>
                        Fwd Thruster Rm
                      </td>
                      <td>
                        125.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Insulation Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Test Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan Motor #2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <select>
                      <option>
                        Engine Room
                      </option>
                      <option>
                        Steering Flat
                      </option>
                      <option>
                        Fwd Thruster Room
                      </option>
                      <option>
                        Aft Thruster Room
                      </option>
                      <option>
                        Pump Room
                      </option>
                      <option>
                        Switchboard Room
                      </option>
                      <option>
                        Bridge
                      </option>
                      <option>
                        Deck
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Test Voltage
                    </label>
                    <select>
                      <option>
                        500V DC
                      </option>
                      <option>
                        1000V DC
                      </option>
                      <option>
                        2500V DC
                      </option>
                      <option>
                        5000V DC
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      IR Value (M&Omega;)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 52.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Min Standard (M&Omega;)
                    </label>
                    <input type="number" step="0.1" value="1.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Observations, follow-up actions..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save IR Test
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['eo'] ?? 0) === 4 ? ' active' : ''}`} id="eo-4">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        Entry
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun 06:00
                      </td>
                      <td>
                        Morning round â€” all readings normal. DG1/2/3 running, DG4 standby.
                      </td>
                      <td>
                        Routine
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 22:15
                      </td>
                      <td>
                        DG4 placed on standby after maintenance completion.
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 14:00
                      </td>
                      <td>
                        ER Vent Fan #2 isolated for IR testing â€” found low insulation (0.8MÎ©). Reported to C/E.
                      </td>
                      <td>
                        Defect
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13 Jun 08:00
                      </td>
                      <td>
                        Morning round â€” shore power changeover preparation reviewed.
                      </td>
                      <td>
                        Routine
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  New Log Entry
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date / Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Routine
                      </option>
                      <option>
                        Maintenance
                      </option>
                      <option>
                        Defect
                      </option>
                      <option>
                        Shore Power
                      </option>
                      <option>
                        Switchover
                      </option>
                      <option>
                        Emergency
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Entry
                    </label>
                    <textarea placeholder="Describe the electrical log entry..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Logged By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Log Entry
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default ElecOverviewScreen;
