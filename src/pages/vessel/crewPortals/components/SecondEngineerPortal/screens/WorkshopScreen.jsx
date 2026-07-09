import React from 'react';

const WorkshopScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-wrench" style={{ color: 'var(--tl)' }}></i>
                    Workshop Management
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    Workshop Status
                  </button>
                  <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Tools Inventory
                  </button>
                  <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Machining Log
                  </button>
                  <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Calibration
                  </button>
                </div>
                <div className={`tp${(activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} id="wk-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Lathe
                      </h4>
                      <div className="value">
                        Available
                      </div>
                      <div className="sub">
                        Last calibrated: 1 Jun
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Drill Press
                      </h4>
                      <div className="value">
                        In Use
                      </div>
                      <div className="sub">
                        By 3/E - pump shaft
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Welding Set
                      </h4>
                      <div className="value">
                        Available
                      </div>
                      <div className="sub">
                        Arc + Gas
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Hydraulic Press
                      </h4>
                      <div className="value">
                        Available
                      </div>
                      <div className="sub">
                        50 ton capacity
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Status
                        </th>
                        <th>
                          Last Maintenance
                        </th>
                        <th>
                          Next Due
                        </th>
                        <th>
                          Condition
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Centre Lathe
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          1 Sep
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Drill Press
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Use
                          </span>
                        </td>
                        <td>
                          15 May
                        </td>
                        <td>
                          15 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pedestal Grinder
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          20 May
                        </td>
                        <td>
                          20 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pipe Threading Machine
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          10 May
                        </td>
                        <td>
                          10 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Arc Welding Machine
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          25 May
                        </td>
                        <td>
                          25 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Oxy-Acetylene Set
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          25 May
                        </td>
                        <td>
                          25 Aug
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Hydraulic Press (50T)
                        </td>
                        <td>
                          <span className="status status-good">
                            Available
                          </span>
                        </td>
                        <td>
                          5 May
                        </td>
                        <td>
                          5 Nov
                        </td>
                        <td>
                          Good
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} id="wk-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Category
                        </th>
                        <th>
                          Items
                        </th>
                        <th>
                          Condition
                        </th>
                        <th>
                          Last Checked
                        </th>
                        <th>
                          Missing/Damaged
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Hand Tools (General)
                        </td>
                        <td>
                          Complete set
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Hydraulic Tools
                        </td>
                        <td>
                          8 items
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Measuring Instruments
                        </td>
                        <td>
                          15 items
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Lifting Equipment
                        </td>
                        <td>
                          6 items (chain blocks, slings)
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          28 May
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Cutting Tools (Lathe)
                        </td>
                        <td>
                          12 sets
                        </td>
                        <td>
                          Good
                        </td>
                        <td>
                          1 Jun
                        </td>
                        <td>
                          2 worn — ordered
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Welding Consumables
                        </td>
                        <td>
                          Electrodes: 45 kg, Wire: 20 kg
                        </td>
                        <td>
                          Stock OK
                        </td>
                        <td>
                          5 Jun
                        </td>
                        <td>
                          0
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} id="wk-2">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <strong>
                      Workshop Job Log
                    </strong>
                    <button className="btn btn-primary" data-form-target="wk-job-form">
                      <i className="fa-solid fa-plus"></i>
                      Log Job
                    </button>
                  </div>
                  <div className="se-form-panel se-form-panel--hidden" id="wk-job-form">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Machine Used
                        </label>
                        <select>
                          <option>
                            Lathe
                          </option>
                          <option>
                            Drill Press
                          </option>
                          <option>
                            Grinder
                          </option>
                          <option>
                            Pipe Threading
                          </option>
                          <option>
                            Welding
                          </option>
                          <option>
                            Hydraulic Press
                          </option>
                        </select>
                      </div>
                      <div className="form-group full">
                        <label>
                          Job Description
                        </label>
                        <textarea placeholder="What was machined/fabricated..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Related WO #
                        </label>
                        <input type="text" placeholder="WO-XXXX" />
                      </div>
                      <div className="form-group">
                        <label>
                          Done By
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
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        Save
                      </button>
                      <button className="btn btn-outline" data-form-target="wk-job-form">
                        Cancel
                      </button>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Job
                        </th>
                        <th>
                          Machine
                        </th>
                        <th>
                          WO #
                        </th>
                        <th>
                          By
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          Turned bush for ME FO pump
                        </td>
                        <td>
                          Lathe
                        </td>
                        <td>
                          WO-2401
                        </td>
                        <td>
                          2/E
                        </td>
                      </tr>
                      <tr>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          Drilled & tapped flange bolt holes
                        </td>
                        <td>
                          Drill Press
                        </td>
                        <td>
                          WO-2395
                        </td>
                        <td>
                          3/E
                        </td>
                      </tr>
                      <tr>
                        <td>
                          5 Jun
                        </td>
                        <td>
                          Welded bilge pipe section
                        </td>
                        <td>
                          Arc Welding
                        </td>
                        <td>
                          WO-2390
                        </td>
                        <td>
                          4/E
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} id="wk-3">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Instrument
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Cert. #
                        </th>
                        <th>
                          Last Calibrated
                        </th>
                        <th>
                          Next Due
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Micrometer (0-25mm)
                        </td>
                        <td>
                          Measuring
                        </td>
                        <td>
                          CAL-001
                        </td>
                        <td>
                          1 Mar 2026
                        </td>
                        <td>
                          1 Mar 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Micrometer (25-50mm)
                        </td>
                        <td>
                          Measuring
                        </td>
                        <td>
                          CAL-002
                        </td>
                        <td>
                          1 Mar 2026
                        </td>
                        <td>
                          1 Mar 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pressure Gauge Tester
                        </td>
                        <td>
                          Testing
                        </td>
                        <td>
                          CAL-005
                        </td>
                        <td>
                          15 Jan 2026
                        </td>
                        <td>
                          15 Jan 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Torque Wrench (50-350 Nm)
                        </td>
                        <td>
                          Tightening
                        </td>
                        <td>
                          CAL-008
                        </td>
                        <td>
                          1 Apr 2026
                        </td>
                        <td>
                          1 Apr 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Multimeter (Fluke 87V)
                        </td>
                        <td>
                          Electrical
                        </td>
                        <td>
                          CAL-010
                        </td>
                        <td>
                          10 Feb 2026
                        </td>
                        <td>
                          10 Feb 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Infrared Thermometer
                        </td>
                        <td>
                          Temperature
                        </td>
                        <td>
                          CAL-012
                        </td>
                        <td>
                          1 May 2026
                        </td>
                        <td>
                          1 May 2027
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
    </>
  );
};

export default WorkshopScreen;
