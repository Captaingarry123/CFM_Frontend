import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const MarpolScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                      MARPOL Compliance
                    </h3>
                    <SoTabActions
                      tab={activeTabs['mp'] ?? 0}
                      actions={{
                        1: { label: 'Record Garbage Disposal', icon: 'fa-solid fa-save', onClick: () => setOpenForm('garbage') },
                        2: { label: 'Record Oil / Bilge Operation', icon: 'fa-solid fa-save', onClick: () => setOpenForm('oil') },
                        3: { label: 'Record Ballast Operation', icon: 'fa-solid fa-save', onClick: () => setOpenForm('ballast') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mp', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mp', 1)}>
                      Garbage Record
                    </button>
                    <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mp', 2)}>
                      Oil Record
                    </button>
                    <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mp', 3)}>
                      Sewage & Ballast
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Annex I (Oil)
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          ORB Part I up to date
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Annex IV (Sewage)
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          STP operational
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Annex V (Garbage)
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          GRB up to date
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          BWM Convention
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          BWTS operational
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            MARPOL Annex
                          </th>
                          <th>
                            Record Book
                          </th>
                          <th>
                            Last Entry
                          </th>
                          <th>
                            Port State Due
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Annex I — Oil Pollution
                          </td>
                          <td>
                            Oil Record Book Part I
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex IV — Sewage
                          </td>
                          <td>
                            Sewage Treatment Log
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex V — Garbage
                          </td>
                          <td>
                            Garbage Record Book
                          </td>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex VI — Air Pollution
                          </td>
                          <td>
                            Engine emission records
                          </td>
                          <td>
                            C/E responsibility
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BWM Convention
                          </td>
                          <td>
                            Ballast Water Record Book
                          </td>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Available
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
                  <div className={`tp${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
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
                            Quantity
                          </th>
                          <th>
                            Disposal Method
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            A — Plastics
                          </td>
                          <td>
                            Plastic packaging waste
                          </td>
                          <td>
                            0.3 m³
                          </td>
                          <td>
                            Retained for port reception
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            B — Food waste
                          </td>
                          <td>
                            Galley food waste (ground)
                          </td>
                          <td>
                            0.1 m³
                          </td>
                          <td>
                            Discharged to sea (>12nm)
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            C — Domestic waste
                          </td>
                          <td>
                            General domestic waste
                          </td>
                          <td>
                            0.2 m³
                          </td>
                          <td>
                            Retained for port reception
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            F — Operational waste
                          </td>
                          <td>
                            Used rags, cleaning materials
                          </td>
                          <td>
                            0.1 m³
                          </td>
                          <td>
                            Retained for port reception
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to record an oil / bilge operation.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Ballast Water Operations
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Tank
                          </th>
                          <th>
                            Operation
                          </th>
                          <th>
                            Latitude
                          </th>
                          <th>
                            Longitude
                          </th>
                          <th>
                            Volume (m³)
                          </th>
                          <th>
                            Method
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Fore Peak
                          </td>
                          <td>
                            De-ballast
                          </td>
                          <td>
                            31°00'N
                          </td>
                          <td>
                            123°30'E
                          </td>
                          <td>
                            450
                          </td>
                          <td>
                            BWTS treated
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            No.2 DB(P)
                          </td>
                          <td>
                            Ballast
                          </td>
                          <td>
                            30°45'N
                          </td>
                          <td>
                            123°00'E
                          </td>
                          <td>
                            680
                          </td>
                          <td>
                            BWTS treatment
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'garbage'}
      title="Record Garbage Disposal"
      icon="fa-solid fa-leaf"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Garbage Record"
      saveIcon="fa-solid fa-save"
      saveMessage="Garbage record saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Date
          </label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>
            Category
          </label>
          <select>
            <option>
              A — Plastics
            </option>
            <option>
              B — Food waste
            </option>
            <option>
              C — Domestic waste
            </option>
            <option>
              D — Cooking oil
            </option>
            <option>
              E — Incinerator ashes
            </option>
            <option>
              F — Operational waste
            </option>
            <option>
              I — E-waste
            </option>
            <option>
              J — Cargo residues (non-HME)
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Estimated Quantity (m³)
          </label>
          <input type="number" step="0.01" placeholder="e.g., 0.3" />
        </div>
        <div className="form-group">
          <label>
            Disposal Method
          </label>
          <select>
            <option>
              Discharged to sea
            </option>
            <option>
              Discharged to port reception facility
            </option>
            <option>
              Incinerated
            </option>
            <option>
              Retained onboard
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Position (if at sea)
          </label>
          <input type="text" placeholder="e.g., 33°15'N 127°42'E" />
        </div>
        <div className="form-group">
          <label>
            Distance from Land (nm)
          </label>
          <input type="number" placeholder="e.g., 45" />
        </div>
        <div className="form-group">
          <label>
            Remarks
          </label>
          <textarea placeholder="Additional details..."></textarea>
        </div>
      </div>
    </SoFormModal>
    <SoFormModal
      open={openForm === 'oil'}
      title="Record Oil / Bilge Operation"
      icon="fa-solid fa-leaf"
      onClose={() => setOpenForm(null)}
      saveLabel="Save ORB Entry"
      saveIcon="fa-solid fa-save"
      saveMessage="ORB entry saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Date
          </label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>
            Operation Type
          </label>
          <select>
            <option>
              Internal transfer of fuel oil
            </option>
            <option>
              Bunkering
            </option>
            <option>
              Discharge of bilge water through OWS
            </option>
            <option>
              Accidental discharge
            </option>
            <option>
              Disposal of oil residue
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Tank / Space
          </label>
          <input type="text" placeholder="e.g., Bilge well E/R" />
        </div>
        <div className="form-group">
          <label>
            Quantity (m³)
          </label>
          <input type="number" step="0.01" placeholder="e.g., 2.5" />
        </div>
        <div className="form-group">
          <label>
            OWS ppm Reading
          </label>
          <input type="number" placeholder="e.g., 8" />
        </div>
        <div className="form-group">
          <label>
            Remarks
          </label>
          <textarea placeholder="Details of operation..."></textarea>
        </div>
      </div>
    </SoFormModal>
    <SoFormModal
      open={openForm === 'ballast'}
      title="Record Ballast Operation"
      icon="fa-solid fa-leaf"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Ballast Record"
      saveIcon="fa-solid fa-save"
      saveMessage="Ballast record saved"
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
            Tank
          </label>
          <select>
            <option>
              Fore Peak
            </option>
            <option>
              Aft Peak
            </option>
            <option>
              No.1 DB(P)
            </option>
            <option>
              No.1 DB(S)
            </option>
            <option>
              No.2 DB(P)
            </option>
            <option>
              No.2 DB(S)
            </option>
            <option>
              No.3 DB(P)
            </option>
            <option>
              No.3 DB(S)
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Operation
          </label>
          <select>
            <option>
              Ballast
            </option>
            <option>
              De-ballast
            </option>
            <option>
              Transfer
            </option>
            <option>
              Exchange
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Volume (m³)
          </label>
          <input type="number" placeholder="e.g., 450" />
        </div>
        <div className="form-group">
          <label>
            Position
          </label>
          <input type="text" placeholder="e.g., 31°00'N 123°30'E" />
        </div>
        <div className="form-group">
          <label>
            BWTS Status
          </label>
          <select>
            <option>
              BWTS Treatment — Active
            </option>
            <option>
              Exchange Method — D-2
            </option>
            <option>
              Not treated (exempt)
            </option>
          </select>
        </div>
      </div>
    </SoFormModal>
    </>
  );
};

export default MarpolScreen;
