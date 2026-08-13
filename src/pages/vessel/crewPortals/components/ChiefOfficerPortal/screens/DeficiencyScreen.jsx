import React from 'react';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card df-module">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-circle-exclamation" style={{ color: 'var(--rd)' }}></i>
                    Deficiency Tracking
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-file-export"></i>
                      Export Register
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('df', 0)}>
                    All Deficiencies
                  </button>
                  <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('df', 1)}>
                    Rectification Plan
                  </button>
                  <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('df', 2)}>
                    Analytics
                  </button>
                </div>
                <div className={`tp${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                  <div className="df-kpi-strip">
                    <div className="df-kpi-mini df-kpi-mini--open">
                      <i className="fa-solid fa-folder-open"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          4
                        </span>
                        <span className="df-kpi-mini__lbl">
                          Open Items
                        </span>
                      </div>
                    </div>
                    <div className="df-kpi-mini df-kpi-mini--psc">
                      <i className="fa-solid fa-shield-halved"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          2
                        </span>
                        <span className="df-kpi-mini__lbl">
                          PSC
                        </span>
                      </div>
                    </div>
                    <div className="df-kpi-mini df-kpi-mini--sire">
                      <i className="fa-solid fa-magnifying-glass"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          1
                        </span>
                        <span className="df-kpi-mini__lbl">
                          SIRE
                        </span>
                      </div>
                    </div>
                    <div className="df-kpi-mini df-kpi-mini--ncr">
                      <i className="fa-solid fa-clipboard-list"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          1
                        </span>
                        <span className="df-kpi-mini__lbl">
                          Internal NCR
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="section-title">
                    <i className="fa-solid fa-list-check"></i>
                    All Open Deficiencies
                  </div>
                  <div className="df-table-wrap">
                    <table className="tbl df-tbl">
                      <tr>
                        <th>
                          Source
                        </th>
                        <th>
                          Code
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Raised
                        </th>
                        <th>
                          Due
                        </th>
                        <th>
                          Owner
                        </th>
                        <th>
                          Status
                        </th>
                        <th></th>
                      </tr>
                      <tr>
                        <td>
                          <span className="b bl">
                            PSC
                          </span>
                        </td>
                        <td>
                          <strong>
                            01315
                          </strong>
                        </td>
                        <td>
                          Emergency lighting — E/R
                        </td>
                        <td>
                          Apr 2026
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          C/E
                        </td>
                        <td>
                          <span className="df-pill df-pill--progress">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="b bl">
                            PSC
                          </span>
                        </td>
                        <td>
                          <strong>
                            07125
                          </strong>
                        </td>
                        <td>
                          Fire hose nozzle — station #4
                        </td>
                        <td>
                          Apr 2026
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <span className="df-pill df-pill--ordered">
                            Ordered
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="b tl">
                            SIRE
                          </span>
                        </td>
                        <td>
                          <strong>
                            CH10-01
                          </strong>
                        </td>
                        <td>
                          Enclosed space rescue drill frequency
                        </td>
                        <td>
                          Mar 2026
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <span className="df-pill df-pill--progress">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="b am">
                            Internal
                          </span>
                        </td>
                        <td>
                          <strong>
                            NCR-015
                          </strong>
                        </td>
                        <td>
                          ESE permit not completed before hold entry
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          Jul 2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <span className="df-pill df-pill--progress">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div className={`tp${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                  <div className="df-callout df-callout--info">
                    <i className="fa-solid fa-circle-info"></i>
                    <strong>
                      ISM Code 9.12:
                    </strong>
                    All deficiencies must have a documented rectification plan, target close date, and verifiable evidence before closure. Master approval required for PSC items.
                  </div>
                  <div className="df-form-panel">
                    <div className="section-title">
                      <i className="fa-solid fa-clipboard-check"></i>
                      Rectification Plan
                    </div>
                    <div className="df-form-grid df-form-grid--1">
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-filter"></i>
                          Select Deficiency
                        </label>
                        <select className="df-input">
                          <option>
                            PSC 07125 — Fire hose nozzle
                          </option>
                          <option>
                            SIRE CH10-01 — ESE drill
                          </option>
                          <option>
                            NCR-015 — ESE permit
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="df-form-grid">
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-list-ol"></i>
                          Action Plan
                        </label>
                        <textarea className="df-input df-input--tall" placeholder="Document step-by-step corrective actions...">
                          1. Nozzle ordered from supplier (PO-4521)
                  2. Expected delivery: Rotterdam, 25 Jun 2026
                  3. Bosun to replace and test
                  4. C/O to verify and close out
                        </textarea>
                        <span className="df-field-hint">
                          Number each step for audit traceability
                        </span>
                      </div>
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-camera"></i>
                          Evidence Required
                        </label>
                        <textarea className="df-input df-input--tall" placeholder="List supporting documents, photos, test records...">
                          Photo of new nozzle installed
                  Pressure test record
                  C/O sign-off
                        </textarea>
                        <span className="df-field-hint">
                          Evidence must be uploaded before close-out
                        </span>
                      </div>
                    </div>
                    <div className="df-form-grid">
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-calendar-check"></i>
                          Target Close Date
                        </label>
                        <input className="df-input" type="date" value="2026-06-28" />
                      </div>
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-user-tie"></i>
                          Responsible Person
                        </label>
                        <input className="df-input" type="text" value="C/O S. Raghavan" />
                      </div>
                    </div>
                    <div className="df-evidence-chips">
                      <span className="df-evidence-chip">
                        <i className="fa-solid fa-image"></i>
                        Photo evidence
                      </span>
                      <span className="df-evidence-chip">
                        <i className="fa-solid fa-file-lines"></i>
                        Test record
                      </span>
                      <span className="df-evidence-chip">
                        <i className="fa-solid fa-signature"></i>
                        Sign-off
                      </span>
                      <span className="df-evidence-chip df-evidence-chip--pending">
                        <i className="fa-solid fa-clock"></i>
                        Pending upload
                      </span>
                    </div>
                    <div className="df-form-grid" style={{ marginTop: '12px' }}>
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-camera"></i>
                          Upload Photo Evidence
                        </label>
                        <button type="button" className="tbtn tbtn-s" style={{ width: '100%' }}>
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos (Before / After)
                        </button>
                      </div>
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Documents
                        </label>
                        <button type="button" className="tbtn tbtn-s" style={{ width: '100%' }}>
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Reports / Test Records
                        </button>
                      </div>
                    </div>
                    <div className="df-form-actions">
                      <button className="tbtn tbtn-p">
                        <i className="fa-solid fa-floppy-disk"></i>
                        Update Rectification Plan
                      </button>
                      <button className="tbtn tbtn-s">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                      <button className="tbtn tbtn-s">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit for Master Review
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`tp${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                  <div className="section-title">
                    <i className="fa-solid fa-chart-pie"></i>
                    Deficiency Analytics
                  </div>
                  <div className="df-analytics-grid">
                    <div className="df-analytics-card df-analytics-card--gn">
                      <div className="df-analytics-card__icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <div className="df-analytics-card__body">
                        <h4>
                          Closed This Year
                        </h4>
                        <div className="df-analytics-card__val">
                          12
                        </div>
                        <div className="df-analytics-card__sub">
                          Avg close time: 18 days
                        </div>
                      </div>
                    </div>
                    <div className="df-analytics-card df-analytics-card--rd">
                      <div className="df-analytics-card__icon">
                        <i className="fa-solid fa-folder-open"></i>
                      </div>
                      <div className="df-analytics-card__body">
                        <h4>
                          Currently Open
                        </h4>
                        <div className="df-analytics-card__val">
                          4
                        </div>
                        <div className="df-analytics-card__sub">
                          2 PSC · 1 SIRE · 1 Internal
                        </div>
                      </div>
                    </div>
                    <div className="df-analytics-card df-analytics-card--am">
                      <div className="df-analytics-card__icon">
                        <i className="fa-solid fa-hourglass-half"></i>
                      </div>
                      <div className="df-analytics-card__body">
                        <h4>
                          Overdue
                        </h4>
                        <div className="df-analytics-card__val">
                          0
                        </div>
                        <div className="df-analytics-card__sub">
                          All within deadline
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="df-callout df-callout--success">
                    <i className="fa-solid fa-check-circle"></i>
                    No overdue deficiencies. Next PSC window: Rotterdam, 25 Jun 2026.
                  </div>
                </div>
              </div>
    </>
  );
};

export default DeficiencyScreen;
