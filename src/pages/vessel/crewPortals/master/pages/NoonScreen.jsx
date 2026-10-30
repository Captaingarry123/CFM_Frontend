import React from 'react';

const NoonScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-sun" style={{ color: 'var(--yl)' }}></i>
                        Noon Reports
                      </h3>
                      <div className="ca">
                        <button
                          type="button"
                          className="tbtn tbtn-p tbtn-sm"
                          onClick={() => onOpenModal('modal-noon-report')}
                        >
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Report
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('noon', 0)}>
                        Report History
                      </button>
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('noon', 1)}>
                        Bunker Tracking
                      </button>
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('noon', 2)}>
                        Performance
                      </button>
                    </div>

                    <div className={`tp${(activeTabs['noon'] ?? 0) === 0 ? ' active' : ''}`} id="noon-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Noon Report History — V-2026/14
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Position
                          </th>
                          <th>
                            Course
                          </th>
                          <th>
                            Speed
                          </th>
                          <th>
                            Dist Run
                          </th>
                          <th>
                            Weather
                          </th>
                          <th>
                            HFO ROB
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            25°12'N 55°17'E
                          </td>
                          <td>
                            145°T
                          </td>
                          <td>
                            12.4
                          </td>
                          <td>
                            298
                          </td>
                          <td>
                            BF 3, Slight
                          </td>
                          <td>
                            1,245
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            25°04'N 55°06'E
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            BF 2, Calm
                          </td>
                          <td>
                            1,268
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            25°04'N 55°05'E
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            BF 2, Calm
                          </td>
                          <td>
                            1,282
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['noon'] ?? 0) === 1 ? ' active' : ''}`} id="noon-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Bunker Consumption Tracker
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            HFO (MT)
                          </th>
                          <th>
                            LSMGO (MT)
                          </th>
                          <th>
                            VLSFO (MT)
                          </th>
                          <th>
                            Total (MT)
                          </th>
                          <th>
                            Mode
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            22.5
                          </td>
                          <td>
                            2.1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            24.6
                          </td>
                          <td>
                            Sea Passage
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            14.0
                          </td>
                          <td>
                            1.8
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            15.8
                          </td>
                          <td>
                            Port + Departure
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            8.0
                          </td>
                          <td>
                            1.5
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            9.5
                          </td>
                          <td>
                            In Port
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 31
                          </td>
                          <td>
                            8.5
                          </td>
                          <td>
                            1.5
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            10.0
                          </td>
                          <td>
                            In Port
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Bunkering
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Fuel Type
                          </label>
                          <select>
                            <option>
                              HFO 380
                            </option>
                            <option>
                              LSMGO
                            </option>
                            <option>
                              VLSFO
                            </option>
                            <option>
                              Lube Oil
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Quantity Received (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Supplier
                          </label>
                          <input type="text" placeholder="Supplier name" />
                        </div>
                        <div className="fi">
                          <label>
                            BDN Number
                          </label>
                          <input type="text" placeholder="Bunker Delivery Note #" />
                        </div>
                        <div className="fi">
                          <label>
                            Sulphur Content (%)
                          </label>
                          <input type="number" step="0.01" placeholder="e.g., 0.50" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Bunkering
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['noon'] ?? 0) === 2 ? ' active' : ''}`} id="noon-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Vessel Performance Summary
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Metric
                          </th>
                          <th>
                            This Voyage
                          </th>
                          <th>
                            Month Avg
                          </th>
                          <th>
                            Quarter Avg
                          </th>
                          <th>
                            Target
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Avg Speed (kts)
                          </td>
                          <td>
                            12.4
                          </td>
                          <td>
                            12.2
                          </td>
                          <td>
                            12.0
                          </td>
                          <td>
                            12.0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            HFO Consumption (MT/day)
                          </td>
                          <td>
                            22.5
                          </td>
                          <td>
                            23.0
                          </td>
                          <td>
                            23.5
                          </td>
                          <td>
                            24.0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Slip (%)
                          </td>
                          <td>
                            3.2
                          </td>
                          <td>
                            3.5
                          </td>
                          <td>
                            3.8
                          </td>
                          <td>
                            &lt;5.0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ME RPM
                          </td>
                          <td>
                            85
                          </td>
                          <td>
                            84
                          </td>
                          <td>
                            83
                          </td>
                          <td>
                            85
                          </td>
                        </tr>
                        <tr>
                          <td>
                            CII Rating
                          </td>
                          <td>
                            B
                          </td>
                          <td>
                            B
                          </td>
                          <td>
                            B
                          </td>
                          <td>
                            B or better
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default NoonScreen;
