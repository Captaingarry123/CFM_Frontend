import React from 'react';

const SireScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-magnifying-glass-chart" style={{ color: 'var(--vt)' }}></i>
                        SIRE / CDI / Vetting Readiness
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-list-check"></i>
                          VIQ Prep
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['sir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sir', 0)}>
                        Vetting Status
                      </button>
                      <button type="button" className={`tb${(activeTabs['sir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sir', 1)}>
                        VIQ Prep
                      </button>
                      <button type="button" className={`tb${(activeTabs['sir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sir', 2)}>
                        Inspection History
                      </button>
                      <button type="button" className={`tb${(activeTabs['sir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sir', 3)}>
                        Pre-Vetting Checklist
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sir'] ?? 0) === 0 ? ' active' : ''}`} id="sir-0">
                      <div className="info-bar" style={{ background: '#EDE7F6', borderColor: '#7E57C2' }}>
                        <i className="fa-solid fa-magnifying-glass-chart" style={{ color: '#4527A0' }}></i>
                        <strong>
                          Next SIRE Inspection:
                        </strong>
                        Jun 20 (17 days away). VIQ 8 preparation in progress. Target: Zero negative observations.
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--yl)' }}>
                            Jun 20
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Next SIRE
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            78%
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            VIQ Prep Complete
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            2
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Open Obs from Last
                          </div>
                        </div>
                      </div>
                      <h4>
                        VIQ 8 Chapter Readiness
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Chapter
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Ready
                          </th>
                          <th>
                            Open Items
                          </th>
                          <th>
                            Owner
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Ch 1
                          </td>
                          <td>
                            General Information
                          </td>
                          <td>
                            <span className="b gn">
                              95%
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 2
                          </td>
                          <td>
                            Certification & Documentation
                          </td>
                          <td>
                            <span className="b gn">
                              90%
                            </span>
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 3
                          </td>
                          <td>
                            Crew Management
                          </td>
                          <td>
                            <span className="b gn">
                              85%
                            </span>
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 4
                          </td>
                          <td>
                            Navigation & Communications
                          </td>
                          <td>
                            <span className="b yl">
                              70%
                            </span>
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm" data-prefill="Ch 4 — Navigation (70%)" onClick={() => onOpenModal('modal-viq-prep')}>
                              Action
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 5
                          </td>
                          <td>
                            Safety Management
                          </td>
                          <td>
                            <span className="b gn">
                              85%
                            </span>
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 6
                          </td>
                          <td>
                            Pollution Prevention
                          </td>
                          <td>
                            <span className="b gn">
                              90%
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 7
                          </td>
                          <td>
                            Structural Condition
                          </td>
                          <td>
                            <span className="b gn">
                              80%
                            </span>
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 8
                          </td>
                          <td>
                            Cargo & Ballast
                          </td>
                          <td>
                            <span className="b yl">
                              75%
                            </span>
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm" data-prefill="Ch 8 — Cargo & Ballast (75%)" onClick={() => onOpenModal('modal-viq-prep')}>
                              Action
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 9
                          </td>
                          <td>
                            Mooring
                          </td>
                          <td>
                            <span className="b gn">
                              85%
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ch 10
                          </td>
                          <td>
                            Engine & Steering
                          </td>
                          <td>
                            <span className="b gn">
                              80%
                            </span>
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['sir'] ?? 0) === 1 ? ' active' : ''}`} id="sir-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        VIQ Preparation Notes
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            VIQ Chapter
                          </label>
                          <select>
                            <option>
                              Ch 1 — General Information
                            </option>
                            <option>
                              Ch 2 — Certification & Documentation
                            </option>
                            <option>
                              Ch 3 — Crew Management
                            </option>
                            <option>
                              Ch 4 — Navigation & Communications
                            </option>
                            <option>
                              Ch 5 — Safety Management
                            </option>
                            <option>
                              Ch 6 — Pollution Prevention
                            </option>
                            <option>
                              Ch 7 — Structural Condition
                            </option>
                            <option>
                              Ch 8 — Cargo & Ballast
                            </option>
                            <option>
                              Ch 9 — Mooring
                            </option>
                            <option>
                              Ch 10 — Engine & Steering
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Question Ref
                          </label>
                          <input type="text" placeholder="e.g., 4.12, 8.5" />
                        </div>
                        <div className="fi">
                          <label>
                            Status
                          </label>
                          <select>
                            <option>
                              Ready
                            </option>
                            <option>
                              Action Required
                            </option>
                            <option>
                              In Progress
                            </option>
                            <option>
                              N/A
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Responsible
                          </label>
                          <select>
                            <option>
                              Master
                            </option>
                            <option>
                              C/O
                            </option>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/O
                            </option>
                            <option>
                              3/O
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Expected Response / Evidence
                          </label>
                          <textarea placeholder="Describe the expected response and evidence to present to the inspector..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Action Required (if any)
                          </label>
                          <textarea placeholder="What needs to be done before the inspection..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Prep Notes
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Share with Officers
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['sir'] ?? 0) === 2 ? ' active' : ''}`} id="sir-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Vetting Inspection History
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Type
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
                            Negative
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
                            Feb 2026
                          </td>
                          <td>
                            SIRE
                          </td>
                          <td>
                            Jebel Ali
                          </td>
                          <td>
                            OCIMF
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            <span className="b yl">
                              2 Open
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
                            Oct 2025
                          </td>
                          <td>
                            CDI
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            CDI Inspector
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <span className="b gn">
                              All Closed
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
                            Jul 2025
                          </td>
                          <td>
                            SIRE
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            OCIMF
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            <span className="b gn">
                              All Closed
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
                    <div className={`tp${(activeTabs['sir'] ?? 0) === 3 ? ' active' : ''}`} id="sir-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Pre-Vetting Checklist — SIRE Jun 20
                      </h4>
                      <ul className="checklist">
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          All previous observations reviewed and closed
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Certificates and documents organized
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Bridge equipment tested and calibrated
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Navigation procedures and checklists current
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Safety equipment inspected and tagged
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Cargo operations procedures reviewed
                        </li>
                        <li>
                          <div className="ck pending">
                            <i className="fa-solid fa-clock"></i>
                          </div>
                          Mooring arrangement review — snap-back zones marked
                        </li>
                        <li>
                          <div className="ck pending">
                            <i className="fa-solid fa-clock"></i>
                          </div>
                          Engine room walkthrough with C/E
                        </li>
                        <li>
                          <div className="ck"></div>
                          Brief all officers on expected interview questions
                        </li>
                        <li>
                          <div className="ck"></div>
                          Deck walkthrough — housekeeping final check
                        </li>
                        <li>
                          <div className="ck"></div>
                          Pre-vetting meeting with all officers
                        </li>
                      </ul>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check"></i>
                          Update Checklist
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Send Status to Supt
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default SireScreen;
