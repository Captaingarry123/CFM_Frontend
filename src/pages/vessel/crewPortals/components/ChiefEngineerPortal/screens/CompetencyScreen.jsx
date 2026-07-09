import React from 'react';

const CompetencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-graduation-cap" style={{ color: 'var(--brand)' }}></i>
                        Crew Competency
                      </h3>
                      <div className="ca">
                        <span className="sts sts-y">
                          2 In Progress
                        </span>
                        <span className="sts sts-g">
                          Dept 94%
                        </span>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cc', 0)}>
                        Engine Dept Competency
                      </button>
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cc', 1)}>
                        Certificates & CoC
                      </button>
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cc', 2)}>
                        Training Records
                      </button>
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cc', 3)}>
                        Familiarization
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} id="cc-0">
                      <div className="comp-summary">
                        <div className="comp-stat comp-stat--ok">
                          <div className="comp-stat-val">
                            38
                          </div>
                          <div className="comp-stat-lbl">
                            Competent
                          </div>
                        </div>
                        <div className="comp-stat comp-stat--ip">
                          <div className="comp-stat-val">
                            5
                          </div>
                          <div className="comp-stat-lbl">
                            In Progress
                          </div>
                        </div>
                        <div className="comp-stat">
                          <div className="comp-stat-val">
                            29
                          </div>
                          <div className="comp-stat-lbl">
                            Not Applicable
                          </div>
                        </div>
                        <div className="comp-stat comp-stat--ok">
                          <div className="comp-stat-val">
                            94%
                          </div>
                          <div className="comp-stat-lbl">
                            Dept Coverage
                          </div>
                        </div>
                      </div>
                      <div className="section-title">
                        <i className="fa-solid fa-table-cells"></i>
                        Engine Department — Competency Matrix
                      </div>
                      <p className="comp-hint">
                        <i className="fa-solid fa-hand-pointer"></i>
                        Click any cell to view competency details for that crew member.
                      </p>
                      <div className="comp-matrix-wrap">
                        <table className="comp-matrix">
                          <thead>
                            <tr>
                              <th>
                                Competency
                              </th>
                              <th className="col-ce">
                                C/E
                                <span className="col-you">
                                  You
                                </span>
                              </th>
                              <th>
                                2/E
                              </th>
                              <th>
                                3/E
                              </th>
                              <th>
                                4/E
                              </th>
                              <th>
                                ETO
                              </th>
                              <th>
                                Oiler×2
                              </th>
                              <th>
                                Wiper
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                ME Operation & Maintenance
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="ME Operation & Maintenance" data-rank="C/E" data-status="Competent" data-note="Verified during last superintendent visit. Authorized for all ME maintenance up to major overhaul planning.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="ME Operation & Maintenance" data-rank="2/E" data-status="Competent" data-note="Signed off by C/E on 20 May 2026.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="ME Operation & Maintenance" data-rank="3/E" data-status="Competent" data-note="Routine ME rounds and scavenge inspections authorized.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="ME Operation & Maintenance" data-rank="4/E" data-status="In Progress" data-note="4/E completing ME familiarization module — target sign-off 15 Jun 2026.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="ME Operation & Maintenance" data-rank="ETO" data-status="Not Applicable" data-note="Outside ETO scope for this vessel.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="ME Operation & Maintenance" data-rank="Oiler" data-status="Not Applicable" data-note="Not required for oiler rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="ME Operation & Maintenance" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                AE Operation & Maintenance
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="C/E" data-status="Competent" data-note="Full authorization for AE plant operation and maintenance.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="2/E" data-status="Competent" data-note="Leads AE maintenance and standby changeovers.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="3/E" data-status="Competent" data-note="Authorized for AE #2 and #3 routine maintenance.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="4/E" data-status="Competent" data-note="Fuel filter changes and daily checks signed off.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="AE Operation & Maintenance" data-rank="ETO" data-status="Not Applicable" data-note="Electrical scope only — not AE mechanical.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="AE Operation & Maintenance" data-rank="Oiler" data-status="In Progress" data-note="Motorman training on AE lube oil system — 1 of 2 completed.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="AE Operation & Maintenance" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Electrical Systems (HV/LV)
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="C/E" data-status="Competent" data-note="HV authorization per company SMS.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="2/E" data-status="Competent" data-note="LV systems and emergency switchboard competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="3/E" data-status="In Progress" data-note="HV safety course booked for Singapore — ETA completion 02 Jul.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="4/E" data-status="Not Applicable" data-note="Not in 4/E competency scope.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="ETO" data-status="Competent" data-note="Primary responsible — all HV/LV systems.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="Oiler" data-status="Not Applicable" data-note="Not required for oiler rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                BWTS Operation
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="C/E" data-status="Competent" data-note="Alfa Laval PureBallast 3 — full operation and troubleshooting.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="2/E" data-status="Competent" data-note="Authorized for BWTS operation during ballast ops.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="3/E" data-status="Competent" data-note="Completed Alfa Laval Academy training Oct 2025.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="4/E" data-status="Competent" data-note="Routine operation under supervision — signed off.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="ETO" data-status="Competent" data-note="Electrical/control panel competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="BWTS Operation" data-rank="Oiler" data-status="Not Applicable" data-note="Not required for oiler rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="BWTS Operation" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Enclosed Space Entry (team lead)
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="C/E" data-status="Competent" data-note="Team leader and entry supervisor authorized.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="2/E" data-status="Competent" data-note="Alternate team leader.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="3/E" data-status="Competent" data-note="Entrant and standby competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="4/E" data-status="In Progress" data-note="Entrant training complete — team lead assessment pending.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="ETO" data-status="Not Applicable" data-note="Not in ETO scope.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="Oiler" data-status="Not Applicable" data-note="Entrant only — not team lead.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                PTW — Hot Work Authorization
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="PTW — Hot Work Authorization" data-rank="C/E" data-status="Competent" data-note="Authorized issuer for engine room hot work permits.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="PTW — Hot Work Authorization" data-rank="2/E" data-status="Competent" data-note="Deputy issuer when C/E unavailable.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="PTW — Hot Work Authorization" data-rank="3/E" data-status="Competent" data-note="Hot work competent — cannot issue PTW.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="PTW — Hot Work Authorization" data-rank="4/E" data-status="In Progress" data-note="PTW familiarization in progress — 2 of 4 modules done.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="PTW — Hot Work Authorization" data-rank="ETO" data-status="Not Applicable" data-note="Electrical LOTO only — not hot work issuer.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="PTW — Hot Work Authorization" data-rank="Oiler" data-status="Not Applicable" data-note="Not authorized.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="PTW — Hot Work Authorization" data-rank="Wiper" data-status="Not Applicable" data-note="Not authorized.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Scrubber / EGCS Operation
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Scrubber / EGCS Operation" data-rank="C/E" data-status="Competent" data-note="Open-loop and closed-loop modes competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Scrubber / EGCS Operation" data-rank="2/E" data-status="Competent" data-note="Daily operation and alarm response.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="Scrubber / EGCS Operation" data-rank="3/E" data-status="In Progress" data-note="Maker training scheduled at Fujairah port call.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Scrubber / EGCS Operation" data-rank="4/E" data-status="Not Applicable" data-note="Not yet in 4/E scope.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Scrubber / EGCS Operation" data-rank="ETO" data-status="Competent" data-note="Control system and instrumentation.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Scrubber / EGCS Operation" data-rank="Oiler" data-status="Not Applicable" data-note="Not required.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Scrubber / EGCS Operation" data-rank="Wiper" data-status="Not Applicable" data-note="Not required.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="comp-detail-panel" id="comp-detail-panel" hidden>
                        <div className="comp-detail-hdr">
                          <i className="fa-solid fa-circle-info"></i>
                          <span id="comp-detail-title">
                            Select a cell
                          </span>
                        </div>
                        <p className="comp-detail-body" id="comp-detail-body">
                          Click any competency cell above to view status and notes for that crew member.
                        </p>
                      </div>
                      <div className="comp-legend">
                        <span>
                          <span className="comp-cell comp-cell--ok">
                            <i className="fa-solid fa-check"></i>
                          </span>
                          Competent
                        </span>
                        <span>
                          <span className="comp-cell comp-cell--ip">
                            <i className="fa-solid fa-hourglass-half"></i>
                          </span>
                          In Progress
                        </span>
                        <span>
                          <span className="comp-cell comp-cell--na">
                            <i className="fa-solid fa-minus"></i>
                          </span>
                          Not Applicable
                        </span>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} id="cc-1">
                      <div className="section-title">
                        <i className="fa-solid fa-id-card"></i>
                        Certificates — Engine Department
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Name
                            </th>
                            <th>
                              Rank
                            </th>
                            <th>
                              CoC
                            </th>
                            <th>
                              CoC Expiry
                            </th>
                            <th>
                              STCW
                            </th>
                            <th>
                              Medical
                            </th>
                            <th>
                              Flag Endorsement
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Rajesh Kumar
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              India — MEO Cl.I
                            </td>
                            <td>
                              15 Mar 2028
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Aug 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Chen Wei
                            </td>
                            <td>
                              2/E
                            </td>
                            <td>
                              China — MEO Cl.II
                            </td>
                            <td>
                              20 Sep 2027
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Jan 2028
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Arjun Patel
                            </td>
                            <td>
                              3/E
                            </td>
                            <td>
                              India — MEO Cl.IV
                            </td>
                            <td>
                              10 Nov 2027
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                May 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Yuki Tanaka
                            </td>
                            <td>
                              4/E
                            </td>
                            <td>
                              Japan — MEO Cl.IV
                            </td>
                            <td>
                              05 Feb 2028
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Dec 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Mikhail Petrov
                            </td>
                            <td>
                              ETO
                            </td>
                            <td>
                              Russia — ETO
                            </td>
                            <td>
                              18 Jul 2027
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Mar 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} id="cc-2">
                      <div className="section-title">
                        <i className="fa-solid fa-book-open"></i>
                        Training Records
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Crew
                            </th>
                            <th>
                              Training
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Provider
                            </th>
                            <th>
                              Cert Valid Until
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              MAN ME-C Engine Management Course
                            </td>
                            <td>
                              Jan 2024
                            </td>
                            <td>
                              MAN PrimeServ
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              ECDIS Type-Specific (Furuno)
                            </td>
                            <td>
                              Mar 2023
                            </td>
                            <td>
                              Furuno Manila
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2/E Chen
                            </td>
                            <td>
                              High Voltage Safety
                            </td>
                            <td>
                              Aug 2025
                            </td>
                            <td>
                              SMTC Singapore
                            </td>
                            <td>
                              Aug 2030
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              BWTS Operation (Alfa Laval PureBallast 3)
                            </td>
                            <td>
                              Oct 2025
                            </td>
                            <td>
                              Alfa Laval Academy
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ETO Petrov
                            </td>
                            <td>
                              Ship Automation & Control Systems
                            </td>
                            <td>
                              Feb 2026
                            </td>
                            <td>
                              Kongsberg Maritime
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} id="cc-3">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-list"></i>
                        Familiarization Checklist
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Engine department familiarization for newly joined crew per ISM Code §6.3.
                      </p>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select joining crew...
                            </option>
                            <option>
                              4/E — Yuki Tanaka (joined 15 May 2026)
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Date Joined
                          </label>
                          <input type="date" value="2026-05-15" />
                        </div>
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Item
                            </th>
                            <th>
                              Topic
                            </th>
                            <th>
                              Completed
                            </th>
                            <th>
                              Signed By
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              1
                            </td>
                            <td>
                              Engine room layout & emergency exits
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2
                            </td>
                            <td>
                              Main engine operating procedures
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              2/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3
                            </td>
                            <td>
                              AE start/stop procedures
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              2/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              4
                            </td>
                            <td>
                              Emergency procedures (fire, flooding, blackout)
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              5
                            </td>
                            <td>
                              PTW / LOTO procedures
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              6
                            </td>
                            <td>
                              MARPOL equipment (OWS, incinerator, STP)
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              7
                            </td>
                            <td>
                              DexCentral PMS system navigation
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              2/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              8
                            </td>
                            <td>
                              Safety equipment locations
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div style={{ marginTop: '12px' }}>
                        <span className="sts sts-g">
                          Familiarization Complete
                        </span>
                        — All items signed off
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default CompetencyScreen;
