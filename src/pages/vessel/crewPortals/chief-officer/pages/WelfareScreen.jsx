import React from 'react';

const WelfareScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-heart" style={{ color: 'var(--rd)' }}></i>
                    Crew Welfare
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['cw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cw', 0)}>
                    Welfare Dashboard
                  </button>
                  <button type="button" className={`tb${(activeTabs['cw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cw', 1)}>
                    Activities
                  </button>
                  <button type="button" className={`tb${(activeTabs['cw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cw', 2)}>
                    Provisions
                  </button>
                  <button type="button" className={`tb${(activeTabs['cw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cw', 3)}>
                    Feedback
                  </button>
                </div>
                <div className={`tp${(activeTabs['cw'] ?? 0) === 0 ? ' active' : ''}`} id="cw-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Morale Index
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        4.2/5
                      </div>
                      <div className="sub">
                        Latest survey avg
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Shore Leave Days
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        12
                      </div>
                      <div className="sub">
                        This voyage (total crew)
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Internet Credit
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        85%
                      </div>
                      <div className="sub">
                        Monthly allocation remaining
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Provisions
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        28 days
                      </div>
                      <div className="sub">
                        Fresh provisions stock
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Crew Welfare Tracker
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Checked
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Accommodation
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        All cabins inspected — satisfactory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Food & Water
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Menu varied, fresh fruit available
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Recreation
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        06 Jun
                      </td>
                      <td>
                        Gym equipment maintained, TV/WiFi working
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE Supply
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Adequate stock all sizes
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cw'] ?? 0) === 1 ? ' active' : ''}`} id="cw-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Planned Welfare Activities
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Organized By
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        BBQ on deck (weather permitting)
                      </td>
                      <td>
                        C/O + Cook
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 Jun
                      </td>
                      <td>
                        Movie night — mess room
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        28 Jun
                      </td>
                      <td>
                        Shore leave — Rotterdam
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cw'] ?? 0) === 2 ? ' active' : ''}`} id="cw-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Provisions Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Stock (days)
                      </th>
                      <th>
                        Next Supply
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fresh vegetables
                      </td>
                      <td>
                        14
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        <span className="b am">
                          Order placed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fresh fruit
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        <span className="b am">
                          Order placed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Meat/Poultry
                      </td>
                      <td>
                        21
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        <span className="b gn">
                          Adequate
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dry stores
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fresh water
                      </td>
                      <td>
                        30+
                      </td>
                      <td>
                        FW generator running
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cw'] ?? 0) === 3 ? ' active' : ''}`} id="cw-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Anonymous Crew Feedback
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Feedback
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        Food
                      </td>
                      <td>
                        Request more variety in lunch menu
                      </td>
                      <td>
                        Discussed with Cook — new rotation planned
                      </td>
                    </tr>
                    <tr>
                      <td>
                        02 Jun
                      </td>
                      <td>
                        Recreation
                      </td>
                      <td>
                        Treadmill belt needs replacement
                      </td>
                      <td>
                        Ordered — delivery at Rotterdam
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Submit Feedback
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Food
                        </option>
                        <option>
                          Accommodation
                        </option>
                        <option>
                          Recreation
                        </option>
                        <option>
                          Work Hours
                        </option>
                        <option>
                          Safety
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="fi" style={{ gridColumn: '2/-1' }}>
                      <label>
                        Feedback
                      </label>
                      <textarea placeholder="Your feedback (anonymous)..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit
                  </button>
                </div>
              </div>
    </>
  );
};

export default WelfareScreen;
