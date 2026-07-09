import React from 'react';

const VoyageReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-ship" style={{ color: 'var(--tl)' }}></i>
                    Voyage Report
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['vr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('vr', 0)}>
                    Current Voyage
                  </button>
                  <button type="button" className={`tb${(activeTabs['vr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('vr', 1)}>
                    Submit Report
                  </button>
                </div>
                <div className={`tp${(activeTabs['vr'] ?? 0) === 0 ? ' active' : ''}`} id="vr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Voyage Report — V-2026-014
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Voyage
                        </strong>
                      </td>
                      <td>
                        V-2026-014
                      </td>
                      <td>
                        <strong>
                          Route
                        </strong>
                      </td>
                      <td>
                        Jebel Ali → Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Cargo
                        </strong>
                      </td>
                      <td>
                        Bulk wheat — 35,200 MT
                      </td>
                      <td>
                        <strong>
                          Charterer
                        </strong>
                      </td>
                      <td>
                        Global Grain Trading
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Departed
                        </strong>
                      </td>
                      <td>
                        11 Jun 0530
                      </td>
                      <td>
                        <strong>
                          ETA
                        </strong>
                      </td>
                      <td>
                        28 Jun 1200
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    C/O Section — Deck & Cargo
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Loading Performance
                      </td>
                      <td>
                        5 holds loaded in 32 hours. Rate: 1,100 MT/hr avg.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft Survey
                      </td>
                      <td>
                        Departure: F 8.2m / A 9.1m / Trim 0.9m by stern
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Condition
                      </td>
                      <td>
                        Dry, fumigated, ventilation as per shipper instructions
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Condition
                      </td>
                      <td>
                        All lashings checked, stores secured for sea
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Weather Forecast
                      </td>
                      <td>
                        SW monsoon expected Arabian Sea — moderate conditions
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['vr'] ?? 0) === 1 ? ' active' : ''}`} id="vr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Submit Voyage Report
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Voyage Ref
                      </label>
                      <input type="text" value="V-2026-014" />
                    </div>
                    <div className="fi">
                      <label>
                        Report Type
                      </label>
                      <select>
                        <option>
                          Departure Report
                        </option>
                        <option>
                          Arrival Report
                        </option>
                        <option>
                          Final Voyage Report
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        C/O Comments
                      </label>
                      <textarea placeholder="Cargo, deck, and safety remarks for this voyage..." rows="4"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Report
                  </button>
                </div>
              </div>
    </>
  );
};

export default VoyageReportScreen;
