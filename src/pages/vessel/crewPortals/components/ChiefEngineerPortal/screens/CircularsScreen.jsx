import React from 'react';

const CircularsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bullhorn" style={{ color: 'var(--brand)' }}></i>
                        Company Circulars
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ci', 0)}>
                        Active Circulars
                      </button>
                      <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ci', 1)}>
                        Technical Bulletins
                      </button>
                      <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ci', 2)}>
                        Acknowledgement Log
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} id="ci-0">
                      <div className="section-title">
                        <i className="fa-solid fa-bullhorn"></i>
                        Company Circulars
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Ref
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              From
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              CIR-2026-042
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              Revised MARPOL Annex VI — Fuel Sampling Procedures
                            </td>
                            <td>
                              HSEQ Dept
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Acknowledge by 10 Jun
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                <i className="fa-solid fa-check"></i>
                                Acknowledge
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-041
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Q3 2026 Training Plan — Engine Officers
                            </td>
                            <td>
                              Crewing Dept
                            </td>
                            <td>
                              For Information
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-038
                            </td>
                            <td>
                              20 May
                            </td>
                            <td>
                              Updated Emergency Procedures — ER Flooding
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              Review & Update SMS
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-035
                            </td>
                            <td>
                              10 May
                            </td>
                            <td>
                              CII Improvement Measures — Fleet Guidance
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              For Information
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} id="ci-1">
                      <div className="section-title">
                        <i className="fa-solid fa-wrench"></i>
                        Technical / Service Bulletins
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Ref
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              MAN-SB-2026-014
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              ME 6S50ME-C8.5
                            </td>
                            <td>
                              Fuel Pump Cam Follower — Inspection at Next OVH
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Review by 15 Jun
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Review
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ALF-TB-2026-008
                            </td>
                            <td>
                              15 May
                            </td>
                            <td>
                              FO Separator
                            </td>
                            <td>
                              Updated bowl gasket torque procedure
                            </td>
                            <td>
                              For Information
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Reviewed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DNV-CN-2026-003
                            </td>
                            <td>
                              01 May
                            </td>
                            <td>
                              BWTS
                            </td>
                            <td>
                              New UV lamp replacement criteria
                            </td>
                            <td>
                              Update PM schedule
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} id="ci-2">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-check"></i>
                        Acknowledgement Log
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Circular
                            </th>
                            <th>
                              Acknowledged By
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Remarks
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              CIR-2026-041
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              Training plan received. 3/E & 4/E courses noted.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-038
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              ER flooding procedures updated in vessel SMS copy.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-035
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              12 May
                            </td>
                            <td>
                              CII measures reviewed. Speed optimization already implemented.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ALF-TB-2026-008
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              18 May
                            </td>
                            <td>
                              Torque values updated in PMS task CDX/TSK/PM-SEP-001.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default CircularsScreen;
