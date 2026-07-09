import React from 'react';

const WatchScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-clock" style={{ color: 'var(--bl)' }}></i>
                  Watch Schedule
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Current Schedule
                </button>
                <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Edit Schedule
                </button>
                <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Watch Handover
                </button>
                <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Port Watch
                </button>
              </div>
              <div className={`tp${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-clock"></i>
                  Sea Watch: 3-watch system (4 hours on / 8 hours off). STCW compliant.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        Time
                      </th>
                      <th>
                        Officer
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Duties
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td rowSpan="2">
                        Morning
                      </td>
                      <td>
                        04:00–08:00
                      </td>
                      <td>
                        4/E (M. Santos)
                      </td>
                      <td>
                        Oiler (V. Petrov)
                      </td>
                      <td>
                        Routine rounds, FO transfer, bilge check
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08:00–12:00
                      </td>
                      <td>
                        2/E (S. Kumar)
                      </td>
                      <td>
                        Motorman (R. Dela Cruz)
                      </td>
                      <td>
                        Day work + watch duties
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Afternoon
                      </td>
                      <td>
                        12:00–16:00
                      </td>
                      <td>
                        3/E (J. Park)
                      </td>
                      <td>
                        Motorman (A. Reyes)
                      </td>
                      <td>
                        Routine rounds, maintenance support
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Evening
                      </td>
                      <td>
                        16:00–20:00
                      </td>
                      <td>
                        4/E (M. Santos)
                      </td>
                      <td>
                        Oiler (B. Nguyen)
                      </td>
                      <td>
                        Routine rounds, FO transfer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        First
                      </td>
                      <td>
                        20:00–00:00
                      </td>
                      <td>
                        2/E (S. Kumar)
                      </td>
                      <td>
                        Motorman (R. Dela Cruz)
                      </td>
                      <td>
                        Night rounds, alarms
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Middle
                      </td>
                      <td>
                        00:00–04:00
                      </td>
                      <td>
                        3/E (J. Park)
                      </td>
                      <td>
                        Motorman (A. Reyes)
                      </td>
                      <td>
                        Night rounds, bilge check
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Edit Watch Schedule
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Effective Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Watch System
                    </label>
                    <select>
                      <option>
                        3-Watch (4 on / 8 off)
                      </option>
                      <option>
                        2-Watch (6 on / 6 off)
                      </option>
                      <option>
                        UMS Night
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        Time
                      </th>
                      <th>
                        Officer
                      </th>
                      <th>
                        Rating
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        04-08 / 16-20
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" value="04:00-08:00 / 16:00-20:00" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            4/E
                          </option>
                          <option>
                            3/E
                          </option>
                          <option>
                            2/E
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            Oiler - V. Petrov
                          </option>
                          <option>
                            Oiler - B. Nguyen
                          </option>
                          <option>
                            Motorman - R. Dela Cruz
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08-12 / 20-00
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" value="08:00-12:00 / 20:00-00:00" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            2/E
                          </option>
                          <option>
                            3/E
                          </option>
                          <option>
                            4/E
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            Motorman - R. Dela Cruz
                          </option>
                          <option>
                            Motorman - A. Reyes
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12-16 / 00-04
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" value="12:00-16:00 / 00:00-04:00" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            3/E
                          </option>
                          <option>
                            4/E
                          </option>
                          <option>
                            2/E
                          </option>
                        </select>
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            Motorman - A. Reyes
                          </option>
                          <option>
                            Oiler - V. Petrov
                          </option>
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Save Schedule
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Watch Handover Notes
                  </strong>
                  <button className="btn btn-primary" data-form-target="ws-handover">
                    <i className="fa-solid fa-plus"></i>
                    New Handover
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="ws-handover">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Handing Over
                      </label>
                      <select data-se-crew-select="officer">
                        <option>
                          2/E
                        </option>
                        <option>
                          3/E
                        </option>
                        <option>
                          4/E
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Taking Over
                      </label>
                      <select data-se-crew-select="officer">
                        <option>
                          3/E
                        </option>
                        <option>
                          4/E
                        </option>
                        <option>
                          2/E
                        </option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>
                        Status Summary
                      </label>
                      <textarea placeholder="Machinery status, alarms, ongoing work, special instructions..."></textarea>
                    </div>
                    <div className="form-group full">
                      <label>
                        Pending Actions
                      </label>
                      <textarea placeholder="Items requiring attention during next watch..."></textarea>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save Handover
                    </button>
                    <button className="btn btn-outline" data-form-target="ws-handover">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        To
                      </th>
                      <th>
                        Key Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        11 Jun 12:00
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        M/E normal. FO pump OH in progress. A/E #2 standby for maintenance.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:00
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Night watch uneventful. Bilge levels normal. FO transferred 12 MT.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 04:00
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        All systems normal. LO purifier auto-cleaned at 03:15.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} id="ws-3">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-anchor"></i>
                  Port Watch: Reduced manning with duty engineer rotation.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Duty Engineer
                      </th>
                      <th>
                        Duty Rating
                      </th>
                      <th>
                        Hours
                      </th>
                      <th>
                        Special Duties
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        —
                      </td>
                      <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text2)' }}>
                        No port call currently scheduled. Port watch will be arranged when ETA confirmed.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default WatchScheduleScreen;
