import React from 'react';

const MonthlyReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-chart-bar" style={{ color: 'var(--bl)' }}></i>
                    Monthly Report
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mr', 0)}>
                    Report Summary
                  </button>
                  <button type="button" className={`tb${(activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mr', 1)}>
                    Generate Report
                  </button>
                </div>
                <div className={`tp${(activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} id="mr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Monthly Report — May 2026
                  </h4>
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        LTI
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        0
                      </div>
                      <div className="sub">
                        342 LTI-free days
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Drills
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        4
                      </div>
                      <div className="sub">
                        All completed on time
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Near Misses
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        2
                      </div>
                      <div className="sub">
                        All investigated
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Deck Maint.
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        92%
                      </div>
                      <div className="sub">
                        PMS completion rate
                      </div>
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Cargo Operations
                      </td>
                      <td>
                        2 voyages completed. No cargo claims. Holds cleaned and inspected.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety & Drills
                      </td>
                      <td>
                        Fire drill (×2), MOB drill, pollution drill. All satisfactory.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Maintenance
                      </td>
                      <td>
                        PMS 92% complete. Mooring winch brake band under repair.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deficiencies
                      </td>
                      <td>
                        2 PSC items in progress. 1 SIRE observation being addressed.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew Matters
                      </td>
                      <td>
                        1 crew change (OS). No medical cases requiring shore attention.
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} id="mr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Generate Monthly Report
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Report Month
                      </label>
                      <select>
                        <option>
                          June 2026
                        </option>
                        <option>
                          May 2026
                        </option>
                        <option>
                          April 2026
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Format
                      </label>
                      <select>
                        <option>
                          PDF Report
                        </option>
                        <option>
                          Excel Summary
                        </option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-file-export"></i>
                      Generate Report
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-paper-plane"></i>
                      Send to Office
                    </button>
                  </div>
                </div>
              </div>
    </>
  );
};

export default MonthlyReportScreen;
