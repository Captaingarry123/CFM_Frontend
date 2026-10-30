import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const FfaScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-fire-extinguisher" style={{ color: 'var(--rd)' }}></i>
                      Fire Fighting Appliances (FFA)
                    </h3>
                    <SoTabActions
                      tab={activeTabs['ff'] ?? 0}
                      actions={{
                        1: { label: 'Save Check', icon: 'fa-solid fa-save', onClick: () => setOpenForm('extinguisher') },
                        3: { label: 'Save Inspection', icon: 'fa-solid fa-save', onClick: () => setOpenForm('inspection') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ff'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ff', 0)}>
                      Equipment Inventory
                    </button>
                    <button type="button" className={`tb${(activeTabs['ff'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ff', 1)}>
                      Fire Extinguishers
                    </button>
                    <button type="button" className={`tb${(activeTabs['ff'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ff', 2)}>
                      Fixed Systems
                    </button>
                    <button type="button" className={`tb${(activeTabs['ff'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ff', 3)}>
                      Inspection Log
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ff'] ?? 0) === 0 ? ' active' : ''}`} id="ff-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            System / Equipment
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Last Inspected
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
                            CO2 Fixed System
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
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
                            Fire Main / Hydrants
                          </td>
                          <td>
                            All decks
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            14 Jun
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
                            Fire Hoses
                          </td>
                          <td>
                            All decks
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            14 Jun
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
                            Portable Extinguishers (CO2)
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            18
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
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
                            Portable Extinguishers (Foam)
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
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
                            Portable Extinguishers (DCP)
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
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
                            Fire Blankets
                          </td>
                          <td>
                            Galley, E/R
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              In Place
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
                            Fireman's Outfit
                          </td>
                          <td>
                            Fire station
                          </td>
                          <td>
                            4 sets
                          </td>
                          <td>
                            14 Jun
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
                        <tr>
                          <td>
                            EEBD
                          </td>
                          <td>
                            Cabins, E/R
                          </td>
                          <td>
                            16
                          </td>
                          <td>
                            14 Jun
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
                            Fire Detectors
                          </td>
                          <td>
                            All spaces
                          </td>
                          <td>
                            All spaces
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Functional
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
                  <div className={`tp${(activeTabs['ff'] ?? 0) === 1 ? ' active' : ''}`} id="ff-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to record a fire extinguisher monthly check.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ff'] ?? 0) === 2 ? ' active' : ''}`} id="ff-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            System
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Coverage
                          </th>
                          <th>
                            Last Service
                          </th>
                          <th>
                            Next Service
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            CO2 Fixed (E/R)
                          </td>
                          <td>
                            Total flooding
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Foam System
                          </td>
                          <td>
                            Deck foam
                          </td>
                          <td>
                            Cargo deck
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Sprinkler System
                          </td>
                          <td>
                            Wet pipe
                          </td>
                          <td>
                            Accommodation
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Emergency Fire Pump
                          </td>
                          <td>
                            Diesel driven
                          </td>
                          <td>
                            Ship-wide
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Tested
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ff'] ?? 0) === 3 ? ' active' : ''}`} id="ff-3">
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
                            Inspection
                          </th>
                          <th>
                            Result
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Fire hydrants (all)
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            All operational, caps free
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Fireman's outfit
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            Complete, BA cylinders full
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            EEBD (all)
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            Seals intact, in date
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Emergency fire pump
                          </td>
                          <td>
                            Weekly test
                          </td>
                          <td>
                            Started, run 5 min, pressure OK
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    <SoFormModal
      open={openForm === 'extinguisher'}
      title="Fire Extinguisher Monthly Check"
      icon="fa-solid fa-fire-extinguisher"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Check"
      saveIcon="fa-solid fa-save"
      saveMessage="Extinguisher check saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Location
          </label>
          <input type="text" placeholder="e.g., Bridge, A-Deck Corridor" />
        </div>
        <div className="form-group">
          <label>
            Type
          </label>
          <select>
            <option>
              CO2
            </option>
            <option>
              Foam
            </option>
            <option>
              DCP (Dry Chemical Powder)
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Extinguisher ID
          </label>
          <input type="text" placeholder="e.g., CO2-B-01" />
        </div>
        <div className="form-group">
          <label>
            Weight / Pressure
          </label>
          <input type="text" placeholder="e.g., 6.2 kg / Green zone" />
        </div>
        <div className="form-group">
          <label>
            Condition
          </label>
          <select>
            <option>
              Good — no defects
            </option>
            <option>
              Fair — minor cosmetic
            </option>
            <option>
              Needs attention — pin/seal issue
            </option>
            <option>
              Condemned — requires replacement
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
            Checked By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
    </SoFormModal>
    <SoFormModal
      open={openForm === 'inspection'}
      title="Record FFA Inspection"
      icon="fa-solid fa-fire-extinguisher"
      onClose={() => setOpenForm(null)}
      saveLabel="Save Inspection"
      saveIcon="fa-solid fa-save"
      saveMessage="FFA inspection saved"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Equipment
          </label>
          <input type="text" placeholder="e.g., Fire hydrants — C deck" />
        </div>
        <div className="form-group">
          <label>
            Inspection Type
          </label>
          <select>
            <option>
              Weekly
            </option>
            <option>
              Monthly
            </option>
            <option>
              Quarterly
            </option>
            <option>
              Annual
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
              Satisfactory
            </option>
            <option>
              Minor defect noted
            </option>
            <option>
              Major defect — action required
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Details
          </label>
          <textarea placeholder="Inspection findings..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Inspector
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
    </SoFormModal>
    </>
  );
};

export default FfaScreen;
