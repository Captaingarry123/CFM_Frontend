import React from 'react';

const DangerousGoodsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-radiation" style={{ color: 'var(--rd)' }}></i>
                    Dangerous Goods (IMDG)
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['dg'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dg', 0)}>
                    DG Inventory
                  </button>
                  <button type="button" className={`tb${(activeTabs['dg'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dg', 1)}>
                    Segregation Check
                  </button>
                  <button type="button" className={`tb${(activeTabs['dg'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dg', 2)}>
                    DG Documents
                  </button>
                  <button type="button" className={`tb${(activeTabs['dg'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dg', 3)}>
                    Report Incident
                  </button>
                </div>
                <div className={`tp${(activeTabs['dg'] ?? 0) === 0 ? ' active' : ''}`} id="dg-0">
                  <div className="info-bar" style={{ background: '#FFEBEE', borderColor: 'var(--rd)' }}>
                    <i className="fa-solid fa-radiation" style={{ color: 'var(--rd)' }}></i>
                    <strong>
                      No dangerous goods currently on board.
                    </strong>
                    This screen is pre-configured for when DG cargo is loaded.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    DG Cargo — Current Voyage
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        UN No.
                      </th>
                      <th>
                        Proper Shipping Name
                      </th>
                      <th>
                        Class
                      </th>
                      <th>
                        PG
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Stowage
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No dangerous goods on this voyage
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add DG Cargo
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        UN Number
                      </label>
                      <input type="text" placeholder="e.g., 1263" />
                    </div>
                    <div className="fi">
                      <label>
                        Proper Shipping Name
                      </label>
                      <input type="text" placeholder="e.g., Paint" />
                    </div>
                    <div className="fi">
                      <label>
                        IMDG Class
                      </label>
                      <select>
                        <option>
                          Class 1 — Explosives
                        </option>
                        <option>
                          Class 2 — Gases
                        </option>
                        <option>
                          Class 3 — Flammable Liquids
                        </option>
                        <option>
                          Class 4 — Flammable Solids
                        </option>
                        <option>
                          Class 5 — Oxidizing
                        </option>
                        <option>
                          Class 6 — Toxic
                        </option>
                        <option>
                          Class 7 — Radioactive
                        </option>
                        <option>
                          Class 8 — Corrosive
                        </option>
                        <option>
                          Class 9 — Misc.
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Packing Group
                      </label>
                      <select>
                        <option>
                          I — Great danger
                        </option>
                        <option>
                          II — Medium danger
                        </option>
                        <option>
                          III — Minor danger
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Quantity
                      </label>
                      <input type="text" placeholder="e.g., 5 drums x 200L" />
                    </div>
                    <div className="fi">
                      <label>
                        Stowage Location
                      </label>
                      <input type="text" placeholder="e.g., On deck, away from accommodation" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-plus"></i>
                    Add DG Entry
                  </button>
                </div>
                <div className={`tp${(activeTabs['dg'] ?? 0) === 1 ? ' active' : ''}`} id="dg-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    IMDG Segregation Matrix
                  </h4>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    Segregation requirements per IMDG Code Chapter 7.2. C/O verifies segregation before loading DG cargo.
                  </div>
                  <table className="tbl" style={{ textAlign: 'center' }}>
                    <tr>
                      <th></th>
                      <th>
                        1
                      </th>
                      <th>
                        2.1
                      </th>
                      <th>
                        2.2
                      </th>
                      <th>
                        3
                      </th>
                      <th>
                        4.1
                      </th>
                      <th>
                        4.2
                      </th>
                      <th>
                        5.1
                      </th>
                      <th>
                        6.1
                      </th>
                      <th>
                        7
                      </th>
                      <th>
                        8
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          1
                        </strong>
                      </td>
                      <td>
                        *
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        4
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          3
                        </strong>
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        *
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        X
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          5.1
                        </strong>
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        *
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                    </tr>
                  </table>
                  <p style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '8px' }}>
                    1=Away from 2=Separated from 3=Separated by compartment 4=Separated longitudinally X=See IMDG *=Same class
                  </p>
                </div>
                <div className={`tp${(activeTabs['dg'] ?? 0) === 2 ? ' active' : ''}`} id="dg-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    DG Documents Checklist
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Document
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        DG Manifest / List
                      </td>
                      <td>
                        Before loading
                      </td>
                      <td>
                        <span className="b gy">
                          N/A — No DG
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG Declaration (shipper)
                      </td>
                      <td>
                        Before loading
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Container Packing Certificate
                      </td>
                      <td>
                        Container DG
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Special Stowage Certificate
                      </td>
                      <td>
                        Class 1, 7
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Response — EmS Guide
                      </td>
                      <td>
                        Always available
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IMDG Code (latest supplement)
                      </td>
                      <td>
                        Always available
                      </td>
                      <td>
                        <span className="b gn">
                          Amendment 41-22
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Medical First Aid Guide (MFAG)
                      </td>
                      <td>
                        Always available
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dg'] ?? 0) === 3 ? ' active' : ''}`} id="dg-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Report DG Incident
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Incident Type
                      </label>
                      <select>
                        <option>
                          Leakage / Spillage
                        </option>
                        <option>
                          Damaged packaging
                        </option>
                        <option>
                          Fire / Smoke
                        </option>
                        <option>
                          Fumes / Gas release
                        </option>
                        <option>
                          Incorrect segregation found
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        UN Number (if known)
                      </label>
                      <input type="text" placeholder="e.g., 1263" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Hold 2, Bay 14" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Detailed description of the incident..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Immediate Action Taken
                      </label>
                      <textarea placeholder="Actions taken to mitigate..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-d" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-exclamation-triangle"></i>
                    Submit DG Incident Report
                  </button>
                </div>
              </div>
    </>
  );
};

export default DangerousGoodsScreen;
