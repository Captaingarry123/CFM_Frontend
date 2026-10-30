import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const FamiliarizationScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }}></i>
                      Familiarization
                    </h3>
                    <SoTabActions
                      tab={activeTabs['fm'] ?? 0}
                      actions={{
                        2: { label: 'Record Session', icon: 'fa-solid fa-save', onClick: () => setOpenForm('session') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('fm', 0)}>
                      My Checklist
                    </button>
                    <button type="button" className={`tb${(activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('fm', 1)}>
                      Crew Familiarization
                    </button>
                    <button type="button" className={`tb${(activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('fm', 2)}>
                      Record Session
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} id="fm-0">
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <strong>
                        Status:
                      </strong>
                      Familiarization complete — signed off by Master on 12 May 2024.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      2/O Familiarization Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Ship's safety plan and muster list
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        LSA locations and operation
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        FFA locations and operation
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Navigation equipment — type specific
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        ECDIS operation (Furuno FMD-3200)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Bridge procedures and standing orders
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Emergency procedures — all scenarios
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Medical locker and hospital familiarization
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        ISPS security duties
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        MARPOL procedures and record books
                      </span>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} id="fm-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Familiarization Due
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            01 Jun
                          </td>
                          <td>
                            01 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} id="fm-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to record a familiarization session.
                    </div>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'session'}
      title="Record Familiarization Session"
      icon="fa-solid fa-chalkboard-user"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Record"
      saveIcon="fa-solid fa-save"
      saveMessage="Familiarization session recorded"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Crew Member
          </label>
          <input type="text" placeholder="Name" />
        </div>
        <div className="form-group">
          <label>
            Rank
          </label>
          <select>
            <option>
              AB
            </option>
            <option>
              OS
            </option>
            <option>
              Cadet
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
            Topics Covered
          </label>
          <textarea placeholder="List familiarization topics covered..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Conducted By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
    </SoFormModal>
    </>
  );
};

export default FamiliarizationScreen;
