import React from 'react';

const PtwScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-lock" style={{ color: 'var(--rd)' }}></i>
                  PTW / LOTO
                </h3>
                <div className="ca">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Request PTW
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Active Permits
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Request PTW
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  LOTO Register
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Closed Permits
                </button>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  PTW is
                  <strong>
                    requested
                  </strong>
                  by 2/E →
                  <strong>
                    approved & issued
                  </strong>
                  by C/E (engine room) or Master (deck/enclosed spaces). 2/E prepares safety checklist and supervises work.
                </div>
                <div className="kpi-grid">
                  <div className="kpi-card red">
                    <h4>
                      Active PTW
                    </h4>
                    <div className="value">
                      2
                    </div>
                    <div className="sub">
                      Currently open
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      My Pending Requests
                    </h4>
                    <div className="value">
                      0
                    </div>
                    <div className="sub">
                      Awaiting approval
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Closed Today
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Electrical isolation
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Work Description
                      </th>
                      <th>
                        Requested By
                      </th>
                      <th>
                        Approved By
                      </th>
                      <th>
                        Valid Until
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
                        PTW-247
                      </td>
                      <td>
                        <span className="status status-danger">
                          Hot Work
                        </span>
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        Welding — FO pump bracket
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        11 Jun 17:00
                      </td>
                      <td>
                        Active
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          Request Close
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-248
                      </td>
                      <td>
                        <span className="status status-warning">
                          Working Aloft
                        </span>
                      </td>
                      <td>
                        Funnel
                      </td>
                      <td>
                        Exhaust gas boiler inspection
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        11 Jun 14:00
                      </td>
                      <td>
                        Active
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          Request Close
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  PTW is approved & issued by the
                  <strong>
                    Master
                  </strong>
                  (deck areas) or
                  <strong>
                    Chief Engineer
                  </strong>
                  (engine room). 2/E submits the request with completed safety checklist.
                </div>
                <h4 style={{ marginBottom: '12px' }}>
                  Request Permit to Work
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      PTW Type
                    </label>
                    <select>
                      <option>
                        Hot Work
                      </option>
                      <option>
                        Enclosed Space Entry
                      </option>
                      <option>
                        Working Aloft / Overside
                      </option>
                      <option>
                        Electrical Isolation
                      </option>
                      <option>
                        Cold Work
                      </option>
                      <option>
                        Pressure Testing
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="Exact location of work" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Work Description
                    </label>
                    <textarea placeholder="Detailed description of work to be carried out..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Start Date/Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      End Date/Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Person in Charge
                    </label>
                    <select>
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
                        Motorman
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Workers
                    </label>
                    <input type="text" placeholder="Names of workers" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Safety Checklist
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Area inspected and safe
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Gas testing completed (if enclosed space)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Fire extinguisher placed nearby (if hot work)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Fire watch assigned (if hot work)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    LOTO applied where required
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    PPE issued and confirmed
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Communication devices provided
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Rescue plan briefed
                  </span>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit PTW Request to C/E
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                <h4 style={{ marginBottom: '12px' }}>
                  Lockout/Tagout Register
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        LOTO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Energy Source
                      </th>
                      <th>
                        Locked By
                      </th>
                      <th>
                        Date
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
                        LOTO-089
                      </td>
                      <td>
                        A/E #2 (Maintenance)
                      </td>
                      <td>
                        Electrical + FO + LO
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <span className="status status-danger">
                          Locked
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Release
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO-088
                      </td>
                      <td>
                        Bilge Pump #2
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-danger">
                          Locked
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Release
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 7 Days
                      </option>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Type
                    </label>
                    <select>
                      <option>
                        All
                      </option>
                      <option>
                        Hot Work
                      </option>
                      <option>
                        Enclosed Space
                      </option>
                      <option>
                        Electrical
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Issued
                      </th>
                      <th>
                        Closed
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PTW-246
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        MSB
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-245
                      </td>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        3/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-244
                      </td>
                      <td>
                        Enclosed Space
                      </td>
                      <td>
                        Ballast Tank #3
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default PtwScreen;
