import React from 'react';

const SireScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--tl)' }}></i>
                    SIRE / CDI Inspections
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['sr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sr', 0)}>
                    Preparation
                  </button>
                  <button type="button" className={`tb${(activeTabs['sr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sr', 1)}>
                    Observation Status
                  </button>
                  <button type="button" className={`tb${(activeTabs['sr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sr', 2)}>
                    Inspection History
                  </button>
                </div>
                <div className={`tp${(activeTabs['sr'] ?? 0) === 0 ? ' active' : ''}`} id="sr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    SIRE 2.0 Preparation — C/O Areas
                  </h4>
                  <div className="info-bar" style={{ background: '#E0F2F1', borderColor: 'var(--tl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--tl)' }}></i>
                    SIRE 2.0 uses Compiled Inspection Reports (CIR). C/O is key respondent for: Cargo, Safety, Mooring, Deck, LSA/FFA.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Chapter
                      </th>
                      <th>
                        C/O Responsible
                      </th>
                      <th>
                        Readiness
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Ch. 6 — Cargo & Ballast
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 7 — Mooring
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 8 — Safety Management
                      </td>
                      <td>
                        Shared with Master
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 9 — Pollution Prevention
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 10 — Safety Equipment
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b am">
                          Review needed
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sr'] ?? 0) === 1 ? ' active' : ''}`} id="sr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Open SIRE Observations
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Observation
                      </th>
                      <th>
                        Chapter
                      </th>
                      <th>
                        Raised
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Enclosed space entry rescue equipment — drill frequency to be increased
                      </td>
                      <td>
                        Ch. 10
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sr'] ?? 0) === 2 ? ' active' : ''}`} id="sr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    SIRE Inspection History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Inspector
                      </th>
                      <th>
                        Observations
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        OCIMF Inspector
                      </td>
                      <td>
                        1 observation
                      </td>
                      <td>
                        <span className="b gn">
                          Acceptable
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Nov 2025
                      </td>
                      <td>
                        Houston
                      </td>
                      <td>
                        OCIMF Inspector
                      </td>
                      <td>
                        0 observations
                      </td>
                      <td>
                        <span className="b gn">
                          Acceptable
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default SireScreen;
