import React from 'react';

const VoyageScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-route" style={{ color: 'var(--bl)' }}></i>
                    Voyage Planning
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('vp', 0)}>
                    Current Voyage
                  </button>
                  <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('vp', 1)}>
                    Passage Plan
                  </button>
                  <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('vp', 2)}>
                    Weather Routing
                  </button>
                  <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('vp', 3)}>
                    Port Information
                  </button>
                </div>
                <div className={`tp${(activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} id="vp-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Current Voyage
                      </h4>
                      <div className="val" style={{ fontSize: '16px', color: 'var(--bl)' }}>
                        V-2026-014
                      </div>
                      <div className="sub">
                        Jebel Ali → Rotterdam
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        ETA Next Port
                      </h4>
                      <div className="val" style={{ fontSize: '16px', color: 'var(--gn)' }}>
                        28 Jun 12:00
                      </div>
                      <div className="sub">
                        Rotterdam
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Distance Remaining
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        4,820
                      </div>
                      <div className="sub">
                        NM
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Avg Speed
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        12.5
                      </div>
                      <div className="sub">
                        kts (eco)
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Voyage Legs
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Leg
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        To
                      </th>
                      <th>
                        Dist (NM)
                      </th>
                      <th>
                        ETA
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        Suez Canal
                      </td>
                      <td>
                        1,340
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="b gn">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Suez Canal
                      </td>
                      <td>
                        Gibraltar
                      </td>
                      <td>
                        1,980
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="b bl">
                          In Transit
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Gibraltar
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        1,500
                      </td>
                      <td>
                        28 Jun
                      </td>
                      <td>
                        <span className="b gy">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} id="vp-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Passage Plan — C/O Review
                  </h4>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    C/O prepares the passage plan. Master approves before departure.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        WP
                      </th>
                      <th>
                        Name
                      </th>
                      <th>
                        Lat
                      </th>
                      <th>
                        Lon
                      </th>
                      <th>
                        Course
                      </th>
                      <th>
                        Dist
                      </th>
                      <th>
                        Speed
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Jebel Ali Pilot Station
                      </td>
                      <td>
                        25°00.0N
                      </td>
                      <td>
                        55°06.0E
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Pilot boarding
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Gulf of Oman
                      </td>
                      <td>
                        25°20.0N
                      </td>
                      <td>
                        56°30.0E
                      </td>
                      <td>
                        065°
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        12.5
                      </td>
                      <td>
                        TSS
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Strait of Hormuz
                      </td>
                      <td>
                        26°34.0N
                      </td>
                      <td>
                        56°15.0E
                      </td>
                      <td>
                        330°
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        12.0
                      </td>
                      <td>
                        High traffic
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Arabian Sea
                      </td>
                      <td>
                        23°00.0N
                      </td>
                      <td>
                        60°00.0E
                      </td>
                      <td>
                        245°
                      </td>
                      <td>
                        340
                      </td>
                      <td>
                        12.5
                      </td>
                      <td>
                        Open sea
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save Plan
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit to Master
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} id="vp-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Weather Routing
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Region
                      </th>
                      <th>
                        Wind
                      </th>
                      <th>
                        Sea State
                      </th>
                      <th>
                        Swell
                      </th>
                      <th>
                        Visibility
                      </th>
                      <th>
                        Advisory
                      </th>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        Arabian Sea
                      </td>
                      <td>
                        SW 15-20 kts
                      </td>
                      <td>
                        Moderate (2-3m)
                      </td>
                      <td>
                        SW 2m
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="b gn">
                          Clear
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Gulf of Aden
                      </td>
                      <td>
                        SW 20-25 kts
                      </td>
                      <td>
                        Rough (3-4m)
                      </td>
                      <td>
                        SW 3m
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="b am">
                          Caution
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        Red Sea (N)
                      </td>
                      <td>
                        NW 10-15 kts
                      </td>
                      <td>
                        Slight (1-2m)
                      </td>
                      <td>
                        NW 1m
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="b gn">
                          Clear
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} id="vp-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Information — Rotterdam
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Port
                        </strong>
                      </td>
                      <td>
                        Rotterdam, Netherlands
                      </td>
                      <td>
                        <strong>
                          UNLOCODE
                        </strong>
                      </td>
                      <td>
                        NLRTM
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Terminal
                        </strong>
                      </td>
                      <td>
                        Europoort — Berth 7
                      </td>
                      <td>
                        <strong>
                          Max Draft
                        </strong>
                      </td>
                      <td>
                        14.5m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Tidal Range
                        </strong>
                      </td>
                      <td>
                        1.8m
                      </td>
                      <td>
                        <strong>
                          Pilotage
                        </strong>
                      </td>
                      <td>
                        Compulsory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Agent
                        </strong>
                      </td>
                      <td>
                        Inchcape Netherlands
                      </td>
                      <td>
                        <strong>
                          Contact
                        </strong>
                      </td>
                      <td>
                        +31 10 456 7890
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Port Requirements
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Requirement
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        EU MRV Report
                      </td>
                      <td>
                        <span className="b gn">
                          Submitted
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EU ETS Compliance
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ballast Water — D-2 Standard
                      </td>
                      <td>
                        <span className="b gn">
                          BWTS operational
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ISPS Pre-Arrival
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default VoyageScreen;
