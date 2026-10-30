import React from 'react';

const SuptLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-user-tie" style={{ color: 'var(--am)' }}></i>
                    Superintendent Link
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sl', 0)}>
                    Superintendent Info
                  </button>
                  <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sl', 1)}>
                    Pending Items
                  </button>
                  <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sl', 2)}>
                    Meeting Notes
                  </button>
                </div>
                <div className={`tp${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} id="sl-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Fleet Superintendent
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Name
                        </strong>
                      </td>
                      <td>
                        Capt. R. Nakamura
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Email
                        </strong>
                      </td>
                      <td>
                        r.nakamura@DexCentral-shipping.com
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Phone
                        </strong>
                      </td>
                      <td>
                        +65 9123 4567
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Last Visit
                        </strong>
                      </td>
                      <td>
                        Singapore — 01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Next Visit
                        </strong>
                      </td>
                      <td>
                        Rotterdam — 28 Jun 2026 (planned)
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} id="sl-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pending Items with Superintendent
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Target Date
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch #3 brake band — spares
                      </td>
                      <td>
                        Technical
                      </td>
                      <td>
                        <span className="b am">
                          Awaiting parts
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire hose nozzle station #4
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <span className="b am">
                          Ordered
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Treadmill belt replacement
                      </td>
                      <td>
                        Welfare
                      </td>
                      <td>
                        <span className="b bl">
                          Ordered
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crane wire certificate renewal
                      </td>
                      <td>
                        Technical
                      </td>
                      <td>
                        <span className="b gn">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} id="sl-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Superintendent Visit Notes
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
                        Key Discussion Points
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        Crew performance review. PMS status. Upcoming drydock planning (2027). Cargo crane maintenance.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Busan
                      </td>
                      <td>
                        Hull coating inspection. Ballast water system commissioning. Safety equipment survey.
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default SuptLinkScreen;
