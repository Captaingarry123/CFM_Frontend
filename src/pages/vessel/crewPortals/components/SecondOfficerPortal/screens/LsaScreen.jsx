import React from 'react';

const LsaScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-life-ring" style={{ color: 'var(--am)' }}></i>
                      LSA Equipment
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ls'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ls', 0)}>
                      Equipment Overview
                    </button>
                    <button type="button" className={`tb${(activeTabs['ls'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ls', 1)}>
                      Lifeboat Checks
                    </button>
                    <button type="button" className={`tb${(activeTabs['ls'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ls', 2)}>
                      Life Raft Checks
                    </button>
                    <button type="button" className={`tb${(activeTabs['ls'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ls', 3)}>
                      Inspection Log
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ls'] ?? 0) === 0 ? ' active' : ''}`} id="ls-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Capacity
                          </th>
                          <th>
                            Service Due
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
                            Lifeboat #1 (Port)
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Boat deck P/S
                          </td>
                          <td>
                            30 persons
                          </td>
                          <td>
                            Sep 2024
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
                            Lifeboat #2 (Stbd)
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Boat deck P/S
                          </td>
                          <td>
                            30 persons
                          </td>
                          <td>
                            Sep 2024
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
                            Rescue Boat
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Boat deck Stbd
                          </td>
                          <td>
                            6 persons
                          </td>
                          <td>
                            Sep 2024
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
                            Inflatable Life Raft
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            Boat deck
                          </td>
                          <td>
                            25 persons each
                          </td>
                          <td>
                            Mar 2025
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
                            Lifebuoys
                          </td>
                          <td>
                            14
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              All in place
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
                            Lifejackets
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            Cabins + stores
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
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
                            Immersion Suits
                          </td>
                          <td>
                            25
                          </td>
                          <td>
                            Cabins
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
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
                            Line Throwing Apparatus
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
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
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ls'] ?? 0) === 1 ? ' active' : ''}`} id="ls-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Lifeboat Weekly Checks
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Visual inspection — hull, davit, falls
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Engine start and run (minimum 3 min)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Fuel level check
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Battery condition and charge
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Provisions and water check
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Flares, signals — expiry and condition
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Painter and release gear
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Navigation lights tested
                      </span>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Lifeboat
                        </label>
                        <select>
                          <option>
                            Lifeboat #1 (Port)
                          </option>
                          <option>
                            Lifeboat #2 (Stbd)
                          </option>
                          <option>
                            Rescue Boat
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
                          Engine Run Time (min)
                        </label>
                        <input type="number" placeholder="e.g., 5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Defects Found
                        </label>
                        <textarea placeholder="Any defects noted..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Checked By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Lifeboat Check
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ls'] ?? 0) === 2 ? ' active' : ''}`} id="ls-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Life Raft Inspection
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Cradle and securing straps — condition
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Hydrostatic release unit — condition and expiry
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Painter attached and secured
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Service sticker — date valid
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Container — no damage, drain holes clear
                      </span>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Raft Number
                        </label>
                        <select>
                          <option>
                            Raft #1 (P Fwd)
                          </option>
                          <option>
                            Raft #2 (P Aft)
                          </option>
                          <option>
                            Raft #3 (S Fwd)
                          </option>
                          <option>
                            Raft #4 (S Aft)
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
                          HRU Expiry
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Any findings..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Checked By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Raft Inspection
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ls'] ?? 0) === 3 ? ' active' : ''}`} id="ls-3">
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
                            Inspection Type
                          </th>
                          <th>
                            Findings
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
                            Lifeboat #1
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            Engine run 5 min — satisfactory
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
                            Lifeboat #2
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            Engine run 5 min — satisfactory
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
                            Rescue Boat
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            Engine run 3 min — OK
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7 Jun
                          </td>
                          <td>
                            Lifeboat #1
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            All satisfactory
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7 Jun
                          </td>
                          <td>
                            Lifeboat #2
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            All satisfactory
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    </>
  );
};

export default LsaScreen;
