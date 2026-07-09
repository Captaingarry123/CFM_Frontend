import React from 'react';

const LoadDischScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-truck-loading" style={{ color: 'var(--gn)' }}></i>
                    Loading / Discharge Operations
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Reading
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ld'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ld', 0)}>
                    Current Operation
                  </button>
                  <button type="button" className={`tb${(activeTabs['ld'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ld', 1)}>
                    Loading Sequence
                  </button>
                  <button type="button" className={`tb${(activeTabs['ld'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ld', 2)}>
                    Draft / Ullage Readings
                  </button>
                  <button type="button" className={`tb${(activeTabs['ld'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ld', 3)}>
                    SOF (Statement of Facts)
                  </button>
                </div>
                <div className={`tp${(activeTabs['ld'] ?? 0) === 0 ? ' active' : ''}`} id="ld-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Operation
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--gn)' }}>
                        LOADING
                      </div>
                      <div className="sub">
                        Bulk Wheat — Jebel Ali
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Commenced
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--am)' }}>
                        08 Jun
                      </div>
                      <div className="sub">
                        06:00 LT
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Rate
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--bl)' }}>
                        ~500
                      </div>
                      <div className="sub">
                        MT/hour (shore crane)
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        ETC
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--tl)' }}>
                        12 Jun
                      </div>
                      <div className="sub">
                        18:00 LT
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Loading Progress Timeline
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Shift
                      </th>
                      <th>
                        Hold
                      </th>
                      <th>
                        Qty Loaded (MT)
                      </th>
                      <th>
                        Cumulative
                      </th>
                      <th>
                        Weather
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        4,200
                      </td>
                      <td>
                        4,200
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Loading commenced 06:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Night
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        4,100
                      </td>
                      <td>
                        8,300
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        4,200
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Hold 1 completed
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Night
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        4,000
                      </td>
                      <td>
                        16,500
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Shifted to Hold 2
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        4,000
                      </td>
                      <td>
                        20,500
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Night
                      </td>
                      <td>
                        H2/H3
                      </td>
                      <td>
                        4,000/2,200
                      </td>
                      <td>
                        26,700
                      </td>
                      <td>
                        Rain 22:00
                      </td>
                      <td>
                        H2 done. H3 suspended for rain
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        6,500
                      </td>
                      <td>
                        33,200
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Loading resumed 06:00
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ld'] ?? 0) === 1 ? ' active' : ''}`} id="ld-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Loading Sequence Plan
                  </h4>
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--am)' }}></i>
                    Loading sequence approved by Master. All intermediate stability conditions checked and approved.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Step
                      </th>
                      <th>
                        Hold
                      </th>
                      <th>
                        Quantity (MT)
                      </th>
                      <th>
                        Max Draft
                      </th>
                      <th>
                        GM (min)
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
                        Hold 1
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        F: 5.8 A: 7.2
                      </td>
                      <td>
                        1.85m
                      </td>
                      <td>
                        <span className="b gn">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        12,000
                      </td>
                      <td>
                        F: 7.4 A: 8.9
                      </td>
                      <td>
                        1.62m
                      </td>
                      <td>
                        <span className="b gn">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        10,000
                      </td>
                      <td>
                        F: 8.5 A: 9.6
                      </td>
                      <td>
                        1.48m
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        8,000
                      </td>
                      <td>
                        F: 9.2 A: 10.1
                      </td>
                      <td>
                        1.35m
                      </td>
                      <td>
                        <span className="b bl">
                          Next
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Ballast adjust
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        F: 9.4 A: 10.0
                      </td>
                      <td>
                        1.50m
                      </td>
                      <td>
                        <span className="b gy">
                          Final
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ld'] ?? 0) === 2 ? ' active' : ''}`} id="ld-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Draft & Ullage Readings
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Reading Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Reading Type
                      </label>
                      <select>
                        <option>
                          Intermediate
                        </option>
                        <option>
                          Initial Survey
                        </option>
                        <option>
                          Final Survey
                        </option>
                      </select>
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Position
                      </th>
                      <th>
                        Port (m)
                      </th>
                      <th>
                        Starboard (m)
                      </th>
                      <th>
                        Mean (m)
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Forward
                        </strong>
                      </td>
                      <td>
                        <input type="text" value="9.18" style={{ width: '80px' }} />
                      </td>
                      <td>
                        <input type="text" value="9.22" style={{ width: '80px' }} />
                      </td>
                      <td>
                        9.20
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Midship
                        </strong>
                      </td>
                      <td>
                        <input type="text" value="9.55" style={{ width: '80px' }} />
                      </td>
                      <td>
                        <input type="text" value="9.60" style={{ width: '80px' }} />
                      </td>
                      <td>
                        9.58
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Aft
                        </strong>
                      </td>
                      <td>
                        <input type="text" value="10.08" style={{ width: '80px' }} />
                      </td>
                      <td>
                        <input type="text" value="10.12" style={{ width: '80px' }} />
                      </td>
                      <td>
                        10.10
                      </td>
                    </tr>
                  </table>
                  <div className="form-row" style={{ marginTop: '12px' }}>
                    <div className="fi">
                      <label>
                        Trim
                      </label>
                      <input type="text" value="0.90m by stern" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Displacement
                      </label>
                      <input type="text" value="52,400 MT" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Cargo on Board
                      </label>
                      <input type="text" value="33,200 MT" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Record Reading
                  </button>
                </div>
                <div className={`tp${(activeTabs['ld'] ?? 0) === 3 ? ' active' : ''}`} id="ld-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Statement of Facts (SOF)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Event
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Time (LT)
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Vessel arrived anchorage
                      </td>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        14:00
                      </td>
                      <td>
                        Jebel Ali anchorage
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NOR tendered
                      </td>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        14:30
                      </td>
                      <td>
                        Via agent
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vessel shifted to berth
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        04:00
                      </td>
                      <td>
                        Berth #12
                      </td>
                    </tr>
                    <tr>
                      <td>
                        All fast
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        05:00
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway rigged
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        05:15
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hatch opened — Hold 1
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        05:30
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Loading commenced
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        06:00
                      </td>
                      <td>
                        Hold 1
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Loading suspended (rain)
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        22:00
                      </td>
                      <td>
                        Hatches closed
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Loading resumed
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        06:00
                      </td>
                      <td>
                        Hold 3
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-plus"></i>
                      Add SOF Entry
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export SOF
                    </button>
                  </div>
                </div>
              </div>
    </>
  );
};

export default LoadDischScreen;
