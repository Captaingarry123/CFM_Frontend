import React, { useState } from 'react';
import SoFormModal from '../components/SoFormModal';
import SoTabActions from '../components/SoTabActions';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [openForm, setOpenForm] = useState(null);

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--rd)' }}></i>
                      Deficiency Log
                    </h3>
                    <SoTabActions
                      tab={activeTabs['df'] ?? 0}
                      actions={{
                        1: { label: 'Log New Deficiency', icon: 'fa-solid fa-save', onClick: () => setOpenForm('deficiency') },
                      }}
                    />
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('df', 0)}>
                      Open Deficiencies
                    </button>
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('df', 1)}>
                      Log New Deficiency
                    </button>
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('df', 2)}>
                      Closed Deficiencies
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Department
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Priority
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
                            DF-024
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Navigation
                          </td>
                          <td>
                            EPIRB battery due for renewal
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Open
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
                            DF-023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Navigation
                          </td>
                          <td>
                            Searchlight — intermittent flicker
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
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
                            DF-022
                          </td>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Lifebuoy light #7 — weak battery
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Open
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
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      Use the button in the top right to log a new deficiency.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Resolution
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DF-021
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Navigation light — P/S masthead flicker
                          </td>
                          <td>
                            8 Jun
                          </td>
                          <td>
                            Bulb replaced, tested OK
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
                            DF-020
                          </td>
                          <td>
                            28 May
                          </td>
                          <td>
                            Fire hose C-deck — coupling leaking
                          </td>
                          <td>
                            30 May
                          </td>
                          <td>
                            Coupling replaced from stores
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
                            DF-019
                          </td>
                          <td>
                            20 May
                          </td>
                          <td>
                            Lifebuoy light #3 — expired battery
                          </td>
                          <td>
                            22 May
                          </td>
                          <td>
                            Battery renewed from stores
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
                </div>
    <SoFormModal
      open={openForm === 'deficiency'}
      title="Log New Deficiency"
      icon="fa-solid fa-clipboard-list"
      onClose={() => setOpenForm(null)}
      saveLabel="Log Deficiency"
      saveIcon="fa-solid fa-save"
      saveMessage="Deficiency logged"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>
            Date Found
          </label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>
            Department
          </label>
          <select>
            <option>
              Navigation
            </option>
            <option>
              Safety
            </option>
            <option>
              Medical
            </option>
            <option>
              Deck
            </option>
            <option>
              Hull
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Equipment / Location
          </label>
          <input type="text" placeholder="e.g., EPIRB, Bridge wing P/S" />
        </div>
        <div className="form-group">
          <label>
            Description
          </label>
          <textarea placeholder="Describe the deficiency in detail..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Priority
          </label>
          <select>
            <option>
              High — Safety critical
            </option>
            <option>
              Medium — Affects operations
            </option>
            <option>
              Low — Cosmetic / minor
            </option>
          </select>
        </div>
        <div className="form-group">
          <label>
            Immediate Action
          </label>
          <textarea placeholder="What was done immediately..."></textarea>
        </div>
        <div className="form-group">
          <label>
            Parts / Stores Required
          </label>
          <input type="text" placeholder="e.g., EPIRB battery McMurdo E8" />
        </div>
        <div className="form-group">
          <label>
            Reported By
          </label>
          <input type="text" defaultValue="2/O" />
        </div>
      </div>
      <div className="form-group"><label>Evidence</label></div>
      <div className="form-grid">
        <div className="form-group">
          <label>Photo Evidence</label>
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
        <select defaultValue="C/O — Chief Officer">
          <option>C/O — Chief Officer</option>
          <option>Master — Capt. Anderson</option>
        </select>
      </div>
    </SoFormModal>
    </>
  );
};

export default DeficiencyScreen;
