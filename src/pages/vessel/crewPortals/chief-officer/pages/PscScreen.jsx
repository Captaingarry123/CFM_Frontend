import React from 'react';

const PscScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--bl)' }}></i>
                    PSC Readiness
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pc', 0)}>
                    PSC Checklist
                  </button>
                  <button type="button" className={`tb${(activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pc', 1)}>
                    Deficiency Status
                  </button>
                  <button type="button" className={`tb${(activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pc', 2)}>
                    Inspection History
                  </button>
                </div>
                <div className={`tp${(activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} id="pc-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Readiness Score
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        94%
                      </div>
                      <div className="sub">
                        Above fleet avg (89%)
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Open Deficiencies
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        2
                      </div>
                      <div className="sub">
                        From last inspection
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Last PSC
                      </h4>
                      <div className="val" style={{ fontSize: '18px', color: 'var(--bl)' }}>
                        Apr 2026
                      </div>
                      <div className="sub">
                        Singapore — no detention
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    PSC Pre-Inspection Checklist — C/O Responsibilities
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Check
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        LSA Equipment
                      </td>
                      <td>
                        All lifebuoys, life rafts, immersion suits in place
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FFA Equipment
                      </td>
                      <td>
                        Fire extinguishers, BA sets, fire hoses
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Muster List
                      </td>
                      <td>
                        Posted, current revision, all crew assigned
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Plan
                      </td>
                      <td>
                        Posted at bridge, ECR, mess, corridors
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Drills
                      </td>
                      <td>
                        All drills current — records available
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="text" value="Abandon ship drill overdue" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Condition
                      </td>
                      <td>
                        No corrosion, scuppers clear, markings visible
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Equipment
                      </td>
                      <td>
                        Good condition, snap-back zones marked
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation Lights
                      </td>
                      <td>
                        All working, spare bulbs available
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Securing
                      </td>
                      <td>
                        CSM available, lashings inspected
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MARPOL
                      </td>
                      <td>
                        ORB, GRB up to date, decals present
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check-double"></i>
                    Mark All Complete
                  </button>
                </div>
                <div className={`tp${(activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} id="pc-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Open Deficiencies from Last PSC
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Code
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Convention
                      </th>
                      <th>
                        Rectification Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01315
                      </td>
                      <td>
                        Emergency lighting — 2 units not working in engine room
                      </td>
                      <td>
                        SOLAS
                      </td>
                      <td>
                        30 Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        07125
                      </td>
                      <td>
                        Fire hose at station #4 — nozzle needs replacement
                      </td>
                      <td>
                        SOLAS II-2
                      </td>
                      <td>
                        30 Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          Ordered
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} id="pc-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    PSC Inspection History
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
                    </tr>
                    <tr>
                      <td>
                        Apr 2026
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
                        2
                      </td>
                      <td>
                        <span className="b gn">
                          No
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        ILT
                      </td>
                      <td>
                        More Detailed
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="b gn">
                          No
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oct 2025
                      </td>
                      <td>
                        Busan
                      </td>
                      <td>
                        KOMSA
                      </td>
                      <td>
                        Initial
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="b gn">
                          No
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default PscScreen;
