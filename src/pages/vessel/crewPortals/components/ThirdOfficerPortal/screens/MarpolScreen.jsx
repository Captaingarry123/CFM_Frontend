import React from 'react';

const MarpolScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      MARPOL Compliance
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mp', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mp', 1)}>
                      Garbage Record
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Oil Record Book
                        </h4>
                        <div className="value">
                          Current
                        </div>
                        <div className="sub">
                          Last entry: Today
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Garbage Record
                        </h4>
                        <div className="value">
                          Current
                        </div>
                        <div className="sub">
                          Last entry: Today
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          SOPEP
                        </h4>
                        <div className="value">
                          Valid
                        </div>
                        <div className="sub">
                          Rev. 3 — Jan 2026
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Ballast Water
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          BWM Plan current
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            MARPOL Annex
                          </th>
                          <th>
                            Record Book
                          </th>
                          <th>
                            Last Entry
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
                            Annex I — Oil
                          </td>
                          <td>
                            Oil Record Book Part I
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Annex IV — Sewage
                          </td>
                          <td>
                            Sewage Record
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Annex V — Garbage
                          </td>
                          <td>
                            Garbage Record Book
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Annex VI — Air
                          </td>
                          <td>
                            Ozone Depleting Sub. Record
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            BWM Convention
                          </td>
                          <td>
                            Ballast Water Record Book
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                  <div className={`tp${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-leaf"></i>
                      <div>
                        <strong>
                          MARPOL Annex V:
                        </strong>
                        Record all garbage discharges, whether to sea (where permitted), shore reception, or incineration.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time (UTC)
                        </label>
                        <input type="time" value="10:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Position
                        </label>
                        <input type="text" placeholder="e.g. 35°04.2'N 129°12.5'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Disposal Method
                        </label>
                        <select>
                          <option>
                            Discharged to Shore Reception
                          </option>
                          <option>
                            Discharged to Sea (Food waste, >12nm)
                          </option>
                          <option>
                            Incinerated
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            A — Plastics
                          </option>
                          <option>
                            B — Food Waste
                          </option>
                          <option>
                            C — Domestic Waste
                          </option>
                          <option>
                            D — Cooking Oil
                          </option>
                          <option>
                            E — Incinerator Ashes
                          </option>
                          <option>
                            F — Operational Waste
                          </option>
                          <option>
                            I — E-waste
                          </option>
                          <option>
                            J — Cargo Residues (Non-HME)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Estimated Amount (m³)
                        </label>
                        <input type="number" placeholder="0.5" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="Any additional notes..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default MarpolScreen;
