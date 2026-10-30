import React from 'react';

const OfficialLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-book" style={{ color: 'var(--bl)' }}></i>
                    Official Log Book
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ol', 0)}>
                    Recent Entries
                  </button>
                  <button type="button" className={`tb${(activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ol', 1)}>
                    New Entry
                  </button>
                  <button type="button" className={`tb${(activeTabs['ol'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ol', 2)}>
                    Crew Entries
                  </button>
                </div>
                <div className={`tp${(activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} id="ol-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Official Log Book — Recent Entries
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Entry #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Signed
                      </th>
                    </tr>
                    <tr>
                      <td>
                        OL-2026-089
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Voyage
                      </td>
                      <td>
                        Departed Jebel Ali bound for Rotterdam. Pilot away 0530.
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-2026-088
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Cargo
                      </td>
                      <td>
                        Loading completed all holds. Draft: F 8.2m A 9.1m.
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-2026-087
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Drill
                      </td>
                      <td>
                        Fire drill conducted. All crew participated. Duration 45 min.
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} id="ol-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Log Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Entry Type
                      </label>
                      <select>
                        <option>
                          Voyage
                        </option>
                        <option>
                          Cargo
                        </option>
                        <option>
                          Drill
                        </option>
                        <option>
                          Crew
                        </option>
                        <option>
                          Disciplinary
                        </option>
                        <option>
                          Casualty/Incident
                        </option>
                        <option>
                          Weather
                        </option>
                        <option>
                          Births/Deaths
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Signed By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          Master — Capt. V. Mehta
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Entry Details
                      </label>
                      <textarea placeholder="Enter official log book entry..." rows="5"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Record Entry
                  </button>
                </div>
                <div className={`tp${(activeTabs['ol'] ?? 0) === 2 ? ' active' : ''}`} id="ol-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Crew-Related Entries
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Person
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Sign On
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        Joined vessel at Jebel Ali. CDC #MH-4521.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Sign Off
                      </td>
                      <td>
                        OS R. Fernandez
                      </td>
                      <td>
                        Signed off for leave at Singapore.
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default OfficialLogScreen;
