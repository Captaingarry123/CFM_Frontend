import React from 'react';

const CargoScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                    Cargo Operations
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      Log Entry
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print Plan
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['cg'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cg', 0)}>
                    Cargo Plan
                  </button>
                  <button type="button" className={`tb${(activeTabs['cg'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cg', 1)}>
                    Cargo Documents
                  </button>
                  <button type="button" className={`tb${(activeTabs['cg'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cg', 2)}>
                    Cargo Log
                  </button>
                  <button type="button" className={`tb${(activeTabs['cg'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cg', 3)}>
                    Cargo Hold Status
                  </button>
                </div>
                <div className={`tp${(activeTabs['cg'] ?? 0) === 0 ? ' active' : ''}`} id="cg-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Current Cargo
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        42,500
                      </div>
                      <div className="sub">
                        MT — Bulk wheat
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Loading Progress
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        87%
                      </div>
                      <div className="sub">
                        Est. completion: 12 Jun 18:00
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Holds Active
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        3/5
                      </div>
                      <div className="sub">
                        Holds 1,2 full — Hold 3 loading
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Draft Fwd/Aft
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        9.2/10.1
                      </div>
                      <div className="sub">
                        Trim: 0.9m by stern
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Distribution — Current Voyage
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Hold
                      </th>
                      <th>
                        Cargo
                      </th>
                      <th>
                        Quantity (MT)
                      </th>
                      <th>
                        B/L Qty
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Temp (°C)
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        <span className="b gn">
                          Full
                        </span>
                      </td>
                      <td>
                        24.5
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        12,000
                      </td>
                      <td>
                        12,000
                      </td>
                      <td>
                        <span className="b gn">
                          Full
                        </span>
                      </td>
                      <td>
                        24.8
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        8,700
                      </td>
                      <td>
                        10,000
                      </td>
                      <td>
                        <span className="b am">
                          Loading
                        </span>
                      </td>
                      <td>
                        25.1
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        5,300
                      </td>
                      <td>
                        8,000
                      </td>
                      <td>
                        <span className="b bl">
                          Next
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 5
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cg'] ?? 0) === 1 ? ' active' : ''}`} id="cg-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Documents
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Document
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Received
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Bill of Lading (Draft)
                      </td>
                      <td>
                        <span className="b gn">
                          Received
                        </span>
                      </td>
                      <td>
                        09 Jun 2026
                      </td>
                      <td>
                        Shipper
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Manifest
                      </td>
                      <td>
                        <span className="b gn">
                          Received
                        </span>
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                      <td>
                        Agent
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stowage Plan
                      </td>
                      <td>
                        <span className="b gn">
                          Approved
                        </span>
                      </td>
                      <td>
                        07 Jun 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mate's Receipt
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Create
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Letter of Protest
                      </td>
                      <td>
                        <span className="b gy">
                          Not Required
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft Survey Report
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Surveyor
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          Upload
                        </button>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-plus"></i>
                      Upload Document
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export Cargo File
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['cg'] ?? 0) === 2 ? ' active' : ''}`} id="cg-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Operations Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        Event
                      </th>
                      <th>
                        Hold
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 06:00
                      </td>
                      <td>
                        Loading resumed
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        Shore crane #2 operational. Rate: ~500 MT/hr
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 22:00
                      </td>
                      <td>
                        Loading suspended
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        Rain — hatches closed. Draft survey: Fwd 8.9, Aft 9.8
                      </td>
                      <td>
                        2/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        Hold 2 completed
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        12,000 MT loaded. Hatch covers secured. Ullage check OK.
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 08:00
                      </td>
                      <td>
                        Loading commenced
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        Remaining 4,000 MT. Weather clear.
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add Log Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Hold
                      </label>
                      <select>
                        <option>
                          Hold 1
                        </option>
                        <option>
                          Hold 2
                        </option>
                        <option>
                          Hold 3
                        </option>
                        <option>
                          Hold 4
                        </option>
                        <option>
                          Hold 5
                        </option>
                        <option>
                          All Holds
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Event Type
                      </label>
                      <select>
                        <option>
                          Loading commenced
                        </option>
                        <option>
                          Loading completed
                        </option>
                        <option>
                          Loading suspended
                        </option>
                        <option>
                          Loading resumed
                        </option>
                        <option>
                          Discharge commenced
                        </option>
                        <option>
                          Discharge completed
                        </option>
                        <option>
                          Hatch opened
                        </option>
                        <option>
                          Hatch closed
                        </option>
                        <option>
                          Draft survey
                        </option>
                        <option>
                          Ventilation check
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Details
                      </label>
                      <textarea placeholder="Description of event..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(activeTabs['cg'] ?? 0) === 3 ? ' active' : ''}`} id="cg-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Hold Status & Condition
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--gn)', borderRadius: '8px', background: '#E8F5E9' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--gn)' }}>
                        HOLD 1
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        12,500 MT
                      </div>
                      <span className="b gn">
                        FULL
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Temp: 24.5°C
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--gn)', borderRadius: '8px', background: '#E8F5E9' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--gn)' }}>
                        HOLD 2
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        12,000 MT
                      </div>
                      <span className="b gn">
                        FULL
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Temp: 24.8°C
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--am)', borderRadius: '8px', background: '#FFF3E0' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--am)' }}>
                        HOLD 3
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        8,700 / 10,000
                      </div>
                      <span className="b am">
                        LOADING
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        87% complete
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--bl)', borderRadius: '8px', background: '#E3F2FD' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--bl)' }}>
                        HOLD 4
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        0 / 8,000
                      </div>
                      <span className="b bl">
                        NEXT
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Prepared
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--border)', borderRadius: '8px', background: '#FAFAFA' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text2)' }}>
                        HOLD 5
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        Empty
                      </div>
                      <span className="b gy">
                        N/A
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Not planned
                      </div>
                    </div>
                  </div>
                  <h4>
                    Hold Condition Inspection
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Hold
                      </th>
                      <th>
                        Cleanliness
                      </th>
                      <th>
                        Bilges
                      </th>
                      <th>
                        Ventilation
                      </th>
                      <th>
                        Last Inspection
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        07 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        07 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 5
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default CargoScreen;
