import React from 'react';

const OfficialLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-book" style={{ color: 'var(--brand)' }}></i>
                  Official Log Book
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Log Entries
                </button>
                <button type="button" className={`tb${(activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  New Entry
                </button>
              </div>
              <div className={`tp${(activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} id="ol-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Entry #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Entry
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        OL-428
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Routine
                      </td>
                      <td>
                        M/E running 85 RPM. All machinery normal. A/E #2 under maintenance.
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-427
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        Completed M/E Cyl #2 piston overhaul. Running hours: 12,800. All measurements within limits.
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-426
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        Emergency steering gear drill conducted. Both pumps tested. Hard over time: 28 sec. Satisfactory.
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-425
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Bunkering
                      </td>
                      <td>
                        Received 450 MT VLSFO + 80 MT MDO at Fujairah. BDN numbers: 015 & 014. Samples retained.
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} id="ol-1">
                <h4 style={{ marginBottom: '12px' }}>
                  New Official Log Entry
                </h4>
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
                        Routine
                      </option>
                      <option>
                        Maintenance
                      </option>
                      <option>
                        Bunkering
                      </option>
                      <option>
                        Safety
                      </option>
                      <option>
                        Emergency
                      </option>
                      <option>
                        Equipment Failure
                      </option>
                      <option>
                        Environmental
                      </option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>
                      Log Entry
                    </label>
                    <textarea placeholder="Official log book entry..." rows="4"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Entered By
                    </label>
                    <input className="se-readonly se-recorded-by" type="text" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Countersigned By
                    </label>
                    <select>
                      <option>
                        C/E
                      </option>
                      <option>
                        Master
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    Submit Entry
                  </button>
                  <button className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default OfficialLogScreen;
