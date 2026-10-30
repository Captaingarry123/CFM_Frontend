import React from 'react';

const MonthlyReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-file-lines" style={{ color: 'var(--bl)' }}></i>
                        Monthly Master's Report
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-pen"></i>
                          Generate
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['mnr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mnr', 0)}>
                        Generate Report
                      </button>
                      <button type="button" className={`tb${(activeTabs['mnr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mnr', 1)}>
                        Report History
                      </button>
                      <button type="button" className={`tb${(activeTabs['mnr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mnr', 2)}>
                        KPI Dashboard
                      </button>
                      <button type="button" className={`tb${(activeTabs['mnr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mnr', 3)}>
                        Submit to Shore
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mnr'] ?? 0) === 0 ? ' active' : ''}`} id="mnr-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Generate Monthly Report — June 2026
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-file-lines" style={{ color: '#06122B' }}></i>
                        Monthly Master's Report summarizes vessel operations, safety, crew matters, and maintenance for the Superintendent (L6) and Fleet Director (L2).
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Report Month
                          </label>
                          <select defaultValue={"June 2026"}>
                            <option>
                              June 2026
                            </option>
                            <option>
                              May 2026
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Vessel
                          </label>
                          <input type="text" value="MV DexCentral Pioneer" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Master
                          </label>
                          <input type="text" value="Capt. Vikram Mehta" readOnly />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        1. Operations Summary
                      </h4>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Voyages & Port Calls
                          </label>
                          <textarea rows="3" placeholder="Voyages completed, ports visited, cargo handled..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Sea Days
                          </label>
                          <input type="number" placeholder="e.g., 18" />
                        </div>
                        <div className="fi">
                          <label>
                            Port Days
                          </label>
                          <input type="number" placeholder="e.g., 12" />
                        </div>
                        <div className="fi">
                          <label>
                            Total Cargo (MT)
                          </label>
                          <input type="number" placeholder="e.g., 90000" />
                        </div>
                        <div className="fi">
                          <label>
                            Bunker Consumed (MT)
                          </label>
                          <input type="number" placeholder="e.g., 450" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        2. Safety & Compliance
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            LTIs
                          </label>
                          <input type="number" defaultValue="0" />
                        </div>
                        <div className="fi">
                          <label>
                            Near Misses Reported
                          </label>
                          <input type="number" defaultValue="2" />
                        </div>
                        <div className="fi">
                          <label>
                            Drills Conducted
                          </label>
                          <input type="number" defaultValue="8" />
                        </div>
                        <div className="fi">
                          <label>
                            PSC Inspections
                          </label>
                          <input type="number" defaultValue="0" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Safety Highlights / Concerns
                          </label>
                          <textarea placeholder="Notable safety events, observations, improvements..."></textarea>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        3. Crew Matters
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Changes
                          </label>
                          <input type="number" defaultValue="1" />
                        </div>
                        <div className="fi">
                          <label>
                            Medical Cases
                          </label>
                          <input type="number" defaultValue="0" />
                        </div>
                        <div className="fi">
                          <label>
                            Grievances
                          </label>
                          <input type="number" defaultValue="0" />
                        </div>
                        <div className="fi">
                          <label>
                            Crew Morale
                          </label>
                          <select defaultValue={"Good"}>
                            <option>
                              Good
                            </option>
                            <option>
                              Very Good
                            </option>
                            <option>
                              Fair
                            </option>
                            <option>
                              Poor
                            </option>
                          </select>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        4. Technical / Maintenance
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            PMS Compliance (%)
                          </label>
                          <input type="number" defaultValue="94" />
                        </div>
                        <div className="fi">
                          <label>
                            Overdue Jobs
                          </label>
                          <input type="number" defaultValue="3" />
                        </div>
                        <div className="fi">
                          <label>
                            Class Surveys
                          </label>
                          <input type="text" defaultValue="Annual SE due this month" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Technical Issues / Repairs
                          </label>
                          <textarea placeholder="Major repairs, equipment issues, spare parts needed..."></textarea>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        5. Master's Comments
                      </h4>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            General Observations & Recommendations
                          </label>
                          <textarea rows="4" placeholder="Overall assessment, concerns, recommendations for shore management..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-file-export"></i>
                          Generate Report
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Preview
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['mnr'] ?? 0) === 1 ? ' active' : ''}`} id="mnr-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Report History
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Month
                          </th>
                          <th>
                            Submitted
                          </th>
                          <th>
                            To
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            May 2026
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Superintendent + Fleet Dir
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            April 2026
                          </td>
                          <td>
                            May 1
                          </td>
                          <td>
                            Superintendent + Fleet Dir
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            March 2026
                          </td>
                          <td>
                            Apr 1
                          </td>
                          <td>
                            Superintendent + Fleet Dir
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['mnr'] ?? 0) === 2 ? ' active' : ''}`} id="mnr-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Monthly KPI Dashboard
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            KPI
                          </th>
                          <th>
                            Mar
                          </th>
                          <th>
                            Apr
                          </th>
                          <th>
                            May
                          </th>
                          <th>
                            Jun (MTD)
                          </th>
                          <th>
                            Target
                          </th>
                          <th>
                            Trend
                          </th>
                        </tr>
                        <tr>
                          <td>
                            LTI Frequency Rate
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <span className="b gn">
                              ✓ On Target
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Near Miss Reports
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            ≥2/mo
                          </td>
                          <td>
                            <span className="b gn">
                              ✓ Good Culture
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS Compliance (%)
                          </td>
                          <td>
                            92
                          </td>
                          <td>
                            93
                          </td>
                          <td>
                            94
                          </td>
                          <td>
                            94
                          </td>
                          <td>
                            ≥95%
                          </td>
                          <td>
                            <span className="b yl">
                              ↗ Improving
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fuel Efficiency (MT/day)
                          </td>
                          <td>
                            24.0
                          </td>
                          <td>
                            23.5
                          </td>
                          <td>
                            23.0
                          </td>
                          <td>
                            22.5
                          </td>
                          <td>
                            ≤24
                          </td>
                          <td>
                            <span className="b gn">
                              ✓ Below Target
                            </span>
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
                            B
                          </td>
                          <td>
                            B or better
                          </td>
                          <td>
                            <span className="b gn">
                              ✓ On Target
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PSC Deficiencies
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <span className="b gn">
                              ✓ Clean
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Retention (%)
                          </td>
                          <td>
                            95
                          </td>
                          <td>
                            95
                          </td>
                          <td>
                            96
                          </td>
                          <td>
                            96
                          </td>
                          <td>
                            ≥90%
                          </td>
                          <td>
                            <span className="b gn">
                              ✓ Excellent
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['mnr'] ?? 0) === 3 ? ' active' : ''}`} id="mnr-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Submit Report to Shore
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Report
                          </label>
                          <select>
                            <option>
                              Monthly Master's Report — June 2026
                            </option>
                            <option>
                              Monthly Master's Report — May 2026 (Resubmit)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Submit To
                          </label>
                          <select>
                            <option>
                              Superintendent (L6) + Fleet Director (L2)
                            </option>
                            <option>
                              Superintendent (L6) Only
                            </option>
                            <option>
                              All Shore Management
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Cover Note
                          </label>
                          <textarea placeholder="Brief note to accompany the report..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Report
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default MonthlyReportScreen;
