import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const MedEquipScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-stethoscope" style={{ color: 'var(--rd)' }}></i>
                      Medical Equipment
                    </h3>
                    <SoTabActions
                      tab={activeTabs['me'] ?? 0}
                      actions={{
                        1: { label: 'Record Calibration', icon: 'fa-solid fa-save', onClick: () => setOpenForm('calibration') },
                        2: { label: 'Record Maintenance', icon: 'fa-solid fa-save', onClick: () => setOpenForm('maintenance') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('me', 0)}>
                      Equipment List
                    </button>
                    <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('me', 1)}>
                      Calibration Log
                    </button>
                    <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('me', 2)}>
                      Maintenance
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} id="me-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Last Tested
                          </th>
                          <th>
                            Next Due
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
                            AED (Defibrillator)
                          </td>
                          <td>
                            Bridge deck hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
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
                            Pulse Oximeter
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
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
                            Blood Pressure Monitor
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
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
                            Thermometer (digital)
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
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
                            Oxygen Cylinder #1
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Full (200 bar)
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
                            Oxygen Cylinder #2
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Full (195 bar)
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
                            Stretcher (Neil Robertson)
                          </td>
                          <td>
                            Bosun store
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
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
                            Stretcher (folding)
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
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
                            Resuscitation Kit
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                  <div className={`tp${(activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} id="me-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Calibration Date
                          </th>
                          <th>
                            Next Due
                          </th>
                          <th>
                            By
                          </th>
                          <th>
                            Result
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Blood Pressure Monitor
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Sep
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Thermometer
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Sep
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} id="me-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to record equipment maintenance.
                    </div>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'calibration'}
      title="Record Calibration"
      icon="fa-solid fa-stethoscope"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Calibration"
      saveIcon="fa-solid fa-save"
      saveMessage="Calibration saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Equipment
          </label>
          <select>
            <option>
              Blood Pressure Monitor
            </option>
            <option>
              Thermometer
            </option>
            <option>
              Pulse Oximeter
            </option>
            <option>
              Oxygen Regulator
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
            Result
          </label>
          <select>
            <option>
              Pass — within limits
            </option>
            <option>
              Adjusted — now within limits
            </option>
            <option>
              Fail — needs replacement
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Calibrated By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
    </SoFormModal>
    <SoFormModal
      open={openForm === 'maintenance'}
      title="Record Equipment Maintenance"
      icon="fa-solid fa-stethoscope"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Maintenance"
      saveIcon="fa-solid fa-save"
      saveMessage="Maintenance record saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Equipment
          </label>
          <select>
            <option>
              AED
            </option>
            <option>
              Oxygen Cylinder #1
            </option>
            <option>
              Oxygen Cylinder #2
            </option>
            <option>
              Stretcher (Neil Robertson)
            </option>
            <option>
              Resuscitation Kit
            </option>
            <option>
              Other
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
            Work Done
          </label>
          <textarea placeholder="Describe maintenance performed..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Parts Replaced
          </label>
          <input type="text" placeholder="e.g., AED pads, battery" />
        </div>
        <div className="form-group">
          <label>
            Next Due
          </label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>
            Maintained By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
    </SoFormModal>
    </>
  );
};

export default MedEquipScreen;
