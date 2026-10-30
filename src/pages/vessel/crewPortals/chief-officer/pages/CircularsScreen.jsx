import React from 'react';

const CircularsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bullhorn" style={{ color: 'var(--bl)' }}></i>
                    Circulars & Notices
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cr', 0)}>
                    Company Circulars
                  </button>
                  <button type="button" className={`tb${(activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cr', 1)}>
                    Flag State Notices
                  </button>
                  <button type="button" className={`tb${(activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cr', 2)}>
                    Port State Advisories
                  </button>
                </div>
                <div className={`tp${(activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} id="cr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Company Circulars
                  </h4>
                  <table className="tbl">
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
                        Priority
                      </th>
                      <th>
                        Acknowledged
                      </th>
                    </tr>
                    <tr>
                      <td>
                        CIR-2026-045
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Updated mooring safety guidelines — snap-back zones
                      </td>
                      <td>
                        <span className="b rd">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CIR-2026-044
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        EU ETS compliance requirements — Q3 2026
                      </td>
                      <td>
                        <span className="b bl">
                          Normal
                        </span>
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CIR-2026-043
                      </td>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Revised enclosed space entry procedure
                      </td>
                      <td>
                        <span className="b am">
                          Important
                        </span>
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} id="cr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Flag State Notices — Marshall Islands
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Notice
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        MN 2-011-74
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Amendments to MARPOL Annex VI
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MN 7-044-2
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        SIRE 2.0 Implementation guidance
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} id="cr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port State Advisories
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Region
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Advisory
                      </th>
                      <th>
                        Impact
                      </th>
                    </tr>
                    <tr>
                      <td>
                        EU / Rotterdam
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        Enhanced PSC campaign — fire safety
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Suez Canal
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Updated pilotage requirements
                      </td>
                      <td>
                        <span className="b bl">
                          Low
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default CircularsScreen;
