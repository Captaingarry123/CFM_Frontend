import React from 'react';

const PortOpsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-anchor" style={{ color: 'var(--cy)' }}></i>
                        Port Operations
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-clipboard-list"></i>
                          Arrival Prep
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['pop'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pop', 0)}>
                        Arrival Checklist
                      </button>
                      <button type="button" className={`tb${(activeTabs['pop'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pop', 1)}>
                        Departure Checklist
                      </button>
                      <button type="button" className={`tb${(activeTabs['pop'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pop', 2)}>
                        Cargo Operations
                      </button>
                      <button type="button" className={`tb${(activeTabs['pop'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pop', 3)}>
                        Port Contacts
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pop'] ?? 0) === 0 ? ' active' : ''}`} id="pop-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Pre-Arrival Checklist — Fujairah (Jun 4)
                      </h4>
                      <ul className="checklist">
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Port entry docs prepared (crew list, stores list, arms & ammo)
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Pilot card updated
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Wheelhouse poster current
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Engine on standby time confirmed with C/E
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Mooring plan confirmed with C/O
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          ISPS pre-arrival notification sent
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Agent confirmed — Sharaf Shipping
                        </li>
                        <li>
                          <div className="ck pending">
                            <i className="fa-solid fa-clock"></i>
                          </div>
                          Night orders issued for approach
                        </li>
                        <li>
                          <div className="ck"></div>
                          Anchoring equipment tested (if anchorage)
                        </li>
                        <li>
                          <div className="ck"></div>
                          Fenders and mooring lines ready
                        </li>
                        <li>
                          <div className="ck"></div>
                          Gangway prepared
                        </li>
                      </ul>
                      <h4 style={{ marginTop: '14px' }}>
                        Arrival Details
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" defaultValue="Fujairah OPL" />
                        </div>
                        <div className="fi">
                          <label>
                            ETA
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Pilot Boarding Time
                          </label>
                          <input type="time" defaultValue="05:30" />
                        </div>
                        <div className="fi">
                          <label>
                            Berth / Anchorage
                          </label>
                          <input type="text" placeholder="e.g., Berth Alpha-3" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Complete Arrival Checklist
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pop'] ?? 0) === 1 ? ' active' : ''}`} id="pop-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Pre-Departure Checklist
                      </h4>
                      <ul className="checklist">
                        <li>
                          <div className="ck"></div>
                          All cargo operations completed
                        </li>
                        <li>
                          <div className="ck"></div>
                          Loading/discharge documents signed
                        </li>
                        <li>
                          <div className="ck"></div>
                          Draft survey completed
                        </li>
                        <li>
                          <div className="ck"></div>
                          Stability calculations verified
                        </li>
                        <li>
                          <div className="ck"></div>
                          All crew on board (head count)
                        </li>
                        <li>
                          <div className="ck"></div>
                          Stores/provisions received and secured
                        </li>
                        <li>
                          <div className="ck"></div>
                          Port clearance obtained
                        </li>
                        <li>
                          <div className="ck"></div>
                          Navigation equipment tested
                        </li>
                        <li>
                          <div className="ck"></div>
                          Engine room ready for sea
                        </li>
                        <li>
                          <div className="ck"></div>
                          Weather forecast reviewed
                        </li>
                        <li>
                          <div className="ck"></div>
                          Passage plan briefed
                        </li>
                        <li>
                          <div className="ck"></div>
                          Gangway secured / pilot ladder rigged
                        </li>
                      </ul>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" defaultValue="Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            ETD
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Next Port
                          </label>
                          <input type="text" placeholder="e.g., Khalifa Port" />
                        </div>
                        <div className="fi">
                          <label>
                            Draft F/A (m)
                          </label>
                          <input type="text" placeholder="e.g., 12.5 / 13.2" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Complete & Depart
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pop'] ?? 0) === 2 ? ' active' : ''}`} id="pop-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Cargo Operations Log
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Operation
                          </th>
                          <th>
                            Cargo
                          </th>
                          <th>
                            Quantity (MT)
                          </th>
                          <th>
                            Tank
                          </th>
                          <th>
                            Rate
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text2)' }}>
                            Cargo operations will begin at Fujairah on Jun 4.
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Cargo Operation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Operation Type
                          </label>
                          <select>
                            <option>
                              Loading
                            </option>
                            <option>
                              Discharging
                            </option>
                            <option>
                              STS Transfer
                            </option>
                            <option>
                              Tank Cleaning
                            </option>
                            <option>
                              Gas Freeing
                            </option>
                            <option>
                              Inerting
                            </option>
                            <option>
                              Crude Oil Washing
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Cargo Type
                          </label>
                          <input type="text" placeholder="e.g., HSFO, Crude, ULSD" />
                        </div>
                        <div className="fi">
                          <label>
                            Start Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            End Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Quantity (MT)
                          </label>
                          <input type="number" placeholder="e.g., 45000" />
                        </div>
                        <div className="fi">
                          <label>
                            Loading Rate (MT/hr)
                          </label>
                          <input type="number" placeholder="e.g., 2500" />
                        </div>
                        <div className="fi">
                          <label>
                            Tanks Used
                          </label>
                          <input type="text" placeholder="e.g., 1C, 2P, 2S, 3C" />
                        </div>
                        <div className="fi">
                          <label>
                            Specific Gravity
                          </label>
                          <input type="number" step="0.001" placeholder="e.g., 0.980" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Remarks
                          </label>
                          <textarea placeholder="Operation notes, stoppages, incidents..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Save Cargo Log Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pop'] ?? 0) === 3 ? ' active' : ''}`} id="pop-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Port Contacts — Fujairah
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Role
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Company
                          </th>
                          <th>
                            Phone
                          </th>
                          <th>
                            Email
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Agent
                            </strong>
                          </td>
                          <td>
                            Ahmed Al-Rashid
                          </td>
                          <td>
                            Sharaf Shipping
                          </td>
                          <td>
                            +971-50-1234567
                          </td>
                          <td>
                            ahmed@sharafshipping.ae
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Pilot Station
                            </strong>
                          </td>
                          <td>
                            VTS Fujairah
                          </td>
                          <td>
                            Port Authority
                          </td>
                          <td>
                            +971-9-2222000
                          </td>
                          <td>
                            vts@fujport.ae
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Terminal
                            </strong>
                          </td>
                          <td>
                            VOPAK Terminal
                          </td>
                          <td>
                            VOPAK Fujairah
                          </td>
                          <td>
                            +971-9-2223000
                          </td>
                          <td>
                            ops@vopak.ae
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Surveyor
                            </strong>
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            SGS
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            TBD
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Add Port Contact
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" defaultValue="Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Role
                          </label>
                          <select>
                            <option>
                              Agent
                            </option>
                            <option>
                              Terminal
                            </option>
                            <option>
                              Pilot Station
                            </option>
                            <option>
                              Surveyor
                            </option>
                            <option>
                              Bunker Supplier
                            </option>
                            <option>
                              Immigration
                            </option>
                            <option>
                              Customs
                            </option>
                            <option>
                              Port Health
                            </option>
                            <option>
                              Ship Chandler
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Name
                          </label>
                          <input type="text" placeholder="Contact name" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Company
                          </label>
                          <input type="text" placeholder="Company name" />
                        </div>
                        <div className="fi">
                          <label>
                            Phone
                          </label>
                          <input type="text" placeholder="+971-..." />
                        </div>
                        <div className="fi">
                          <label>
                            Email
                          </label>
                          <input type="email" placeholder="email@company.com" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Save Contact
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default PortOpsScreen;
