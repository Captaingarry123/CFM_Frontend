import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const MedLogScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-notes-medical" style={{ color: 'var(--rd)' }}></i>
                      Medical Log
                    </h3>
                    <SoTabActions
                      tab={activeTabs['md'] ?? 0}
                      actions={{
                        1: { label: 'Record Consultation', icon: 'fa-solid fa-notes-medical', onClick: () => setOpenForm('consultation') },
                        2: { label: 'Save TMAS Record', icon: 'fa-solid fa-phone', onClick: () => setOpenForm('tmas') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('md', 0)}>
                      Active Cases
                    </button>
                    <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('md', 1)}>
                      Record Consultation
                    </button>
                    <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('md', 2)}>
                      Telemedicine
                    </button>
                    <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('md', 3)}>
                      Case History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} id="md-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Patient
                          </th>
                          <th>
                            Complaint
                          </th>
                          <th>
                            Diagnosis
                          </th>
                          <th>
                            Treatment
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
                            13 Jun
                          </td>
                          <td>
                            AB Santos
                          </td>
                          <td>
                            Lower back pain
                          </td>
                          <td>
                            Muscle strain
                          </td>
                          <td>
                            Ibuprofen, rest, light duties
                          </td>
                          <td>
                            <span className="status status-warning">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-pen"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            Minor laceration — right hand
                          </td>
                          <td>
                            Superficial wound
                          </td>
                          <td>
                            Cleaned, dressed, tetanus check
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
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
                  <div className={`tp${(activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} id="md-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to record a new medical consultation.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} id="md-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-phone"></i>
                      <strong>
                        Telemedicine:
                      </strong>
                      TMAS (Telemedical Maritime Assistance Service) available 24/7 via Inmarsat or satellite phone.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['md'] ?? 0) === 3 ? ' active' : ''}`} id="md-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Patient
                          </th>
                          <th>
                            Complaint
                          </th>
                          <th>
                            Outcome
                          </th>
                          <th>
                            Duration
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            AB Santos
                          </td>
                          <td>
                            Lower back pain
                          </td>
                          <td>
                            Under treatment — light duties
                          </td>
                          <td>
                            Ongoing
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            Laceration — right hand
                          </td>
                          <td>
                            Healed, returned to full duties
                          </td>
                          <td>
                            3 days
                          </td>
                        </tr>
                        <tr>
                          <td>
                            25 May
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            Headache / fever
                          </td>
                          <td>
                            Resolved — viral URTI
                          </td>
                          <td>
                            2 days
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 May
                          </td>
                          <td>
                            Cook Ali
                          </td>
                          <td>
                            Burns — left forearm
                          </td>
                          <td>
                            Healed, shore medical at Singapore
                          </td>
                          <td>
                            5 days
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'consultation'}
      title="New Medical Consultation"
      icon="fa-solid fa-notes-medical"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Consultation"
      saveIcon="fa-solid fa-save"
      saveMessage="Consultation saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Date / Time
          </label>
          <input type="datetime-local" />
        </div>
        <div className="form-group">
          <label>
            Patient Name
          </label>
          <input type="text" placeholder="Crew member name" />
        </div>
        <div className="form-group">
          <label>
            Rank / Position
          </label>
          <select>
            <option>
              Master
            </option>
            <option>
              C/O
            </option>
            <option>
              2/O
            </option>
            <option>
              3/O
            </option>
            <option>
              C/E
            </option>
            <option>
              2/E
            </option>
            <option>
              3/E
            </option>
            <option>
              4/E
            </option>
            <option>
              ETO
            </option>
            <option>
              Bosun
            </option>
            <option>
              AB
            </option>
            <option>
              OS
            </option>
            <option>
              Fitter
            </option>
            <option>
              Oiler
            </option>
            <option>
              Wiper
            </option>
            <option>
              Cook
            </option>
            <option>
              Steward
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Chief Complaint
          </label>
          <textarea placeholder="Patient's main complaint in their own words..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Vital Signs
          </label>
          <input type="text" placeholder="BP, Pulse, Temp, SpO2" />
        </div>
        <div className="form-group">
          <label>
            Assessment / Diagnosis
          </label>
          <textarea placeholder="Clinical assessment..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Treatment Given
          </label>
          <textarea placeholder="Medications, procedures, advice given..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Fitness for Duty
          </label>
          <select>
            <option>
              Fit for full duties
            </option>
            <option>
              Fit — light duties only
            </option>
            <option>
              Unfit — rest required
            </option>
            <option>
              Requires evacuation — telemedical advice
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Follow-up Required
          </label>
          <select>
            <option>
              No follow-up needed
            </option>
            <option>
              Review in 24 hours
            </option>
            <option>
              Review in 48 hours
            </option>
            <option>
              Daily review until resolved
            </option>
            <option>
              Next port — shore medical
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Attended By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
    </SoFormModal>
    <SoFormModal
      open={openForm === 'tmas'}
      title="Telemedicine — TMAS Record"
      icon="fa-solid fa-phone"
      onClose={() => setOpenForm(null)}
      saveLabel="Save TMAS Record"
      saveIcon="fa-solid fa-save"
      saveMessage="TMAS record saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Patient Name
          </label>
          <input type="text" placeholder="Crew member name" />
        </div>
        <div className="form-group">
          <label>
            TMAS Center
          </label>
          <select>
            <option>
              CIRM — Rome
            </option>
            <option>
              CCMM — Toulouse
            </option>
            <option>
              JP TMAS — Tokyo
            </option>
            <option>
              Other
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Contact Method
          </label>
          <select>
            <option>
              Inmarsat-C
            </option>
            <option>
              Satellite Phone
            </option>
            <option>
              Email
            </option>
            <option>
              VHF — Coast Station Relay
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Date / Time of Call
          </label>
          <input type="datetime-local" />
        </div>
        <div className="form-group">
          <label>
            Summary of Advice
          </label>
          <textarea placeholder="Medical advice received from TMAS..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Action Taken
          </label>
          <textarea placeholder="Actions taken based on TMAS advice..."></textarea>
        </div>
      </div>
    </SoFormModal>
    </>
  );
};

export default MedLogScreen;
