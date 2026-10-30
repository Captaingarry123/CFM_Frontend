import React from 'react';

const MarpolScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-leaf" style={{ color: 'var(--ok)' }}></i>
                        Environmental / MARPOL
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mp', 0)}>
                        ORB Part I & II
                      </button>
                      <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mp', 1)}>
                        Garbage Record Book
                      </button>
                      <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mp', 2)}>
                        BWM Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mp', 3)}>
                        Emissions & SEEMP
                      </button>
                      <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('mp', 4)}>
                        Compliance Summary
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                      <div className="section-title">
                        <i className="fa-solid fa-oil-can"></i>
                        Oil Record Book — Part I (Machinery) & Part II (Cargo)
                      </div>
                      <div className="sub-title">
                        Part I — Recent Entries
                      </div>
                      <table className="tbl">
                        <thead>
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
                              Tank
                            </th>
                            <th>
                              Quantity
                            </th>
                            <th>
                              Signed By
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              C.11.1
                            </td>
                            <td>
                              Transfer of oily bilge water to slop tank
                            </td>
                            <td>
                              ER Bilge → Slop
                            </td>
                            <td>
                              1.2 m³
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              D.13
                            </td>
                            <td>
                              Bunkering — VLSFO received
                            </td>
                            <td>
                              FO Storage #2
                            </td>
                            <td>
                              285 MT
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              C.12.1
                            </td>
                            <td>
                              Disposal of oil residue (sludge)
                            </td>
                            <td>
                              Sludge Tk → Shore
                            </td>
                            <td>
                              8.4 m³
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              C.11.3
                            </td>
                            <td>
                              Discharge through OWS
                            </td>
                            <td>
                              Bilge Well → OWS → Sea
                            </td>
                            <td>
                              2.1 m³
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          New ORB Entry
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            ORB Code
                          </label>
                          <select>
                            <option>
                              C.11.1 — Internal transfer of bilge water
                            </option>
                            <option>
                              C.11.3 — Discharge through OWS
                            </option>
                            <option>
                              C.12.1 — Disposal of oil residue
                            </option>
                            <option>
                              D.13 — Bunkering
                            </option>
                            <option>
                              D.15 — Fuel oil status
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Signed By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Tank / Source
                          </label>
                          <input type="text" placeholder="e.g. ER Bilge → Slop Tank" />
                        </div>
                        <div className="fg">
                          <label>
                            Quantity
                          </label>
                          <input type="text" placeholder="e.g. 1.2 m³" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Details of operation..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit ORB Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                      <div className="section-title">
                        <i className="fa-solid fa-trash-can"></i>
                        Garbage Record Book (MARPOL Annex V)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Cat.
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Disposal Method
                            </th>
                            <th>
                              Qty (m³)
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Signed
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              A
                            </td>
                            <td>
                              Plastics
                            </td>
                            <td>
                              Landed ashore
                            </td>
                            <td>
                              0.8
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              C/O
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              B
                            </td>
                            <td>
                              Food waste
                            </td>
                            <td>
                              Discharged at sea (>12nm)
                            </td>
                            <td>
                              0.3
                            </td>
                            <td>
                              01°N 104°E
                            </td>
                            <td>
                              C/O
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              C
                            </td>
                            <td>
                              Domestic waste
                            </td>
                            <td>
                              Incinerated
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              F
                            </td>
                            <td>
                              Operational waste
                            </td>
                            <td>
                              Landed ashore
                            </td>
                            <td>
                              1.2
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              C/O
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          New GRB Entry
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              A — Plastics
                            </option>
                            <option>
                              B — Food Waste
                            </option>
                            <option>
                              C — Domestic Waste
                            </option>
                            <option>
                              D — Cooking Oil
                            </option>
                            <option>
                              E — Incinerator Ashes
                            </option>
                            <option>
                              F — Operational Waste
                            </option>
                            <option>
                              I — E-Waste
                            </option>
                            <option>
                              J — Cargo Residues (HME)
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Disposal Method
                          </label>
                          <select>
                            <option>
                              Landed ashore
                            </option>
                            <option>
                              Discharged at sea
                            </option>
                            <option>
                              Incinerated
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Quantity (m³)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Location
                          </label>
                          <input type="text" placeholder="Port name or coordinates" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit GRB Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                      <div className="section-title">
                        <i className="fa-solid fa-water"></i>
                        Ballast Water Management Log
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              BWTS Type
                            </span>
                            <span>
                              Alfa Laval PureBallast 3 (UV)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              BWTS Running Hours
                            </span>
                            <span>
                              7,234
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              UV Lamp Status
                            </span>
                            <span>
                              <span className="sts sts-g">
                                OK
                              </span>
                              — 766 RH to replacement
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Treatment
                            </span>
                            <span>
                              02 Jun — 4,200 m³ ballast
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              BWM Certificate
                            </span>
                            <span>
                              <span className="sts sts-g">
                                Valid
                              </span>
                              — Exp: 31 Mar 2028
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              D-2 Standard
                            </span>
                            <span>
                              Compliant
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Sampling
                            </span>
                            <span>
                              01 Jun — Passed
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          BWM Log Entry
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Operation
                          </label>
                          <select>
                            <option>
                              Ballasting with BWTS
                            </option>
                            <option>
                              De-ballasting (treated)
                            </option>
                            <option>
                              Ballast water exchange
                            </option>
                            <option>
                              BWTS maintenance
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Volume (m³)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Location (Lat/Long)
                          </label>
                          <input type="text" placeholder="e.g. 01°18'N 103°47'E" />
                        </div>
                        <div className="fg">
                          <label>
                            BWTS Status During Op
                          </label>
                          <select>
                            <option>
                              Operational
                            </option>
                            <option>
                              Bypass (with approval)
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit BWM Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                      <div className="section-title">
                        <i className="fa-solid fa-smog"></i>
                        Emissions & SEEMP Reporting
                      </div>
                      <div className="sub-title">
                        SEEMP Part III — Data Collection
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              IMO DCS Reference
                            </span>
                            <span>
                              DCS-2026-9887654
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              EU MRV Reference
                            </span>
                            <span>
                              MRV-2026-HRZN-001
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Reporting Period
                            </span>
                            <span>
                              01 Jan — 31 Dec 2026
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              EEXI Rating
                            </span>
                            <span>
                              Compliant (with EPL)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              CII Rating (2025)
                            </span>
                            <span>
                              <span className="sts sts-g">
                                B
                              </span>
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              CII YTD (2026)
                            </span>
                            <span>
                              <span className="sts sts-g">
                                B
                              </span>
                              — 5.42 gCO₂/t·nm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Target CII
                            </span>
                            <span>
                              ≤5.80 (C threshold)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Scrubber Status
                            </span>
                            <span>
                              Open Loop — Operating
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Monthly Fuel Consumption
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Month
                            </th>
                            <th>
                              HFO/VLSFO (MT)
                            </th>
                            <th>
                              MGO (MT)
                            </th>
                            <th>
                              Total (MT)
                            </th>
                            <th>
                              CO₂ (MT)
                            </th>
                            <th>
                              Distance (nm)
                            </th>
                            <th>
                              CII
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Jan
                            </td>
                            <td>
                              812
                            </td>
                            <td>
                              42
                            </td>
                            <td>
                              854
                            </td>
                            <td>
                              2,684
                            </td>
                            <td>
                              4,230
                            </td>
                            <td>
                              5.38
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Feb
                            </td>
                            <td>
                              756
                            </td>
                            <td>
                              38
                            </td>
                            <td>
                              794
                            </td>
                            <td>
                              2,496
                            </td>
                            <td>
                              3,940
                            </td>
                            <td>
                              5.42
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Mar
                            </td>
                            <td>
                              834
                            </td>
                            <td>
                              45
                            </td>
                            <td>
                              879
                            </td>
                            <td>
                              2,764
                            </td>
                            <td>
                              4,450
                            </td>
                            <td>
                              5.35
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Apr
                            </td>
                            <td>
                              798
                            </td>
                            <td>
                              41
                            </td>
                            <td>
                              839
                            </td>
                            <td>
                              2,638
                            </td>
                            <td>
                              4,180
                            </td>
                            <td>
                              5.40
                            </td>
                          </tr>
                          <tr>
                            <td>
                              May
                            </td>
                            <td>
                              821
                            </td>
                            <td>
                              43
                            </td>
                            <td>
                              864
                            </td>
                            <td>
                              2,716
                            </td>
                            <td>
                              4,320
                            </td>
                            <td>
                              5.44
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['mp'] ?? 0) === 4 ? ' active' : ''}`} id="mp-4">
                      <div className="section-title">
                        <i className="fa-solid fa-check-double"></i>
                        MARPOL Compliance Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Annex
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Last Check
                            </th>
                            <th>
                              Next Due
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              I
                            </td>
                            <td>
                              Oil Pollution Prevention
                            </td>
                            <td>
                              OWS, ORB, SOPEP
                            </td>
                            <td>
                              01 Jun (OWS cal)
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              II
                            </td>
                            <td>
                              Noxious Liquid Substances
                            </td>
                            <td>
                              N/A (tanker — not chemical)
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              <span className="sts sts-b">
                                N/A
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              IV
                            </td>
                            <td>
                              Sewage
                            </td>
                            <td>
                              STP (JETS), discharge cert
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              28 Jun
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              V
                            </td>
                            <td>
                              Garbage
                            </td>
                            <td>
                              Incinerator, GRB, Garbage Plan
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              Continuous
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              VI
                            </td>
                            <td>
                              Air Pollution
                            </td>
                            <td>
                              Scrubber, NOx cert, SEEMP, CII
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Continuous
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              BWM
                            </td>
                            <td>
                              Ballast Water
                            </td>
                            <td>
                              BWTS, BWM cert, BWM log
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              Continuous
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default MarpolScreen;
