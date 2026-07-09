import React from 'react';

const DeckMaintScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-wrench" style={{ color: 'var(--tl)' }}></i>
                    Deck Maintenance
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New WO
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['dm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dm', 0)}>
                    Work Orders
                  </button>
                  <button type="button" className={`tb${(activeTabs['dm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dm', 1)}>
                    Painting Schedule
                  </button>
                  <button type="button" className={`tb${(activeTabs['dm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dm', 2)}>
                    Deck Inspection
                  </button>
                  <button type="button" className={`tb${(activeTabs['dm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dm', 3)}>
                    New Work Order
                  </button>
                </div>
                <div className={`tp${(activeTabs['dm'] ?? 0) === 0 ? ' active' : ''}`} id="dm-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Open Work Orders
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        14
                      </div>
                      <div className="sub">
                        5 high priority
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Completed This Month
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        22
                      </div>
                      <div className="sub">
                        88% completion rate
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Overdue
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        3
                      </div>
                      <div className="sub">
                        Pending parts/weather
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Man-Hours Used
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        186
                      </div>
                      <div className="sub">
                        This month
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Active Deck Work Orders
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        WO #
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Assigned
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
                        DK-401
                      </td>
                      <td>
                        Hatch cover rubber seal replacement — Hold 2
                      </td>
                      <td>
                        Main Deck
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Bosun + AB1
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-402
                      </td>
                      <td>
                        Mooring winch brake band — fwd
                      </td>
                      <td>
                        Forecastle
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Bosun + AB2
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-403
                      </td>
                      <td>
                        Lifeboat davit greasing
                      </td>
                      <td>
                        Boat Deck
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        AB3
                      </td>
                      <td>
                        20 Jun
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-404
                      </td>
                      <td>
                        Fire hydrant cap replacement — aft
                      </td>
                      <td>
                        Poop Deck
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        AB1
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-405
                      </td>
                      <td>
                        Anchor chain marking at 30m intervals
                      </td>
                      <td>
                        Chain Locker
                      </td>
                      <td>
                        <span className="b bl">
                          Low
                        </span>
                      </td>
                      <td>
                        Bosun + OS
                      </td>
                      <td>
                        25 Jun
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dm'] ?? 0) === 1 ? ' active' : ''}`} id="dm-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Painting Schedule — Current Quarter
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Planned
                      </th>
                      <th>
                        Weather Window
                      </th>
                      <th>
                        Est. Man-Hours
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Forecastle deck & fittings
                      </td>
                      <td>
                        Touch-up (anti-corrosive + topcoat)
                      </td>
                      <td>
                        Week 24
                      </td>
                      <td>
                        Clear, calm
                      </td>
                      <td>
                        24h
                      </td>
                      <td>
                        <span className="b am">
                          This Week
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Accommodation exterior — Port
                      </td>
                      <td>
                        Full repaint
                      </td>
                      <td>
                        Week 25
                      </td>
                      <td>
                        Clear, calm
                      </td>
                      <td>
                        40h
                      </td>
                      <td>
                        <span className="b bl">
                          Next Week
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mast & rigging
                      </td>
                      <td>
                        Touch-up
                      </td>
                      <td>
                        Week 26
                      </td>
                      <td>
                        Calm sea
                      </td>
                      <td>
                        16h
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hatch coamings — all holds
                      </td>
                      <td>
                        Anti-corrosive
                      </td>
                      <td>
                        Week 27
                      </td>
                      <td>
                        In port
                      </td>
                      <td>
                        32h
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Paint Stock
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Paint Type
                      </th>
                      <th>
                        Stock (L)
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Anti-corrosive primer (red)
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        50
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Topcoat — grey
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        40
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Topcoat — white
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        40
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck paint — green
                      </td>
                      <td>
                        60
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Boot-top — black
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dm'] ?? 0) === 2 ? ' active' : ''}`} id="dm-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck Inspection Checklist
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Inspection Area
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck — Port
                        </option>
                        <option>
                          Main Deck — Starboard
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Bridge Wings
                        </option>
                        <option>
                          Accommodation — External
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Inspection Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Inspected By
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Action Required
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Deck plating — corrosion
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Poor — action needed
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Scuppers & freeing ports
                      </td>
                      <td>
                        <select>
                          <option>
                            Clear
                          </option>
                          <option>
                            Partially blocked
                          </option>
                          <option>
                            Blocked — clear immediately
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Handrails & guardrails
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Damaged — repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck lighting
                      </td>
                      <td>
                        <select>
                          <option>
                            All working
                          </option>
                          <option>
                            Partial
                          </option>
                          <option>
                            Not working
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ventilators
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Damaged
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Save Inspection
                  </button>
                </div>
                <div className={`tp${(activeTabs['dm'] ?? 0) === 3 ? ' active' : ''}`} id="dm-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Deck Work Order
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Task Description
                      </label>
                      <input type="text" placeholder="e.g., Replace mooring rope #3 — fwd spring" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Bridge
                        </option>
                        <option>
                          Accommodation
                        </option>
                        <option>
                          Cargo Holds
                        </option>
                        <option>
                          Chain Locker
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Low
                        </option>
                        <option>
                          Medium
                        </option>
                        <option>
                          High
                        </option>
                        <option>
                          Critical
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Assign To
                      </label>
                      <select>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Due Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Est. Man-Hours
                      </label>
                      <input type="number" placeholder="e.g., 4" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Materials Required
                      </label>
                      <textarea placeholder="List materials, spare parts, tools needed..."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Safety Precautions
                      </label>
                      <textarea placeholder="PPE, permits, risk assessment reference..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-plus"></i>
                    Create Work Order
                  </button>
                </div>
              </div>
    </>
  );
};

export default DeckMaintScreen;
