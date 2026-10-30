import React from 'react';

const AiAssistScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-wand-magic-sparkles" style={{ color: 'var(--vt)' }}></i>
                        AI Assistant — DexCentral Copilot
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['aias'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('aias', 0)}>
                        Ask AI
                      </button>
                      <button type="button" className={`tb${(activeTabs['aias'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('aias', 1)}>
                        Quick Reports
                      </button>
                      <button type="button" className={`tb${(activeTabs['aias'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('aias', 2)}>
                        Regulatory Lookup
                      </button>
                      <button type="button" className={`tb${(activeTabs['aias'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('aias', 3)}>
                        AI Log
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['aias'] ?? 0) === 0 ? ' active' : ''}`} id="aias-0">
                      <div className="info-bar" style={{ background: '#EDE7F6', borderColor: '#7E57C2' }}>
                        <i className="fa-solid fa-wand-magic-sparkles" style={{ color: '#4527A0' }}></i>
                        <strong>
                          DexCentral AI Copilot
                        </strong>
                        can help you draft reports, look up regulations, analyze vessel data, and answer maritime questions.
                      </div>
                      <h4 style={{ marginBottom: '12px' }}>
                        Ask AI Assistant
                      </h4>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Your Question or Request
                          </label>
                          <textarea rows="3" placeholder="e.g., Draft a pre-arrival message to Fujairah agent, or What are the MLC rest hour requirements?"></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Context
                          </label>
                          <select>
                            <option>
                              General Maritime
                            </option>
                            <option>
                              This Vessel's Data
                            </option>
                            <option>
                              Regulations (SOLAS/MARPOL/MLC)
                            </option>
                            <option>
                              SIRE VIQ Preparation
                            </option>
                            <option>
                              PSC Readiness
                            </option>
                            <option>
                              Report Drafting
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Output Format
                          </label>
                          <select>
                            <option>
                              Text Response
                            </option>
                            <option>
                              Draft Document
                            </option>
                            <option>
                              Checklist
                            </option>
                            <option>
                              Table/Data
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                        Ask AI
                      </button>
                      <div style={{ marginTop: '16px', padding: '16px', background: '#F5F7FA', borderRadius: '8px' }}>
                        <h4 style={{ marginBottom: '8px' }}>
                          <i className="fa-solid fa-lightbulb" style={{ color: 'var(--yl)' }}></i>
                          Suggested Queries
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          <button type="button" className="tbtn tbtn-s tbtn-sm">
                            Draft night order for Fujairah approach
                          </button>
                          <button type="button" className="tbtn tbtn-s tbtn-sm">
                            Summarize SIRE Ch.4 requirements
                          </button>
                          <button type="button" className="tbtn tbtn-s tbtn-sm">
                            Pre-arrival checklist for tanker at Fujairah
                          </button>
                          <button type="button" className="tbtn tbtn-s tbtn-sm">
                            MLC rest hour deviation justification template
                          </button>
                          <button type="button" className="tbtn tbtn-s tbtn-sm">
                            Draft noon report for today
                          </button>
                          <button type="button" className="tbtn tbtn-s tbtn-sm">
                            PSC interview prep — common questions
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['aias'] ?? 0) === 1 ? ' active' : ''}`} id="aias-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        AI Quick Report Generator
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Report Type
                          </label>
                          <select>
                            <option>
                              Pre-Arrival Report
                            </option>
                            <option>
                              Departure Report
                            </option>
                            <option>
                              Noon Report (Auto-fill)
                            </option>
                            <option>
                              Drill Report Template
                            </option>
                            <option>
                              Incident Report Template
                            </option>
                            <option>
                              Monthly Master's Report Draft
                            </option>
                            <option>
                              SoF Template
                            </option>
                            <option>
                              Voyage Summary
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            For
                          </label>
                          <input type="text" placeholder="e.g., Fujairah, V-2026/14" />
                        </div>
                        <div className="fi">
                          <label>
                            Generate
                          </label>
                          <button type="button" className="tbtn tbtn-p">
                            <i className="fa-solid fa-wand-magic-sparkles"></i>
                            Generate
                          </button>
                        </div>
                      </div>
                      <div style={{ marginTop: '14px', padding: '16px', background: '#F5F7FA', borderRadius: '8px', fontSize: '13px' }}>
                        <h4 style={{ marginBottom: '8px' }}>
                          AI Generated — Pre-Arrival Report (Fujairah)
                        </h4>
                        <p>
                          <em>
                            This is a sample AI-generated output. In production, this would be populated with real vessel data.
                          </em>
                        </p>
                        <p style={{ marginTop: '8px' }}>
                          <strong>
                            To:
                          </strong>
                          Agent — Sharaf Shipping, Fujairah
                        </p>
                        <p>
                          <strong>
                            Subject:
                          </strong>
                          Pre-Arrival Notification — MV DexCentral Pioneer
                        </p>
                        <p style={{ marginTop: '8px' }}>
                          Dear Sir, Please be advised that MV DexCentral Pioneer (IMO 9876543) expects to arrive at Fujairah OPL on Jun 4, 2026 at approximately 0600 LT for loading operations...
                        </p>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['aias'] ?? 0) === 2 ? ' active' : ''}`} id="aias-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Regulatory Quick Lookup
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Regulation
                          </label>
                          <select>
                            <option>
                              SOLAS
                            </option>
                            <option>
                              MARPOL
                            </option>
                            <option>
                              MLC 2006
                            </option>
                            <option>
                              STCW
                            </option>
                            <option>
                              ISM Code
                            </option>
                            <option>
                              ISPS Code
                            </option>
                            <option>
                              BWM Convention
                            </option>
                            <option>
                              COLREG
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Chapter / Standard
                          </label>
                          <input type="text" placeholder="e.g., Chapter III Reg 19, Standard A2.3" />
                        </div>
                        <div className="fi">
                          <label>
                            Search
                          </label>
                          <button type="button" className="tbtn tbtn-p">
                            <i className="fa-solid fa-search"></i>
                            Lookup
                          </button>
                        </div>
                      </div>
                      <div style={{ marginTop: '14px', padding: '16px', background: '#F5F7FA', borderRadius: '8px', fontSize: '13px' }}>
                        <h4 style={{ marginBottom: '8px' }}>
                          Sample: MLC 2006 — Standard A2.3 (Hours of Rest)
                        </h4>
                        <p>
                          <strong>
                            Minimum rest hours:
                          </strong>
                          10 hours in any 24-hour period, 77 hours in any 7-day period.
                        </p>
                        <p>
                          <strong>
                            Rest periods:
                          </strong>
                          May be divided into no more than 2 periods, one of which must be at least 6 hours.
                        </p>
                        <p>
                          <strong>
                            Exceptions:
                          </strong>
                          Master may require immediate duty for safety of ship, persons on board, or cargo. Musters, drills, and emergency operations may interrupt rest.
                        </p>
                        <p>
                          <strong>
                            Documentation:
                          </strong>
                          Records must be maintained in a standardized format and available for PSC inspection.
                        </p>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['aias'] ?? 0) === 3 ? ' active' : ''}`} id="aias-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        AI Interaction Log
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Query
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Result
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Draft pre-arrival message to Fujairah agent
                          </td>
                          <td>
                            Report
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
                            SIRE VIQ Ch.4 key questions summary
                          </td>
                          <td>
                            Regulatory
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            Rest hour deviation justification for 2/E
                          </td>
                          <td>
                            Document
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default AiAssistScreen;
