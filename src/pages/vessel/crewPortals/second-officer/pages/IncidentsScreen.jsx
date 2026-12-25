import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import { openForm as openRealForm } from '../../../../../features/forms/formDialogs';
import SoTabActions from '../components/SoTabActions';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--rd)' }}></i>
                      Incident Reporting
                    </h3>
                    <SoTabActions
                      tab={activeTabs['ir'] ?? 0}
                      actions={{
                        1: { label: 'Submit Incident Report', icon: 'fa-solid fa-exclamation-triangle', onClick: () => openRealForm('incident') },
                        2: { label: 'Report Near Miss', icon: 'fa-solid fa-save', onClick: () => openRealForm('incident') },
                        3: { label: 'Save Investigation', icon: 'fa-solid fa-save', onClick: () => setOpenForm('investigation') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ir', 0)}>
                      Recent Incidents
                    </button>
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ir', 1)}>
                      Report Incident
                    </button>
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ir', 2)}>
                      Near Miss Log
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
                            28 May
                          </td>
                          <td>
                            Cargo
                          </td>
                          <td>
                            Container lashing parted — heavy weather
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 May
                          </td>
                          <td>
                            Injury
                          </td>
                          <td>
                            Cook — minor burn to forearm
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to submit an incident report.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Potential Severity
                          </th>
                          <th>
                            Corrective Action
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Slip/Trip
                          </td>
                          <td>
                            Oil spill on E/R upper platform
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            Area cleaned, non-slip applied
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Falling object
                          </td>
                          <td>
                            Tool dropped from height
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            Tool tethering policy enforced
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            28 May
                          </td>
                          <td>
                            Electrical
                          </td>
                          <td>
                            Spark at junction box — C deck
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            ETO repaired loose connection
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to save an investigation.
                    </div>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'investigation'}
      title="Investigation Form"
      icon="fa-solid fa-triangle-exclamation"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Investigation"
      saveIcon="fa-solid fa-save"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Incident Reference
          </label>
          <input type="text" placeholder="e.g., INC-2024-005" />
        </div>
        <div className="form-group">
          <label>
            Root Cause
          </label>
          <select>
            <option>
              Human error
            </option>
            <option>
              Equipment failure
            </option>
            <option>
              Procedural failure
            </option>
            <option>
              Environmental / Weather
            </option>
            <option>
              Insufficient training
            </option>
            <option>
              Design deficiency
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Contributing Factors
          </label>
          <textarea placeholder="What factors contributed to the incident..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Corrective Actions
          </label>
          <textarea placeholder="Actions to prevent recurrence..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Responsible Person
          </label>
          <input type="text" placeholder="Who will implement corrective actions" />
        </div>
        <div className="form-group">
          <label>
            Target Completion Date
          </label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>
            Investigated By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
      <div className="form-group">
        <label>Preventive Measures</label>
        <textarea placeholder="Long-term measures to prevent recurrence..." />
      </div>
      <div className="form-group"><label>Evidence</label></div>
      <div className="form-grid">
        <div className="form-group">
          <label>Supporting Evidence</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-camera" /> Upload Photos
          </button>
        </div>
        <div className="form-group">
          <label>Documents</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-paperclip" /> Attach Documents
          </button>
        </div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue="C/O — Chief Officer (Acknowledgment)">
          <option>C/O — Chief Officer (Acknowledgment)</option>
          <option>Master — Capt. Anderson</option>
        </select>
      </div>
    </SoFormModal>
    </>
  );
};

export default IncidentsScreen;
