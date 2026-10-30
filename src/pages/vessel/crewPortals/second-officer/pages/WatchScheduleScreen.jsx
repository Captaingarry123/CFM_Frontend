import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const WatchScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-clock" style={{ color: 'var(--brand)' }}></i>
                      Watch Schedule
                    </h3>
                    <SoTabActions
                      tab={activeTabs['ws'] ?? 0}
                      actions={{
                        1: { label: 'Complete Handover', icon: 'fa-solid fa-check-circle', onClick: () => setOpenForm('handover') },
                        2: { label: 'Update Watch Schedule', icon: 'fa-solid fa-save', onClick: () => setOpenForm('schedule') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ws', 0)}>
                      Current Schedule
                    </button>
                    <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ws', 1)}>
                      Watch Handover
                    </button>
                    <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ws', 2)}>
                      Schedule Management
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Current Watch:
                      </strong>
                      2/O — 1200-1600 Bridge Watch | Relieving: 3/O at 1600
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            Officer
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            To
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Morning
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            04:00
                          </td>
                          <td>
                            08:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Forenoon
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            08:00
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Afternoon
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            16:00
                          </td>
                          <td>
                            <span className="status status-info">
                              In Progress
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dog Watch 1
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            16:00
                          </td>
                          <td>
                            18:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dog Watch 2
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            18:00
                          </td>
                          <td>
                            20:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            20:00
                          </td>
                          <td>
                            00:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Middle
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            00:00
                          </td>
                          <td>
                            04:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Watch Handover Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Vessel position verified on ECDIS and chart
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Course, speed, and engine status confirmed
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Traffic situation assessed — all targets identified
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Weather conditions and forecast reviewed
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Navigation warnings (NAVTEX) checked
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Gyro error and compass comparison noted
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Standing / Night orders read and understood
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Any special instructions from Master noted
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        BNWAS status confirmed
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Lookout briefed and posted
                      </span>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to update the watch schedule.
                    </div>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'handover'}
      title="Complete Handover"
      icon="fa-solid fa-check-circle"
      onClose={() => setOpenForm(null)}
      saveLabel="Complete Handover"
      saveIcon="fa-solid fa-check-circle"
      saveMessage="Watch handover completed"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Relieving Officer
          </label>
          <input type="text" placeholder="e.g., 3/O" />
        </div>
        <div className="form-group">
          <label>
            Handover Time
          </label>
          <input type="time" />
        </div>
        <div className="form-group">
          <label>
            Remarks
          </label>
          <textarea placeholder="Any special notes for relieving officer..."></textarea>
        </div>
      </div>
    </SoFormModal>
    <SoFormModal
      open={openForm === 'schedule'}
      title="Update Watch Schedule"
      icon="fa-solid fa-clock"
      onClose={() => setOpenForm(null)}
      saveLabel="Update Schedule"
      saveIcon="fa-solid fa-save"
      saveMessage="Watch schedule updated"
    >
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
              4-on / 8-off (3 watch)
            </option>
            <option>
              6-on / 6-off (2 watch)
            </option>
            <option>
              Port Watch
            </option>
            <option>
              Standby — Arrival / Departure
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Reason for Change
          </label>
          <textarea placeholder="e.g., Port approach, reduced manning, drill schedule..."></textarea>
        </div>
      </div>
    </SoFormModal>
    </>
  );
};

export default WatchScheduleScreen;
