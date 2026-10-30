import React from 'react';

const PscScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--bl)' }}></i>
                        Port State Control Readiness
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-list-check"></i>
                          Run Checklist
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['psc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('psc', 0)}>
                        Readiness Score
                      </button>
                      <button type="button" className={`tb${(activeTabs['psc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('psc', 1)}>
                        Checklist
                      </button>
                      <button type="button" className={`tb${(activeTabs['psc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('psc', 2)}>
                        Deficiency Tracker
                      </button>
                      <button type="button" className={`tb${(activeTabs['psc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('psc', 3)}>
                        PSC History
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['psc'] ?? 0) === 0 ? ' active' : ''}`} id="psc-0">
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-clipboard-check" style={{ color: '#06122B' }}></i>
                        <strong>
                          PSC Readiness Score: 92%
                        </strong>
                        — Target: 95%. Next likely inspection port: Fujairah (Jun 4). Last PSC: Singapore, Apr 12 — 0 deficiencies.
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            92%
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Overall Score
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            0
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Open Deficiencies
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--bl)' }}>
                            3
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Inspections (2026)
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            0
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Detentions
                          </div>
                        </div>
                      </div>
                      <h4>
                        Readiness by Category
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Score
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Key Items
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Certificates & Documents
                          </td>
                          <td>
                            95%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            All valid. 2/O GMDSS expiring Jun 15 — renewing.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Equipment (LSA)
                          </td>
                          <td>
                            90%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            All inspected. Liferaft next service Aug 2026.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Fighting (FFA)
                          </td>
                          <td>
                            95%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            All extinguishers in date. CO2 bottles checked.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Navigation Equipment
                          </td>
                          <td>
                            90%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            All equipment operational. Charts corrected.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Competency
                          </td>
                          <td>
                            88%
                          </td>
                          <td>
                            <span className="b yl">
                              Fair
                            </span>
                          </td>
                          <td>
                            2/O GMDSS cert expiring — otherwise all valid.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MARPOL / Environmental
                          </td>
                          <td>
                            95%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            ORB, GRB current. BWMS operational.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ISM / SMS
                          </td>
                          <td>
                            90%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            SMC valid. 2 open observations.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MLC 2006
                          </td>
                          <td>
                            95%
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            All rest hours compliant. Wages current.
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['psc'] ?? 0) === 1 ? ' active' : ''}`} id="psc-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Pre-PSC Inspection Checklist
                      </h4>
                      <ul className="checklist">
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          All statutory certificates valid and displayed
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Crew certificates verified and available
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Muster list posted and updated
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Fire control plan posted at gangway
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          SOPEP / SMPEP available on bridge
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Bridge equipment operational (ECDIS, radar, AIS, VHF)
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Navigation lights tested
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Emergency generator tested
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Fire pumps tested
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Lifeboat engine started
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Oil Record Book (ORB) Part I & II up to date
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Garbage Record Book (GRB) up to date
                        </li>
                        <li>
                          <div className="ck pending">
                            <i className="fa-solid fa-clock"></i>
                          </div>
                          Rest hour records — verify Jun 1-3
                        </li>
                        <li>
                          <div className="ck"></div>
                          Crew familiarization with emergency procedures (spot check)
                        </li>
                        <li>
                          <div className="ck"></div>
                          Gangway and deck walkthrough — housekeeping
                        </li>
                      </ul>
                      <div style={{ marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check"></i>
                          Mark Complete & Generate Report
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['psc'] ?? 0) === 2 ? ' active' : ''}`} id="psc-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        PSC Deficiency Tracker
                      </h4>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                        No open PSC deficiencies. All previous deficiencies have been closed and verified.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Inspection
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Deficiency
                          </th>
                          <th>
                            Code
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            PSC-2025-12
                          </td>
                          <td>
                            Jebel Ali
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            Fire hose nozzle damaged — foredeck
                          </td>
                          <td>
                            07115
                          </td>
                          <td>
                            Dec 22
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PSC-2025-09
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            Sep 2025
                          </td>
                          <td>
                            Crew rest hour record — minor discrepancy
                          </td>
                          <td>
                            18202
                          </td>
                          <td>
                            Sep 20
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['psc'] ?? 0) === 3 ? ' active' : ''}`} id="psc-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        PSC Inspection History
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Authority
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Deficiencies
                          </th>
                          <th>
                            Detention
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Apr 12, 2026
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            MPA
                          </td>
                          <td>
                            Initial
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            No
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dec 15, 2025
                          </td>
                          <td>
                            Jebel Ali
                          </td>
                          <td>
                            UAE FTA
                          </td>
                          <td>
                            Initial
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            No
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Sep 10, 2025
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            MPA
                          </td>
                          <td>
                            Follow-up
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            No
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Report
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 5, 2025
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            UAE FTA
                          </td>
                          <td>
                            Initial
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            No
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Report
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default PscScreen;
