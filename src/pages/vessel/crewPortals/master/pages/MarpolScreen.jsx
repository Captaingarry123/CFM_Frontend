import React from 'react';
import EnvironmentalMarpolScreen from '../../../../../components/environmental/EnvironmentalMarpolScreen';

const MarpolScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
      <div style={{ marginBottom: '24px' }}>
        <EnvironmentalMarpolScreen
          preset="master"
          title="MARPOL Operations & Vessel Execution"
          subtitle="Vessel Master execution portal — Complete approved records to cascade crew & notify crewing office"
          embedded
        />
      </div>

      <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                        MARPOL / Environmental Logs
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-g tbtn-sm">
                          <i className="fa-solid fa-leaf"></i>
                          Compliance Report
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['mrp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mrp', 0)}>
                        Oil Record Book
                      </button>
                      <button type="button" className={`tb${(activeTabs['mrp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mrp', 1)}>
                        Garbage Record
                      </button>
                      <button type="button" className={`tb${(activeTabs['mrp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mrp', 2)}>
                        Ballast Water
                      </button>
                      <button type="button" className={`tb${(activeTabs['mrp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mrp', 3)}>
                        MARPOL Compliance
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mrp'] ?? 0) === 0 ? ' active' : ''}`} id="mrp-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Oil Record Book (ORB) — Part I & II
                      </h4>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-leaf" style={{ color: '#2E7D32' }}></i>
                        ORB is a mandatory document under MARPOL Annex I. All oil operations must be recorded immediately.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Code
                          </th>
                          <th>
                            Operation
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            Signed By
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            C.12.1
                          </td>
                          <td>
                            Bilge water transfer to holding tank
                          </td>
                          <td>
                            1.2 m³ from ER bilge to slop tank
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            D.15
                          </td>
                          <td>
                            OWS operation
                          </td>
                          <td>
                            0.8 m³ processed through OWS. Discharge &lt;15ppm confirmed.
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            C.11.3
                          </td>
                          <td>
                            Fuel oil transfer
                          </td>
                          <td>
                            Transfer HFO from storage to settling tank — 25 MT
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        New ORB Entry
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            ORB Code
                          </label>
                          <select>
                            <option>
                              C.11 — Fuel Oil Transfer
                            </option>
                            <option>
                              C.12 — Bilge Water
                            </option>
                            <option>
                              D.13 — Oily Water Separator
                            </option>
                            <option>
                              D.14 — Sludge Disposal
                            </option>
                            <option>
                              D.15 — OWS Discharge
                            </option>
                            <option>
                              I — Ballast/Cleaning (Part II)
                            </option>
                            <option>
                              J — Cargo Loading
                            </option>
                            <option>
                              K — Cargo Transfer
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Operation Description
                          </label>
                          <input type="text" placeholder="Brief description" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Details
                          </label>
                          <textarea placeholder="Full details of the oil operation including quantities, tank numbers, and disposal method..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Quantity (m³ or MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            Signed By
                          </label>
                          <select>
                            <option>
                              C/E Rajendra
                            </option>
                            <option>
                              2/E Hassan
                            </option>
                            <option>
                              3/E Petrov
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mrp'] ?? 0) === 1 ? ' active' : ''}`} id="mrp-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Garbage Record Book (GRB)
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Quantity
                          </th>
                          <th>
                            Disposal Method
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            A — Plastics
                          </td>
                          <td>
                            Domestic plastic waste
                          </td>
                          <td>
                            0.3 m³
                          </td>
                          <td>
                            Retained on board
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            C — Domestic waste
                          </td>
                          <td>
                            Food waste, paper
                          </td>
                          <td>
                            0.5 m³
                          </td>
                          <td>
                            Landed to reception — Jebel Ali
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            F — Operational waste
                          </td>
                          <td>
                            Oily rags, filters
                          </td>
                          <td>
                            0.2 m³
                          </td>
                          <td>
                            Landed to reception — Jebel Ali
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        New Garbage Record Entry
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              A — Plastics
                            </option>
                            <option>
                              B — Food waste
                            </option>
                            <option>
                              C — Domestic waste
                            </option>
                            <option>
                              D — Cooking oil
                            </option>
                            <option>
                              E — Incinerator ash
                            </option>
                            <option>
                              F — Operational waste
                            </option>
                            <option>
                              I — E-waste
                            </option>
                            <option>
                              J — Cargo residues (HME)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Quantity (m³)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fi">
                          <label>
                            Disposal Method
                          </label>
                          <select>
                            <option>
                              Landed to port reception
                            </option>
                            <option>
                              Retained on board
                            </option>
                            <option>
                              Discharged to sea (permitted)
                            </option>
                            <option>
                              Incinerated
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mrp'] ?? 0) === 2 ? ' active' : ''}`} id="mrp-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Ballast Water Management
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-water" style={{ color: '#06122B' }}></i>
                        <strong>
                          BWM Convention:
                        </strong>
                        BWMS Type: UV Treatment System | Status: Operational | Last Performance Test: May 15, 2026
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Operation
                          </th>
                          <th>
                            Tank
                          </th>
                          <th>
                            Volume (m³)
                          </th>
                          <th>
                            Position
                          </th>
                          <th>
                            Method
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            De-ballasting
                          </td>
                          <td>
                            WBT 2P, 2S
                          </td>
                          <td>
                            5,200
                          </td>
                          <td>
                            Jebel Ali berth
                          </td>
                          <td>
                            BWMS Treated
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            Ballasting
                          </td>
                          <td>
                            WBT 1P, 1S, 2P, 2S
                          </td>
                          <td>
                            12,500
                          </td>
                          <td>
                            24°55'N 54°58'E
                          </td>
                          <td>
                            BWMS Treated
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Ballast Operation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Operation
                          </label>
                          <select>
                            <option>
                              Ballasting
                            </option>
                            <option>
                              De-ballasting
                            </option>
                            <option>
                              Internal Transfer
                            </option>
                            <option>
                              Exchange (Sequential)
                            </option>
                            <option>
                              Exchange (Flow-through)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Tanks
                          </label>
                          <input type="text" placeholder="e.g., WBT 1P, 1S" />
                        </div>
                        <div className="fi">
                          <label>
                            Volume (m³)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fi">
                          <label>
                            Position
                          </label>
                          <input type="text" placeholder="Lat/Lon or Port name" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Treatment Method
                          </label>
                          <select>
                            <option>
                              BWMS — UV Treatment
                            </option>
                            <option>
                              Exchange — Sequential
                            </option>
                            <option>
                              Exchange — Flow-through
                            </option>
                            <option>
                              Port Reception
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            BWMS Status
                          </label>
                          <select>
                            <option>
                              Operational — Treated
                            </option>
                            <option>
                              Bypass — Approval Required
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mrp'] ?? 0) === 3 ? ' active' : ''}`} id="mrp-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        MARPOL Compliance Summary
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            MARPOL Annex
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Last Audit
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Annex I
                          </td>
                          <td>
                            Oil Pollution Prevention
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            ORB current, OWS operational, IOPP valid
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex II
                          </td>
                          <td>
                            Noxious Liquid Substances
                          </td>
                          <td>
                            <span className="b gy">
                              N/A
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Not carrying NLS cargo
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex IV
                          </td>
                          <td>
                            Sewage
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            STP operational
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex V
                          </td>
                          <td>
                            Garbage
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            GRB current, GMP posted
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex VI
                          </td>
                          <td>
                            Air Pollution
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            IAPP valid, fuel 0.5% S compliant
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BWM Conv.
                          </td>
                          <td>
                            Ballast Water
                          </td>
                          <td>
                            <span className="b gn">
                              Compliant
                            </span>
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            BWMS operational, BWM cert valid
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default MarpolScreen;
