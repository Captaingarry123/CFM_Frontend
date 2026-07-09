import React from 'react';

const NautPubsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-book-atlas" style={{ color: 'var(--purple)' }}></i>
                      Nautical Publications
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['np'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('np', 0)}>
                      Publication Inventory
                    </button>
                    <button type="button" className={`tb${(activeTabs['np'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('np', 1)}>
                      Correction Log
                    </button>
                    <button type="button" className={`tb${(activeTabs['np'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('np', 2)}>
                      Annual Ordering
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['np'] ?? 0) === 0 ? ' active' : ''}`} id="np-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Publication
                          </th>
                          <th>
                            Title
                          </th>
                          <th>
                            Edition
                          </th>
                          <th>
                            Last Corrected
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
                            ALRS Vol 1
                          </td>
                          <td>
                            Maritime Radio Stations — Coast Stations
                          </td>
                          <td>
                            2023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            ALRS Vol 2
                          </td>
                          <td>
                            Maritime Radio Stations — GMDSS
                          </td>
                          <td>
                            2023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            ALRS Vol 3
                          </td>
                          <td>
                            Maritime Safety Information
                          </td>
                          <td>
                            2023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            ALRS Vol 6
                          </td>
                          <td>
                            Pilot Services, VTS & Port Operations
                          </td>
                          <td>
                            2024
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            ATT Vol 1
                          </td>
                          <td>
                            Tide Tables — UK & Ireland
                          </td>
                          <td>
                            2024
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Sailing Directions NP42
                          </td>
                          <td>
                            Japan Pilot Vol 1
                          </td>
                          <td>
                            2022
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Sailing Directions NP44
                          </td>
                          <td>
                            South & East Coasts of Korea
                          </td>
                          <td>
                            2021
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Nautical Almanac
                          </td>
                          <td>
                            2024 Edition
                          </td>
                          <td>
                            2024
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            IAMSAR Vol III
                          </td>
                          <td>
                            Mobile Facilities
                          </td>
                          <td>
                            2022
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            International Code of Signals
                          </td>
                          <td>
                            2005 Edition with supplements
                          </td>
                          <td>
                            2005
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                  <div className={`tp${(activeTabs['np'] ?? 0) === 1 ? ' active' : ''}`} id="np-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Publication
                          </th>
                          <th>
                            NTM Ref
                          </th>
                          <th>
                            Correction
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            ALRS Vol 6
                          </td>
                          <td>
                            W23/2024
                          </td>
                          <td>
                            Busan VTS frequency updated
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Sailing Dir NP44
                          </td>
                          <td>
                            W23/2024
                          </td>
                          <td>
                            New anchorage limits Busan approach
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            ALRS Vol 1
                          </td>
                          <td>
                            W22/2024
                          </td>
                          <td>
                            Shanghai MRCC contact updated
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Publication Correction
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Publication
                        </label>
                        <select>
                          <option>
                            ALRS Vol 1
                          </option>
                          <option>
                            ALRS Vol 2
                          </option>
                          <option>
                            ALRS Vol 3
                          </option>
                          <option>
                            ALRS Vol 6
                          </option>
                          <option>
                            Sailing Directions NP42
                          </option>
                          <option>
                            Sailing Directions NP44
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          NTM Reference
                        </label>
                        <input type="text" placeholder="e.g., W24/2024 No. 456" />
                      </div>
                      <div className="form-group">
                        <label>
                          Correction Description
                        </label>
                        <textarea placeholder="Describe the correction applied..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Applied
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Applied By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Correction
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['np'] ?? 0) === 2 ? ' active' : ''}`} id="np-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Annual Order:
                      </strong>
                      Submit publication requirements for next year 90 days before current editions expire. Office will arrange procurement and delivery to next convenient port.
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Submit Publication Order
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Publication
                        </label>
                        <input type="text" placeholder="e.g., Nautical Almanac 2025" />
                      </div>
                      <div className="form-group">
                        <label>
                          Type
                        </label>
                        <select>
                          <option>
                            New Edition
                          </option>
                          <option>
                            Replacement (damaged)
                          </option>
                          <option>
                            Additional Copy
                          </option>
                          <option>
                            New Requirement
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Required By
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Justification
                        </label>
                        <textarea placeholder="Reason for order..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Order Request
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default NautPubsScreen;
