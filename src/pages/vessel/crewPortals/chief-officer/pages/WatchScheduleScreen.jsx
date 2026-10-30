import React from 'react';

const WatchScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clock" style={{ color: 'var(--bl)' }}></i>
                    Watch Schedule
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-pen"></i>
                      Edit
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ws', 0)}>
                    Current Watch Bill
                  </button>
                  <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ws', 1)}>
                    Port Watch
                  </button>
                  <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ws', 2)}>
                    Weekly Overtime
                  </button>
                  <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ws', 3)}>
                    Edit Schedule
                  </button>
                </div>
                <div className={`tp${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Sea Watch Bill — Current Voyage
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        OOW
                      </th>
                      <th>
                        Rating 1
                      </th>
                      <th>
                        Rating 2
                      </th>
                      <th>
                        Lookout
                      </th>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          04–08 / 16–20
                        </strong>
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          12–04 / 00–04
                        </strong>
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          08–12 / 20–00
                        </strong>
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                    </tr>
                  </table>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    Bosun B. Osei works day shifts (08:00–17:00). AB 3 doubles as cargo watch when in port.
                  </div>
                </div>
                <div className={`tp${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Watch Bill
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        Duty Officer
                      </th>
                      <th>
                        Duty AB
                      </th>
                      <th>
                        Gangway Watch
                      </th>
                      <th>
                        Cargo Watch
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          00–06
                        </strong>
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          06–12
                        </strong>
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          12–18
                        </strong>
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          18–00
                        </strong>
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                    </tr>
                  </table>
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                    Cargo watch required during all loading/discharge operations per Master's Standing Orders.
                  </div>
                </div>
                <div className={`tp${(activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Weekly Overtime Summary — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Mon
                      </th>
                      <th>
                        Tue
                      </th>
                      <th>
                        Wed
                      </th>
                      <th>
                        Thu
                      </th>
                      <th>
                        Fri
                      </th>
                      <th>
                        Sat
                      </th>
                      <th>
                        Sun
                      </th>
                      <th>
                        Total OT
                      </th>
                    </tr>
                    <tr>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          12.0
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          15.0
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          11.0
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          11.5
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          11.5
                        </strong>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-check"></i>
                      Approve Overtime
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export to Payroll
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} id="ws-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Edit Watch Schedule
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Schedule Type
                      </label>
                      <select>
                        <option>
                          Sea Watch
                        </option>
                        <option>
                          Port Watch
                        </option>
                        <option>
                          Cargo Watch
                        </option>
                        <option>
                          Anchor Watch
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Effective From
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Effective To
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Watch Period
                      </label>
                      <select>
                        <option>
                          04-08 / 16-20
                        </option>
                        <option>
                          12-04 / 00-04
                        </option>
                        <option>
                          08-12 / 20-00
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        OOW
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Rating 1
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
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
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Rating 2 / Lookout
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="e.g., Modified due to cargo operations at Jebel Ali..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save Watch Bill
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-print"></i>
                      Print Watch Bill
                    </button>
                  </div>
                </div>
              </div>
    </>
  );
};

export default WatchScheduleScreen;
