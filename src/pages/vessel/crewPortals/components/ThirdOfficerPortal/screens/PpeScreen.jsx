import React from 'react';

const PpeScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      PPE Management
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['pp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pp', 0)}>
                      Inventory
                    </button>
                    <button type="button" className={`tb${(activeTabs['pp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pp', 1)}>
                      Issue PPE
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['pp'] ?? 0) === 0 ? ' active' : ''}`} id="pp-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            PPE Item
                          </th>
                          <th>
                            Store Location
                          </th>
                          <th>
                            In Stock
                          </th>
                          <th>
                            Min Level
                          </th>
                          <th>
                            Issued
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
                            Safety Helmets
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            35
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            28
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Goggles
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            20
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Gloves (Leather)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            40 pairs
                          </td>
                          <td>
                            20
                          </td>
                          <td>
                            25
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Boots
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            12 pairs
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            28
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ear Protection (Muffs)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dust Masks (Disposable)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Chemical Splash Goggles
                          </td>
                          <td>
                            E/R Store
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Harness (Full Body)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Welding Helmets
                          </td>
                          <td>
                            Workshop
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['pp'] ?? 0) === 1 ? ' active' : ''}`} id="pp-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          PPE Item
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Safety Helmet
                          </option>
                          <option>
                            Safety Goggles
                          </option>
                          <option>
                            Safety Gloves (Leather)
                          </option>
                          <option>
                            Safety Boots
                          </option>
                          <option>
                            Ear Protection (Muffs)
                          </option>
                          <option>
                            Dust Masks
                          </option>
                          <option>
                            Chemical Splash Goggles
                          </option>
                          <option>
                            Safety Harness
                          </option>
                          <option>
                            Welding Helmet
                          </option>
                          <option>
                            Coveralls
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Issued To
                        </label>
                        <select>
                          <option>
                            Select crew member...
                          </option>
                          <option>
                            AB Kim, Seung-ho
                          </option>
                          <option>
                            AB Lee, Dong-wook
                          </option>
                          <option>
                            OS Ramos, Juan
                          </option>
                          <option>
                            OS Santos, Pedro
                          </option>
                          <option>
                            Bosun Tanaka, Hiroshi
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity
                        </label>
                        <input type="number" value="1" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Issued
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reason
                        </label>
                        <select>
                          <option>
                            New Issue
                          </option>
                          <option>
                            Replacement (Damaged)
                          </option>
                          <option>
                            Replacement (Worn Out)
                          </option>
                          <option>
                            Task-Specific
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Size
                        </label>
                        <select>
                          <option>
                            S
                          </option>
                          <option>
                            M
                          </option>
                          <option selected>
                            L
                          </option>
                          <option>
                            XL
                          </option>
                          <option>
                            XXL
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Issue PPE
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default PpeScreen;
